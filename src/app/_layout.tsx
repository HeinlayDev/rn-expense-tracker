import { Stack } from 'expo-router/stack';
import { StatusBar } from 'expo-status-bar';
import { ExpensesProvider } from '../context/ExpensesContext';
import { colors } from '../constants/theme';

export default function RootLayout() {
  return (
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
        <Stack.Screen name="expense/[id]" options={{ presentation: 'modal', title: 'Expense' }} />
      </Stack>
    </ExpensesProvider>
  );
}
