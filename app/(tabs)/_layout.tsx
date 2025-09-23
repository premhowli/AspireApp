import { AspireLogo, NavDebitLogo, NavPaymentLogo } from '@/assets/icons';
import { colors } from '@/src/core/theme/tokens';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs
      initialRouteName="debit-card"
      screenOptions={{
        headerShown: false,
        tabBarStyle: { height: Platform.select({ ios: 84, default: 64 }) },
        tabBarActiveTintColor: colors.green,
        tabBarInactiveTintColor: '#DDDDDD',
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <AspireLogo width={20} height={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="debit-card"
        options={{
          title: 'Debit Card',
          tabBarIcon: ({ color }) => <NavDebitLogo width={20} height={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="payments"
        options={{
          title: 'Payments',
          tabBarIcon: ({ color }) => <NavPaymentLogo width={20} height={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="credit"
        options={{
          title: 'Credit',
          tabBarIcon: ({ color }) => <AspireLogo width={20} height={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <AspireLogo width={20} height={20} color={color} />,
        }}
      />
    </Tabs>
  );
}


