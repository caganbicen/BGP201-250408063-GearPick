import type { FirebaseOptions } from "firebase/app";

const PROJECT = "gearpick-dfa31";
export async function hostedConfig(): Promise<FirebaseOptions> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(
      `https://${PROJECT}.web.app/__/firebase/init.json`,
      { signal: controller.signal },
    );
    if (!response.ok) throw new Error("Hosting HTTP " + response.status);
    const c: FirebaseOptions = await response.json();
    if (
      c?.projectId !== PROJECT ||
      typeof c.apiKey !== "string" ||
      !c.apiKey.trim() ||
      typeof c.appId !== "string" ||
      !c.appId.startsWith("1:712802063467:web:")
    ) {
      throw new Error("GearPick Firebase yapılandırması doğrulanamadı.");
    }
    return {
      apiKey: c.apiKey,
      projectId: PROJECT,
      appId: c.appId,
      authDomain: PROJECT + ".firebaseapp.com",
      storageBucket: c.storageBucket,
      messagingSenderId: c.messagingSenderId,
      measurementId: c.measurementId,
    };
  } finally {
    clearTimeout(timeout);
  }
}
