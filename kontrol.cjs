const { initializeApp, deleteApp } = require("firebase/app");
const {
  getFirestore,
  collection,
  query,
  limit,
  getDocsFromServer,
} = require("firebase/firestore");
async function check() {
  const hosted = process.argv.includes("--hosting");
  if (!hosted) {
    for (const file of [".env.local", ".env"])
      if (require("node:fs").existsSync(file)) process.loadEnvFile(file);
  }
  let c = {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
    measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID,
  };
  const missing = ["apiKey", "appId", "projectId"].filter((k) => !c[k]?.trim());
  if (hosted || missing.length) {
    const r = await fetch(
      "https://gearpick-dfa31.web.app/__/firebase/init.json",
      { signal: AbortSignal.timeout(8000) },
    );
    if (!r.ok) throw Error("Hosting hazır değil. HTTP " + r.status);
    c = await r.json();
    if (
      c.projectId !== "gearpick-dfa31" ||
      !c.apiKey?.trim() ||
      !c.appId?.startsWith("1:712802063467:web:")
    )
      throw Error("Hosting yapılandırması geçersiz.");
    console.log("Hosting yapılandırması doğrulandı.");
  }
  if (process.argv.includes("--config-only")) return;
  const app = initializeApp(c);
  try {
    const db = getFirestore(app);
    await getDocsFromServer(query(collection(db, "products"), limit(1)));
    console.log("Firestore katalog okuması başarılı. Proje: " + c.projectId);
    console.log(
      "Giriş ve kişisel liste yazma işlemlerini ayrıca telefondan doğrula.",
    );
  } finally {
    await deleteApp(app);
  }
}
check().catch((e) => {
  console.error(e.code || e.message);
  process.exitCode = 1;
});
