import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import useTheme from '../../store/useTheme';

export default function TabLayout() {
  const { color } = useTheme();
  return (
    <>


      <Tabs
        screenOptions={{
          tabBarStyle: { backgroundColor: color.background, borderTopWidth: 0 },
          tabBarActiveTintColor: color.Primary,
          tabBarInactiveTintColor: color.textPrimary,
        }}>
        <Tabs.Screen
          name="index"
          options={{
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? 'home' : 'home-outline'} size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="orders"

          options={{
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? '	clipboard' : 'clipboard-outline'} size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="favorites"
          options={{
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? 'wallet' : 'cash-outline'} size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="more"
          options={{
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? 'ellipsis-horizontal-circle' : 'ellipsis-horizontal-circle-outline'} size={24} color={color} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}