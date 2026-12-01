import { Download as DownloadIcon } from "lucide-react";
import { CONTACT_EMAIL } from "../lib/data";
import { Plate3D } from "./Plate3D";
import { ShapeField } from "./Shapes";
import { Reveal, SectionHead } from "./ui";

/* ============================================================
   // SHIFT. — SEC.04 «СКАЧАТЬ»
   Яркий швейцарский блок с живой геометрией и кнопкой
   «Скачать установщик (.exe)» → модальное окно.
   ============================================================ */

export default function Download({ onDownload }: { onDownload: () => void }) {
  return (
    <section id="download" className="relative overflow-hidden bg-volt text-ink">
      <div className="bg-blueprint-ink pointer-events-none absolute inset-0" aria-hidden="true" />
      <ShapeField preset="download" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 py-24 md:px-12 md:py-32">
        <SectionHead num="05" title="СКАЧАТЬ" sub="FINAL BUILD // SOON" accent="bg-ink text-volt" dark />

        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Плакатный текст */}
          <div className="lg:col-span-7">
            <Reveal variant="mask">
              <h3 className="text-[clamp(56px,8vw,120px)] font-black leading-[0.88] tracking-[-0.05em]">
                ТВОЙ ПК.
                <br />
                <span className="text-outline-ink">МАКСИМУМ.</span>
                <br />
                ОДИН КЛИК<span className="text-signal">.</span>
              </h3>
            </Reveal>
            <Reveal variant="up" delay={140}>
              <h3 className="mt-6 text-5xl font-black leading-[0.94] tracking-[-0.04em] text-ink md:text-6xl">
                Настрой свой ПК{" "}
                <span className="bg-signal px-1.5 text-paper">на максимум.</span>
              </h3>
            </Reveal>
            <Reveal variant="up" delay={180}>
              <p className="mt-5 max-w-lg text-lg font-medium leading-snug text-ink/80">
                Скачайте установщик, запустите его от имени администратора, и SHIFT
                сам подготовит Windows к игре. Без лишнего мусора, без подписок и без
                лишних вопросов.
              </p>
            </Reveal>
            <Reveal variant="up" delay={220}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onDownload}
                  data-cursor-hover
                  className="btn-swiss hard-shadow inline-flex items-center gap-3 border-2 border-ink bg-ink px-8 py-5 text-xl font-black tracking-[-0.01em] text-paper hover:bg-signal md:text-2xl"
                >
                  <DownloadIcon className="h-6 w-6" strokeWidth={2.75} aria-hidden="true" />
                  Скачать установщик (.exe)
                  <span aria-hidden="true" className="text-2xl leading-none">↘</span>
                </button>
              </div>
              <p className="mt-4 font-mono text-[10px] font-bold tracking-[0.24em] text-ink/60">
                v0.1 // 150 MB // WINDOWS 10·11 X64 // NO ADS // NO BLOATWARE
              </p>
            </Reveal>
          </div>

          {/* Геометрический блок-плакат */}
          <div className="lg:col-span-5">
            <Reveal variant="persp" delay={180}>
              <Plate3D
                wrapClassName="block mx-auto max-w-[420px]"
                z={44}
                depth={9}
                shadow="#E61E14"
                edge="#0A0A0A"
                rangeX={10}
                rangeY={8}
                className="aspect-square border-4 border-ink bg-paper p-6"
              >
                <div className="absolute left-6 top-6 h-24 w-24 bg-signal" />
                <div className="absolute right-6 top-6 h-24 w-24 rounded-full bg-electric" />
                <div className="absolute bottom-6 left-6 h-24 w-48 bg-ink" />
                <div className="absolute bottom-6 right-6 h-24 w-24 bg-magenta" />
                <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-jade" />
                <p className="vertical-rl absolute right-8 top-1/2 -translate-y-1/2 font-mono text-[9px] font-extrabold tracking-[0.3em] text-ink/60">
                  POSTER.04 // DOWNLOAD
                </p>
                <p className="absolute left-1/2 top-4 -translate-x-1/2 font-mono text-[9px] font-extrabold tracking-[0.3em] text-ink">
                  // SHIFT.
                </p>
              </Plate3D>
            </Reveal>
            <Reveal variant="fade" delay={260}>
              <p className="mt-6 text-center font-mono text-[10px] tracking-[0.2em] text-ink/60">
                {"// ЕСТЬ ВОПРОСЫ? ПИШИТЕ: "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-bold text-ink underline decoration-signal decoration-2 underline-offset-4 hover:bg-ink hover:text-volt"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
