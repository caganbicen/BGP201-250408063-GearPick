import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { RootStack } from "./types";
import { TabNavigator } from "./TabNavigator";
import { DetailScreen } from "../screens/DetailScreen";

const Stack = createNativeStackNavigator<RootStack>();
export function AppNavigator() {
  return (
    <NavigationContainer theme={DarkTheme}>
      <Stack.Navigator id="Root">
        <Stack.Screen
          name="Main"
          component={TabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ title: "Ürün detayları", headerBackTitle: "Geri" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
