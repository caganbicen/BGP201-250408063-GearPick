const fs = require("fs");
const engine = new (require("module").Module)("engine");
engine.filename = require("path").resolve("src/utils/engine.ts");
engine._compile(
  require("node:module")
    .stripTypeScriptTypes(fs.readFileSync(engine.filename, "utf8"))
    .replace("export const", "const")
    .replace("export {", "module.exports={data,"),
  engine.filename,
);
const { search, data, variant } = engine.exports,
  assert = require("node:assert/strict");
assert.equal(data.length, 508);
assert.equal(new Set(data.map((p) => p.id)).size, 508);
assert.equal(data.filter((p) => p.tl && p.tier).length, 112);
for (let p of data) {
  assert(p.imgs[variant(p)]);
  assert(/^https:/.test(p.url));
  assert(p.price >= 0);
  assert(p.r.every((n) => n == null || (n >= 0 && n <= 10)));
}
for (let c of ["mouse", "klavye", "mousepad"]) {
  let a = search(c, "", 1),
    b = search(c, "", 2);
  assert(a.every((p, i) => !i || a[i - 1].price <= p.price));
  assert(b.every((p, i) => !i || b[i - 1].price >= p.price));
}
let p = search("mouse", "beAST x Mini PRO").find((x) => x.id === "m14");
assert.equal(p.score, 8.6);
assert.notEqual(p.imgs[variant(p, ["kirmizi"])], p.imgs[variant(p, ["siyah"])]);
for (let [c, t, m, h] of [
  ["mouse", "claw", "", 18],
  ["klavye", "%75", "", 0],
  ["mousepad", "hybrid", "Kumaş", 0],
]) {
  let a = search(c, "", 0, {
    price: 5000,
    cm: h,
    types: [t],
    mat: m,
    colors: [],
  });
  assert(a.length && a.every((x) => x.price <= 5000 && x.cat === c));
  console.log(c, a.length);
}
console.log("OK");

const suggest = engine.exports.suggestions;
const wr = suggest(search("mouse", "Wr"), "Wr");
assert.equal(wr[0].text, "Wraith");
assert(wr.some((x) => x.text === "Wraith W1"));
for (const cat of ["mouse", "klavye", "mousepad"]) {
  for (const q of ["", "a", "WR", "w1", "no-match-999"]) {
    const rows = suggest(search(cat, q), q);
    assert(
      rows.length <= 5 && new Set(rows.map((x) => x.text)).size === rows.length,
    );
    if (!q) assert.equal(rows.length, 0);
    for (const x of rows)
      assert(
        search(cat, x.text).length && (!x.product || x.product.cat === cat),
      );
  }
}
console.log("Öneri testleri geçti");
