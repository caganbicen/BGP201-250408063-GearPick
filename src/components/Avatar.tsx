import { useState, useEffect } from "react";
import { Image, Alert, View, Linking } from "react-native";
import * as Gallery from "expo-image-picker";
import storage from "@react-native-async-storage/async-storage";
import { btn } from "./Controls";
import { row } from "../constants/theme";
export function Avatar({ uid }: { uid?: string }) {
  const [uri, set] = useState(""),
    key = "avatar:" + uid;
  useEffect(() => {
    if (uid)
      storage
        .getItem(key)
        .then((x) => set(x || ""))
        .catch(() => Alert.alert("Fotoğraf okunamadı"));
  }, [key]);
  async function pick() {
    try {
      const permission = await Gallery.requestMediaLibraryPermissionsAsync();
      if (!permission.granted)
        return Alert.alert(
          "Galeri izni gerekli",
          "Fotoğraf seçmek için galeri erişimine izin ver.",
          [
            { text: "Vazgeç" },
            ...(!permission.canAskAgain
              ? [{ text: "Ayarlar", onPress: () => Linking.openSettings() }]
              : []),
          ],
        );
      const res = await Gallery.launchImageLibraryAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.4,
        base64: true,
      });
      if (res.canceled) return;
      const img = res.assets[0].base64;
      if (!img || img.length > 1500000)
        return Alert.alert("Daha küçük bir fotoğraf seç.");
      const next = "data:image/jpeg;base64," + img;
      await storage.setItem(key, next);
      set(next);
    } catch {
      Alert.alert("Fotoğraf kaydedilemedi");
    }
  }
  if (!uid) return null;
  return (
    <View style={row}>
      {!!uri && (
        <Image
          source={{ uri }}
          style={{ width: 60, height: 60, borderRadius: 30 }}
        />
      )}
      {btn(
        uri ? "Fotoğrafı değiştir" : "Profil fotoğrafı ekle",
        pick,
        false,
        {},
        "image",
      )}
      {!!uri &&
        btn("Kaldır", () => storage.removeItem(key).then(() => set("")))}
    </View>
  );
}
