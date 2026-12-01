import type { ReactNode } from "react";
import { useTilt } from "../lib/motion";

/* ============================================================
   // SHIFT. — TACTILE 3D PLATES
   Plate3D: физическая плашка из трёх слоёв на разной глубине
   (perspective 1400px, preserve-3d): дальний цветной слой,
   средний «торец» и лицевая панель, вынесенная по оси Z.
   При наведении курсора плашка слегка поворачивается.

   ConceptTag: честная техническая метка для 3D-сцен.
   ============================================================ */

export function Plate3D({
  children,
  className = "",
  wrapClassName = "inline-block",
  z = 30,
  depth = 7,
  shadow = "#0A0A0A",
  edge = "#F4F4F0",
  rangeX = 14,
  rangeY = 10,
}: {
  children: ReactNode;
  /** классы лицевой панели (фон, рамка, отступы) */
  className?: string;
  /** классы внешней обёртки (inline-block / block …) */
  wrapClassName?: string;
  /** вынос лицевой панели по Z, px (20–50) */
  z?: number;
  /** смещение слоёв вниз-вправо, px */
  depth?: number;
  /** цвет дальнего слоя */
  shadow?: string;
  /** цвет среднего слоя (торец) */
  edge?: string;
  rangeX?: number;
  rangeY?: number;
}) {
  const tilt = useTilt<HTMLDivElement>(0, 0, rangeX, rangeY);

  return (
    <div
      className={`scene-1400 ${wrapClassName}`}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
    >
      <div ref={tilt.ref} className="p3d relative">
        {/* дальний слой */}
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: shadow,
            transform: `translate3d(${depth * 2}px, ${depth * 2}px, ${-z * 0.6}px)`,
          }}
        />
        {/* средний слой — торец плашки */}
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: edge,
            transform: `translate3d(${depth}px, ${depth}px, ${-z * 0.2}px)`,
          }}
        />
        {/* лицевая панель, вынесенная по Z */}
        <div className={`relative ${className}`} style={{ transform: `translateZ(${z}px)` }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export const CONCEPT_TEXT = "// КОНЦЕПТ-ВИЗУАЛИЗАЦИЯ · НЕ ЯВЛЯЕТСЯ ИНТЕРФЕЙСОМ ПРИЛОЖЕНИЯ";

export function ConceptTag({
  className = "",
  tone = "ink",
  text = CONCEPT_TEXT,
}: {
  className?: string;
  tone?: "ink" | "paper";
  text?: string;
}) {
  const toneClass =
    tone === "ink" ? "border-paper bg-ink text-paper" : "border-ink bg-paper text-ink";
  return (
    <p
      className={`inline-flex items-center gap-2 border-2 px-3 py-1.5 font-mono text-[9px] font-extrabold tracking-[0.16em] ${toneClass} ${className}`}
      style={{ boxShadow: "3px 3px 0 #E61E14" }}
    >
      <span className="h-2 w-2 shrink-0 bg-signal" aria-hidden="true" />
      {text}
    </p>
  );
}
