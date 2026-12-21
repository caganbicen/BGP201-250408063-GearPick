import React, { useState as state, useEffect } from "react";

import { data, search, variant } from "../utils/engine";
import type { Product } from "../types";
import { defaults } from "../constants/theme";
import { money as lira } from "../components/Controls";
import { useProfile } from "../services/firebase";
import { fetchRates } from "../services/api";
import type { Rates } from "../types";
function useModel() {
  const profile = useProfile();
  const { saved, uid } = profile;
  let [cat, category] = state<string>("mouse"),
    [q, query] = state(""),
    [sort, order] = state(0),
    [modal, show] = state<number | "sort">(null),
    [term, type] = state(""),
    [list, choose] = state(0),
    [pairs, pair] = state<Record<string, Product[]>>({}),
    [chosen, pick] = state<Record<string, string>>({}),
    [expanded, expand] = state<string[]>([]),
    [f, filter] = state(defaults),
    [found, result] = state(false);

  useEffect(() => {
    pair({});
    pick({});
    expand([]);
    choose(0);
    show(null);
  }, [uid]);
  let mouse = cat === "mouse",
    kb = cat === "klavye",
    both = pairs[cat] || [null, null],
    products = search(cat, q, sort),
    fav = data.filter((p) => saved?.[p.id]?.l === list);
  function setPair(i: number, p: Product | null, c = cat) {
    let a = [...(pairs[c] || [null, null])];
    a[i] = p;
    pair({ ...pairs, [c]: a });
    show(null);
    type("");
  }
  function change(c: string) {
    category(c);
    filter(defaults);
    result(false);
    query("");
  }
  function keyOf(p: Product) {
    return (
      chosen[p.id] ||
      (found && p.cat === cat && variant(p, f.colors)) ||
      saved?.[p.id]?.k ||
      variant(p)
    );
  }

  const [rates, setRates] = state<Rates>(null),
    [loading, setLoading] = state(false),
    [error, setError] = state(false),
    [currency, setCurrency] = state<"TRY" | "USD" | "EUR">("TRY");
  async function reload() {
    if (loading) return;
    setLoading(true);
    setError(false);
    try {
      setRates(await fetchRates());
    } catch {
      setError(true);
      setCurrency("TRY");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    reload();
  }, []);
  function money(value: number) {
    if (currency === "TRY" || !rates) return lira(value);
    return (value * rates[currency]).toLocaleString("tr-TR", {
      style: "currency",
      currency,
    });
  }
  return {
    ...profile,
    cat,
    q,
    query,
    sort,
    order,
    modal,
    show,
    term,
    type,
    list,
    choose,
    pairs,
    chosen,
    pick,
    expanded,
    expand,
    f,
    filter,
    found,
    result,
    mouse,
    kb,
    both,
    products,
    fav,
    setPair,
    change,
    keyOf,
    money,
    rates,
    loading,
    error,
    currency,
    setCurrency,
    reload,
  };
}
const Context = React.createContext<ReturnType<typeof useModel>>(null);
export function Provider({ children }: { children: React.ReactNode }) {
  return <Context.Provider value={useModel()}>{children}</Context.Provider>;
}
export function useGear() {
  return React.useContext(Context);
}
