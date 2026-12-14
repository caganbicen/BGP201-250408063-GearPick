import { PALETTE, FONT } from "../constants/theme";
import { useState as state } from "react";
import {
  View as V,
  Text as T,
  Pressable as P,
  Image,
  TextInput,
  Keyboard,
  Linking,
  Alert,
} from "react-native";

import Icon from "@expo/vector-icons/Feather";
import { base, variant, material } from "../utils/engine";
import type { Product } from "../types";
import {
  blue,
  gray,
  dark,
  soft,
  white,
  url,
  colors,
  labels,
  flex,
  row,
  wrap,
  txt,
  center,
  criteria,
} from "../constants/theme";
const money = (n: number) => n.toLocaleString("tr-TR") + " ₺",
  join = (a: string[]) => a?.map((k) => labels[k] || k).join(", "),
  toggle = (a: string[], k: string) =>
    a.includes(k) ? a.filter((x) => x !== k) : [...a, k];
function btn(
  title: string,
  go: () => void,
  active = false,
  style = {},
  icon: string = null,
  key: string | number = title,
) {
  return (
    <P
      key={key}
      onPress={go}
      style={({ pressed }) => [
        {
          ...row,
          ...center,
          backgroundColor: active ? blue : soft,
          padding: 11,
          borderRadius: 24,
          opacity: pressed ? 0.65 : 1,
        },
        style,
      ]}
    >
      {icon && (
        <Icon
          name={icon as React.ComponentProps<typeof Icon>["name"]}
          size={16}
          color="white"
        />
      )}
      <T
        style={{
          ...txt,
          fontSize: FONT.S13,
          flexShrink: 1,
          textAlign: "center",
        }}
      >
        {title}
      </T>
    </P>
  );
}
function Pic({ p, k = null, n = 70 }: { p: Product; k?: string; n?: number }) {
  let [bad, set] = state(""),
    src = p.imgs[k || variant(p)],
    uri = src.startsWith("https://") ? src : url + src;
  return (
    <V
      style={{
        ...center,
        width: n,
        height: n,
        backgroundColor: "white",
        borderRadius: 13,
        overflow: "hidden",
      }}
    >
      {bad === uri ? (
        <Icon name="image" size={23} color={gray} />
      ) : (
        <Image
          source={{ uri }}
          resizeMode="contain"
          style={{ width: "94%", height: "94%" }}
          onError={() => set(uri)}
        />
      )}
    </V>
  );
}
function dots(keys: string[], selected: string[], go: (k: string) => void) {
  return (
    <V style={wrap}>
      {keys.map((k) => (
        <P
          key={k}
          accessibilityLabel={k}
          onPress={() => go(k)}
          style={{
            ...center,
            width: 34,
            height: 34,
            borderWidth: 2,
            borderColor: selected.includes(k) ? blue : "transparent",
            borderRadius: 19,
          }}
        >
          <V
            style={{
              ...center,
              width: 26,
              height: 26,
              borderRadius: 14,
              backgroundColor: colors[base(k)] || gray,
              borderWidth: 1,
              borderColor: PALETTE.COLOR_FFFFFF30,
            }}
          >
            <T
              style={{ ...txt, textShadowColor: "black", textShadowRadius: 3 }}
            >
              {selected.includes(k) ? "✓" : k === "diger" ? "✦" : ""}
            </T>
          </V>
        </P>
      ))}
    </V>
  );
}
function bar(n: number) {
  return (
    <V
      style={{
        height: 6,
        backgroundColor: PALETTE.COLOR_414349,
        borderRadius: 8,
        overflow: "hidden",
      }}
    >
      <V
        style={{
          width: (n * 10 + "%") as `${number}%`,
          height: 6,
          backgroundColor: blue,
        }}
      />
    </V>
  );
}
function tags(p: Product) {
  return (
    p.grip ||
    [p.size, ...[p.surface].flat(), p.cat === "mousepad" && material(p)].filter(
      Boolean,
    )
  );
}
function buy(p: Product) {
  return btn(
    "Ürüne git",
    () => Linking.openURL(p.url).catch(() => Alert.alert("Bağlantı açılamadı")),
    true,
    {},
    "arrow-up-right",
  );
}
function detail(p: Product, i: number) {
  return p.s[criteria[p.cat][i]] || "";
}
function heading(n: number, s: string) {
  return (
    <V style={{ ...row, marginTop: 6 }}>
      <T
        style={{
          ...txt,
          color: PALETTE.COLOR_55AFFF,
          backgroundColor: PALETTE.COLOR_123251,
          padding: 5,
          width: 27,
          textAlign: "center",
          borderRadius: 14,
        }}
      >
        {n}
      </T>
      <T style={[txt, flex]}>{s}</T>
    </V>
  );
}
function input(
  v: string,
  set: (v: string) => void,
  catalog = false,
  setSuggesting = (v: boolean) => {},
) {
  return (
    <V
      style={{
        ...row,
        ...flex,
        backgroundColor: dark,
        borderRadius: 22,
        paddingHorizontal: 12,
      }}
    >
      <Icon name="search" size={17} color={gray} />
      <TextInput
        value={v}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        onFocus={() => catalog && setSuggesting(true)}
        onBlur={() => catalog && setTimeout(() => setSuggesting(false), 200)}
        onSubmitEditing={() => catalog && Keyboard.dismiss()}
        onChangeText={(text) => {
          set(text);
          if (catalog) setSuggesting(true);
        }}
        style={{ ...flex, color: white, height: 46 }}
        placeholder="Marka veya model"
        placeholderTextColor={gray}
      />
      {!!v && (
        <P onPress={() => set("")}>
          <Icon name="x" size={18} color={gray} />
        </P>
      )}
    </V>
  );
}
export {
  money,
  join,
  toggle,
  btn,
  Pic,
  dots,
  bar,
  tags,
  buy,
  detail,
  heading,
  input,
};
