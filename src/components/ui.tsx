import { useEffect, useRef, useState, type ReactNode } from "react";
import { Plate3D } from "./Plate3D";

/* ============================================================
   // SHIFT. — SHARED UI PRIMITIVES
   Reveal (IntersectionObserver + CSS-варианты), SwissRule,
   ColorStrip, Marquee, SectionHead.
   ============================================================ */

export type RevealVariant = "up" | "mask" | "persp" | "line" | "fade";

/* ---------- Reveal: появление при скролле вниз ----------
   up    — подъём снизу
   mask  — раскрытие по маске (clip-path)
   persp — выход из 3D-перспективы (rotateX + translateZ)
   line  — швейцарская линия, рисуется слева направо
   fade  — плавное проявление
   Срабатывает один раз, когда элемент попадает в кадр.
   ---------------------------------------------------------- */
export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let io: IntersectionObserver | null = null;
    try {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setInView(true);
              io?.disconnect();
              break;
            }
          }
        },
        { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
      );
      io.observe(el);
    } catch {
      setInView(true);
    }
    return () => {
      try {
        io?.disconnect();
      } catch {
        /* no-op */
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`rv-${variant} ${inView ? "is-in" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/* ---------- SwissRule: швейцарская разделительная линия ---------- */

export function SwissRule({
  color = "bg-ink",
  delay = 0,
  className = "",
}: {
  color?: string;
  delay?: number;
  className?: string;
}) {
  return (
    <Reveal variant="line" delay={delay} className={className}>
      <div className={`h-[3px] w-full ${color}`} />
    </Reveal>
  );
}

/* ---------- ColorStrip: фирменная цветная лента ---------- */

export function ColorStrip({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex h-[6px] w-full ${className}`}>
      <div className="h-full flex-1 bg-signal" />
      <div className="h-full flex-1 bg-volt" />
      <div className="h-full flex-1 bg-electric" />
      <div className="h-full flex-1 bg-magenta" />
      <div className="h-full flex-1 bg-jade" />
      <div className="h-full flex-1 bg-paper" />
    </div>
  );
}

/* ---------- Marquee: бегущая техническая строка ---------- */

export function Marquee({
  phrases,
  className = "",
  fast = false,
}: {
  phrases: string[];
  className?: string;
  fast?: boolean;
}) {
  const row = phrases.map((p, i) => (
    <span key={i} className="mx-5 inline-flex items-center gap-5 whitespace-nowrap">
      <span>{p}</span>
      <span aria-hidden="true" className="text-ink">
        ■
      </span>
    </span>
  ));
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden border-y-2 border-ink py-2 font-mono text-[11px] font-bold tracking-[0.25em] ${className}`}
    >
      <div
        className={`inline-flex w-max ${
          fast ? "animate-marquee-fast" : "animate-marquee"
        }`}
      >
        <div className="flex">{row}</div>
        <div className="flex">{row}</div>
      </div>
    </div>
  );
}

/* ---------- SectionHead: заголовок раздела с раскрытием ---------- */

export function SectionHead({
  num,
  title,
  sub,
  accent = "bg-signal text-ink",
  dark = false,
}: {
  num: string;
  title: string;
  sub: string;
  /** фон плашки + цвет текста, напр. "bg-signal text-ink" */
  accent?: string;
  dark?: boolean;
}) {
  const ink = dark ? "text-ink" : "text-paper";
  return (
    <div className="mb-12 md:mb-16">
      <div className="flex items-end gap-4 md:gap-6">
        <Reveal variant="persp">
          <span
            aria-hidden="true"
            className={`block select-none text-[90px] font-black leading-[0.8] tracking-[-0.05em] md:text-[150px] ${
              dark ? "text-outline-ink" : "text-outline-paper"
            }`}
          >
            {num}
          </span>
        </Reveal>
        <div className="pb-2 md:pb-4">
          <Reveal variant="up">
            <div className="mb-3">
              <Plate3D
                z={30}
                depth={4}
                shadow={dark ? "#0A0A0A" : "#E61E14"}
                edge={dark ? "#E61E14" : "#0A0A0A"}
                className={`px-2 py-1 font-mono text-[10px] font-bold tracking-[0.3em] ${accent}`}
              >
                SEC.{num} // {sub}
              </Plate3D>
            </div>
          </Reveal>
          <Reveal variant="mask" delay={120}>
            <h2 className={`text-4xl font-black tracking-[-0.04em] md:text-6xl ${ink}`}>
              {title}
            </h2>
          </Reveal>
        </div>
      </div>
      <SwissRule color={dark ? "bg-ink" : "bg-paper"} delay={200} className="mt-8" />
    </div>
  );
}
