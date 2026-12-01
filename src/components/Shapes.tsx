import type { CSSProperties } from "react";

/* ============================================================
   // SHIFT. — LIVING GEOMETRY
   Декоративные швейцарские фигуры с непрерывным хаотичным
   дрейфом (циклы 7–14с, разные траектории) и 3D-параллаксом
   за курсором. Слой лежит ПОД текстом и не трогает его.
   ============================================================ */

export type ShapeColor =
  | "signal"
  | "volt"
  | "electric"
  | "magenta"
  | "jade"
  | "paper"
  | "ink";
export type ShapeKind = "square" | "circle" | "bar" | "dot" | "tri" | "half";
export type DriftAnim = "a" | "b" | "c" | "d";

export interface ShapeSpec {
  kind: ShapeKind;
  color: ShapeColor;
  x: number; // % от ширины секции
  y: number; // % от высоты секции
  w: number; // px
  h?: number; // px (по умолчанию = w)
  depth: number; // глубина параллакса (больше — ближе к зрителю)
  dur: number; // длительность цикла дрейфа, с (7–14)
  delay: number; // фазовый сдвиг, с
  anim: DriftAnim; // траектория дрейфа
  opacity?: number;
}

const COLOR_CLASS: Record<ShapeColor, string> = {
  signal: "bg-signal",
  volt: "bg-volt",
  electric: "bg-electric",
  magenta: "bg-magenta",
  jade: "bg-jade",
  paper: "bg-paper",
  ink: "bg-ink",
};

const KIND_CLASS: Record<ShapeKind, string> = {
  square: "",
  bar: "",
  circle: "rounded-full",
  dot: "rounded-full",
  half: "rounded-t-full",
  tri: "shape-tri",
};

