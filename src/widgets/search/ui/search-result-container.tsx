import { ThemedText } from "@/src/components/themed-text";
import { Colors } from "@/src/constants/colors";
import { Search as SearchIcon } from "lucide-react";
import { StyleSheet, View } from "react-native";
import Animated, {
  SharedValue,
  useAnimatedScrollHandler,
} from "react-native-reanimated";
import { ListCategoryHeader } from "../../common";
import { RestaurantsItem } from "../../home";
export default function SearchResultContainer({
  scrollY,
  headerHeight,
}: {
  scrollY: SharedValue<number>;
  headerHeight: number;
}) {
  const data = [
    { id: 1, name: "SearchResultContainer" },
    { id: 2, name: "SearchResultContainer" },
    { id: 3, name: "SearchResultContainer" },
    { id: 4, name: "SearchResultContainer" },
    { id: 5, name: "SearchResultContainer" },
  ];
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });
  const ListHeaderComponent = () => {
    return (
      <View style={styles.listHeaderContainer}>
        <ListCategoryHeader count={10} />
      </View>
    );
  };
  const ListEmptyComponent = () => {
    return (
      <View style={styles.emptyContainer}>
        <SearchIcon size={40} color={Colors.light.brand_gray} />
        <View style={styles.emptyTextContainer}>
          <ThemedText
            type="body1"
            lightColor={Colors.light.text_secondary}
            darkColor={Colors.dark.text_secondary}
          >
            검색 결과가 없습니다.
          </ThemedText>
          <ThemedText
            type="body2"
            lightColor={Colors.light.text_secondary}
            darkColor={Colors.dark.text_secondary}
          >
            다른 키워드로 검색해보세요
          </ThemedText>
        </View>
      </View>
    );
  };
  return (
    <Animated.FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.itemContainer}>
          <RestaurantsItem />
        </View>
      )}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      stickyHeaderIndices={[0]}
      onScroll={scrollHandler}
      scrollEventThrottle={16}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={ListEmptyComponent}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.container, { paddingTop: headerHeight }]}
    />
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.light.bg_base,
    paddingBottom: 24,
  },
  itemContainer: {
    paddingHorizontal: 20,
    // paddingVertical: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 40,
    gap: 10,
  },
  emptyTextContainer: {
    gap: 4,
    alignItems: "center",
  },
  listHeaderContainer: {
    backgroundColor: Colors.light.bg_surface,
    zIndex: 10,
    marginBottom: 16,
  },
  separator: {
    height: 16,
  },
});
