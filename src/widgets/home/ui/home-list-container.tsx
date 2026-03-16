import { ThemedText } from "@/src/components/themed-text";
import { Colors } from "@/src/constants/colors";
import { FlatList, StyleSheet, View } from "react-native";
import RestaurantsItem from "./restaurants-item";

export default function HomeListContainer() {
  const data = [
    { id: 1, name: "HomeListContainer" },
    { id: 2, name: "HomeListContainer" },
    { id: 3, name: "HomeListContainer" },
    { id: 4, name: "HomeListContainer" },
    { id: 5, name: "HomeListContainer" },
  ];
  const ListHeaderComponent = () => {
    return (
      <View>
        <ThemedText
          type="body3"
          lightColor={Colors.light.text_primary}
          darkColor={Colors.dark.text_primary}
        >
          10개의 맛집을 찾았습니다.
        </ThemedText>
      </View>
    );
  };
  return (
    <FlatList
      data={data}
      renderItem={({ item }) => <RestaurantsItem />}
      ListHeaderComponent={ListHeaderComponent}
      contentContainerStyle={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 16,
    backgroundColor: Colors.light.bg_base,
  },
});
