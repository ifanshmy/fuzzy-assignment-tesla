// Light / dark theme stored on <html data-theme>, remembered in localStorage.
export type Theme = "dark" | "light";
type Listener = () => void;
const listeners = new Set<Listener>();

export const theme = {
  get(): Theme {
    if (typeof document === "undefined") return "dark";
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
  },
  set(t: Theme) {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("fis-theme", t); } catch {}
    listeners.forEach((l) => l());
  },
  subscribe(l: Listener) {
    listeners.add(l);
    return () => void listeners.delete(l);
  },
};

/** Runs before first paint (inlined in <head>) so the saved theme never flashes. */
export const themeScript = `try{var t=localStorage.getItem("fis-theme");if(t==="light")document.documentElement.dataset.theme="light"}catch(e){}`;
