import { ThemedText } from "@/src/components/themed-text";
import { Colors } from "@/src/constants/colors";
import { MapPin } from "lucide-react";
import { StyleSheet, View } from "react-native";
import CategoryList from "../../common/ui/category-list";
export default function HomeHeader() {
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <MapPin size={24} color={Colors.light.brand_primary} />
        <View>
          <ThemedText
            type="h3"
            lightColor={Colors.light.text_primary}
            darkColor={Colors.dark.text_primary}
          >
            주변 맛집 추천
          </ThemedText>
          <ThemedText
            type="body2"
            lightColor={Colors.light.text_secondary}
            darkColor={Colors.dark.text_secondary}
          >
            강남구
          </ThemedText>
        </View>
      </View>
      <CategoryList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
    padding: 20,
    backgroundColor: Colors.light.bg_surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border_default,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
});
