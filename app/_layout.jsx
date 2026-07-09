import { Stack } from "expo-router";
import { useFonts } from "expo-font";



export default function RootLayout() {
  const [loaded, error] = useFonts({
    'regular': require('../assets/static/Montserrat-Regular.ttf'),
    'bold': require('../assets/static/Montserrat-Bold.ttf'),
    'semiBold': require('../assets/static/Montserrat-SemiBold.ttf'),
  });
  return <Stack screenOptions={{headerShown: false}}>
    <Stack.Screen name="index" />
    <Stack.Screen name="(tabs)" />
    </Stack>;
}
