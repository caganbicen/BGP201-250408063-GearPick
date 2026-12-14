export type Category = "mouse" | "klavye" | "mousepad";
export interface Product {
  id: string;
  cat: Category;
  name: string;
  brand: string;
  price: number;
  score: number | null;
  tier: string | null;
  out: boolean;
  tl?: number | boolean;
  imgs: Record<string, string>;
  cnames?: Record<string, string>;
  mainKey?: string;
  r: (number | null)[];
  s: Record<string, string>;
  grip?: string[];
  size?: string;
  surface?: string | string[];
  hand?: string[];
  dim?: number[];
  url: string;
}
export type Saved = Record<string, { l: number; k: string }>;
export interface CloudList {
  uid: string;
  values: Saved;
  pending: boolean;
  cache: boolean;
}
export interface Filter {
  price: number;
  types: string[];
  colors: string[];
  cm: number;
  mat: string;
}
export type Rates = { USD: number; EUR: number; date: string };
