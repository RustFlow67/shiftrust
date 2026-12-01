import { useEffect, useState } from "react";

/* ============================================================
   // SHIFT. — INTRO SPLASH
   Экран закрыт швейцарской композицией цветных блоков с
   логотипом «// SHIFT.». Через ~0.35с блоки с эффектом
   глубины (scale 1.15 -> 1.0 + translateZ) раздвигаются
   за 1.1 секунды, погружая пользователя в видео-пространство.
   ============================================================ */

interface BlockSpec {
  bg: string;
  tx: string;
  ty: string;
  tz: string;
  rr: string;
  label?: string;
}

const BLOCKS: BlockSpec[] = [
  // row 1
  { bg: "bg-signal", tx: "-72vw", ty: "-58vh", tz: "-140px", rr: "-9deg", label: "R-01" },
  { bg: "bg-ink", tx: "-18vw", ty: "-84vh", tz: "80px", rr: "5deg" },
  { bg: "bg-volt", tx: "24vw", ty: "-78vh", tz: "-90px", rr: "7deg", label: "V-02" },
  { bg: "bg-electric", tx: "72vw", ty: "-56vh", tz: "110px", rr: "-6deg" },
  // row 2
  { bg: "bg-ink", tx: "-88vw", ty: "6vh", tz: "90px", rr: "11deg" },
  { bg: "bg-volt", tx: "-30vw", ty: "88vh", tz: "-150px", rr: "6deg" },
  { bg: "bg-signal", tx: "30vw", ty: "92vh", tz: "130px", rr: "-5deg", label: "E-03" },
  { bg: "bg-ink", tx: "88vw", ty: "-6vh", tz: "-70px", rr: "-11deg" },
  // row 3
  { bg: "bg-electric", tx: "-66vw", ty: "66vh", tz: "-100px", rr: "8deg" },
  { bg: "bg-jade", tx: "-14vw", ty: "82vh", tz: "70px", rr: "-7deg", label: "J-04" },
  { bg: "bg-ink", tx: "18vw", ty: "76vh", tz: "-120px", rr: "9deg" },
  { bg: "bg-magenta", tx: "70vw", ty: "62vh", tz: "95px", rr: "-8deg" },
];

export default function IntroSplash({ onFinish }: { onFinish: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    // Блокируем скролл, пока экран-затравка закрыт
    try {
      document.body.style.overflow = "hidden";
    } catch {
      /* no-op */
    }

    const t1 = window.setTimeout(() => setLeaving(true), 380);
    const t2 = window.setTimeout(() => setGone(true), 1320);
    const t25 = window.setTimeout(() => onFinish(), 1680);
    const t3 = window.setTimeout(() => {
      try {
        document.body.style.overflow = "";
      } catch {
        /* no-op */
      }
    }, 1750);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t25);
      window.clearTimeout(t3);
      try {
        document.body.style.overflow = "";
      } catch {
        /* no-op */
      }
    };
  }, [onFinish]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[120] overflow-hidden transition-opacity duration-300 ${
        gone ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="scene h-full w-full">
        <div
          className={`intro-stage p3d relative h-full w-full ${
            leaving ? "is-leaving" : ""
          }`}
        >
          {/* Сетка 4x3 цветных блоков */}
          <div className="absolute inset-0 grid grid-cols-4 grid-rows-3">
            {BLOCKS.map((b, i) => (
              <div
                key={i}
                className={`intro-block relative ${b.bg} ${
                  leaving ? "is-out" : ""
                } border border-ink/20`}
                style={
                  {
                    "--tx": b.tx,
                    "--ty": b.ty,
                    "--tz": b.tz,
                    "--rr": b.rr,
                    "--d": `${i * 24}ms`,
                  } as React.CSSProperties
                }
              >
                {b.label && (
                  <span className="absolute bottom-2 left-3 font-mono text-[10px] tracking-[0.2em] text-ink/60">
                    {b.label}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Центральная плашка с логотипом */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`intro-logo bg-ink px-8 py-5 md:px-14 md:py-8 ${
                leaving ? "is-out" : ""
              }`}
              style={{ transform: "translateZ(60px)" }}
            >
              <p className="font-mono text-[10px] tracking-[0.42em] text-volt">
                SYS.TWEAKER // BOOT
              </p>
              <h1 className="mt-1 text-center text-6xl font-black tracking-[-0.04em] text-paper md:text-8xl">
                <span className="text-signal">//</span> SHIFT.
              </h1>
            </div>
          </div>

          {/* Технические угловые подписи */}
          <div
            className={`intro-logo absolute left-4 top-4 font-mono text-[10px] tracking-[0.3em] text-paper md:left-6 md:top-20 ${
              leaving ? "is-out" : ""
            }`}
          >
            LOADING ENV...
          </div>
          <div
            className={`intro-logo absolute bottom-4 right-4 font-mono text-[10px] tracking-[0.3em] text-paper md:bottom-6 md:right-6 ${
              leaving ? "is-out" : ""
            }`}
          >
            v0.1 // X64
          </div>
        </div>
      </div>
    </div>
  );
}