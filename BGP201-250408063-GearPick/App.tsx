import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "./src/context/GearContext";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { Picker } from "./src/components/Picker";
export default function App() {
  return (
    <SafeAreaProvider>
      <Provider>
        <AppNavigator />
        <Picker />
      </Provider>
    </SafeAreaProvider>
  );
}
