import { useCallback, useState } from "react";
import { Mail } from "lucide-react";
import { CONTACT_EMAIL } from "../lib/data";
import { useTilt } from "../lib/motion";
import { ConceptTag, Plate3D } from "./Plate3D";
import { ShapeField } from "./Shapes";
import { Reveal, SectionHead } from "./ui";

/* ============================================================
   // SHIFT. — SEC.01 «О НАС» :: INTERACTIVE 3D BOOK
   - Секция БЕЗ overflow-hidden и с высоким z-index: книга
     физически выходит за верхнюю и нижнюю границы белой полосы
     поверх тёмного видео-пространства.
   - Книга увеличена (scale 1.12 → 1.35 по ширине экрана).
   - Левая страница (оборот обложки): «КТО Я И КАК НАЧАЛ».
     Правая страница: «ДЛЯ ЧЕГО ЭТОТ ПРОЕКТ И ЧТО ДАЛЬШЕ».
   ============================================================ */

const MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "Идея для SHIFT v0.1"
)}`;

export default function Book3D() {
  const [open, setOpen] = useState(false);
  const tilt = useTilt<HTMLDivElement>(9, -14, 12, 9);
  const toggle = useCallback(() => setOpen((v) => !v), []);

  return (
    <section id="about" className="relative z-30 overflow-visible">
      {/* Заголовок раздела — на тёмном видео-пространстве */}
      <div className="relative mx-auto max-w-[1400px] px-6 pt-24 md:px-12 md:pt-32">
        <SectionHead num="01" title="О НАС" sub="ABOUT // ДНЕВНИК" accent="bg-signal text-paper" />
      </div>

      {/* Белая полоса: книга вылезает за её верх и низ */}
      <div className="relative bg-paper text-ink">
        <div className="bg-blueprint-ink pointer-events-none absolute inset-0" aria-hidden="true" />
        <ShapeField preset="about" />

        <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-10 md:px-12 lg:grid-cols-12">
          {/* Левая колонка — короткий манифест */}
          <div className="max-w-[340px] lg:col-span-4">
            <Reveal variant="up">
              <p className="text-3xl font-black leading-[1.02] tracking-[-0.04em] md:text-[34px]">
                Один человек.
                <br />
                <span className="bg-electric px-1.5 text-paper">Один честный</span>
                <br />
                инструмент.
              </p>
            </Reveal>
            <Reveal variant="up" delay={120}>
              <p className="mt-5 text-[15px] font-medium leading-relaxed text-ink/80">
                Я сам играю в Rust и устал от «ускорителей» с рекламой и обещанием +500 FPS.
                Открой книгу: там вся история целиком, без пресс-релизов.
              </p>
            </Reveal>
            <Reveal variant="up" delay={200}>
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-5">
                <Plate3D z={26} depth={5} shadow="#0A0A0A" edge="#E61E14" className="border-2 border-ink bg-volt px-3 py-1.5">
                  <span className="font-mono text-[10px] font-extrabold tracking-[0.2em]">1 АВТОР</span>
                </Plate3D>
                <Plate3D z={34} depth={5} shadow="#0A0A0A" edge="#FFD600" className="border-2 border-ink bg-magenta px-3 py-1.5 text-paper">
                  <span className="font-mono text-[10px] font-extrabold tracking-[0.2em]">0 РЕКЛАМЫ</span>
                </Plate3D>
                <Plate3D z={42} depth={5} shadow="#0A0A0A" edge="#0057FF" className="border-2 border-ink bg-jade px-3 py-1.5 text-paper">
                  <span className="font-mono text-[10px] font-extrabold tracking-[0.2em]">0 ФЕЙКОВЫХ «+500 FPS»</span>
                </Plate3D>
              </div>
            </Reveal>
            <Reveal variant="up" delay={280}>
              <button
                type="button"
                onClick={toggle}
                data-cursor-hover
                className="btn-swiss hard-shadow mt-9 inline-flex items-center gap-3 border-2 border-ink bg-ink px-6 py-3.5 font-mono text-xs font-extrabold tracking-[0.22em] text-paper hover:bg-signal"
              >
                <span className={`inline-block h-2.5 w-2.5 ${open ? "bg-volt" : "bg-signal"}`} aria-hidden="true" />
                {open ? "ЗАКРЫТЬ КНИГУ" : "ОТКРЫТЬ КНИГУ"}
              </button>
              <p className="mt-3 font-mono text-[10px] tracking-[0.25em] text-ink/50">
                {"// КНИГА КЛИКАБЕЛЬНА"}
              </p>
            </Reveal>
          </div>

          {/* Правая колонка — увеличенная 3D-сцена книги */}
          <div className="lg:col-span-8">
            <Reveal variant="persp" delay={140}>
              <div className="relative origin-center lg:scale-[1.12] xl:scale-[1.22] 2xl:scale-[1.35]">
                <div className="scene relative" onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave}>
                  {/* Центрирующая обёртка: закрытая книга по центру, открытая — на весь разворот */}
                  <div
                    className="relative mx-auto w-full max-w-[760px]"
                    style={{
                      transform: open ? "translateX(0%)" : "translateX(-25%)",
                      transition: "transform 1.15s cubic-bezier(0.62, 0.05, 0.18, 1)",
                    }}
                  >
                    {/* Глубокая тень на «полу» */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-10 h-16 rounded-[50%] bg-black/80 blur-2xl transition-all duration-1000"
                      style={{ left: open ? "2%" : "28%", right: "-4%" }}
                    />

                    <div
                      ref={tilt.ref}
                      className={`p3d relative h-[460px] w-full lg:h-[600px] ${open ? "book-open" : ""}`}
                      role="button"
                      tabIndex={0}
                      aria-expanded={open}
                      aria-label={open ? "Закрыть книгу" : "Открыть книгу"}
                      data-cursor-hover
                      onClick={toggle}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggle();
                        }
                      }}
                    >
                      {/* ---- Блок страниц справа: толщина книги ---- */}
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={`r-${i}`}
                          aria-hidden="true"
                          className="absolute inset-y-0 left-1/2 right-0 border-2 border-ink bg-[#F1F1EA]"
                          style={{ transform: `translate3d(${i * 6}px, ${i * 6}px, ${-6 - i * 5}px)` }}
                        />
                      ))}
                      {/* ---- Блок страниц слева (виден, когда книга открыта) ---- */}
                      {[1, 2, 3].map((i) => (
                        <div
                          key={`l-${i}`}
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 right-1/2 border-2 border-ink bg-[#F1F1EA] transition-opacity duration-700"
                          style={{
                            opacity: open ? 1 : 0,
                            transform: `translate3d(${-i * 6}px, ${i * 6}px, ${-6 - i * 5}px)`,
                          }}
                        />
                      ))}

                      {/* ---- Правая страница (статичная): «ДЛЯ ЧЕГО ЭТОТ ПРОЕКТ И ЧТО ДАЛЬШЕ» ---- */}
                      <div
                        className="absolute inset-y-0 left-1/2 right-0 overflow-hidden border-2 border-ink bg-[#FBFBF7]"
                        style={{ transform: "translateZ(-2px)" }}
                      >
                        <div className="page-shade-left pointer-events-none absolute inset-0" aria-hidden="true" />
                        <div className="relative flex h-full flex-col p-5 lg:p-7">
                          <div className="flex items-center justify-between border-b-2 border-ink pb-2">
                            <span className="font-mono text-[8.5px] font-bold tracking-[0.2em] text-ink/60">
                              SHIFT // ДНЕВНИК РАЗРАБОТКИ
                            </span>
                            <span className="bg-ink px-1.5 py-0.5 font-mono text-[9px] font-bold text-paper">стр. 02</span>
                          </div>

                          <p className="mt-4 font-mono text-[9px] font-extrabold tracking-[0.3em] text-ink/55">ГЛАВА 02</p>
                          <h3 className="mt-1.5 text-[22px] font-black leading-[0.98] tracking-[-0.04em] text-electric lg:text-[26px]">
                            ДЛЯ ЧЕГО ЭТОТ ПРОЕКТ
                            <br />И ЧТО ДАЛЬШЕ
                          </h3>

                          <p className="mt-3 text-justify text-[12.5px] font-medium leading-[1.55] text-ink lg:text-[13.5px]">
                            SHIFT — это один честный инструмент для игроков, где в одном месте собрано всё нужное:
                            лёгкий оверлей и фильтры для Rust, твики Windows, настройки GPU и CPU, разгон ОЗУ и
                            ужатие таймингов, гайды по BIOS. Цель простая: помочь выжать максимум стабильного FPS на
                            вашем ПК, каким бы он ни был, и честно показать, что именно поменялось. Я только
                            начинаю, поэтому ваши идеи важнее любых моих планов. Напишите мне на почту, какие
                            функции добавить в следующих версиях.
                          </p>

                          <div className="mt-auto pt-3">
                            <a
                              href={MAILTO}
                              onClick={(e) => e.stopPropagation()}
                              data-cursor-hover
                              className="btn-swiss hard-shadow-sm inline-flex items-center gap-2.5 border-2 border-ink bg-signal px-3.5 py-2.5 font-mono text-[10.5px] font-extrabold tracking-[0.12em] text-paper hover:bg-ink"
                            >
                              <Mail className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                              НАПИСАТЬ ИДЕИ НА ПОЧТУ ↗
                            </a>
                            <p className="mt-2 font-mono text-[9px] tracking-[0.18em] text-ink/50">
                              {CONTACT_EMAIL} // ОТВЕЧАЮ ЛИЧНО
                            </p>
                          </div>

                          {/* Закладка */}
                          <div
                            aria-hidden="true"
                            className="ribbon-notch absolute -top-2 right-6 flex h-24 w-8 items-start justify-center bg-signal pt-2"
                          >
                            <span className="vertical-rl font-mono text-[8px] font-extrabold tracking-[0.3em] text-paper">
                              IDEA?
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* ---- Корешок ---- */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-y-0 flex w-[26px] items-center justify-center border-2 border-ink bg-ink"
                        style={{ left: "calc(50% - 26px)", transform: "translateZ(8px)" }}
                      >
                        <span className="vertical-rl font-mono text-[8px] font-extrabold tracking-[0.32em] text-volt">
                          SHIFT // ДНЕВНИК РАЗРАБОТКИ
                        </span>
                      </div>

                      {/* ---- Обложка (открывается) ---- */}
                      <div className="book-cover p3d absolute inset-y-0 left-1/2 right-0">
                        {/* Лицо обложки — швейцарский плакат */}
                        <div
                          className="backface-hidden absolute inset-0 overflow-hidden border-[3px] border-ink bg-volt"
                          style={{ transform: "translateZ(16px)", boxShadow: "18px 18px 0 rgba(10,10,10,0.32)" }}
                        >
                          <div className="flex h-full flex-col p-6 lg:p-8">
                            <div className="flex items-start justify-between">
                              <p className="text-3xl font-black tracking-[-0.04em] text-ink lg:text-4xl">
                                <span className="text-signal">//</span> SHIFT.
                              </p>
                              <span className="h-8 w-8 bg-signal" aria-hidden="true" />
                            </div>

                            <div className="mt-8 bg-ink px-4 py-3 lg:mt-12">
                              <p className="text-2xl font-black leading-none tracking-[-0.03em] text-paper lg:text-[34px]">
                                ДНЕВНИК
                                <br />
                                РАЗРАБОТКИ
                              </p>
                            </div>

                            <p className="mt-4 font-mono text-[10px] font-bold tracking-[0.26em] text-ink/70">
                              VOL. 01 // ОТ ПЕРВОГО ЛИЦА
                            </p>

                            <div className="mt-auto flex items-end justify-between">
                              <div
                                aria-hidden="true"
                                className="h-10 w-32"
                                style={{
                                  background:
                                    "repeating-linear-gradient(90deg,#0A0A0A 0 3px,transparent 3px 6px,#0A0A0A 6px 10px,transparent 10px 12px)",
                                }}
                              />
                              <span className="h-6 w-6 rounded-full bg-jade" aria-hidden="true" />
                            </div>
                          </div>
                          <div aria-hidden="true" className="absolute -right-10 top-16 h-4 w-56 rotate-45 bg-signal" />
                        </div>

                        {/* Оборот обложки — левая страница: «КТО Я И КАК НАЧАЛ» */}
                        <div className="book-cover-face-back backface-hidden absolute inset-0 overflow-hidden border-[3px] border-ink bg-[#FBFBF7]">
                          <div className="page-shade-right pointer-events-none absolute inset-0" aria-hidden="true" />
                          <div className="relative flex h-full flex-col p-5 lg:p-7">
                            <span
                              aria-hidden="true"
                              className="text-outline-ink absolute -right-1 -top-5 select-none text-[120px] font-black leading-none tracking-[-0.05em] opacity-15"
                            >
                              01
                            </span>

                            <p className="font-mono text-[9px] font-extrabold tracking-[0.3em] text-ink/55">
                              ГЛАВА 01 // О РАЗРАБОТЧИКЕ
                            </p>
                            <h3 className="mt-1.5 text-[22px] font-black leading-[0.98] tracking-[-0.04em] text-signal lg:text-[26px]">
                              КТО Я И<br />КАК НАЧАЛ
                            </h3>

                            <p className="dropcap mt-3 text-justify text-[12.5px] font-medium leading-[1.55] text-ink lg:text-[13.5px]">
                              Я молодой разработчик и вайбкодер. Только начинаю свой путь: пишу код вместе с ИИ,
                              учусь на ходу и не притворяюсь большой студией. Я сам играю в Rust, и мне надоело
                              гоняться за «ускорителями». Скачиваешь очередную программу, а внутри реклама,
                              мусорный софт, лишние процессы и обещание «+500 FPS», которого не бывает. Тогда я
                              решил сделать то, чем сам хотел бы пользоваться: без рекламы, без телеметрии и без
                              фейковых цифр.
                            </p>

                            <p className="mt-auto pt-3 font-mono text-[9px] font-bold tracking-[0.2em] text-ink/55">
                              — АВТОР SHIFT, ИГРОК И ВАЙБКОДЕР
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Честная метка концепта */}
                  <div className="relative mt-16 flex justify-center">
                    <ConceptTag />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Тёмная полоса под белым фоном — сюда выходит нижняя часть книги */}
      <div className="h-36 md:h-52" aria-hidden="true" />
    </section>
  );
}
