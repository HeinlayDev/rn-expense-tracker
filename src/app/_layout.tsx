import { Stack } from 'expo-router/stack';
import { StatusBar } from 'expo-status-bar';
import { ExpensesProvider } from '../context/ExpensesContext';
import { LanguageProvider } from '../i18n/LanguageContext';
import { colors } from '../constants/theme';

export default function RootLayout() {
  return (
    <LanguageProvider>
    <ExpensesProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerTintColor: colors.primary,
          headerTitleStyle: { color: colors.text },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="expense/[id]" options={{ presentation: 'modal' }} />
      </Stack>
    </ExpensesProvider>
    </LanguageProvider>
  );
}
