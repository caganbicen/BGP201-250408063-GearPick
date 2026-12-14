export function cleanEmail(value: string) {
  return value.replace(/[\u200B-\u200D\uFEFF\u2060]/g, "").trim();
}
export function validEmail(value: string) {
  return /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(value);
}
export function passwordChecks(value: string) {
  return {
    "En az 6 karakter": Array.from(value).length >= 6,
    "1 büyük harf": /[A-ZÇĞİÖŞÜ]/.test(value),
    "1 rakam": /[0-9]/.test(value),
    "1 özel karakter (. ! ? gibi)": /[!-/:-@[-\x60{-~]/.test(value),
  };
}
