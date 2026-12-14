import { PALETTE, FONT } from "../constants/theme";

import { View as V, Text as T, FlatList, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Icon from "@expo/vector-icons/Feather";
import { search } from "../utils/engine";

import {
  blue,
  labels,
  titles,
  flex,
  row,
  pad,
  txt,
  mut,
} from "../constants/theme";
import { btn, heading } from "../components/Controls";
import { useGear } from "../context/GearContext";

import { ProductCard } from "./ProductCard";
export function Page({
  tab,
  children,
}: {
  tab: number;
  children: React.ReactNode;
}) {
  const {
    cat,
    sort,
    list,
    f,
    found,
    mouse,
    products,
    fav,
    change,
    money,
    saved,
    loading,
    reload,
  } = useGear();
  let items =
    tab === 4
      ? fav
      : tab === 2
        ? products
        : tab === 0 && found
          ? search(cat, "", 0, f)
          : [];
  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{ ...flex, backgroundColor: PALETTE.COLOR_07080A }}
    >
      <StatusBar barStyle="light-content" />
      <FlatList
        key={[tab, cat, found, list, sort].join("-")}
        data={items}
        onRefresh={tab === 2 ? reload : undefined}
        refreshing={tab === 2 && loading}
        initialNumToRender={3}
        windowSize={5}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={pad}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => <ProductCard p={item} />}
        ListHeaderComponent={
          <V style={{ gap: 14 }}>
            <V style={row}>
              <Icon name="layers" size={19} color={blue} />
              <T
                style={{
                  ...txt,
                  letterSpacing: 2,
                  fontSize: FONT.S12,
                  color: PALETTE.COLOR_65B8FF,
                }}
              >
                GEARPICK
              </T>
            </V>
            <T style={{ ...txt, fontWeight: "800", fontSize: FONT.S28 }}>
              {titles[tab]}
            </T>
            {tab === 0 && heading(1, "Ne almak istiyorsun?")}
            {tab !== 4 && (
              <V style={row}>
                {["mouse", "klavye", "mousepad"].map((x, i) =>
                  btn(
                    labels[x],
                    () => change(x),
                    cat === x,
                    { flex: 1, paddingHorizontal: 3 },
                    ["mouse-pointer", "command", "square"][i],
                  ),
                )}
              </V>
            )}
            {children}
            {((tab === 4 && !!saved) || tab === 2 || (tab === 0 && found)) && (
              <T style={mut}>
                {items.length
                  ? items.length +
                    " ürün" +
                    (tab === 4
                      ? "  ·  " + money(items.reduce((a, p) => a + p.price, 0))
                      : "")
                  : tab === 4
                    ? "Bu liste boş. Ürün kartlarından ekleme yapabilirsin."
                    : "Eşleşme yok. Aramayı veya tercihlerini değiştir."}
              </T>
            )}
          </V>
        }
        ListFooterComponent={
          <T style={{ ...mut, textAlign: "center", padding: 10 }}>
            Fiyat ve stok bilgileri anlık güncellenmez.
          </T>
        }
      />
    </SafeAreaView>
  );
}
