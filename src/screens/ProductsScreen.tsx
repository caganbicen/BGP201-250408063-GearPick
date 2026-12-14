import { useState as state, useEffect } from "react";
import {
  View as V,
  Text as T,
  Pressable as P,
  Keyboard,
  Linking,
} from "react-native";

import Icon from "@expo/vector-icons/Feather";
import { suggestions } from "../utils/engine";

import {
  gray,
  dark,
  soft,
  flex,
  row,
  txt,
  mut,
  center,
} from "../constants/theme";
import { btn, Pic, input } from "../components/Controls";
import { useGear } from "../context/GearContext";

import { Page } from "../components/Page";

export function ProductsScreen() {
  const {
    cat,
    q,
    query,
    sort,
    modal,
    show,
    products,
    rates,
    loading,
    error,
    currency,
    setCurrency,
    reload,
  } = useGear();
  const [suggesting, setSuggesting] = state(false);
  useEffect(() => setSuggesting(false), [cat, modal]);
  const matches = suggesting ? suggestions(products, q) : [];
  function finishSearch(text: string) {
    query(text);
    setSuggesting(false);
    Keyboard.dismiss();
  }

  return (
    <Page tab={2}>
      <V style={row}>
        {input(q, query, true, setSuggesting)}
        {btn(
          ["Tier’a göre", "Fiyat ↑", "Fiyat ↓"][sort],
          () => show("sort"),
          false,
          {},
          "sliders",
        )}
      </V>
      {matches.length > 0 && (
        <V
          style={{
            backgroundColor: dark,
            borderRadius: 18,
            padding: 8,
            marginTop: -9,
          }}
        >
          <V style={{ ...row, paddingHorizontal: 9 }}>
            <T style={[mut, flex]}>ÖNERİLER</T>
            <P
              accessibilityLabel="Önerileri kapat"
              hitSlop={8}
              onPress={() => finishSearch(q)}
            >
              <Icon name="x" color={gray} size={18} />
            </P>
          </V>
          {matches.map(({ text, product }) => (
            <P
              accessibilityRole="button"
              key={text}
              onPress={() => finishSearch(text)}
              style={({ pressed }) => ({
                ...row,
                minHeight: 48,
                paddingHorizontal: 8,
                backgroundColor: pressed ? soft : dark,
                borderRadius: 12,
              })}
            >
              {product ? (
                <Pic p={product} n={32} />
              ) : (
                <V style={{ ...center, width: 32 }}>
                  <Icon name="search" size={18} color={gray} />
                </V>
              )}
              <T style={[txt, flex]} numberOfLines={2}>
                {text}
              </T>
              {!product && <T style={mut}>Marka</T>}
              <Icon name="arrow-up-left" size={17} color={gray} />
            </P>
          ))}
        </V>
      )}
      <V style={row}>
        {(["TRY", "USD", "EUR"] as const).map((k) =>
          btn(
            k,
            () => {
              if (k === "TRY" || (rates && !error)) setCurrency(k);
            },
            k === currency,
          ),
        )}
        <P onPress={reload} style={flex}>
          <T style={mut}>
            {loading
              ? "Kur alınıyor…"
              : error
                ? "Kur alınamadı · Tekrar dene"
                : (rates?.date || "") + " ↻"}
          </T>
        </P>
      </V>
      <T
        style={mut}
        onPress={() => Linking.openURL("https://www.exchangerate-api.com")}
      >
        Kurlar · ExchangeRate-API ↗
      </T>
    </Page>
  );
}
