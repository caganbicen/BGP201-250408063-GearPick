import { ScrollView } from "react-native";

import { data } from "../utils/engine";

import { pad } from "../constants/theme";

import type { RootStack } from "../navigation/types";
import { ProductCard } from "../components/ProductCard";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
export function DetailScreen({
  route,
}: NativeStackScreenProps<RootStack, "Detail">) {
  const p = data.find((x) => x.id === route.params.id);
  return (
    <ScrollView contentContainerStyle={pad}>
      {p && <ProductCard p={p} full />}
    </ScrollView>
  );
}
