import { useEffect, useRef } from "react";
import { useFinePointer } from "../lib/hooks";

/* ============================================================
   // SHIFT. — CUSTOM CURSOR (RUST RADIATION)
   Плавный SVG-курсор в виде знака радиации Rust:
   opacity 0.65, при наведении на кнопки / ссылки / 3D-объекты /
   вкладки — увеличивается в 1.8 раза. Движение через rAF-lerp,
   стандартный курсор скрыт на десктопе.
   ============================================================ */

const HOVER_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor-hover]';

export default function CustomCursor() {
  const fine = useFinePointer();
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  // Скрываем системный курсор, пока рисруем свой
  useEffect(() => {
    if (!fine) return undefined;
    try {
      document.documentElement.classList.add("shift-native-cursor-off");
    } catch {
      /* no-op */
    }
    return () => {
      try {
        document.documentElement.classList.remove("shift-native-cursor-off");
      } catch {
        /* no-op */
      }
    };
  }, [fine]);

  useEffect(() => {
    if (!fine) return undefined;

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let scale = 1;
    let scaleTarget = 1;
    let visible = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        pos.x = e.clientX;
        pos.y = e.clientY;
        if (outerRef.current) outerRef.current.style.opacity = "1";
      }
      let hovered = false;
      try {
        const el = e.target as Element | null;
        if (el && typeof el.closest === "function") {
          hovered = el.closest(HOVER_SELECTOR) !== null;
        }
      } catch {
        /* no-op */
      }
      scaleTarget = hovered ? 1.8 : 1;
    };

    const onLeave = () => {
      visible = false;
      if (outerRef.current) outerRef.current.style.opacity = "0";
    };

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.22;
      pos.y += (target.y - pos.y) * 0.22;
      scale += (scaleTarget - scale) * 0.18;
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (outer) {
        outer.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      if (inner) {
        const rot = (scale - 1) * 34; // лёгкий доворот при увеличении
        inner.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(
          3
        )}) rotate(${rot.toFixed(2)}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener(
      "mouseleave",
      onLeave as EventListener
    );
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        onLeave as EventListener
      );
      cancelAnimationFrame(raf);
    };
  }, [fine]);

  if (!fine) return null;

  return (
    <div
      ref={outerRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[300] opacity-0 transition-opacity duration-200"
      style={{ willChange: "transform" }}
    >
      <div
        ref={innerRef}
        className="absolute left-0 top-0"
        style={{ willChange: "transform", opacity: 0.65 }}
      >
        {/* Знак радиации Rust — handcrafted SVG */}
        <svg
          width="46"
          height="46"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: "drop-shadow(0 0 6px rgba(10,10,10,0.9))" }}
        >
          <g fill="#F4F4F0" stroke="#0A0A0A" strokeWidth="2.5">
            <path d="M44 39.61 A12 12 0 0 1 56 39.61 L70 15.36 A40 40 0 0 0 30 15.36 Z" />
            <path d="M62 50 A12 12 0 0 1 56 60.39 L70 84.64 A40 40 0 0 0 90 50 Z" />
            <path d="M44 60.39 A12 12 0 0 1 38 50 L10 50 A40 40 0 0 0 30 84.64 Z" />
            <circle cx="50" cy="50" r="5.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}