import { ThemedText } from "@/src/components/themed-text";
import { Colors } from "@/src/constants/colors";
import { Search as SearchIcon, X } from "lucide-react";
import { useState } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

export default function SearchHeader() {
  const [searchQuery, setSearchQuery] = useState("");
  const handleSearch = (text: string) => {
    setSearchQuery(text);
  };
  const handleSubmit = () => {
    setSearchQuery("");
  };
  const handleClear = () => {
    setSearchQuery("");
  };
  console.log(searchQuery, "searchQuery");
  return (
    <View style={styles.container}>
      <ThemedText
        type="h2"
        lightColor={Colors.light.text_primary}
        darkColor={Colors.dark.text_primary}
      >
        맛집 검색
      </ThemedText>
      <View style={styles.searchContainer}>
        <SearchIcon size={20} color={Colors.light.text_secondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="강남 맛집, 홍대 카페 등을 검색하세요"
          placeholderTextColor={Colors.light.text_secondary}
          value={searchQuery}
          onChangeText={handleSearch}
          onSubmitEditing={handleSubmit}
          numberOfLines={1}
          multiline={false}
          underlineColorAndroid="transparent"
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={handleClear}>
            <X size={20} color={Colors.light.text_secondary} />
          </Pressable>
        )}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: Colors.light.bg_surface,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border_default,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.light.border_default,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  searchInput: {
    paddingVertical: 12,
    flex: 1,
    fontSize: 14,
    fontFamily: "NanumSquare",
    color: Colors.light.text_secondary,
    borderWidth: 0,
  },
});
