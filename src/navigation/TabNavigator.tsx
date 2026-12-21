import { PALETTE, FONT } from "../constants/theme";
import React from "react";
import { View as V, Text as T, Pressable as P } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Icon from "@expo/vector-icons/Feather";

import { white, tabs, icons, row, txt, center } from "../constants/theme";
import { FindScreen } from "../screens/FindScreen";
import { CompareScreen } from "../screens/CompareScreen";
import { ProductsScreen } from "../screens/ProductsScreen";
import { TierScreen } from "../screens/TierScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from "@react-navigation/bottom-tabs";
import type { TabParams } from "./types";
const Tab = createBottomTabNavigator<TabParams>();
function Bar({ state, navigation }: BottomTabBarProps) {
  const tab = state.index;
  return (
    <SafeAreaView edges={["bottom"]}>
      <V
        style={{
          ...row,
          marginHorizontal: 9,
          marginVertical: 6,
          gap: 0,
          padding: 4,
          backgroundColor: PALETTE.COLOR_28292E,
          borderRadius: 34,
        }}
      >
        {tabs.map((x, i) => (
          <P
            key={x}
            onPress={() => navigation.navigate(state.routes[i].name)}
            style={{
              ...center,
              flex: i === 1 ? 1.34 : 1,
              gap: 4,
              paddingVertical: 9,
              backgroundColor: i === tab ? PALETTE.COLOR_101B28 : "transparent",
              borderRadius: 29,
            }}
          >
            <Icon
              name={icons[i] as React.ComponentProps<typeof Icon>["name"]}
              color={i === tab ? PALETTE.COLOR_41A7FF : white}
              size={19}
            />
            <T
              numberOfLines={1}
              adjustsFontSizeToFit
              style={{
                ...txt,
                fontSize: FONT.S11,
                color: i === tab ? PALETTE.COLOR_41A7FF : white,
              }}
            >
              {x}
            </T>
          </P>
        ))}
      </V>
    </SafeAreaView>
  );
}
export function TabNavigator() {
  return (
    <Tab.Navigator
      id="Tabs"
      tabBar={(props) => <Bar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Bul" component={FindScreen} />
      <Tab.Screen name="Karşılaştır" component={CompareScreen} />
      <Tab.Screen name="Ürünler" component={ProductsScreen} />
      <Tab.Screen name="Tier" component={TierScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
