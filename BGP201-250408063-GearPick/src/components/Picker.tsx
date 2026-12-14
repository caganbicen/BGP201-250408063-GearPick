import { PALETTE } from "../constants/theme";

import {
  View as V,
  Text as T,
  Pressable as P,
  FlatList,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { search } from "../utils/engine";

import { sorts, flex, row, txt, mut } from "../constants/theme";
import { btn, Pic, input } from "../components/Controls";
import { useGear } from "../context/GearContext";

export function Picker() {
  const {
    cat,
    sort,
    order,
    modal,
    show,
    term,
    type,
    filter,
    both,
    setPair,
    money,
  } = useGear();
  let close = () => {
    show(null);
    type("");
  };
  return (
    <Modal
      visible={modal !== null}
      animationType="slide"
      onRequestClose={close}
    >
      <SafeAreaView
        style={{
          ...flex,
          backgroundColor: PALETTE.COLOR_090A0C,
          paddingHorizontal: 14,
          gap: 14,
        }}
      >
        <V style={{ ...row, marginTop: 12 }}>
          <T style={[txt, flex]}>
            {modal === "sort" ? "Sıralama" : "Ürün seç"}
          </T>
          {btn("Kapat", close, false, {}, "x")}
        </V>
        {modal === "sort"
          ? sorts.map((s, i) =>
              btn(
                s,
                () => {
                  order(i);
                  close();
                },
                sort === i,
                {},
                sort === i ? "check" : null,
              ),
            )
          : typeof modal === "number" && (
              <>
                <V style={row}>{input(term, type)}</V>
                <FlatList
                  keyboardShouldPersistTaps="handled"
                  data={search(cat, term).filter((p) => p !== both[1 - modal])}
                  keyExtractor={(p) => p.id}
                  renderItem={({ item: p }) => (
                    <P
                      style={{ ...row, padding: 10 }}
                      onPress={() => setPair(modal, p)}
                    >
                      <Pic p={p} n={46} />
                      <T style={[txt, flex]}>{p.name}</T>
                      <T style={mut}>{money(p.price)}</T>
                    </P>
                  )}
                />
              </>
            )}
      </SafeAreaView>
    </Modal>
  );
}
