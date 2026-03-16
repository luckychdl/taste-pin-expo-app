import { ThemedText } from "@/src/components/themed-text";
import { Colors } from "@/src/constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import { User } from "lucide-react";
import { Pressable, StyleSheet, View } from "react-native";

export default function MyPageHeader() {
  return (
    <View style={styles.container}>
      <ThemedText
        type="h2"
        lightColor={Colors.light.text_primary}
        darkColor={Colors.dark.text_primary}
      >
        마이페이지
      </ThemedText>
      <LinearGradient
        colors={["#3B82F6", "#A855F7"]} // blue-500 → purple-500
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }} // to-r
        style={styles.gradient}
      >
        <View style={styles.userInfoContainer}>
          <User size={40} color={Colors.light.bg_base} />
          <ThemedText
            type="body1"
            lightColor={Colors.light.bg_base}
            darkColor={Colors.dark.bg_base}
          >
            로그인이 필요합니다
          </ThemedText>
          <Pressable style={styles.loginButton}>
            <ThemedText
              type="button"
              lightColor={Colors.light.brand_primary}
              darkColor={Colors.dark.brand_primary}
            >
              로그인하기
            </ThemedText>
          </Pressable>
        </View>
      </LinearGradient>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    gap: 12,
    backgroundColor: Colors.light.bg_surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border_default,
    padding: 20,
  },
  gradient: {
    padding: 16,
    borderRadius: 12,
  },
  userInfoContainer: {
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  loginButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: Colors.light.bg_base,
  },
});
