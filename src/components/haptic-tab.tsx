// components/haptic-tab.tsx
import * as Haptics from "expo-haptics";
import React from "react";
import {
  Platform,
  Pressable,
  PressableProps,
  StyleProp,
  ViewStyle,
} from "react-native";

type Props = Omit<PressableProps, "style"> & {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function HapticTab({ children, onPress, style, ...rest }: Props) {
  return (
    <Pressable
      {...rest}
      style={style}
      onPress={async (e) => {
        // ✅ 웹이면 햅틱 없음
        if (Platform.OS !== "web") {
          try {
            // await Haptics.selectionAsync(); // 가장 보편적인 탭 햅틱
            // 더 강하게 원하면:
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          } catch {}
        }

        // ✅ 반드시 원래 onPress도 호출해야 탭 이동이 정상 동작
        onPress?.(e);
      }}
    >
      {children}
    </Pressable>
  );
}
