import { hostedConfig } from "./hostedConfig";
import { useState, useEffect } from "react";
import { Alert } from "react-native";
import disk from "@react-native-async-storage/async-storage";
import type { User } from "firebase/auth";
import type { Product, Saved, CloudList } from "../types";
import { initializeApp, getApps, getApp } from "firebase/app";
import {
  initializeAuth,
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  onSnapshot,
  doc,
  setDoc,
  deleteDoc,
} from "firebase/firestore";
import { Platform } from "react-native";
import { data } from "../utils/engine";
const config = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID,
};
const originals: Product[] = JSON.parse(JSON.stringify(data));
let app =
  config.apiKey && config.appId && config.projectId
    ? getApps().length
      ? getApp()
      : initializeApp(config)
    : null;
function start() {
  if (Platform.OS === "web") return getAuth(app);
  try {
    return initializeAuth(app, {
      persistence: require("firebase/auth").getReactNativePersistence(disk),
    });
  } catch (e) {
    if (e.code === "auth/already-initialized") return getAuth(app);
    throw e;
  }
}
let auth = app ? start() : null,
  store = app ? getFirestore(app) : null;
let pending: Promise<void> | undefined;
async function connect() {
  const remote = await hostedConfig();
  app = getApps().length ? getApp() : initializeApp(remote);
  const nextAuth = start();
  store = getFirestore(app);
  auth = nextAuth;
}
const warn = () =>
  Alert.alert(
    "Bağlantı sorunu",
    "İnternet bağlantısını ve Firestore izinlerini kontrol et.",
  );
export function useProfile() {
  const [ready, setReady] = useState(!!auth),
    [user, setUser] = useState<User>(undefined),
    [local, setLocal] = useState<Saved>(null),
    [cloud, setCloud] = useState<CloudList>(null),
    [admin, setAdmin] = useState(false),
    [status, setStatus] = useState(""),
    [, refresh] = useState(0);
  useEffect(() => {
    if (!ready) {
      let active = true;
      pending ??= connect().catch(() => {
        pending = undefined;
      });
      pending.then(() => {
        if (active) setReady(true);
      });
      return () => {
        active = false;
      };
    }
    if (!auth)
      disk
        .getItem("GP1")
        .then((v) => setLocal(JSON.parse(v) || {}))
        .catch(() => Alert.alert("Cihaz listesi okunamadı"));
    if (!auth) {
      setUser(null);
      return;
    }
    const stop = onAuthStateChanged(auth, (u) => {
      setCloud(null);
      setAdmin(false);
      setUser(u);
    });
    const off = onSnapshot(
      collection(store, "products"),
      (snap) => {
        const patches = new Map(snap.docs.map((d) => [d.id, d.data()]));
        originals.forEach((p, i) => {
          let v: Partial<Product> = patches.get(p.id) || {};
          Object.assign(data[i], p, {
            price: Number.isFinite(v.price) && v.price >= 0 ? v.price : p.price,
            out: typeof v.out === "boolean" ? v.out : p.out,
            tier: ["S", "A", "B", "C"].includes(v.tier) ? v.tier : p.tier,
            tl: typeof v.tl === "boolean" ? v.tl : p.tl,
            score:
              typeof v.score === "number" && v.score >= 0 && v.score <= 10
                ? v.score
                : p.score,
            imgs: {
              ...p.imgs,
              ...Object.fromEntries(
                Object.entries(v.imgs || {}).filter(
                  ([, u]) => typeof u === "string" && u.startsWith("https://"),
                ),
              ),
            },
          });
        });
        refresh((x) => x + 1);
      },
      () =>
        setStatus("Katalog bağlantısı kurulamadı. Yerel veriler kullanılıyor."),
    );
    return () => {
      stop();
      off();
    };
  }, [ready]);
  useEffect(() => {
    if (!user) return;
    const off = onSnapshot(
      collection(store, "users", user.uid, "items"),
      { includeMetadataChanges: true },
      (snap) =>
        setCloud({
          uid: user.uid,
          values: Object.fromEntries(
            snap.docs.map((d) => [d.id, d.data()]),
          ) as Saved,
          pending: snap.metadata.hasPendingWrites,
          cache: snap.metadata.fromCache,
        }),
      () => setStatus("Listeler yüklenemedi. Bağlantını kontrol et."),
    );
    const stop = onSnapshot(
      doc(store, "admins", user.uid),
      (d) => setAdmin(d.exists()),
      () => setAdmin(false),
    );
    return () => {
      off();
      stop();
    };
  }, [user]);
  let saved = user
    ? cloud?.uid === user.uid
      ? cloud.values
      : null
    : !auth && user === null
      ? local
      : null;
  function mark(p: Product, l: number, k: string) {
    if (auth && user === null)
      return Alert.alert(
        "Giriş gerekli",
        "Ürün kaydetmek için Profil bölümünden giriş yap.",
      );
    if (!saved) return Alert.alert("Listeler yükleniyor");
    const remove = saved[p.id]?.l === l;
    if (user) {
      const ref = doc(store, "users", user.uid, "items", p.id);
      (remove ? deleteDoc(ref) : setDoc(ref, { l, k })).catch(warn);
      return;
    }
    let next = { ...local };
    if (remove) delete next[p.id];
    else next[p.id] = { l, k };
    setLocal(next);
    disk.setItem("GP1", JSON.stringify(next)).catch(warn);
  }
  return {
    saved,
    mark,
    admin,
    user,
    status,
    cloud,
    uid: user?.uid,
  };
}
export { auth, warn };
export const login = (email: string, password: string) =>
  signInWithEmailAndPassword(auth, email, password);
export const logout = () => signOut(auth);
export const register = (email: string, password: string) =>
  createUserWithEmailAndPassword(auth, email, password);
export const reset = (email: string) => sendPasswordResetEmail(auth, email);
export function publish(id: string, values: Partial<Product>) {
  return setDoc(doc(store, "products", id), values, { merge: true });
}
