"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * Transición entre páginas: al ir a un proyecto, una grilla de piezas
 * rojas tapa la pantalla y aparecen figuras flotantes en negro y blanco; la página nueva arranca tapada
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
  return { d: (c + r) * STEP };
});

/** Figuras flotantes (negro / blanco) sobre el fondo rojo. Posición y tamaño en vmin / %. */
type Floater = { kind: "circle" | "ring" | "square" | "plus" | "half"; x: number; y: number; s: number; color: "ink" | "paper"; r0: number; r1: number };
const FLOATERS: Floater[] = [
  { kind: "circle", x: 12, y: 18, s: 11, color: "paper", r0: 0, r1: 0 },
  { kind: "plus", x: 30, y: 64, s: 9, color: "ink", r0: -45, r1: 0 },
  { kind: "square", x: 47, y: 22, s: 8, color: "ink", r0: 30, r1: 12 },
  { kind: "ring", x: 68, y: 12, s: 13, color: "ink", r0: 0, r1: 0 },
  { kind: "half", x: 84, y: 44, s: 12, color: "paper", r0: -90, r1: -20 },
  { kind: "circle", x: 58, y: 70, s: 6, color: "ink", r0: 0, r1: 0 },
  { kind: "square", x: 18, y: 80, s: 7, color: "paper", r0: -30, r1: -8 },
  { kind: "plus", x: 76, y: 80, s: 7, color: "paper", r0: 45, r1: 0 },
  { kind: "ring", x: 6, y: 50, s: 8, color: "paper", r0: 0, r1: 0 },
  { kind: "half", x: 38, y: 40, s: 9, color: "ink", r0: 90, r1: 160 },
  { kind: "circle", x: 92, y: 18, s: 4, color: "ink", r0: 0, r1: 0 },
];
const F_START = 260; // ms: las figuras entran cuando el rojo ya va cubriendo
const F_STEP = 30;

const TILES_END = (COLS - 1 + ROWS - 1) * STEP + DUR;
/** cuándo navegar: con el rojo completo y las figuras casi asentadas */
const TOTAL = Math.max(TILES_END + 120, F_START + (FLOATERS.length - 1) * F_STEP + 500);
/** cuánto dura el descubrimiento (figuras se van + 260ms de espera del rojo) */
const REVEAL = TILES_END + 260;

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
          timer = setTimeout(() => el.classList.remove("is-revealing"), REVEAL + 50);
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
        <span key={i} className="ptx__tile" style={{ "--d": `${t.d}ms` } as CSSProperties} />
      ))}
      {FLOATERS.map((f, i) => (
        <span
          key={`f${i}`}
          className="ptx__f"
          style={
            {
              left: `${f.x}%`,
              top: `${f.y}%`,
              "--s": `${f.s}vmin`,
              "--fd": `${F_START + i * F_STEP}ms`,
              "--rd": `${(FLOATERS.length - 1 - i) * 18}ms`,
              "--r0": `${f.r0}deg`,
              "--r1": `${f.r1}deg`,
              "--dur": `${3.2 + (i % 4) * 0.7}s`,
            } as CSSProperties
          }
        >
          <span className={`ptx__shape ptx__shape--${f.kind} is-${f.color}`} />
        </span>
      ))}
    </div>
  );
}
