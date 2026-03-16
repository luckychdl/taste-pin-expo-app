import { StyleSheet, Text, type TextProps } from "react-native";

import { useThemeColor } from "@/src/hooks/use-theme-color";

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?:
    | "default"
    | "h1"
    | "h2"
    | "h3"
    | "body1"
    | "body2"
    | "body3"
    | "button"
    | "caption"
    | "defaultSemiBold";
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = "default",
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor(
    { light: lightColor, dark: darkColor },
    "text_primary",
  );
  console.log(color, "color");
  return (
    <Text
      style={[
        { fontFamily: "NanumSquare" },
        { color },
        type === "default" ? styles.default : undefined,
        type === "h1" ? styles.h1 : undefined,
        type === "h2" ? styles.h2 : undefined,
        type === "h3" ? styles.h3 : undefined,
        type === "body1" ? styles.body1 : undefined,
        type === "body2" ? styles.body2 : undefined,
        type === "button" ? styles.button : undefined,
        type === "caption" ? styles.caption : undefined,
        type === "defaultSemiBold" ? styles.defaultSemiBold : undefined,
        { includeFontPadding: false },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 15,
    lineHeight: 24,
    fontFamily: "NanumSquare",
  },
  defaultSemiBold: {
    fontSize: 15,
    lineHeight: 24,
    fontWeight: "600",
    fontFamily: "NanumSquareEB",
  },
  h1: {
    fontSize: 28,
    lineHeight: 28 * 1.4,
    fontWeight: "700",
    fontFamily: "NanumSquareEB",
  },
  h2: {
    fontSize: 22,
    lineHeight: 22 * 1.4,
    fontWeight: "700",
    fontFamily: "NanumSquareEB",
  },
  h3: {
    fontSize: 18,
    lineHeight: 18 * 1.4,
    fontWeight: "600",
    fontFamily: "NanumSquareEB",
  },
  body1: {
    fontSize: 16,
    lineHeight: 16 * 1.6,
    fontWeight: "500",
    fontFamily: "NanumSquareB",
  },
  body2: {
    fontSize: 14,
    lineHeight: 14 * 1.6,
    fontWeight: "500",
    fontFamily: "NanumSquareB",
  },
  body3: {
    fontSize: 13,
    lineHeight: 13 * 1.6,
    fontWeight: "400",
    fontFamily: "NanumSquare",
  },
  button: {
    fontSize: 15,
    lineHeight: 15 * 1,
    fontWeight: "600",
    fontFamily: "NanumSquareB",
  },
  caption: {
    fontSize: 12,
    lineHeight: 12 * 1.3,
    fontWeight: "400",
    fontFamily: "NanumSquare",
  },
});