export const SHAPE_PRESETS = {
  hero: [
    { kind: "square", color: "signal", x: 2, y: 12, w: 220, depth: 24, dur: 9, delay: 0, anim: "a" },
    { kind: "circle", color: "volt", x: 80, y: 10, w: 200, depth: 42, dur: 12, delay: 2, anim: "b" },
    { kind: "bar", color: "electric", x: 4, y: 76, w: 340, h: 44, depth: 20, dur: 8, delay: 1, anim: "c" },
    { kind: "square", color: "magenta", x: 90, y: 64, w: 96, depth: 56, dur: 7, delay: 3, anim: "d" },
    { kind: "dot", color: "jade", x: 46, y: 22, w: 28, depth: 64, dur: 10, delay: 0.5, anim: "b" },
    { kind: "tri", color: "volt", x: 72, y: 86, w: 120, depth: 30, dur: 14, delay: 4, anim: "a" },
    { kind: "half", color: "signal", x: 30, y: 90, w: 160, depth: 16, dur: 11, delay: 5, anim: "c" },
    { kind: "dot", color: "electric", x: 94, y: 38, w: 18, depth: 70, dur: 13, delay: 2, anim: "d" },
    { kind: "dot", color: "signal", x: 12, y: 46, w: 14, depth: 60, dur: 8, delay: 1, anim: "b" },
  ],
  about: [
    { kind: "square", color: "signal", x: 88, y: 6, w: 150, depth: 26, dur: 10, delay: 0, anim: "a" },
    { kind: "circle", color: "electric", x: 3, y: 58, w: 120, depth: 36, dur: 13, delay: 3, anim: "b" },
    { kind: "bar", color: "volt", x: 58, y: 92, w: 280, h: 30, depth: 18, dur: 9, delay: 1, anim: "c" },
    { kind: "dot", color: "magenta", x: 20, y: 14, w: 22, depth: 62, dur: 8, delay: 2, anim: "d" },
    { kind: "square", color: "jade", x: 94, y: 70, w: 70, depth: 48, dur: 11, delay: 4, anim: "b" },
    { kind: "dot", color: "signal", x: 49, y: 42, w: 14, depth: 58, dur: 12, delay: 0.5, anim: "a" },
  ],
  project: [
    { kind: "square", color: "electric", x: 3, y: 8, w: 160, depth: 24, dur: 12, delay: 0, anim: "c" },
    { kind: "circle", color: "volt", x: 90, y: 12, w: 120, depth: 40, dur: 9, delay: 2, anim: "a" },
    { kind: "bar", color: "magenta", x: 70, y: 90, w: 240, h: 24, depth: 22, dur: 10, delay: 1, anim: "d" },
    { kind: "dot", color: "jade", x: 6, y: 70, w: 20, depth: 66, dur: 7, delay: 3, anim: "b" },
    { kind: "half", color: "signal", x: 86, y: 78, w: 140, depth: 16, dur: 14, delay: 4, anim: "c" },
    { kind: "dot", color: "volt", x: 50, y: 6, w: 14, depth: 60, dur: 11, delay: 0.5, anim: "d" },
  ],
  system: [
    { kind: "square", color: "magenta", x: 4, y: 14, w: 120, depth: 26, dur: 9, delay: 1, anim: "b" },
    { kind: "circle", color: "electric", x: 92, y: 70, w: 140, depth: 38, dur: 13, delay: 2, anim: "c" },
    { kind: "bar", color: "volt", x: 2, y: 88, w: 200, h: 20, depth: 20, dur: 8, delay: 0, anim: "a" },
    { kind: "tri", color: "jade", x: 90, y: 8, w: 90, depth: 54, dur: 12, delay: 3, anim: "d" },
    { kind: "dot", color: "signal", x: 50, y: 92, w: 18, depth: 64, dur: 10, delay: 1.5, anim: "b" },
  ],
  features: [
    { kind: "circle", color: "magenta", x: 2, y: 10, w: 130, depth: 34, dur: 11, delay: 0, anim: "b" },
    { kind: "square", color: "volt", x: 92, y: 14, w: 110, depth: 46, dur: 8, delay: 2, anim: "a" },
    { kind: "bar", color: "electric", x: 0, y: 86, w: 260, h: 26, depth: 20, dur: 13, delay: 1, anim: "c" },
    { kind: "dot", color: "jade", x: 96, y: 66, w: 22, depth: 64, dur: 9, delay: 3, anim: "d" },
    { kind: "half", color: "signal", x: 60, y: 96, w: 150, depth: 16, dur: 14, delay: 4, anim: "b" },
    { kind: "dot", color: "volt", x: 8, y: 52, w: 14, depth: 68, dur: 7, delay: 0.5, anim: "a" },
  ],
  download: [
    { kind: "square", color: "ink", x: 3, y: 10, w: 150, depth: 24, dur: 10, delay: 0, anim: "a" },
    { kind: "circle", color: "signal", x: 86, y: 6, w: 150, depth: 40, dur: 12, delay: 2, anim: "b" },
    { kind: "bar", color: "electric", x: 60, y: 88, w: 300, h: 36, depth: 18, dur: 7, delay: 1, anim: "c" },
    { kind: "square", color: "magenta", x: 92, y: 60, w: 80, depth: 54, dur: 9, delay: 3, anim: "d" },
    { kind: "dot", color: "jade", x: 38, y: 8, w: 22, depth: 62, dur: 11, delay: 0.5, anim: "b" },
    { kind: "half", color: "paper", x: 10, y: 72, w: 140, depth: 16, dur: 14, delay: 4, anim: "a" },
  ],
} satisfies Record<string, ShapeSpec[]>;

export type ShapePreset = keyof typeof SHAPE_PRESETS;

function ShapeItem({ s }: { s: ShapeSpec }) {
  const h = s.h ?? s.w;
  const style = {
    left: `${s.x}%`,
    top: `${s.y}%`,
    width: `${s.w}px`,
    height: `${h}px`,
    "--depth": s.depth,
  } as CSSProperties;

  return (
    <div className="shape-par" style={style}>
      <div
        className="shape-drift"
        style={{
          animationName: `shape-drift-${s.anim}`,
          animationDuration: `${s.dur}s`,
          animationDelay: `-${s.delay}s`,
        }}
      >
        <div
          className={`h-full w-full ${COLOR_CLASS[s.color]} ${KIND_CLASS[s.kind]} ${
            s.kind === "tri" ? "" : "shape-core"
          }`}
          style={{ opacity: s.opacity ?? 1 }}
        />
      </div>
    </div>
  );
}

export function ShapeField({
  preset,
  className = "",
}: {
  preset: ShapePreset;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      style={{ perspective: "1400px" }}
    >
      {SHAPE_PRESETS[preset].map((s, i) => (
        <ShapeItem key={`${preset}-${i}`} s={s} />
      ))}
    </div>
  );
}
