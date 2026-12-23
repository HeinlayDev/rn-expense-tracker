import type { ComponentProps } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router/js-tabs';
import { LanguageToggle } from '../../components/LanguageToggle';
import { colors } from '../../constants/theme';
import { useLanguage } from '../../i18n/LanguageContext';

type IconName = ComponentProps<typeof Ionicons>['name'];

function TabIcon({ name, focused, size }: { name: IconName; focused: boolean; size: number }) {
  return <Ionicons name={name} size={size} color={focused ? colors.primary : colors.muted} />;
}

export default function TabsLayout() {
  const { t } = useLanguage();
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        headerTitleStyle: { color: colors.text },
        sceneStyle: { backgroundColor: colors.background },
        headerRight: () => <LanguageToggle />,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t.tabs.expenses,
          tabBarIcon: ({ focused, size }) => <TabIcon focused={focused} size={size} name="list" />,
        }}
      />
      <Tabs.Screen
        name="summary"
        options={{
          title: t.tabs.summary,
          tabBarIcon: ({ focused, size }) => <TabIcon focused={focused} size={size} name="bar-chart" />,
        }}
      />
      <Tabs.Screen
        name="rates"
        options={{
          title: t.tabs.rates,
          tabBarIcon: ({ focused, size }) => <TabIcon focused={focused} size={size} name="swap-horizontal" />,
        }}
      />
    </Tabs>
  );
}
