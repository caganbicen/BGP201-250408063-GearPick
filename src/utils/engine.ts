import type { Product, Filter } from "../types";
export const data: Product[] = require("../../catalog.json");
const norm = (x: string) =>
  x
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("ı", "i");
const base = (k: string) => k.replace(/\d+$/, "");
function variant(p: Product, colors: string[] = []) {
  return (
    Object.keys(p.imgs).find((k) => colors.includes(base(k))) ||
    (!colors.length && (p.mainKey || Object.keys(p.imgs)[0]))
  );
}
function search(cat: string, q = "", sort = 0, f: Filter = null) {
  return data
    .filter(
      (p) =>
        p.cat === cat && norm(p.brand + " " + p.name).includes(norm(q.trim())),
    )
    .filter((p) => {
      if (!f) return true;
      let h = f.cm;
      return (
        p.price <= f.price &&
        variant(p, f.colors) &&
        (!f.types.length ||
          f.types.some(
            (t) =>
              p.grip?.includes(t) || p.size === t || p.surface?.includes(t),
          )) &&
        (!f.mat || material(p) === f.mat) &&
        (!h ||
          p.hand?.some((x) =>
            x === "kucuk"
              ? h <= 17
              : x === "orta"
                ? h >= 17 && h <= 19
                : h >= 19,
          ))
      );
    })
    .sort((a, b) =>
      sort === 1
        ? a.price - b.price
        : sort === 2
          ? b.price - a.price
          : (!f &&
              "SABC-".indexOf(a.tier || "-") -
                "SABC-".indexOf(b.tier || "-")) ||
            b.score - a.score,
    );
}
function material(p: Product) {
  return /\b(cam|glass|cyberglass)\b/i.test(p.name) ? "Cam" : "Kumaş";
}

function suggestions(items: Product[], query: string) {
  const q = norm(query.trim());
  if (!q) return [];
  const seen = new Set([q]),
    results: { text: string; product: Product; rank: number }[] = [];
  function add(text: string, product: Product = null) {
    const name = norm(text);
    if (!name.includes(q) || seen.has(name)) return;
    seen.add(name);
    results.push({
      text,
      product,
      rank: (name.startsWith(q) ? 0 : 2) + (product ? 1 : 0),
    });
  }
  for (const p of items) {
    add(p.brand);
    add(p.name, p);
  }
  return results.sort((a, b) => a.rank - b.rank).slice(0, 5);
}

export { base, variant, search, material, suggestions };
