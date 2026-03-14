import { Image } from "expo-image";
import { Pressable, StyleSheet } from "react-native";

export default function GoogleLogin() {
  return (
    <Pressable style={styles.container}>
      <Image
        source={require("@/assets/signin/google.png")}
        style={styles.image}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 60,
    height: 60,
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
