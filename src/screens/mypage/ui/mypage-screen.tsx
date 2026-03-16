import { Colors } from "@/src/constants/colors";
import {
  MyPageHeader,
  ScrapRestaurantsListContainer,
} from "@/src/widgets/mypage";
import { StyleSheet } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

const HEADER_HEIGHT = 242;

export default function MyPageScreen() {
  const scrollY = useSharedValue(0);

  const headerAnimatedStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      scrollY.value,
      [0, HEADER_HEIGHT],
      [0, -HEADER_HEIGHT],
      Extrapolation.CLAMP,
    );

    const opacity = interpolate(
      scrollY.value,
      [0, HEADER_HEIGHT * 0.7],
      [1, 0],
      Extrapolation.CLAMP,
    );

    return {
      transform: [{ translateY }],
      opacity,
    };
  });

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Animated.View style={[styles.headerWrapper, headerAnimatedStyle]}>
        <MyPageHeader />
      </Animated.View>

      <ScrapRestaurantsListContainer
        scrollY={scrollY}
        headerHeight={HEADER_HEIGHT}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.bg_base,
  },
  headerWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
    backgroundColor: Colors.light.bg_base,
  },
});
