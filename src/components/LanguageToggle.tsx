import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../constants/theme';
import { useLanguage } from '../i18n/LanguageContext';

/** Small pill in the header: tap to switch 日本語 / EN. */
export function LanguageToggle() {
  const { t, toggleLanguage } = useLanguage();
  return (
    <Pressable
      onPress={toggleLanguage}
      style={styles.pill}
      accessibilityRole="button"
      accessibilityLabel="Switch language / 言語を切り替え"
    >
      <Text style={styles.text}>{t.languageButton}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    marginRight: 12,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  text: { color: colors.primary, fontWeight: '700', fontSize: 13 },
});
