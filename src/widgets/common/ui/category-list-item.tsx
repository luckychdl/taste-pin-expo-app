import { ThemedText } from "@/src/components/themed-text";
import { Colors } from "@/src/constants/colors";
import { useCategoryStore } from "@/src/stores/useCategoryStore";
import { Pressable, StyleSheet } from "react-native";

export default function CategoryListItem({
  c,
}: {
  c: { id: number; name: string };
}) {
  const { category, setCategory } = useCategoryStore();
  const handleCategory = (id: number) => {
    if (!id) return;
    setCategory(id);
  };
  return (
    <Pressable
      style={[
        styles.categoryItem,
        category == c.id && styles.categoryItemActive,
      ]}
      key={c.id}
      onPress={() => handleCategory?.(c.id)}
    >
      <ThemedText
        type="body3"
        lightColor={
          category === c.id
            ? Colors.light.bg_surface
            : Colors.light.text_secondary
        }
        darkColor={
          category === c.id
            ? Colors.dark.bg_surface
            : Colors.dark.text_secondary
        }
        style={styles.categoryItemText}
      >
        {c.name}
      </ThemedText>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  categoryItem: {
    backgroundColor: Colors.light.bg_gray,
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
