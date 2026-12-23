import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { CurrencyPicker } from '../../components/CurrencyPicker';
import { colors, spacing } from '../../constants/theme';
import { useExpenses } from '../../context/ExpensesContext';
import { CURRENCIES, convert, formatMoney } from '../../lib/currency';
import type { Currency } from '../../types';

function describeSource(source: string, updatedAt: number): string {
  if (source === 'fallback') return 'Built-in rough rates (go online once to update)';
  const when = new Date(updatedAt).toLocaleString();
  return source === 'api' ? `Updated ${when}` : `Saved rates from ${when}`;
}

export default function RatesScreen() {
  const { displayCurrency, setDisplayCurrency, rates, ratesLoading, ratesError, refreshRates } =
    useExpenses();

  // A small converter, so the user can check a price quickly.
  const [amount, setAmount] = useState('1000');
  const [from, setFrom] = useState<Currency>('JPY');
  const value = Number(amount) || 0;

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Show totals in</Text>
        <CurrencyPicker value={displayCurrency} onChange={setDisplayCurrency} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Converter</Text>
        <TextInput
          style={styles.input}
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
          placeholder="Amount"
        />
        <CurrencyPicker value={from} onChange={setFrom} />
        <View style={{ marginTop: spacing.md }}>
          {CURRENCIES.filter((c) => c !== from).map((c) => (
            <Text key={c} style={styles.result}>
              {formatMoney(value, from)} = {formatMoney(convert(value, from, c, rates.rates), c)}
            </Text>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Exchange rates</Text>
        {CURRENCIES.map((c) => (
          <Text key={c} style={styles.rate}>1 USD = {rates.rates[c].toLocaleString()} {c}</Text>
        ))}
        <Text style={styles.muted}>{describeSource(rates.source, rates.updatedAt)}</Text>
        {ratesError && <Text style={styles.error}>{ratesError}</Text>}
        <Pressable style={styles.button} onPress={refreshRates} disabled={ratesLoading}>
          {ratesLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Update rates</Text>
          )}
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: spacing.lg, marginBottom: spacing.lg },
  cardTitle: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: spacing.md },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: spacing.md,
    fontSize: 18,
    marginBottom: spacing.md,
    color: colors.text,
  },
  result: { fontSize: 16, color: colors.text, marginBottom: 4 },
  rate: { fontSize: 15, color: colors.text, marginBottom: 4 },
  muted: { color: colors.muted, fontSize: 12, marginTop: spacing.sm },
  error: { color: colors.danger, fontSize: 12, marginTop: spacing.sm },
  button: {
    marginTop: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700' },
});
