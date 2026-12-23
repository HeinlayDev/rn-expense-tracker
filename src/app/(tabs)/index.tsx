import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { ExpenseRow } from '../../components/ExpenseRow';
import { MonthSwitcher } from '../../components/MonthSwitcher';
import { colors, spacing } from '../../constants/theme';
import { useExpenses } from '../../context/ExpensesContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatMoney } from '../../lib/currency';
import { monthKey, today } from '../../lib/dates';
import { expensesInMonth, sortExpenses, totalIn } from '../../lib/stats';

export default function ExpensesScreen() {
  const router = useRouter();
  const { ready, expenses, displayCurrency, rates } = useExpenses();
  const { t } = useLanguage();
  const [month, setMonth] = useState(monthKey(today()));

  // useMemo: only recompute when the inputs change.
  const monthExpenses = useMemo(
    () => sortExpenses(expensesInMonth(expenses, month)),
    [expenses, month],
  );
  const total = useMemo(
    () => totalIn(monthExpenses, displayCurrency, rates.rates),
    [monthExpenses, displayCurrency, rates],
  );

  if (!ready) {
    return <ActivityIndicator style={{ marginTop: 40 }} color={colors.primary} />;
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={monthExpenses}
        keyExtractor={(e) => e.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            <MonthSwitcher month={month} onChange={setMonth} />
            <View style={styles.totalCard}>
              <Text style={styles.totalLabel}>{t.list.spentThisMonth}</Text>
              <Text style={styles.totalValue}>{formatMoney(total, displayCurrency)}</Text>
              <Text style={styles.totalLabel}>{t.list.expenseCount(monthExpenses.length)}</Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>{t.list.empty}</Text>
        }
        renderItem={({ item }) => (
          <ExpenseRow
            expense={item}
            displayCurrency={displayCurrency}
            rates={rates.rates}
            onPress={() => router.push({ pathname: '/expense/[id]', params: { id: item.id } })}
          />
        )}
      />
      <Pressable
        style={styles.fab}
        onPress={() => router.push({ pathname: '/expense/[id]', params: { id: 'new' } })}
        accessibilityLabel={t.list.add}
      >
        <Ionicons name="add" size={30} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  list: { padding: spacing.lg, paddingBottom: 100 },
  totalCard: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  totalLabel: { color: '#FFE4E6', fontSize: 13 },
  totalValue: { color: '#fff', fontSize: 32, fontWeight: '800', marginVertical: 4 },
  empty: { textAlign: 'center', color: colors.muted, marginTop: spacing.xl },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
});
