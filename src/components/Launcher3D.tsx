import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ConceptTag, Plate3D } from "./Plate3D";
import { ShapeField } from "./Shapes";
import { Reveal, SectionHead, SwissRule } from "./ui";

/* ============================================================
   // SHIFT. — SEC.02 «О ПРОЕКТЕ» :: SHIFT.CORE // МОДУЛИ
   Минималистичный монитор в едином стиле с SYS.MONITOR:
   три цветных квадрата в шапке, нумерованные строки-карточки
   01 / 02 / 03 с раскрытием описания. Лёгкий 3D-наклон.
   ============================================================ */

interface CoreModule {
  id: string;
  num: string;
  tag: string;
  title: string;
  desc: string;
  bullets: string[];
}

const CORE_MODULES: CoreModule[] = [
  {
    id: "overlay",
    num: "01",
    tag: "ИНТЕРФЕЙС И ОВЕРЛЕЙ",
    title: "Лёгкий оверлей и настройка картинки",
    desc: "Лёгкий оверлей для Rust: FPS, пинг и нагрузка без внедрения в память игры. Плюс настройка цветовых фильтров и прицелов под ваш взгляд.",
    bullets: [
      "FPS, пинг и нагрузка поверх игры",
      "Без внедрения в память процесса",
      "Цветовые фильтры и прицелы",
    ],
  },
  {
    id: "system",
    num: "02",
    tag: "СИСТЕМА И ПАМЯТЬ",
    title: "Твики Windows и умная очистка ОЗУ",
    desc: "Безопасные твики Windows 10/11: отключение лишних фоновых служб и умная очистка ОЗУ, чтобы не было фризов в бою.",
    bullets: [
      "Твики Windows 10/11",
      "Отключение лишних фоновых служб",
      "Умная очистка ОЗУ",
    ],
  },
  {
    id: "hardware",
    num: "03",
    tag: "ЖЕЛЕЗО И BIOS",
    title: "GPU, CPU, разгон ОЗУ и BIOS",
    desc: "Понятные профили и пошаговые инструкции по настройке GPU и CPU, разгону оперативной памяти и ужатию таймингов. Без риска «синего экрана» с первого шага.",
    bullets: [
      "Профили для GPU и CPU",
      "Разгон оперативной памяти",
      "Ужатие таймингов и BIOS",
    ],
  },
];

