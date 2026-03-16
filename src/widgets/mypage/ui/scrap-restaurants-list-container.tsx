import { ThemedText } from "@/src/components/themed-text";
import { Colors } from "@/src/constants/colors";
import { MapPin } from "lucide-react";
import { StyleSheet, View } from "react-native";
import Animated, {
  SharedValue,
  useAnimatedScrollHandler,
} from "react-native-reanimated";

import { ScrapRestaurantsItem } from "@/src/widgets/mypage";
import { ListCategoryHeader } from "../../common";

type Props = {
  scrollY: SharedValue<number>;
  headerHeight: number;
};

export default function ScrapRestaurantsListContainer({
  scrollY,
  headerHeight,
}: Props) {
  const data = [
    { id: 1, name: "HomeListContainer" },
    { id: 2, name: "HomeListContainer" },
    { id: 3, name: "HomeListContainer" },
    { id: 4, name: "HomeListContainer" },
    { id: 5, name: "HomeListContainer" },
  ];

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const ListHeaderComponent = () => {
    return (
      <View style={styles.listHeaderContainer}>
        <ListCategoryHeader count={null} />
      </View>
    );
  };

  const ListEmptyComponent = () => {
    return (
      <View style={styles.emptyContainer}>
        <MapPin size={40} color={Colors.light.brand_gray} />
        <View style={styles.emptyTextContainer}>
          <ThemedText
            type="body1"
            lightColor={Colors.light.text_secondary}
            darkColor={Colors.dark.text_secondary}
          >
            저장한 맛집이 없습니다.
          </ThemedText>
          <ThemedText
            type="body2"
            lightColor={Colors.light.text_secondary}
            darkColor={Colors.dark.text_secondary}
          >
            마음에 드는 맛집을 저장해보세요
          </ThemedText>
        </View>
      </View>
    );
  };

  return (
    <Animated.FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={() => (
        <View style={styles.itemWrapper}>
          <ScrapRestaurantsItem />
        </View>
      )}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={ListEmptyComponent}
      stickyHeaderIndices={[0]}
      onScroll={scrollHandler}
      scrollEventThrottle={16}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.container, { paddingTop: headerHeight }]}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 24,
    backgroundColor: Colors.light.bg_base,
  },
  listHeaderContainer: {
    backgroundColor: Colors.light.bg_surface,
    zIndex: 10,
    marginBottom: 16,
  },
  itemWrapper: {
    paddingHorizontal: 20,
  },
  separator: {
    height: 16,
  },
  emptyContainer: {
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    gap: 10,
  },
  emptyTextContainer: {
    gap: 4,
    alignItems: "center",
  },
});
