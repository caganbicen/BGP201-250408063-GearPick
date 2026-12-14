import { PALETTE, FONT } from "../constants/theme";

import { View as V, Text as T, Pressable as P, Alert } from "react-native";

import Icon from "@expo/vector-icons/Feather";
import { base } from "../utils/engine";
import type { Product } from "../types";
import {
  blue,
  soft,
  tiers,
  labels,
  flex,
  row,
  wrap,
  box,
  txt,
  mut,
  criteria,
} from "../constants/theme";
import {
  join,
  toggle,
  btn,
  Pic,
  dots,
  bar,
  tags,
  buy,
  detail,
} from "../components/Controls";
import { useGear } from "../context/GearContext";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStack } from "../navigation/types";
import { Editor } from "./Account";
export function ProductCard({
  p,
  full = false,
}: {
  p: Product;
  full?: boolean;
}) {
  const {
    cat,
    show,
    pairs,
    chosen,
    pick,
    expanded,
    expand,
    setPair,
    change,
    keyOf,
    money,
    saved,
    mark,
    admin,
  } = useGear();
  const navigation = useNavigation<NativeStackNavigationProp<RootStack>>();
  let k = keyOf(p),
    a = pairs[p.cat] || [null, null],
    idx = a.indexOf(p),
    open = full || expanded.includes(p.id);
  return (
    <V style={box}>
      <V style={row}>
        <T style={[mut, flex]}>{labels[p.cat]}</T>
        {p.tier && (
          <T
            style={{
              ...txt,
              color: "black",
              paddingHorizontal: 11,
              paddingVertical: 6,
              borderRadius: 10,
              backgroundColor: tiers[p.tier],
            }}
          >
            {p.tier}
          </T>
        )}
      </V>
      <V style={row}>
        <Pic p={p} k={k} />
        <V style={flex}>
          <T style={{ ...txt, fontSize: FONT.S18 }}>{p.name}</T>
          <T style={mut}>
            {p.brand} · {p.cnames?.[k] || base(k)}
          </T>
        </V>
      </V>
      {dots(Object.keys(p.imgs), [k], (v) => pick({ ...chosen, [p.id]: v }))}
      <V style={row}>
        <T style={[txt, flex]}>{money(p.price)}</T>
        <T style={txt}>{p.score ? p.score + "/10" : "Puansız"}</T>
        <T
          style={{
            ...mut,
            color: p.out ? PALETTE.COLOR_FF7167 : PALETTE.COLOR_61DBA1,
          }}
        >
          {p.out ? "Stokta yok" : "Stokta"}
        </T>
      </V>
      {bar(p.score)}
      <V style={wrap}>
        {tags(p).map((x) => (
          <T
            key={x}
            style={{
              ...mut,
              backgroundColor: soft,
              borderRadius: 12,
              paddingHorizontal: 10,
            }}
          >
            {labels[x] || x}
          </T>
        ))}
      </V>
      {buy(p)}
      {admin && open && <Editor key={p.id} p={p} />}
      {btn(
        idx >= 0 ? "Karşılaştırmayı aç" : "Karşılaştırmaya ekle",
        () => {
          if (idx < 0 && a.includes(null)) setPair(a.indexOf(null), p, p.cat);
          else if (idx < 0) {
            Alert.alert("İki ürün seçili", "Hangisini değiştirmek istersin?", [
              ...a.map((x, i) => ({
                text: x.name,
                onPress: () => setPair(i, p, p.cat),
              })),
              { text: "Vazgeç" },
            ]);
            return;
          }
          show(null);
          if (cat !== p.cat) change(p.cat);
          navigation.navigate("Main", { screen: "Karşılaştır" });
        },
        false,
        {},
        "columns",
      )}
      <V style={row}>
        {["İstiyorum", "Elimde var"].map((s, i) =>
          btn(
            s,
            () => mark(p, i, k),
            false,
            {
              flex: 1,
              backgroundColor:
                saved?.[p.id]?.l === i
                  ? i
                    ? PALETTE.COLOR_167654
                    : PALETTE.COLOR_BA3868
                  : soft,
            },
            i ? "check" : "heart",
          ),
        )}
      </V>
      {!full && (
        <P
          onPress={() => expand(toggle(expanded, p.id))}
          style={{
            ...row,
            paddingTop: 14,
            borderTopWidth: 1,
            borderColor: soft,
          }}
        >
          <T style={{ ...txt, flex: 1, color: PALETTE.COLOR_45ABFF }}>
            {open ? "Detayları gizle" : "Detayları göster"}
          </T>
          <Icon
            name={open ? "chevron-up" : "chevron-down"}
            size={18}
            color={blue}
          />
        </P>
      )}
      {open && (
        <>
          {p.hand && (
            <T style={mut}>
              {join(p.hand)} · {p.dim?.join(" × ")} mm
            </T>
          )}
          {criteria[p.cat].map((x, i) => (
            <V key={x} style={row}>
              <V style={flex}>
                <T style={txt}>{x}</T>
                {!!detail(p, i) && <T style={mut}>{detail(p, i)}</T>}
              </V>
              <V style={{ width: "25%" }}>{bar(p.r[i])}</V>
              <T style={{ ...txt, width: 59, textAlign: "right" }}>
                {p.r[i] != null ? p.r[i] + "/10" : "—"}
              </T>
            </V>
          ))}
        </>
      )}
    </V>
  );
}
