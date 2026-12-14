import type { Rates } from "../types";
const API_URL = "https://open.er-api.com/v6/latest/TRY";
export async function fetchRates(): Promise<Rates> {
  const controller = new AbortController(),
    timer = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch(API_URL, { signal: controller.signal });
    if (!response.ok) throw Error("HTTP " + response.status);
    const body: {
      rates?: { USD: number; EUR: number };
      time_last_update_unix: number;
    } = await response.json();
    if (
      !(body.rates?.USD > 0 && body.rates?.EUR > 0) ||
      !body.time_last_update_unix
    )
      throw Error("Kur alınamadı");
    return {
      ...body.rates,
      date: new Date(body.time_last_update_unix * 1000).toLocaleDateString(
        "tr-TR",
      ),
    };
  } finally {
    clearTimeout(timer);
  }
}
