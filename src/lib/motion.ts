import {
  useCallback,
  useEffect,
  useRef,
  type MouseEvent as ReactMouseEvent,
} from "react";

/* ============================================================
   // SHIFT. — MOTION ENGINE
   Лёгкий движок на requestAnimationFrame:
   - useParallax: пишет --px / --py в :root (сглаженно, только
     пока курсор движется) — декоративные фигуры смещаются
     по глубине. Текст не двигается.
   - useTilt: 3D-наклон элемента за курсором с lerp-сглаживанием.
   Все обращения к window/matchMedia обёрнуты в try/catch.
   ============================================================ */

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

function hasFinePointer(): boolean {
  try {
    return window.matchMedia("(pointer: fine)").matches;
  } catch {
    return false;
  }
}

/** Глобальный мышиный параллакс: --px, --py в диапазоне -0.5…0.5 */
export function useParallax(): void {
  useEffect(() => {
    try {
      if (!hasFinePointer() || prefersReducedMotion()) return undefined;

      const root = document.documentElement;
      const target = { x: 0, y: 0 };
      const cur = { x: 0, y: 0 };
      let raf = 0;

      const step = () => {
        cur.x += (target.x - cur.x) * 0.06;
        cur.y += (target.y - cur.y) * 0.06;
        root.style.setProperty("--px", cur.x.toFixed(4));
        root.style.setProperty("--py", cur.y.toFixed(4));
        if (
          Math.abs(target.x - cur.x) > 0.0004 ||
          Math.abs(target.y - cur.y) > 0.0004
        ) {
          raf = requestAnimationFrame(step);
        } else {
          raf = 0;
        }
      };

      const onMove = (e: MouseEvent) => {
        target.x = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
        target.y = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
        if (!raf) raf = requestAnimationFrame(step);
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      return () => {
        window.removeEventListener("mousemove", onMove);
        cancelAnimationFrame(raf);
      };
    } catch {
      return undefined;
    }
  }, []);
}

/**
 * 3D-наклон: возвращает ref для наклоняемого элемента и обработчики
 * для ОБЁРТКИ (сцены), чтобы курсор ловился даже на краях.
 */
export function useTilt<T extends HTMLElement>(
  baseRx: number,
  baseRy: number,
  rangeX = 9,
  rangeY = 7
) {
  const ref = useRef<T | null>(null);
  const target = useRef({ rx: baseRx, ry: baseRy });
  const cur = useRef({ rx: baseRx, ry: baseRy });
  const raf = useRef(0);

  const tick = useCallback(function tick() {
    const c = cur.current;
    const t = target.current;
    c.rx += (t.rx - c.rx) * 0.09;
    c.ry += (t.ry - c.ry) * 0.09;
    const el = ref.current;
    if (el) {
      el.style.transform = `rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg)`;
    }
    if (Math.abs(t.rx - c.rx) > 0.02 || Math.abs(t.ry - c.ry) > 0.02) {
      raf.current = requestAnimationFrame(tick);
    } else {
      raf.current = 0;
    }
  }, []);

  const kick = useCallback(() => {
    if (!raf.current) raf.current = requestAnimationFrame(tick);
  }, [tick]);

  useEffect(() => {
    kick();
    return () => {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [kick]);

  const onMouseMove = useCallback(
    (e: ReactMouseEvent<HTMLElement>) => {
      try {
        const rect = e.currentTarget.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        target.current = {
          rx: baseRx - ny * rangeY,
          ry: baseRy + nx * rangeX,
        };
        kick();
      } catch {
        /* no-op */
      }
    },
    [baseRx, baseRy, rangeX, rangeY, kick]
  );

  const onMouseLeave = useCallback(() => {
    target.current = { rx: baseRx, ry: baseRy };
    kick();
  }, [baseRx, baseRy, kick]);

  return { ref, onMouseMove, onMouseLeave };
}
