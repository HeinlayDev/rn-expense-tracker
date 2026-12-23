import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ColumnChart, HorizontalBars } from '../../components/BarChart';
import { MonthSwitcher } from '../../components/MonthSwitcher';
import { getCategory } from '../../constants/categories';
import { colors, spacing } from '../../constants/theme';
import { useExpenses } from '../../context/ExpensesContext';
import { formatMoney } from '../../lib/currency';
import { monthKey, shortMonthLabel, today } from '../../lib/dates';
import { expensesInMonth, monthlyTotals, totalIn, totalsByCategory } from '../../lib/stats';

export default function SummaryScreen() {
  const { expenses, displayCurrency, rates } = useExpenses();
  const [month, setMonth] = useState(monthKey(today()));

  const inMonth = useMemo(() => expensesInMonth(expenses, month), [expenses, month]);
  const total = totalIn(inMonth, displayCurrency, rates.rates);

  const categoryBars = totalsByCategory(inMonth, displayCurrency, rates.rates).map((c) => {
    const cat = getCategory(c.category);
    const percent = total > 0 ? Math.round((c.total / total) * 100) : 0;
    return {
      label: cat.label,
      value: c.total,
      valueLabel: `${formatMoney(c.total, displayCurrency)} (${percent}%)`,
      color: cat.color,
    };
  });

  const monthBars = monthlyTotals(expenses, month, 6, displayCurrency, rates.rates).map((m) => ({
    label: shortMonthLabel(m.month),
    value: m.total,
    valueLabel: formatMoney(m.total, displayCurrency),
  }));

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <MonthSwitcher month={month} onChange={setMonth} />

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total</Text>
        <Text style={styles.big}>{formatMoney(total, displayCurrency)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>By category</Text>
        {categoryBars.length > 0 ? (
          <HorizontalBars items={categoryBars} />
        ) : (
          <Text style={styles.muted}>No expenses in this month.</Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Last 6 months</Text>
        <ColumnChart items={monthBars} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: spacing.lg, marginBottom: spacing.lg },
  cardTitle: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: spacing.md },
  big: { fontSize: 28, fontWeight: '800', color: colors.primary },
  muted: { color: colors.muted },
});
