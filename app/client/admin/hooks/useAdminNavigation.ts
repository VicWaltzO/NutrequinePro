import { useEffect, useState, useSyncExternalStore } from "react";
import {
  readTheme,
  subscribeTheme,
  changeTheme,
  readView,
  subscribeView,
} from "@/lib/browser-preferences.mjs";
import { nav } from "../navigation";
export function useAdminNavigation() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("");
  const [client, setClient] = useState("");
  const [site, setSite] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [menu, setMenu] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light" as const);
  const hash = useSyncExternalStore(subscribeView, readView, () => "dashboard");
  const legacyProducts = hash === "products" || hash === "config/products";
  const canonicalHash = legacyProducts ? "inventory/products" : hash;
  const route = canonicalHash.split("/")[0];
  let view = "dashboard";
  if (route === "sites") view = "customers";
  else if (nav.some(([name]) => name === route)) view = route;

  let tab = canonicalHash.split("/")[1] ?? "all";
  if (route === "sites") tab = "sites";
  const paymentHistory = view === "collections" && tab === "payments";
  useEffect(() => {
    if (legacyProducts) {
      history.replaceState(history.state, "", "#inventory/products");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  }, [legacyProducts, hash]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  const toggleTheme = () => changeTheme(theme === "dark" ? "light" : "dark");
  const go = (viewName: string, nextTab = "all") => {
    location.hash = nextTab === "all" ? viewName : `${viewName}/${nextTab}`;
    setQ("");
    setFilter("");
    setClient("");
    setSite("");
    setFrom("");
    setTo("");
    setMenu(false);
  };
  return {
    q,
    setQ,
    filter: paymentHistory ? "" : filter,
    setFilter,
    client,
    setClient,
    site: paymentHistory ? "" : site,
    setSite,
    from,
    setFrom,
    to,
    setTo,
    menu,
    setMenu,
    theme,
    view,
    tab,
    go,
    toggleTheme,
  };
}
