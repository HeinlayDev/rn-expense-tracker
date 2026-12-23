import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { monthLabel, shiftMonth } from '../lib/dates';
import { colors } from '../constants/theme';
import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  month: string; // 'YYYY-MM'
  onChange: (month: string) => void;
}

export function MonthSwitcher({ month, onChange }: Props) {
  const { t, language } = useLanguage();
  return (
    <View style={styles.row}>
      <Pressable onPress={() => onChange(shiftMonth(month, -1))} hitSlop={12} accessibilityLabel={t.list.previousMonth}>
        <Ionicons name="chevron-back" size={22} color={colors.text} />
      </Pressable>
      <Text style={styles.label}>{monthLabel(month, language)}</Text>
      <Pressable onPress={() => onChange(shiftMonth(month, 1))} hitSlop={12} accessibilityLabel={t.list.nextMonth}>
        <Ionicons name="chevron-forward" size={22} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 },
  label: { fontSize: 17, fontWeight: '600', color: colors.text },
});
