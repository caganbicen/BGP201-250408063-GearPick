import { View as V, Text as T, Pressable as P } from "react-native";

import type { Product } from "../types";
import {
  dark,
  soft,
  flex,
  row,
  txt,
  mut,
  center,
  criteria,
} from "../constants/theme";
import { join, btn, Pic, tags, buy, detail } from "../components/Controls";
import { useGear } from "../context/GearContext";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStack } from "../navigation/types";
import { Page } from "../components/Page";

export function CompareScreen() {
  const { cat, show, filter, mouse, kb, both, setPair, keyOf, money } =
    useGear();
  const navigation = useNavigation<NativeStackNavigationProp<RootStack>>();
  function compare() {
    let rows = [
      ["Genel puan", (p: Product) => (p.score ? p.score + "/10" : "—")],
      ["Tier", (p: Product) => p.tier],
      ["Fiyat", (p: Product) => money(p.price)],
      [mouse ? "Tutuş" : kb ? "Boyut" : "Yüzey", (p: Product) => join(tags(p))],
      ...(mouse
        ? [
            ["El boyu", (p: Product) => join(p.hand)],
            ["Ölçüler", (p: Product) => p.dim?.join(" × ") + " mm"],
          ]
        : []),
      ...criteria[cat].map((x, i) => [
        x,
        (p: Product) =>
          [detail(p, i), p.r[i] != null ? p.r[i] + "/10" : ""]
            .filter(Boolean)
            .join("\n"),
      ]),
    ] as [string, (p: Product) => string][];
    return (
      <V style={{ gap: 12 }}>
        <V style={row}>
          {both.map((p, i) => (
            <V key={i} style={{ ...flex, gap: 9 }}>
              {btn(
                p?.name || "Ürün seç",
                () => show(i),
                !p,
                { borderRadius: 13 },
                "chevron-down",
                i,
              )}
              {p && (
                <>
                  <P
                    style={center}
                    onPress={() => navigation.navigate("Detail", { id: p.id })}
                  >
                    <Pic p={p} k={keyOf(p)} />
                  </P>
                  {buy(p)}
                  {btn("Kaldır", () => setPair(i, null))}
                </>
              )}
            </V>
          ))}
        </V>
        {both.some(Boolean) ? (
          <V style={{ borderRadius: 16, overflow: "hidden" }}>
            {rows.map(([x, get], i) => (
              <V
                key={i}
                style={{
                  padding: 11,
                  backgroundColor: i % 2 ? soft : dark,
                  gap: 6,
                }}
              >
                <T style={mut}>{x}</T>
                <V style={row}>
                  {both.map((p, j) => (
                    <T key={j} style={[txt, flex]}>
                      {(p && get(p)) || "—"}
                    </T>
                  ))}
                </V>
              </V>
            ))}
          </V>
        ) : (
          <T style={mut}>
            Yan yana incelemek için aynı kategoriden iki ürün seç.
          </T>
        )}
      </V>
    );
  }

  return <Page tab={1}>{compare()}</Page>;
}
