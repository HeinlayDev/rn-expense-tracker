import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Currency, Expense, RatesSnapshot } from '../types';
import { getCategory } from '../constants/categories';
import { convert, formatMoney } from '../lib/currency';
import { colors, spacing } from '../constants/theme';
import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  expense: Expense;
  displayCurrency: Currency;
  rates: RatesSnapshot['rates'];
  onPress: () => void;
}

export function ExpenseRow({ expense, displayCurrency, rates, onPress }: Props) {
  const { t } = useLanguage();
  const category = getCategory(expense.category);
  const showConverted = expense.currency !== displayCurrency;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, pressed && { opacity: 0.6 }]}>
      <View style={[styles.icon, { backgroundColor: category.color + '22' }]}>
        <Ionicons name={category.icon} size={20} color={category.color} />
      </View>
      <View style={styles.middle}>
        <Text style={styles.title} numberOfLines={1}>{expense.title}</Text>
        <Text style={styles.sub}>{t.categories[category.id]} · {expense.date}</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.amount}>{formatMoney(expense.amount, expense.currency)}</Text>
        {showConverted && (
          <Text style={styles.sub}>
            ≈ {formatMoney(convert(expense.amount, expense.currency, displayCurrency, rates), displayCurrency)}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
  },
  icon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  middle: { flex: 1, marginHorizontal: spacing.md },
  right: { alignItems: 'flex-end' },
  title: { fontSize: 16, fontWeight: '600', color: colors.text },
  amount: { fontSize: 16, fontWeight: '700', color: colors.text },
  sub: { fontSize: 12, color: colors.muted, marginTop: 2 },
});
