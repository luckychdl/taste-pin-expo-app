import { ThemedText } from "@/src/components/themed-text";
import { Colors } from "@/src/constants/colors";
import { CATEGORY_LIST } from "@/src/features/home";
import { useCategoryStore } from "@/src/stores/useCategoryStore";
import { Pressable, ScrollView, StyleSheet } from "react-native";

export default function CategoryList() {
  const { category, setCategory } = useCategoryStore();
  const handleCategory = (id: number) => {
    setCategory(id);
  };
  const categoryList = CATEGORY_LIST.map((c) => (
    <Pressable
      style={[
        styles.categoryItem,
        category == c.id && styles.categoryItemActive,
      ]}
      key={c.id}
      onPress={() => handleCategory(c.id)}
    >
      <ThemedText
        type="body2"
        lightColor={
          category == c.id
            ? Colors.light.bg_surface
            : Colors.light.text_secondary
        }
        darkColor={
          category == c.id ? Colors.dark.bg_surface : Colors.dark.text_secondary
        }
        style={styles.categoryItemText}
      >
        {c.name}
      </ThemedText>
    </Pressable>
  ));
  return (
    <ScrollView
      horizontal
      contentContainerStyle={styles.container}
      showsHorizontalScrollIndicator={false}
    >
      {categoryList}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 12,
  },
  categoryItem: {
    backgroundColor: Colors.light.brand_gray,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  categoryItemActive: {
    backgroundColor: Colors.light.brand_primary,
  },
  categoryItemText: {
    width: "100%",
    textAlign: "center",
  },
});
