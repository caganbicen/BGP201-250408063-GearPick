import { PALETTE, FONT } from "../constants/theme";
import { useState } from "react";
import { View, Text, TextInput, Pressable, Alert } from "react-native";

import type { User } from "firebase/auth";
import type { Product, CloudList } from "../types";
import { cleanEmail, validEmail, passwordChecks } from "../utils/validation";
import {
  auth,
  logout,
  reset,
  register,
  login,
  publish,
  warn,
} from "../services/firebase";
const style = {
    backgroundColor: PALETTE.COLOR_1C1D21,
    borderRadius: 18,
    padding: 15,
    gap: 10,
  },
  field = {
    backgroundColor: PALETTE.COLOR_303137,
    padding: 12,
    borderRadius: 12,
    color: "white",
  };
function button(title: string, go: () => void, disabled = false) {
  return (
    <Pressable
      disabled={disabled}
      onPress={go}
      style={{
        backgroundColor: disabled ? PALETTE.COLOR_43464C : PALETTE.COLOR_086BD4,
        borderRadius: 15,
        padding: 11,
      }}
    >
      <Text style={{ color: "white", fontWeight: "600", textAlign: "center" }}>
        {title}
      </Text>
    </Pressable>
  );
}
export function Account({
  user,
  status,
  cloud,
  admin,
}: {
  user: User;
  status: string;
  cloud: CloudList;
  admin: boolean;
}) {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [busy, setBusy] = useState(false);
  const address = cleanEmail(email);
  const checks: Record<string, boolean> = passwordChecks(password);
  async function run(fn: () => Promise<unknown>, mode = "login") {
    if (!user) {
      if (!address)
        return Alert.alert("E-posta gerekli", "Önce e-posta adresini yaz.");
      if (!validEmail(address))
        return Alert.alert(
          "E-posta adresini kontrol et",
          "Adresi boşluk bırakmadan ad@ornek.com biçiminde yaz.",
        );
      if (mode !== "reset" && !password)
        return Alert.alert("Şifre gerekli", "Şifreni yaz.");
      if (mode === "register") {
        const missing = Object.keys(checks).filter((k) => !checks[k]);
        if (missing.length)
          return Alert.alert("Şifrede eksik olanlar", missing.join("\n"));
      }
      setEmail(address);
    }
    setBusy(true);
    try {
      await fn();
      setPassword("");
    } catch (e) {
      Alert.alert(
        "İşlem tamamlanamadı",
        e.code === "auth/invalid-email"
          ? "Firebase bu e-posta adresini kabul etmedi. Yazımı ve alan adını kontrol et."
          : e.code === "auth/email-already-in-use"
            ? "Bu adres zaten kayıtlı. Giriş yapmayı dene."
            : e.code === "auth/invalid-credential"
              ? "E-posta veya şifre hatalı."
              : e.code === "auth/weak-password"
                ? "En az 6 karakter, bir büyük harf, bir rakam ve bir özel karakter kullan."
                : e.code || "Bağlantıyı kontrol et.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (!auth)
    return (
      <Text style={{ color: PALETTE.COLOR_A9ACB6 }}>
        {user === undefined
          ? "Firebase bağlantısı kuruluyor…"
          : "Cihaz profili · Buluta ulaşılamadı. Listelerin bu telefonda saklanıyor. Tekrar denemek için uygulamayı yeniden aç."}
      </Text>
    );
  return (
    <View style={style}>
      <Text style={{ color: "white", fontSize: FONT.S16, fontWeight: "700" }}>
        {user?.email || "GearPick hesabı"}
      </Text>
      {!!status && (
        <Text style={{ color: PALETTE.COLOR_FFBC77 }}>{status}</Text>
      )}
      {user ? (
        <>
          <Text selectable style={{ color: PALETTE.COLOR_A9ACB6 }}>
            {!cloud
              ? "Yükleniyor…"
              : cloud.pending
                ? "Kaydediliyor…"
                : cloud.cache
                  ? "Bağlantı bekleniyor"
                  : "Eşitlendi"}
            {admin ? " · Yönetici" : ""}
            {"\n"}UID · {user.uid}
          </Text>

          {button(
            "Çıkış yap",
            () => run(() => logout()),
            busy || cloud?.pending,
          )}
        </>
      ) : user === null ? (
        <>
          <Text style={{ color: PALETTE.COLOR_A9ACB6 }}>
            Almak istediklerini ve elindeki ürünleri kaydetmek için giriş yap.
          </Text>
          <TextInput
            style={field}
            placeholderTextColor={PALETTE.COLOR_ADB2BB}
            placeholder="E-posta (ad@ornek.com)"
            autoCorrect={false}
            spellCheck={false}
            autoComplete="email"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={field}
            placeholderTextColor={PALETTE.COLOR_ADB2BB}
            placeholder="Şifre"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <Text style={{ color: PALETTE.COLOR_ADB2BB, fontSize: FONT.S13 }}>
            Yeni hesap için şifre koşulları
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {Object.entries(checks).map(([label, ok]) => (
              <Text
                key={label}
                style={{
                  color: ok ? PALETTE.COLOR_61DBA1 : PALETTE.COLOR_C1C4CD,
                  fontSize: FONT.S13,
                }}
              >
                {ok ? "✓ " : "○ "}
                {label}
              </Text>
            ))}
          </View>
          {button("Giriş yap", () => run(() => login(address, password)), busy)}
          {button(
            "Hesap oluştur",
            () => run(() => register(address, password), "register"),
            busy,
          )}
          {button(
            "Şifremi unuttum",
            () =>
              run(async () => {
                await reset(address);
                Alert.alert("E-posta kutunu kontrol et");
              }, "reset"),
            busy,
          )}
        </>
      ) : null}
    </View>
  );
}
export function Editor({ p }: { p: Product }) {
  const [price, setPrice] = useState(String(p.price)),
    [tier, setTier] = useState(p.tier),
    [out, setStockOut] = useState(p.out),
    [tl, setListed] = useState(!!p.tl);
  return (
    <View style={style}>
      <Text style={{ color: "white" }}>Yönetici · {p.id} · Fiyat (₺)</Text>
      <TextInput
        style={field}
        value={price}
        keyboardType="numeric"
        onChangeText={setPrice}
      />
      <View style={{ flexDirection: "row", gap: 10 }}>
        {["S", "A", "B", "C"].map((x) => (
          <View key={x}>{button(x, () => setTier(x), tier === x)}</View>
        ))}
      </View>
      {button(out ? "Stokta yok" : "Stokta", () => setStockOut(!out))}
      {button(tl ? "Tier listesinde" : "Tier listesi dışında", () =>
        setListed(!tl),
      )}
      {button("Değişiklikleri yayınla", () => {
        if (
          !price.trim() ||
          !Number.isFinite(Number(price)) ||
          Number(price) < 0 ||
          (tl && !tier)
        )
          return Alert.alert("Fiyatı ve seviyeyi kontrol et");
        Alert.alert("Tüm kullanıcılara yayınlansın mı?", p.name, [
          { text: "Vazgeç" },
          {
            text: "Yayınla",
            onPress: () =>
              publish(p.id, { price: Number(price), tier, out: !!out, tl })
                .then(() => Alert.alert("Yayınlandı"))
                .catch(warn),
          },
        ]);
      })}
    </View>
  );
}
