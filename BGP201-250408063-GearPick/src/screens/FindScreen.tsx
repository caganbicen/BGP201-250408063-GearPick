import { PALETTE, FONT } from "../constants/theme";

import { View as V, Text as T, Pressable as P, Image } from "react-native";

import Slider from "@react-native-community/slider";

import { data } from "../utils/engine";
import type { Filter } from "../types";
import {
  blue,
  soft,
  url,
  colors,
  labels,
  art,
  flex,
  row,
  wrap,
  box,
  txt,
  mut,
  defaults,
} from "../constants/theme";
import {
  money as lira,
  toggle,
  btn,
  dots,
  heading,
} from "../components/Controls";
import { useGear } from "../context/GearContext";

import { Page } from "../components/Page";

export function FindScreen() {
  const { cat, chosen, pick, f, filter, found, result, mouse, kb } = useGear();
  function update(o: Partial<Filter>) {
    filter({ ...f, ...o });
  }
  let max = kb ? 20000 : 10000;
  function form() {
    return (
      <V style={box}>
        {heading(2, "Bütçen ne kadar?")}
        <V style={row}>
          <T style={[mut, flex]}>En fazla</T>
          <T
            style={{ ...txt, color: PALETTE.COLOR_63BAFF, fontSize: FONT.S20 }}
          >
            {lira(f.price)}
          </T>
        </V>
        <Slider
          minimumValue={kb ? 2400 : 1000}
          maximumValue={max}
          step={100}
          value={f.price}
          onValueChange={(price) => update({ price })}
          minimumTrackTintColor={blue}
          maximumTrackTintColor={PALETTE.COLOR_55565D}
          thumbTintColor="white"
        />
        <V style={row}>
          <T style={[mut, flex]}>{kb ? "2.400" : "1.000"} ₺</T>
          <T style={mut}>{lira(max)}</T>
        </V>
        {heading(
          3,
          mouse
            ? "Mouse’u nasıl tutuyorsun?"
            : kb
              ? "Hangi klavye boyutunu istiyorsun?"
              : "Nasıl bir yüzey istersin?",
        )}
        <V style={wrap}>
          {(mouse
            ? ["claw", "fingertip", "palm"]
            : kb
              ? ["%60", "%65", "%75", "%80", "%100"]
              : ["speed", "hybrid", "control"]
          ).map((x, i) => (
            <P
              key={x}
              style={{
                width: "31%",
                padding: 5,
                gap: 6,
                borderRadius: 12,
                backgroundColor: f.types.includes(x)
                  ? PALETTE.COLOR_113A62
                  : soft,
                borderWidth: 2,
                borderColor: f.types.includes(x) ? blue : "transparent",
              }}
              onPress={() => update({ types: toggle(f.types, x) })}
            >
              {art[x] && (
                <Image
                  source={{ uri: url + "img/" + art[x] }}
                  resizeMode="contain"
                  style={{
                    width: "100%",
                    aspectRatio: 1.65,
                    backgroundColor: "black",
                    borderRadius: 8,
                  }}
                />
              )}
              <T style={{ ...txt, fontSize: FONT.S13, textAlign: "center" }}>
                {labels[x] || x}
              </T>
            </P>
          ))}
        </V>
        <T style={mut}>
          {mouse
            ? "Claw’da parmaklar kıvrılır. Fingertip’te yalnızca parmak uçları, Palm’da avucun tamamı temas eder."
            : kb
              ? "Birden fazla boyut seçebilirsin."
              : "Speed hızlı, Hybrid dengeli, Control daha sürtünmeli."}
        </T>
        {mouse && (
          <>
            {heading(4, "Elin ne kadar büyük?")}
            <V style={row}>
              <T style={[mut, flex]}>
                Bilek çizgisinden orta parmağının ucuna kadar ölç.
              </T>
              <T style={txt}>{f.cm ? f.cm + " cm" : "Fark etmez"}</T>
            </V>
            <Slider
              minimumValue={15}
              maximumValue={22}
              step={0.5}
              value={f.cm || 18}
              onSlidingComplete={(cm) => update({ cm })}
              onValueChange={(cm) => update({ cm })}
              minimumTrackTintColor={blue}
              maximumTrackTintColor={soft}
              thumbTintColor="white"
            />
          </>
        )}
        {!mouse && !kb && (
          <>
            {heading(4, "Hangi malzemeyi istersin?")}
            <V style={row}>
              {["Kumaş", "Cam"].map((x) =>
                btn(
                  x,
                  () => update({ mat: x === f.mat ? "" : x }),
                  f.mat === x,
                ),
              )}
            </V>
          </>
        )}
        {heading(kb ? 4 : 5, "Renk tercihin var mı?")}
        {dots(Object.keys(colors), f.colors, (x) =>
          update({ colors: toggle(f.colors, x) }),
        )}
        <T style={mut}>Boş bıraktığın tercihler sonuçları sınırlamaz.</T>
        {btn(
          "Bana uygun " + labels[cat].toLowerCase() + " bul",
          () => {
            let next = { ...chosen };
            if (f.colors.length)
              for (let p of data) if (p.cat === cat) delete next[p.id];
            pick(next);
            result(true);
          },
          true,
          { padding: 15 },
          "search",
        )}
        {btn("Tercihleri sıfırla", () => filter(defaults))}
      </V>
    );
  }

  return (
    <Page tab={0}>
      {found
        ? btn("Tercihleri düzenle", () => result(false), false, {}, "sliders")
        : form()}
    </Page>
  );
}
