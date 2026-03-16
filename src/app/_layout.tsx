import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack, useRootNavigationState, useRouter } from "expo-router";
import { useColorScheme } from "react-native";
import { AnimatedSplashOverlay } from "../components/animated-icon";

export default function TabLayout() {
  const router = useRouter();
  const navigationState = useRootNavigationState(); // ✅ 네비게이터 준비 여부
  const navReady = !!navigationState?.key;
  const colorScheme = useColorScheme();
  const [fontsLoaded] = useFonts({
    NanumSquare: require("@/assets/fonts/NanumSquareR.ttf"),
    NanumSquareEB: require("@/assets/fonts/NanumSquareEB.ttf"),
    NanumSquareB: require("@/assets/fonts/NanumSquareB.ttf"),
  });

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* <Stack.Screen name="(auth)" /> */}
      </Stack>
    </ThemeProvider>
  );
}
