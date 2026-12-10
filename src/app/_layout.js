import 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { useFonts, Righteous_400Regular } from '@expo-google-fonts/righteous';
import TaskProvider from '../contexts/taskContets';
import { getItems } from '../Utils/Storage';
import OnBoarding from '../Components/Onboarding';
import useTheme from '../store/useTheme';


export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Righteous_400Regular });
  const [showOnboarding, setShowOnboarding] = useState(false);
  const { color, statusBarStyle } = useTheme();

  useEffect(() => {
    const checkOnboardingStatus = async () => {
      try {
        const completed = await getItems('onboardingCompleted');
        setShowOnboarding(completed !== 'true');
      } catch (error) {
        console.error('Error checking onboarding status:', error);
      }
    };
    checkOnboardingStatus();
  }, []);

  if (!fontsLoaded) return null;

  if (showOnboarding) return <OnBoarding />;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <TaskProvider>
        <StatusBar style={statusBarStyle} />
        <Drawer
          screenOptions={{
            drawerStyle: { backgroundColor: color.background },
            headerStyle: { backgroundColor: color.background, elevation: 0 },
            headerTintColor: color.textPrimary,
          }}>
          <Drawer.Screen
            name="(tabs)"
            options={{
              title: 'Focus Timer',
              headerTitleStyle: { fontFamily: 'Righteous_400Regular', fontSize: 28 },
            }}
          />
        </Drawer>
      </TaskProvider>
    </GestureHandlerRootView>
  );
}