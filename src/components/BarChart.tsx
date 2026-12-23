import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';

/*
 * Two tiny charts drawn with plain Views, no chart library.
 * Bar size = value / biggest value. Easy to read and to explain.
 */

export interface BarItem {
  label: string;
  value: number;
  valueLabel: string;
  color?: string;
}

/** Horizontal bars, good for categories. */
export function HorizontalBars({ items }: { items: BarItem[] }) {
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <View>
      {items.map((item) => (
        <View key={item.label} style={styles.hRow}>
          <View style={styles.hHeader}>
            <Text style={styles.label}>{item.label}</Text>
            <Text style={styles.value}>{item.valueLabel}</Text>
          </View>
          <View style={styles.track}>
            <View
              style={[
                styles.hBar,
                { width: `${(item.value / max) * 100}%`, backgroundColor: item.color ?? colors.primary },
              ]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

/** Vertical columns, good for months. The last column is highlighted. */
export function ColumnChart({ items, height = 140 }: { items: BarItem[]; height?: number }) {
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <View style={[styles.columns, { height: height + 40 }]}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <View key={item.label} style={styles.column}>
            <Text style={styles.columnValue} numberOfLines={1}>
              {item.value > 0 ? item.valueLabel : ''}
            </Text>
            <View
              style={[
                styles.vBar,
                {
                  height: Math.max((item.value / max) * height, item.value > 0 ? 4 : 0),
                  backgroundColor: isLast ? colors.primary : colors.primary + '55',
                },
              ]}
            />
            <Text style={styles.label}>{item.label}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  hRow: { marginBottom: 12 },
  hHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  track: { height: 10, backgroundColor: colors.border, borderRadius: 5, overflow: 'hidden' },
  hBar: { height: '100%', borderRadius: 5 },
  label: { fontSize: 12, color: colors.muted },
  value: { fontSize: 12, fontWeight: '600', color: colors.text },
  columns: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  column: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  columnValue: { fontSize: 9, color: colors.muted, marginBottom: 4 },
  vBar: { width: 22, borderRadius: 6, marginBottom: 6 },
});
