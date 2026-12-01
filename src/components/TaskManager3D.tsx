import { useEffect, useRef, useState } from "react";
import { ChevronDown, Cpu, ShieldCheck, type LucideIcon } from "lucide-react";
import { FAQ, REQUIREMENTS } from "../lib/data";
import { useTilt } from "../lib/motion";
import { ConceptTag } from "./Plate3D";
import { ShapeField } from "./Shapes";
import { Reveal, SectionHead, SwissRule } from "./ui";

/* ============================================================
   // SHIFT. — SEC.04 «СИСТЕМА И FAQ» :: 3D SYSTEM MONITOR
   Абстрактная стилизация системного монитора в духе швейцарского
   модернизма (НЕ копия Windows): тёмная объёмная карточка,
   три живых графика нагрузки, крупные строки требований
   и переключатель на вкладку FAQ.
   ============================================================ */

/* ---------- Живые спарклайны (3 графика) ---------- */

interface SeriesSpec {
  key: string;
  label: string;
  hex: string;
  sub: string;
  min: number;
  max: number;
  base: number;
  amp: number;
  spike: number;
}

const SERIES: SeriesSpec[] = [
  { key: "cpu", label: "ЦП", hex: "#0057FF", sub: "ПРОЦЕССОР", min: 0, max: 60, base: 4, amp: 2.4, spike: 0.06 },
  { key: "mem", label: "ПАМЯТЬ", hex: "#FF1E6E", sub: "ОЗУ", min: 8, max: 32, base: 17, amp: 0.7, spike: 0 },
  { key: "disk", label: "ДИСК", hex: "#FFD600", sub: "ХРАНИЛИЩЕ", min: 0, max: 40, base: 1.6, amp: 1.2, spike: 0.08 },
];

const SP_N = 60;
const SP_W = 200;
const SP_H = 64;

function sampleSeries(s: SeriesSpec, t: number, seed: number): number {
  const wave = Math.sin(t * (0.11 + seed * 0.037)) * 0.6 + Math.sin(t * (0.29 + seed * 0.021) + seed) * 0.4;
  const noise = (Math.random() - 0.5) * 0.9;
  const spike = Math.random() < s.spike ? Math.random() * (s.max - s.min) * 0.45 : 0;
  return Math.min(s.max, Math.max(s.min, s.base + wave * s.amp + noise * s.amp * 0.5 + spike));
}

function spLine(arr: number[], min: number, max: number): string {
  const step = SP_W / (arr.length - 1);
  let d = "";
  for (let i = 0; i < arr.length; i += 1) {
    const norm = (arr[i] - min) / (max - min || 1);
    const y = SP_H - 4 - norm * (SP_H - 10);
    d += `${i === 0 ? "M" : "L"}${(i * step).toFixed(1)} ${y.toFixed(1)} `;
  }
  return d.trim();
}

