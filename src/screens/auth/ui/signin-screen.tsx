import { Colors } from "@/src/constants/colors";
import {
  AppleLogin,
  GoogleLogin,
  NaverLogin,
  SignInHeader,
} from "@/src/widgets/signin";

import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignInScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <SignInHeader />
      <Image
        source={require("@/assets/logo/logo.png")}
        style={styles.logo}
        contentFit="contain"
      />
      <View style={styles.buttonContainer}>
        <GoogleLogin />
        <AppleLogin />
        <NaverLogin />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.bg_base,
  },
  logo: {
    width: "100%",
    aspectRatio: 1,
    marginTop: 40,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    marginTop: 40,
    flexDirection: "row",
    justifyContent: "center",
    gap: 30,
  },
});
