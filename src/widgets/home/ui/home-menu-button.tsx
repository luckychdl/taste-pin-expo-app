import { ThemedText } from "@/src/components/themed-text";
import { Colors } from "@/src/constants/colors";
import { useViewModeStore } from "@/src/stores/useViewModeStore";
import { List, Map } from "lucide-react";
import { Pressable, StyleSheet, View } from "react-native";
export default function HomeMenuButton() {
  const { viewMode, setViewMode } = useViewModeStore();
  const handleViewMode = (viewMode: "list" | "map") => {
    setViewMode(viewMode);
  };
  return (
    <View style={styles.container}>
      <Pressable
        style={[
          styles.menuButton,
          viewMode === "list" && styles.menuButtonActive,
        ]}
        onPress={() => handleViewMode("list")}
      >
        <List
          size={18}
          color={
            viewMode === "list"
              ? Colors.light.bg_surface
              : Colors.light.text_primary
          }
        />
        <ThemedText
          type="body2"
          lightColor={
            viewMode === "list"
              ? Colors.light.bg_surface
              : Colors.light.text_primary
          }
          darkColor={
            viewMode === "list"
              ? Colors.dark.bg_surface
              : Colors.dark.text_primary
          }
        >
          리스트
        </ThemedText>
      </Pressable>
      <Pressable
        style={[
          styles.menuButton,
          viewMode === "map" && styles.menuButtonActive,
        ]}
        onPress={() => handleViewMode("map")}
      >
        <Map
          size={18}
          color={
            viewMode === "map"
              ? Colors.light.bg_surface
              : Colors.light.text_primary
          }
        />
        <ThemedText
          type="body2"
          lightColor={
            viewMode === "map"
              ? Colors.light.bg_surface
              : Colors.light.text_primary
          }
          darkColor={
            viewMode === "map"
              ? Colors.dark.bg_surface
              : Colors.dark.text_primary
          }
        >
          지도
        </ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    padding: 10,
    gap: 10,
  },
  menuButton: {
    flex: 1,
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.light.bg_surface,
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: Colors.light.border_default,
  },
  menuButtonActive: {
    backgroundColor: Colors.light.brand_primary,
  },
});
