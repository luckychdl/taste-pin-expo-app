import { HapticTab } from "@/src/components/haptic-tab";
import { Colors } from "@/src/constants/colors";
import { Tabs } from "expo-router";
import { Home, Search, User } from "lucide-react";
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        // ✅ 라벨 강제 표시
        tabBarShowLabel: true,
        tabBarLabelPosition: "below-icon",

        tabBarActiveTintColor: Colors.light.brand_primary,
        tabBarInactiveTintColor: Colors.light.text_primary,

        // ✅ 커스텀 버튼
        tabBarButton: (props) => <HapticTab {...props} />,

        tabBarStyle: {
          width: "100%",
          height: 80,
          justifyContent: "space-between",
          alignItems: "center",
          flexDirection: "row",
          backgroundColor: Colors.light.bg_base,
        },

        tabBarLabelStyle: {
          fontSize: 15,
          fontWeight: "600", // ✅ "semibold" 금지
          marginTop: 7,
          height: 20,
          fontFamily: "PretendardSemiBold",
          width: "100%",
          // color 넣지 말고 tintColor 쓰는게 더 안정적
        },

        // 아이콘이 큰 경우 라벨이 밀릴 수 있어서 안전빵
        tabBarItemStyle: {
          paddingVertical: 16,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "홈",
          headerShown: false,
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "검색",
          headerShown: false,
          tabBarIcon: ({ color, size }) => <Search color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="mypage"
        options={{
          title: "마이페이지",
          headerShown: false,
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
