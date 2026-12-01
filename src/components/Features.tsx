import { useState } from "react";
import { Mail } from "lucide-react";
import { CONTACT_EMAIL, FEATURES, type FeatureCategory } from "../lib/data";
import { useTilt } from "../lib/motion";
import { ConceptTag, Plate3D } from "./Plate3D";
import { ShapeField } from "./Shapes";
import { Reveal, SectionHead, SwissRule } from "./ui";

/* ============================================================
   // SHIFT. — SEC.03 «ФУНКЦИИ ПРИЛОЖЕНИЯ»
   Модульная швейцарская сетка 2×2: четыре категории будущих
   возможностей. Карточки — объёмные плашки на разной глубине
   (perspective 1400px), клик выбирает категорию и раскрывает
   подробности в нижней панели. Раздел помечен как концепт.
   ============================================================ */

function FeatureCard({
  f,
  active,
  onSelect,
}: {
  f: FeatureCategory;
  active: boolean;
  onSelect: () => void;
}) {
  const tilt = useTilt<HTMLDivElement>(0, 0, 10, 8);
  const z = active ? 46 : 26;

  return (
    <div className="scene-1400" onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave}>
      <div ref={tilt.ref} className="p3d relative">
        {/* дальний слой */}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-paper"
          style={{ transform: "translate3d(16px, 16px, -46px)" }}
        />
        {/* средний слой */}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-ink"
          style={{ transform: "translate3d(8px, 8px, -20px)" }}
        />
        {/* лицевая плашка */}
        <button
          type="button"
          onClick={onSelect}
          aria-pressed={active}
          data-cursor-hover
          className={`relative block w-full border-2 border-ink p-6 text-left ${f.bg} ${f.fg}`}
          style={{
            transform: `translateZ(${z}px)`,
            transition: "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <span className="flex items-start justify-between gap-3">
            <span className="text-[64px] font-black leading-[0.8] tracking-[-0.06em] opacity-90">{f.num}</span>
            <span className="bg-ink px-2 py-1 font-mono text-[9px] font-extrabold tracking-[0.2em] text-paper">
              ПЛАНИРУЕТСЯ
            </span>
          </span>

          <span className="mt-5 block text-[26px] font-black leading-[1.02] tracking-[-0.03em] md:text-[30px]">
            {f.title}
          </span>
          <span className="mt-3 block text-[14.5px] font-medium leading-snug opacity-90">{f.short}</span>

          <span className="mt-5 block space-y-1.5">
            {f.items.map((it) => (
              <span key={it} className="flex items-start gap-2.5 text-[13px] font-semibold leading-snug">
                <span className="mt-[5px] h-2 w-2 shrink-0 bg-ink" aria-hidden="true" />
                {it}
              </span>
            ))}
          </span>

          <span className="mt-6 flex items-center justify-between border-t-2 border-ink pt-3 font-mono text-[10px] font-extrabold tracking-[0.22em]">
            <span>{active ? "ВЫБРАНО ●" : "ПОДРОБНЕЕ ↓"}</span>
            <span>CAT.{f.num}</span>
          </span>
        </button>
      </div>
    </div>
  );
}

export default function Features() {
  const [activeId, setActiveId] = useState<string>(FEATURES[0].id);
  const active = FEATURES.find((f) => f.id === activeId) ?? FEATURES[0];

  return (
    <section id="features" className="relative overflow-hidden py-24 md:py-32">
      <ShapeField preset="features" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
        <SectionHead num="03" title="ФУНКЦИИ" sub="FEATURES // ROADMAP" accent="bg-volt text-ink" />

        <Reveal variant="up">
          <p className="max-w-2xl text-lg font-medium leading-snug text-paper/85 md:text-xl">
            Вот что я хочу собрать в SHIFT. Пока это концепт и план работы, а не готовые кнопки,
            и часть вещей может поменяться. Выберите карточку, чтобы увидеть подробности.
          </p>
        </Reveal>

        <Reveal variant="up" delay={80}>
          <div className="mb-10 mt-6 flex flex-wrap items-center gap-3">
            <ConceptTag />
            <span className="border-2 border-volt px-3 py-1.5 font-mono text-[9px] font-extrabold tracking-[0.2em] text-volt">
              ПЛАНИРУЕМЫЙ ФУНКЦИОНАЛ // v0.1+
            </span>
          </div>
        </Reveal>

        {/* Модульная сетка 2×2 */}
        <div className="grid gap-10 md:grid-cols-2 md:gap-x-12 md:gap-y-12">
          {FEATURES.map((f, i) => (
            <Reveal key={f.id} variant="persp" delay={i * 110}>
              <FeatureCard f={f} active={f.id === activeId} onSelect={() => setActiveId(f.id)} />
            </Reveal>
          ))}
        </div>

        {/* Панель подробностей выбранной категории */}
        <Reveal variant="persp" delay={120} className="mt-16">
          <Plate3D
            wrapClassName="block"
            z={30}
            depth={9}
            shadow={active.hex}
            edge="#F4F4F0"
            rangeX={3}
            rangeY={2}
            className="border-2 border-paper bg-[#121212] p-6 md:p-9"
          >
            <div key={active.id} className="grid gap-8 lg:grid-cols-12">
              <div className="detail-in lg:col-span-4">
                <p className="font-mono text-[10px] font-extrabold tracking-[0.26em]" style={{ color: active.hex }}>
                  {`КАТЕГОРИЯ ${active.num} // ПОДРОБНОСТИ`}
                </p>
                <h3 className="mt-3 text-3xl font-black leading-[1.02] tracking-[-0.03em] text-paper md:text-4xl">
                  {active.title}
                </h3>
                <p className="mt-4 inline-block border-2 px-2 py-1 font-mono text-[9px] font-extrabold tracking-[0.2em]" style={{ borderColor: active.hex, color: active.hex }}>
                  СТАТУС: ПЛАНИРУЕТСЯ · КОНЦЕПТ
                </p>
              </div>

              <div className="space-y-3 lg:col-span-8">
                {active.details.map((d, i) => (
                  <div
                    key={d.k}
                    className="detail-in grid gap-3 border-l-4 bg-[#1b1b1b] px-4 py-3.5 md:grid-cols-[170px_1fr]"
                    style={{ animationDelay: `${i * 130}ms`, borderColor: active.hex }}
                  >
                    <p className="font-mono text-[10px] font-extrabold leading-snug tracking-[0.16em]" style={{ color: active.hex }}>
                      {d.k}
                    </p>
                    <p className="text-[14.5px] leading-relaxed text-paper/85">{d.t}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t-2 border-paper/20 pt-5">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Идея функции для SHIFT")}`}
                data-cursor-hover
                className="btn-swiss hard-shadow-volt inline-flex items-center gap-2.5 border-2 border-ink bg-signal px-5 py-3 font-mono text-[11px] font-extrabold tracking-[0.16em] text-paper hover:bg-volt hover:text-ink"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                ПРЕДЛОЖИТЬ СВОЮ ФУНКЦИЮ ↗
              </a>
              <p className="font-mono text-[10px] tracking-[0.2em] text-paper/55">
                {"// ПИШИТЕ, ЧТО ДОБАВИТЬ В СЛЕДУЮЩИХ ВЕРСИЯХ"}
              </p>
            </div>
          </Plate3D>
        </Reveal>

        <SwissRule color="bg-paper" delay={120} className="mt-16" />
      </div>
    </section>
  );
}
