import Onboarding from 'react-native-onboarding-swiper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { setItems } from "../Utils/Storage";

export default function OnBoarding() {
  const insets = useSafeAreaInsets();

  const handleDone = async () => {
    try {
      await setItems("onboardingCompleted", "true");
      console.log("Onboarding status set to true");
    } catch (error) {
      console.error("Error setting onboarding status:", error);
    }
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: '#fff' }}
    >
      <Onboarding
        controlStatusBar={false}
        onDone={handleDone}
        pages={[
          {
            backgroundColor: '#4a0202',
            image: (
              <Image
                contentFit="contain"
                style={{ width: 200, height: 200 }}
                source={require('../../assets/news.webp')}
              />
            ),
            title: 'Latest Tech News',
            subtitle: 'Get the latest tech news from around the world with our app. Stay updated with the latest trends and developments in the tech industry.',
          },
          {
            backgroundColor: '#f438ee',
            image: (
              <Image
                contentFit="contain"
                style={{ width: 200, height: 200 }}
                source={require('../../assets/news.webp')}
              />
            ),
            title: 'Onboarding',
            subtitle: 'Done with React Native Onboarding Swiper',
          },
          {
            backgroundColor: '#3e024a',
            image: (
              <Image
                contentFit="contain"
                style={{ width: 300, height: 200 }}
                source={require('../../assets/news.webp')}
              />
            ),
            title: 'Onboarding',
            subtitle: 'Done with React Native Onboarding Swiper',
          },
        ]}
      />
    </SafeAreaView>
  );
}