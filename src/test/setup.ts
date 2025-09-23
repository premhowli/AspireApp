import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native-safe-area-context', () => {
  return {
    SafeAreaProvider: ({ children }: { children: any }) => children,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
    initialWindowMetrics: { frame: { x: 0, y: 0, width: 375, height: 812 }, insets: { top: 0, bottom: 0, left: 0, right: 0 } },
  };
});

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: () => {},
}));

jest.mock('@expo/vector-icons/Ionicons', () => 'Ionicons');

jest.mock('@/assets/icons', () => ({
  AspireLogo: 'AspireLogo',
  AspireBrandLogo: 'AspireBrandLogo',
  FreezeCardLogo: 'FreezeCardLogo',
  TopUpLogo: 'TopUpLogo',
  HideCardLogo: 'HideCardLogo',
  ShowCardLogo: 'ShowCardLogo',
  VisaLogo: 'VisaLogo',
}));

jest.mock('expo-router', () => ({
  router: {
    push: jest.fn(),
    back: jest.fn(),
    replace: jest.fn(),
  },
}));


