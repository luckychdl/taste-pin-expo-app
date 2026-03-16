import { Colors } from "@/src/constants/colors";
import { useViewModeStore } from "@/src/stores/useViewModeStore";
import {
  HomeHeader,
  HomeListContainer,
  HomeMenuButton,
} from "@/src/widgets/home";

import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const { viewMode } = useViewModeStore();
  return (
    <SafeAreaView style={styles.container}>
      <HomeHeader />
      <HomeMenuButton />
      {viewMode === "list" && <HomeListContainer />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.bg_base,
  },
});
