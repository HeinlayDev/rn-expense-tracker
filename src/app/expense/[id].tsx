import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { CurrencyPicker } from '../../components/CurrencyPicker';
import { DateField } from '../../components/DateField';
import { CATEGORIES } from '../../constants/categories';
import { colors, spacing } from '../../constants/theme';
import { useExpenses } from '../../context/ExpensesContext';
import { today } from '../../lib/dates';
import type { CategoryId, Currency } from '../../types';

/** One screen for both "add" (id = 'new') and "edit" (id = an expense id). */
export default function ExpenseFormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { expenses, addExpense, updateExpense, deleteExpense, displayCurrency } = useExpenses();

  const existing = expenses.find((e) => e.id === id);
  const isNew = !existing;

  // Form state starts from the existing expense, or from sensible defaults.
  const [title, setTitle] = useState(existing?.title ?? '');
  const [amount, setAmount] = useState(existing ? String(existing.amount) : '');
  const [currency, setCurrency] = useState<Currency>(existing?.currency ?? displayCurrency);
  const [category, setCategory] = useState<CategoryId>(existing?.category ?? 'food');
  const [date, setDate] = useState(existing?.date ?? today());
  const [note, setNote] = useState(existing?.note ?? '');
  const [error, setError] = useState<string | null>(null);

  function handleSave() {
    const value = Number(amount.replace(/,/g, ''));
    if (!title.trim()) return setError('Please enter a title.');
    if (!Number.isFinite(value) || value <= 0) return setError('Please enter an amount above 0.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return setError('Date must look like 2026-12-31.');

    const data = { title: title.trim(), amount: value, currency, category, date, note: note.trim() || undefined };
    if (existing) updateExpense(existing.id, data);
    else addExpense(data);
    router.back();
  }

  // On the web, Alert buttons and window.confirm may not work (for example in an
  // embedded preview), so the Delete button asks "tap again" in the page instead.
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  function handleDelete() {
    if (!existing) return;
    const remove = () => {
      deleteExpense(existing.id);
      router.back();
    };
    if (Platform.OS === 'web') {
      if (confirmingDelete) remove();
      else setConfirmingDelete(true);
      return;
    }
    Alert.alert('Delete expense', `Delete "${existing.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: remove },
    ]);
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Stack.Screen options={{ title: isNew ? 'New expense' : 'Edit expense' }} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Title</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="e.g. Ramen lunch" />

        <Text style={styles.label}>Amount</Text>
        <TextInput
          style={styles.input}
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
          placeholder="0"
        />
        <CurrencyPicker value={currency} onChange={setCurrency} />

        <Text style={styles.label}>Category</Text>
        <View style={styles.chips}>
          {CATEGORIES.map((c) => {
            const active = c.id === category;
            return (
              <Pressable
                key={c.id}
                onPress={() => setCategory(c.id)}
                style={[styles.chip, active && { backgroundColor: c.color, borderColor: c.color }]}
              >
                <Ionicons name={c.icon} size={16} color={active ? '#fff' : c.color} />
                <Text style={[styles.chipText, active && { color: '#fff' }]}>{c.label}</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.label}>Date</Text>
        <DateField value={date} onChange={setDate} />

        <Text style={styles.label}>Note (optional)</Text>
        <TextInput
          style={[styles.input, { minHeight: 70 }]}
          value={note}
          onChangeText={setNote}
          multiline
          placeholder="Anything to remember"
        />

        {error && <Text style={styles.error}>{error}</Text>}

        <Pressable style={styles.save} onPress={handleSave}>
          <Text style={styles.saveText}>{isNew ? 'Add expense' : 'Save changes'}</Text>
        </Pressable>
        {!isNew && (
          <Pressable style={styles.delete} onPress={handleDelete}>
            <Text style={styles.deleteText}>{confirmingDelete ? 'Tap again to delete' : 'Delete'}</Text>
          </Pressable>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg, paddingBottom: 60 },
  label: { fontSize: 13, fontWeight: '600', color: colors.muted, marginTop: spacing.lg, marginBottom: spacing.sm },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: spacing.md,
    fontSize: 16,
    backgroundColor: colors.card,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  chipText: { color: colors.text, fontSize: 14 },
  error: { color: colors.danger, marginTop: spacing.lg },
  save: {
    marginTop: spacing.xl,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  saveText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  delete: { marginTop: spacing.md, paddingVertical: 12, alignItems: 'center' },
  deleteText: { color: colors.danger, fontWeight: '600' },
});
