import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Currency } from '../types';
import { CURRENCIES } from '../lib/currency';
import { colors } from '../constants/theme';

interface Props {
  value: Currency;
  onChange: (c: Currency) => void;
}

/** A row of three buttons: JPY / THB / MMK. */
export function CurrencyPicker({ value, onChange }: Props) {
  return (
    <View style={styles.row}>
      {CURRENCIES.map((c) => {
        const active = c === value;
        return (
          <Pressable
            key={c}
            onPress={() => onChange(c)}
            style={[styles.item, active && styles.active]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <Text style={[styles.text, active && styles.activeText]}>{c}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    backgroundColor: colors.border,
    borderRadius: 10,
    padding: 3,
  },
  item: { flex: 1, paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  active: { backgroundColor: colors.card },
  text: { color: colors.muted, fontWeight: '600' },
  activeText: { color: colors.primary },
});
