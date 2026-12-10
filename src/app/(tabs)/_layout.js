import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import useTheme from '../../store/useTheme';


export default function TabLayout() {
const { color} = useTheme();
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
        name="categories"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'grid' : 'grid-outline'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'heart' : 'heart-outline'} size={24} color={color} />
          ),
        }}
      />
     <Tabs.Screen
  name="profile"
  options={{
    headerShown: false,
    tabBarIcon: ({ color, focused }) => (
      <Ionicons name={focused ? 'person' : 'person-outline'} size={24} color={color} />
    ),
  }}
/>
       </Tabs>
  </>
  );
}