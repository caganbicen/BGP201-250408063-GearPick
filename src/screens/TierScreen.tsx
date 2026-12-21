import { FONT } from "../constants/theme";

import { View as V, Text as T, Pressable as P } from "react-native";

import Icon from "@expo/vector-icons/Feather";
import { search } from "../utils/engine";

import {
  gray,
  dark,
  soft,
  tiers,
  flex,
  row,
  txt,
  mut,
  center,
} from "../constants/theme";
import { Pic } from "../components/Controls";
import { useGear } from "../context/GearContext";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStack } from "../navigation/types";
import { Page } from "../components/Page";

export function TierScreen() {
  const { cat, filter, money } = useGear();
  const navigation = useNavigation<NativeStackNavigationProp<RootStack>>();
  function tiersView() {
    return Object.keys(tiers).map((t) => (
      <V
        key={t}
        style={{
          ...row,
          backgroundColor: dark,
          borderRadius: 16,
          overflow: "hidden",
          alignItems: "stretch",
        }}
      >
        <V style={{ ...center, backgroundColor: tiers[t], width: 39 }}>
          <T style={{ ...txt, color: "black", fontSize: FONT.S24 }}>{t}</T>
        </V>
        <V style={{ ...flex, padding: 7, gap: 6 }}>
          {search(cat)
            .filter((p) => p.tl && p.tier === t)
            .map((p) => (
              <P
                key={p.id}
                onPress={() => navigation.navigate("Detail", { id: p.id })}
                style={{
                  ...row,
                  backgroundColor: soft,
                  padding: 7,
                  borderRadius: 12,
                }}
              >
                <Pic p={p} n={41} />
                <V style={flex}>
                  <T style={txt}>{p.name}</T>
                  <T style={mut}>
                    {p.score} / 10 · {money(p.price)}
                  </T>
                </V>
                <Icon name="chevron-right" color={gray} size={17} />
              </P>
            ))}
        </V>
      </V>
    ));
  }

  return <Page tab={3}>{tiersView()}</Page>;
}
