import type { NavigatorScreenParams } from "@react-navigation/native";
export type RootStack = {
  Main: NavigatorScreenParams<TabParams> | undefined;
  Detail: { id: string };
};
export type TabParams = {
  Bul: undefined;
  Karşılaştır: undefined;
  Ürünler: undefined;
  Tier: undefined;
  Profil: undefined;
};
