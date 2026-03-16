import { CATEGORY_LIST } from "@/src/features/home";
import { CategoryListItem } from "@/src/widgets/common";
import { ScrollView, StyleSheet } from "react-native";

export default function CategoryList() {
  const categoryList = CATEGORY_LIST.map((c) => (
    <CategoryListItem key={c.id} c={c} />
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
});
