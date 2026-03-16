import { ThemedText } from "@/src/components/themed-text";
import { Colors } from "@/src/constants/colors";
import { CategoryList } from "@/src/widgets/common";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
export default function ListCategoryHeader({
  count,
}: {
  count: number | null;
}) {
  const [viewMode, setViewMode] = useState<"list" | "map">("list");

  return (
    <View style={styles.listHeaderContainer}>
      <View style={styles.listHeaderButtonContainer}>
        <ThemedText
          type="body1"
          lightColor={Colors.light.text_primary}
          darkColor={Colors.dark.text_primary}
        >
          저장한 맛집 (0)
        </ThemedText>
        <View style={styles.buttonContainer}>
          <Pressable
            onPress={() => setViewMode("list")}
            style={[
              styles.listButton,
              viewMode === "list" && styles.listButtonActive,
            ]}
          >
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
            onPress={() => setViewMode("map")}
            style={[
              styles.listButton,
              viewMode === "map" && styles.listButtonActive,
            ]}
          >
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
      </View>
      <CategoryList />
      {count !== null && (
        <ThemedText
          type="body2"
          lightColor={Colors.light.text_secondary}
          darkColor={Colors.dark.text_secondary}
        >
          10개의 맛집을 찾았습니다.
        </ThemedText>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  listHeaderContainer: {
    backgroundColor: Colors.light.bg_surface,
    gap: 14,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border_default,
  },

  listHeaderButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 10,
  },
  listButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: Colors.light.bg_gray,
  },
  listButtonActive: {
    backgroundColor: Colors.light.brand_primary,
  },
});
