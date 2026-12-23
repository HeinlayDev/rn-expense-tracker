import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { CurrencyPicker } from '../../components/CurrencyPicker';
import { colors, spacing } from '../../constants/theme';
import { useExpenses } from '../../context/ExpensesContext';
import { CURRENCIES, convert, formatMoney } from '../../lib/currency';
import { useLanguage } from '../../i18n/LanguageContext';
import { LOCALE } from '../../i18n/strings';
import type { Language, Strings } from '../../i18n/strings';
import type { Currency, RatesSnapshot } from '../../types';

function describeSource(rates: RatesSnapshot, t: Strings, language: Language): string {
  if (rates.source === 'fallback') return t.rates.fallback;
  const when = new Date(rates.updatedAt).toLocaleString(LOCALE[language]);
  return rates.source === 'api' ? t.rates.updated(when) : t.rates.saved(when);
}

export default function RatesScreen() {
  const { displayCurrency, setDisplayCurrency, rates, ratesLoading, ratesFailed, refreshRates } =
    useExpenses();
  const { t, language } = useLanguage();

  // A small converter, so the user can check a price quickly.
  const [amount, setAmount] = useState('1000');
  const [from, setFrom] = useState<Currency>('JPY');
  const value = Number(amount) || 0;

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{t.rates.showTotalsIn}</Text>
        <CurrencyPicker value={displayCurrency} onChange={setDisplayCurrency} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{t.rates.converter}</Text>
        <TextInput
          style={styles.input}
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
          placeholder={t.rates.amount}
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
        <Text style={styles.cardTitle}>{t.rates.exchangeRates}</Text>
        {CURRENCIES.map((c) => (
          <Text key={c} style={styles.rate}>1 USD = {rates.rates[c].toLocaleString(LOCALE[language])} {c}</Text>
        ))}
        <Text style={styles.muted}>{describeSource(rates, t, language)}</Text>
        {ratesFailed && <Text style={styles.error}>{t.rates.failed}</Text>}
        <Pressable style={styles.button} onPress={refreshRates} disabled={ratesLoading}>
          {ratesLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>{t.rates.update}</Text>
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