export default function Launcher3D() {
  const [openId, setOpenId] = useState<string | null>(CORE_MODULES[0].id);

  return (
    <section id="project" className="relative overflow-hidden py-24 md:py-32">
      <ShapeField preset="project" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
        <SectionHead num="02" title="О ПРОЕКТЕ" sub="LAUNCHER // MODULES" accent="bg-electric text-paper" />

        {/* История проекта */}
        <div className="mb-10 grid gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal variant="up">
            <p className="text-xl font-bold leading-snug tracking-[-0.01em] text-paper md:text-2xl">
              Я сам играю в Rust. И мне надоело, что почти каждый «ускоритель» оказывался
              мусором:{" "}
              <span className="bg-signal px-1.5 text-paper">реклама</span>, лишние процессы в
              фоне и громкое обещание «+500 FPS», которого просто не существует.
            </p>
          </Reveal>
          <Reveal variant="up" delay={120}>
            <p className="text-base font-medium leading-relaxed text-paper/80 md:text-lg">
              Поэтому я делаю свой инструмент: честный, без рекламы и фейковых цифр. SHIFT
              задуман как одно место, где собрано всё нужное. Ниже — три направления проекта.
            </p>
          </Reveal>
        </div>

        {/* Принципы проекта — объёмные плашки */}
        <Reveal variant="up" delay={160}>
          <div className="mb-16 flex flex-wrap gap-x-8 gap-y-6">
            <Plate3D z={44} depth={6} shadow="#E61E14" edge="#0A0A0A" className="border-2 border-ink bg-volt px-4 py-2.5 text-ink">
              <span className="font-mono text-[11px] font-extrabold tracking-[0.22em]">БЕЗ РЕКЛАМЫ</span>
            </Plate3D>
            <Plate3D z={32} depth={6} shadow="#0057FF" edge="#0A0A0A" className="border-2 border-ink bg-paper px-4 py-2.5 text-ink">
              <span className="font-mono text-[11px] font-extrabold tracking-[0.22em]">БЕЗ ФЕЙКОВЫХ «+500 FPS»</span>
            </Plate3D>
            <Plate3D z={50} depth={6} shadow="#FF1E6E" edge="#0A0A0A" className="border-2 border-ink bg-electric px-4 py-2.5 text-paper">
              <span className="font-mono text-[11px] font-extrabold tracking-[0.22em]">ВСЁ МОЖНО ОТКАТИТЬ</span>
            </Plate3D>
            <Plate3D z={38} depth={6} shadow="#00A86B" edge="#0A0A0A" className="border-2 border-ink bg-signal px-4 py-2.5 text-paper">
              <span className="font-mono text-[11px] font-extrabold tracking-[0.22em]">ДЕЛАЕТ ОДИН ЧЕЛОВЕК</span>
            </Plate3D>
          </div>
        </Reveal>

        {/* SHIFT.CORE — модули проекта (единый стиль SYS.MONITOR) */}
        <Reveal variant="persp" delay={120}>
          <div className="scene-1400 relative">
            <div className="p3d relative mx-auto max-w-[1020px]">
              {/* Честная метка концепта — парит над окном */}
              <div
                className="absolute bottom-full left-0 z-20 mb-4"
                style={{ transform: "translateZ(50px)" }}
              >
                <ConceptTag />
              </div>

              {/* Экструзия и база */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-electric"
                style={{ transform: "translate3d(16px, 16px, -70px)" }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-paper"
                style={{ transform: "translate3d(8px, 8px, -36px)" }}
              />
              <div aria-hidden="true" className="absolute inset-0 bg-[#0d0d0d]" style={{ transform: "translateZ(-12px)" }} />

              {/* Окно */}
              <div className="p3d relative border-2 border-ink bg-[#191919]">
                {/* Шапка окна: три цветных квадрата + подпись */}
                <div className="flex items-center gap-3 border-b-2 border-ink bg-[#2C2C2C] px-5 py-3">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="h-3 w-3 bg-signal" />
                    <span className="h-3 w-3 bg-volt" />
                    <span className="h-3 w-3 bg-electric" />
                  </span>
                  <p className="font-mono text-[11px] font-extrabold tracking-[0.24em] text-paper/90">
                    SHIFT.CORE // МОДУЛИ ПРОЕКТА
                  </p>
                  <p className="ml-auto font-mono text-[10px] tracking-[0.2em] text-paper/45">КОНЦЕПТ ●</p>
                </div>

                {/* Нумерованные строки-карточки */}
                <div className="min-h-[420px]">
                  {CORE_MODULES.map((m, idx) => {
                    const isOpen = openId === m.id;
                    return (
                      <div key={m.id} className="border-b border-[#2e2e2e]">
                        <button
                          type="button"
                          onClick={() => setOpenId(isOpen ? null : m.id)}
                          aria-expanded={isOpen}
                          data-cursor-hover
                          className="grid w-full grid-cols-[60px_minmax(0,1fr)_32px] items-center gap-4 px-5 py-6 text-left transition-transform duration-200 hover:translate-x-1 md:grid-cols-[72px_minmax(0,1fr)_36px]"
                        >
                          {/* Номер */}
                          <span className="flex flex-col items-start gap-1.5">
                            <span
                              className={`flex h-12 w-12 items-center justify-center text-xl font-black transition-colors duration-300 md:h-14 md:w-14 ${
                                isOpen ? "bg-signal text-paper" : "bg-[#2C2C2C] text-paper"
                              }`}
                            >
                              {m.num}
                            </span>
                            <span className="hidden font-mono text-[9px] tracking-[0.2em] text-paper/40 md:block">
                              MOD.0{idx + 1}
                            </span>
                          </span>

                          {/* Красная техническая подпись + заголовок */}
                          <span className="min-w-0">
                            <span className="block font-mono text-[10px] font-extrabold tracking-[0.22em] text-signal">
                              {m.tag}
                            </span>
                            <span className="mt-1.5 block text-[20px] font-black leading-[1.05] tracking-[-0.03em] text-paper md:text-[26px]">
                              {m.title}
                            </span>
                          </span>

                          <ChevronDown
                            className={`h-7 w-7 justify-self-end text-paper/70 transition-transform duration-300 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {/* Раскрывающееся описание */}
                        <div className={`acc-body ${isOpen ? "is-open" : ""}`}>
                          <div className="acc-inner">
                            <div className="grid gap-5 border-t border-[#3a3a3a] bg-[#151515] px-5 py-6 md:grid-cols-[1.3fr_1fr] md:pl-[108px]">
                              <p className="text-[15px] leading-relaxed text-paper/85">{m.desc}</p>
                              <ul className="space-y-2.5">
                                {m.bullets.map((b) => (
                                  <li key={b} className="flex items-start gap-2.5 text-[13.5px] text-paper/80">
                                    <span className="mt-[5px] h-2.5 w-2.5 shrink-0 bg-signal" aria-hidden="true" />
                                    {b}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Нижняя строка */}
                <div className="flex items-center gap-4 border-t-2 border-ink bg-[#2C2C2C] px-5 py-2.5 font-mono text-[9.5px] tracking-[0.18em] text-paper/50">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 bg-jade" aria-hidden="true" /> КОНЦЕПТ
                  </span>
                  <span>3 НАПРАВЛЕНИЯ</span>
                  <span className="ml-auto hidden sm:block">// SHIFT. SYS.TWEAKER v0.1</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <SwissRule color="bg-paper" delay={120} className="mt-16" />
      </div>
    </section>
  );
}
