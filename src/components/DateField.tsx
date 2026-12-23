import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput } from 'react-native';
import { colors, spacing } from '../constants/theme';
import { fromDateString, toDateString } from '../lib/dates';

interface Props {
  value: string; // 'YYYY-MM-DD'
  onChange: (value: string) => void;
}

/**
 * Native date picker on phones. On the web build (no native picker)
 * it falls back to a plain text box.
 */
export function DateField({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);

  if (Platform.OS === 'web') {
    return (
      <TextInput style={styles.field} value={value} onChangeText={onChange} placeholder="YYYY-MM-DD" />
    );
  }

  return (
    <>
      <Pressable style={styles.field} onPress={() => setOpen(true)}>
        <Text style={styles.text}>{value}</Text>
      </Pressable>
      {open && (
        <DateTimePicker
          value={fromDateString(value)}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          maximumDate={new Date()}
          onChange={(event, date) => {
            // Android closes the dialog itself; iOS stays open until we hide it.
            if (Platform.OS === 'android') setOpen(false);
            if (event.type === 'set' && date) onChange(toDateString(date));
            if (Platform.OS === 'ios' && event.type === 'set') setOpen(false);
          }}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  field: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: spacing.md,
    backgroundColor: colors.card,
    fontSize: 16,
    color: colors.text,
  },
  text: { fontSize: 16, color: colors.text },
});
