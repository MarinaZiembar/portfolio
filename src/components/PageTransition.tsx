"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * Transición entre páginas: al ir a un proyecto, una grilla de piezas
 * (rojo / negro) tapa la pantalla; la página nueva arranca tapada
 * (clase `tx-in` puesta por un script inline antes del primer paint)
 * y las piezas se retiran para descubrirla.
 */

const COLS = 8;
const ROWS = 5;
const STEP = 28; // ms de desfase entre diagonales
const DUR = 450; // ms de cada pieza
const KEY = "mz-tx";

const TILES = Array.from({ length: COLS * ROWS }, (_, i) => {
  const c = i % COLS;
  const r = Math.floor(i / COLS);
  // patrón determinístico rojo / negro
  const h = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
  const red = h - Math.floor(h) < 0.6;
  return { d: (c + r) * STEP, color: red ? "var(--red)" : "var(--ink)" };
});

const TOTAL = (COLS - 1 + ROWS - 1) * STEP + DUR;

export const pageTransitionScript = `try{if(sessionStorage.getItem("${KEY}"))document.documentElement.classList.add("tx-in")}catch(e){}`;

export default function PageTransition() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: ReturnType<typeof setTimeout> | undefined;

    // Llegada: descubrir la página
    const reveal = () => {
      if (!html.classList.contains("tx-in")) return;
      try {
        sessionStorage.removeItem(KEY);
      } catch {}
      // dos frames para que la página pinte debajo antes de retirar las piezas
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          el.classList.add("is-revealing");
          html.classList.remove("tx-in");
          timer = setTimeout(() => el.classList.remove("is-revealing"), TOTAL + 50);
        }),
      );
    };
    reveal();

    // Salida: tapar y navegar
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !url.pathname.startsWith("/proyectos/")) return;
      if (url.pathname === location.pathname) return;
      e.preventDefault();
      if (reduce) {
        location.assign(url.href);
        return;
      }
      el.classList.remove("is-revealing");
      el.classList.add("is-covering");
      timer = setTimeout(() => {
        try {
          sessionStorage.setItem(KEY, "1");
        } catch {}
        location.assign(url.href);
      }, TOTAL);
    };

    // Volver con el botón "atrás" (bfcache): no dejar la pantalla tapada
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        el.classList.remove("is-covering", "is-revealing");
        html.classList.remove("tx-in");
      }
    };

    document.addEventListener("click", onClick);
    window.addEventListener("pageshow", onShow);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("pageshow", onShow);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={ref} className="ptx" aria-hidden="true" style={{ "--ptx-dur": `${DUR}ms` } as CSSProperties}>
      {TILES.map((t, i) => (
        <span key={i} className="ptx__tile" style={{ "--d": `${t.d}ms`, "--c": t.color } as CSSProperties} />
      ))}
    </div>
  );
}
