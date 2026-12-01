import { Download } from "lucide-react";
import { scrollToSection } from "../lib/hooks";
import { Plate3D } from "./Plate3D";
import { ShapeField } from "./Shapes";
import { Reveal, SwissRule } from "./ui";

/* ============================================================
   // SHIFT. — HERO
   Сверхкрупный плакат «SHIFT.». Текст и кнопки неподвижны,
   декоративные фигуры дрейфуют, плашки — объёмные 3D-детали.
   ============================================================ */

const STATS = [
  { v: "v0.1", l: "BUILD STATUS", shadow: "#E61E14" },
  { v: "150 MB", l: "INSTALLER SIZE", shadow: "#FFD600" },
  { v: "0 ₽", l: "BASE FEATURES", shadow: "#0057FF" },
];

export default function Hero({ onDownload }: { onDownload: () => void }) {
  return (
    <section id="hero" className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24">
      {/* Живые геометрические фигуры (под текстом) */}
      <ShapeField preset="hero" />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 md:px-12">
        {/* Плашка */}
        <Reveal variant="up">
          <Plate3D z={40} depth={6} shadow="#E61E14" edge="#0A0A0A" className="border-2 border-ink bg-volt px-4 py-2">
            <span className="font-mono text-[11px] font-extrabold tracking-[0.3em] text-ink md:text-xs">
              SYS.TWEAKER // RUST EDITION
            </span>
          </Plate3D>
        </Reveal>

        {/* Сверхкрупный заголовок */}
        <Reveal variant="mask" delay={90}>
          <h1 className="relative mt-6 select-none text-[clamp(88px,16.5vw,290px)] font-black leading-[0.84] tracking-[-0.05em] text-paper">
            SHIFT<span className="text-signal">.</span>
            <span className="absolute -right-2 top-2 hidden rotate-90 font-mono text-[10px] font-bold tracking-[0.35em] text-paper/50 lg:block">
              POSTER.01 // SWISS MODERN
            </span>
          </h1>
        </Reveal>

        <SwissRule color="bg-paper" delay={180} className="mt-8 max-w-[860px]" />

        {/* Подзаголовок + CTA */}
        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-12 md:items-end">
          <Reveal variant="up" delay={160} className="md:col-span-7">
            <p className="max-w-xl text-lg font-medium leading-snug text-paper/90 md:text-2xl">
              Утилита оптимизации ПК и твикинга под игру{" "}
              <span className="bg-signal px-1.5 font-black text-paper">Rust</span>.
              Системные параметры, лёгкий оверлей и BIOS-гид —{" "}
              <span className="bg-volt px-1.5 font-black text-ink">без головной боли</span>.
            </p>
            <p className="mt-4 font-mono text-[11px] tracking-[0.22em] text-paper/60">
              {"// WINDOWS X64 // 150 MB // v0.1 // NO BLOATWARE"}
            </p>
          </Reveal>

          <Reveal variant="up" delay={240} className="md:col-span-5">
            <div className="flex flex-wrap items-center gap-4 md:justify-end">
              <button
                type="button"
                onClick={onDownload}
                data-cursor-hover
                className="btn-swiss hard-shadow-volt inline-flex items-center gap-3 border-2 border-ink bg-signal px-7 py-4 text-lg font-black tracking-[-0.01em] text-paper md:text-xl"
              >
                <Download className="h-5 w-5" strokeWidth={2.75} aria-hidden="true" />
                Скачать установщик
                <span aria-hidden="true" className="text-2xl leading-none">↘</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("about")}
                data-cursor-hover
                className="btn-swiss border-2 border-paper/70 px-5 py-4 font-mono text-[11px] font-bold tracking-[0.25em] text-paper hover:bg-paper hover:text-ink"
              >
                ЧТО ЭТО ТАКОЕ ↓
              </button>
            </div>
          </Reveal>
        </div>

        {/* Объёмные плашки-статусы */}
        <Reveal variant="up" delay={320}>
          <div className="mt-14 grid max-w-3xl grid-cols-3 gap-6 md:mt-16 md:gap-8">
            {STATS.map((s, i) => (
              <Plate3D
                key={s.l}
                wrapClassName="block"
                z={28 + i * 8}
                depth={6}
                shadow={s.shadow}
                edge="#0A0A0A"
                className="border-2 border-paper/40 bg-ink px-4 py-4 md:px-6"
              >
                <p className="text-2xl font-black tracking-[-0.03em] text-paper md:text-4xl">{s.v}</p>
                <p className="mt-1 font-mono text-[9px] tracking-[0.28em] text-paper/55 md:text-[10px]">{s.l}</p>
              </Plate3D>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Подсказка прокрутки */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2">
        <span className="font-mono text-[10px] tracking-[0.4em] text-paper/60">SCROLL ↓↓</span>
      </div>
    </section>
  );
}
