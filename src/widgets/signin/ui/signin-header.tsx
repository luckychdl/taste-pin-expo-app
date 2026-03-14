import { ThemedText } from "@/src/components/themed-text";
import { Colors } from "@/src/constants/colors";
import { StyleSheet, View } from "react-native";

export default function SignInHeader() {
  return (
    <View style={styles.container}>
      <ThemedText
        type="h1"
        lightColor={Colors.light.brand_primary}
        darkColor={Colors.dark.brand_primary}
        style={styles.title}
      >
        TastePin과 함께{"\n"}나만의 맛집을 찾아보세요
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
  },
  title: {
    textAlign: "center",
  },
});
