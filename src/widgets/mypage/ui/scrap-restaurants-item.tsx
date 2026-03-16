import { ThemedText } from "@/src/components/themed-text";
import { Colors } from "@/src/constants/colors";
import { ImageBackground } from "expo-image";
import { MapPin, Star, Trash2 } from "lucide-react";
import { Pressable, StyleSheet, View } from "react-native";

export default function ScrapRestaurantsItem() {
  return (
    <Pressable style={styles.container}>
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1629642621587-9947ce328799?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb3JlYW4lMjByZXN0YXVyYW50JTIwZm9vZHxlbnwxfHx8fDE3NzM0OTc5Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
        }}
        style={styles.imageContainer}
        contentFit="cover"
      >
        <View style={styles.categoryContainer}>
          <ThemedText
            type="body3"
            lightColor={Colors.light.bg_surface}
            darkColor={Colors.dark.bg_surface}
          >
            일식
          </ThemedText>
        </View>
      </ImageBackground>
      <View style={styles.contentContainer}>
        <ThemedText
          type="body1"
          lightColor={Colors.light.text_primary}
          darkColor={Colors.dark.text_primary}
        >
          스시마루
        </ThemedText>

        <View style={styles.ratingContainer}>
          <View style={styles.ratingItem}>
            <Star
              size={16}
              color={Colors.light.yellow}
              fill={Colors.light.yellow}
            />
            <ThemedText
              type="body3"
              lightColor={Colors.light.text_primary}
              darkColor={Colors.dark.text_primary}
            >
              4.5
            </ThemedText>
            <ThemedText
              type="body3"
              lightColor={Colors.light.text_primary}
              darkColor={Colors.dark.text_primary}
            >
              (218)
            </ThemedText>
          </View>
          <View style={styles.ratingItem}>
            <MapPin size={16} color={Colors.light.text_secondary} />
            <ThemedText>1.2km</ThemedText>
          </View>
        </View>
        <View style={styles.contentItemContainer}>
          <MapPin size={16} color={Colors.light.text_secondary} />
          <ThemedText>서울특별시 강남구 역삼로 456</ThemedText>
        </View>

        <Pressable style={styles.deleteButton}>
          <Trash2 size={16} color={Colors.light.text_red} />
          <ThemedText
            type="button"
            lightColor={Colors.light.text_red}
            darkColor={Colors.dark.text_red}
          >
            삭제
          </ThemedText>
        </Pressable>
      </View>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    boxShadow: " 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    flex: 1,
    // minHeight: 300,
  },
  imageContainer: {
    flex: 0.5,
    minHeight: 150,
    padding: 12,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    overflow: "hidden",
  },

  categoryContainer: {
    backgroundColor: Colors.light.brand_primary,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: "flex-start",
  },

  contentContainer: {
    flex: 0.5,
    padding: 12,
    gap: 6,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  ratingItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  contentItemContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  deleteButton: {
    width: "100%",
    backgroundColor: Colors.light.button_red,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
});
