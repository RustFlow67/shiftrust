import { useEffect, useRef, useState } from "react";

/* ============================================================
   // SHIFT. — SAFE BROWSER HOOKS
   Все обращения к window/document/matchMedia обёрнуты в
   проверки монтирования и try/catch — никаких client-side
   исключений.
   ============================================================ */

/** true только после монтирования компонента на клиенте */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted;
}

/** Точный указатель (мышь/трекпад) — для кастомного курсора */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    try {
      const mq = window.matchMedia("(pointer: fine)");
      setFine(mq.matches);
      const onChange = (e: MediaQueryListEvent) => setFine(e.matches);
      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
      }
    } catch {
      /* SSR / sandbox — курсор остаётся системным */
    }
    return undefined;
  }, []);
  return fine;
}

/** Плавный скролл к секции с учётом фиксированной шапки */
export function scrollToSection(id: string): void {
  try {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  } catch {
    /* no-op */
  }
}

/** Активный раздел по позиции скролла (rAF-throttle) */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState<string>("");
  const ticking = useRef(false);

  useEffect(() => {
    const compute = () => {
      ticking.current = false;
      try {
        const probe = window.scrollY + window.innerHeight * 0.35;
        let current = "";
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= probe) {
            current = id;
          }
        }
        setActive(current);
      } catch {
        /* no-op */
      }
    };
    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(compute);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    compute();
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);

  return active;
}

/** Безопасный копирование в буфер обмена с fallback через execCommand */
export async function copyTextSafely(text: string): Promise<boolean> {
  // 1) Современный Clipboard API
  try {
    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* падаем в fallback */
  }
  // 2) Fallback: скрытая textarea + execCommand('copy')
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}