function MetricCard({ spec, index }: { spec: SeriesSpec; index: number }) {
  const pathRef = useRef<SVGPathElement>(null);
  const areaRef = useRef<SVGPathElement>(null);
  const buf = useRef<number[]>(Array.from({ length: SP_N }, () => spec.base));
  const [value, setValue] = useState(spec.base);

  useEffect(() => {
    let raf = 0;
    let last = 0;
    let t = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 120) return;
      last = now;
      t += 1;
      const arr = buf.current;
      arr.shift();
      arr.push(sampleSeries(spec, t, index + 1));
      const d = spLine(arr, spec.min, spec.max);
      pathRef.current?.setAttribute("d", d);
      areaRef.current?.setAttribute("d", `${d} L${SP_W} ${SP_H} L0 ${SP_H} Z`);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [spec, index]);

  useEffect(() => {
    const id = window.setInterval(() => setValue(buf.current[buf.current.length - 1]), 600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="tm-float relative bg-[#222] px-5 pb-3 pt-4">
      <div className="flex items-baseline justify-between gap-2">
        <p className="flex items-center gap-2 font-mono text-[11px] font-extrabold tracking-[0.18em] text-paper/80">
          <span className="h-2.5 w-2.5" style={{ background: spec.hex }} aria-hidden="true" />
          {spec.label}
        </p>
        <p className="font-mono text-[9px] tracking-[0.16em] text-paper/40">{spec.sub}</p>
      </div>
      <p className="mt-1 text-4xl font-black tabular-nums tracking-[-0.04em] text-paper">{Math.round(value)}%</p>
      <div className="sp-wrap">
        <svg viewBox={`0 0 ${SP_W} ${SP_H}`} preserveAspectRatio="none" className="mt-1 h-16 w-full" aria-hidden="true">
          <path ref={areaRef} fill={spec.hex} fillOpacity={0.18} />
          <path ref={pathRef} fill="none" stroke={spec.hex} strokeWidth={2} strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

/* ---------- Вкладки ---------- */

type Tab = "req" | "faq";

const TABS: { id: Tab; label: string; sub: string; icon: LucideIcon }[] = [
  { id: "req", label: "Системные требования", sub: "ПРОЦЕССЫ // 5", icon: Cpu },
  { id: "faq", label: "FAQ / Частые вопросы", sub: "ВОПРОСЫ // 4", icon: ShieldCheck },
];

function HeatMeter({ heat, hex }: { heat: number; hex: string }) {
  const lit = Math.round(heat * 10);
  return (
    <div className="flex w-28 gap-[3px]" aria-hidden="true">
      {Array.from({ length: 10 }).map((_, i) => (
        <span key={i} className="h-3 flex-1" style={{ background: i < lit ? hex : "#333" }} />
      ))}
    </div>
  );
}

/* ---------- Основной компонент ---------- */

export default function TaskManager3D() {
  const [tab, setTab] = useState<Tab>("req");
  const [openReq, setOpenReq] = useState<string | null>(REQUIREMENTS[0].id);
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ[0].id);
  const tilt = useTilt<HTMLDivElement>(4, -6, 8, 6);

  return (
    <section id="system" className="relative overflow-hidden py-24 md:py-32">
      <ShapeField preset="system" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-12">
        <SectionHead num="04" title="СИСТЕМА И FAQ" sub="REQUIREMENTS // MONITOR" accent="bg-magenta text-paper" />

        <Reveal variant="up">
          <p className="mb-16 max-w-2xl text-lg font-medium leading-snug text-paper/85 md:text-xl">
            Честные системные требования и ответы на главные вопросы. Нажмите на строку, чтобы
            раскрыть подробности.
          </p>
        </Reveal>

        <Reveal variant="persp" delay={120}>
          <div className="scene relative" onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave}>
            <div ref={tilt.ref} className="p3d relative mx-auto max-w-[1020px]">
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
                className="absolute inset-0 bg-magenta"
                style={{ transform: "translate3d(16px, 16px, -70px)" }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-paper"
                style={{ transform: "translate3d(8px, 8px, -36px)" }}
              />
              <div aria-hidden="true" className="absolute inset-0 bg-[#0d0d0d]" style={{ transform: "translateZ(-12px)" }} />

              {/* Карточка-монитор */}
              <div className="p3d relative border-2 border-ink bg-[#191919]">
                {/* Шапка */}
                <div className="flex items-center gap-3 border-b-2 border-ink bg-[#2C2C2C] px-5 py-3">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="h-3 w-3 bg-signal" />
                    <span className="h-3 w-3 bg-volt" />
                    <span className="h-3 w-3 bg-electric" />
                  </span>
                  <p className="font-mono text-[11px] font-extrabold tracking-[0.24em] text-paper/90">SYS.MONITOR</p>
                  <p className="ml-auto font-mono text-[10px] tracking-[0.2em] text-paper/45">LIVE ●</p>
                </div>

                {/* Три графика нагрузки */}
                <div className="grid grid-cols-1 gap-px border-b-2 border-ink bg-[#333] sm:grid-cols-3">
                  {SERIES.map((s, i) => (
                    <MetricCard key={s.key} spec={s} index={i} />
                  ))}
                </div>

                {/* Крупный переключатель вкладок */}
                <div className="grid grid-cols-2 border-b-2 border-ink">
                  {TABS.map((t) => {
                    const on = tab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTab(t.id)}
                        aria-selected={on}
                        data-cursor-hover
                        className={`flex items-center gap-3 px-5 py-4 text-left transition-colors duration-200 ${
                          on ? "bg-volt text-ink" : "bg-[#222] text-paper/70 hover:bg-[#2C2C2C] hover:text-paper"
                        }`}
                      >
                        <t.icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                        <span>
                          <span className="block text-[16px] font-black leading-tight tracking-[-0.01em] md:text-[18px]">
                            {t.label}
                          </span>
                          <span className="mt-0.5 block font-mono text-[9px] font-bold tracking-[0.22em] opacity-70">
                            {t.sub}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* ---- Требования: крупные строки ---- */}
                {tab === "req" && (
                  <div className="min-h-[420px]">
                    {REQUIREMENTS.map((r, idx) => {
                      const isOpen = openReq === r.id;
                      const a = Math.round(r.heat * 90).toString(16).padStart(2, "0");
                      return (
                        <div
                          key={r.id}
                          className="border-b border-[#2e2e2e]"
                          style={{ background: `linear-gradient(90deg, ${r.hex}${a} 0%, rgba(25,25,25,0) 80%)` }}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenReq(isOpen ? null : r.id)}
                            aria-expanded={isOpen}
                            data-cursor-hover
                            className="grid w-full grid-cols-[52px_minmax(0,1fr)_auto_28px] items-center gap-4 px-5 py-5 text-left transition-transform duration-200 hover:translate-x-1"
                          >
                            <span
                              className="flex h-12 w-12 items-center justify-center text-xl font-black"
                              style={{ background: r.hex, color: r.hex === "#FFD600" ? "#0A0A0A" : "#F4F4F0" }}
                            >
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="min-w-0">
                              <span className="block font-mono text-[10px] font-bold tracking-[0.22em] text-paper/50">
                                {r.name}
                              </span>
                              <span className="mt-1 block text-[18px] font-bold leading-snug text-paper md:text-[22px]">
                                {r.req}
                              </span>
                            </span>
                            <span className="hidden flex-col items-end gap-2 sm:flex">
                              <span
                                className={`px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                                  r.status === "OK" ? "bg-jade text-ink" : "bg-volt text-ink"
                                }`}
                              >
                                {r.status}
                              </span>
                              <HeatMeter heat={r.heat} hex={r.hex} />
                            </span>
                            <ChevronDown
                              className={`h-6 w-6 text-paper/70 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                              aria-hidden="true"
                            />
                          </button>

                          <div className={`acc-body ${isOpen ? "is-open" : ""}`}>
                            <div className="acc-inner">
                              <div className="grid gap-6 border-t border-[#3a3a3a] bg-[#151515] px-5 py-5 md:grid-cols-[1.2fr_1fr] md:pl-[88px]">
                                <p className="text-[14.5px] leading-relaxed text-paper/85">{r.detail}</p>
                                <ul className="space-y-2">
                                  {r.points.map((p) => (
                                    <li key={p} className="flex items-start gap-2.5 text-[13px] text-paper/80">
                                      <span className="mt-1 h-2.5 w-2.5 shrink-0" style={{ background: r.hex }} aria-hidden="true" />
                                      {p}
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
                )}

                {/* ---- FAQ: крупные карточки ---- */}
                {tab === "faq" && (
                  <div className="min-h-[420px] space-y-3 p-4 md:p-5">
                    {FAQ.map((f, idx) => {
                      const isOpen = openFaq === f.id;
                      return (
                        <div
                          key={f.id}
                          className={`border-2 transition-colors duration-300 ${
                            isOpen ? "border-magenta bg-[#2C2C2C]" : "border-[#3a3a3a] bg-[#222] hover:border-[#5a5a5a]"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? null : f.id)}
                            aria-expanded={isOpen}
                            data-cursor-hover
                            className="flex w-full items-center gap-4 px-4 py-4 text-left md:px-5 md:py-5"
                          >
                            <span
                              className={`w-10 shrink-0 text-3xl font-black leading-none tabular-nums transition-colors duration-300 ${
                                isOpen ? "text-magenta" : "text-paper/25"
                              }`}
                            >
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-mono text-[9px] font-extrabold tracking-[0.22em] text-magenta">
                                {f.tag}
                              </span>
                              <span className="mt-1 block text-[16px] font-bold leading-snug text-paper md:text-[19px]">
                                {f.q}
                              </span>
                            </span>
                            <ChevronDown
                              className={`h-6 w-6 shrink-0 text-paper/70 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                              aria-hidden="true"
                            />
                          </button>
                          <div className={`acc-body ${isOpen ? "is-open" : ""}`}>
                            <div className="acc-inner">
                              <p className="px-4 pb-6 text-[14.5px] leading-relaxed text-paper/85 md:pl-[76px] md:pr-8">
                                {f.a}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Нижняя строка */}
                <div className="flex items-center gap-4 border-t-2 border-ink bg-[#2C2C2C] px-5 py-2.5 font-mono text-[9.5px] tracking-[0.18em] text-paper/50">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 bg-jade" aria-hidden="true" /> ГОТОВ
                  </span>
                  <span>{tab === "req" ? "5 ТРЕБОВАНИЙ" : "4 ВОПРОСА"}</span>
                  <span className="ml-auto hidden sm:block">// SHIFT. SYS.TWEAKER v0.1</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <SwissRule color="bg-ink" delay={120} className="mt-16" />
      </div>
    </section>
  );
}
