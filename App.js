import { SafeAreaProvider } from 'react-native-safe-area-context';
import FirstOne from './src/screens/FirstOne';
import ButtonsComp from './src/screens/ButtonsComp';
import RadioButton from './src/screens/RadioButton';
import ActivityIndicators from './src/screens/ActivityIndicators';
import SetModal from './src/screens/SetModal';
import PressableInR from './src/screens/PressableInR';
import StatusBar from './src/screens/StatusBarPractice';
import PlatformIdentify from './src/screens/PlatformIdentify';
import WebViewReactNative from './src/screens/WebViewReactNative';
import CustomModalMake from './src/screens/CustomModalMake';
import NavigationReactNative from './src/screens/NavigationReactNative';

export default function App() {
  return (
    <SafeAreaProvider>
      {/* <FirstOne /> */}
      {/* <ButtonsComp /> */}
      {/* <RadioButton /> */}
      {/* <ActivityIndicators /> */}
      {/* <SetModal /> */}
      {/* <PressableInR /> */}
      {/* <StatusBar /> */}
      {/* <PlatformIdentify /> */}
      {/* <WebViewReactNative /> */}
      {/* <CustomModalMake /> */}
      <NavigationReactNative />
    </SafeAreaProvider>
  );
}
