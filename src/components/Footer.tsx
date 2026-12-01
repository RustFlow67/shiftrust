import { CONTACT_EMAIL, NAV_ITEMS } from "../lib/data";
import { scrollToSection } from "../lib/hooks";
import { ColorStrip } from "./ui";

/* ============================================================
   // SHIFT. — FOOTER
   Минималистичный: логотип, прямая ссылка на почту и честная
   пометка о независимости от Facepunch Studios.
   ============================================================ */

export default function Footer() {
  return (
    <footer className="relative z-10 bg-ink text-paper">
      <ColorStrip />

      <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-14 md:grid-cols-12 md:px-12">
        {/* Логотип */}
        <div className="md:col-span-5">
          <p className="text-4xl font-black tracking-[-0.04em]">
            <span className="text-signal">//</span> SHIFT.
          </p>
          <p className="mt-3 max-w-xs font-mono text-[10px] leading-relaxed tracking-[0.22em] text-paper/55">
            SYS.TWEAKER // RUST EDITION.
            <br />
            ОПТИМИЗАЦИЯ ПК ПОД ИГРУ.
            <br />
            СДЕЛАНО ОДНИМ ЧЕЛОВЕКОМ.
          </p>
        </div>

        {/* Контакты */}
        <div className="md:col-span-4">
          <p className="mb-3 font-mono text-[10px] font-extrabold tracking-[0.3em] text-volt">
            // СВЯЗЬ
          </p>
          {/*
            TODO: ЗАМЕНИТЕ EMAIL НА СВОЙ.
            Адрес задаётся одной константой CONTACT_EMAIL
            в файле src/lib/data.ts — правите её, и ссылка
            во всём сайте обновляется автоматически.
          */}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-xl font-black tracking-[-0.02em] text-paper underline decoration-signal decoration-4 underline-offset-[6px] transition-colors hover:bg-paper hover:text-ink"
          >
            {CONTACT_EMAIL} ↗
          </a>
          <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-paper/45">
            ИДЕИ // БАГИ // ПРЕДЛОЖЕНИЯ — ПИШИТЕ ПРЯМО СЮДА
          </p>
        </div>

        {/* Навигация + наверх */}
        <div className="md:col-span-3 md:text-right">
          <p className="mb-3 font-mono text-[10px] font-extrabold tracking-[0.3em] text-volt">
            // НАВИГАЦИЯ
          </p>
          <nav className="flex flex-col gap-1.5 md:items-end" aria-label="Навигация в футере">
            {NAV_ITEMS.map((n) => ({ id: n.id, label: `${n.num} / ${n.label}` })).map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => scrollToSection(l.id)}
                className="font-mono text-[11px] font-bold tracking-[0.18em] text-paper/70 transition-colors hover:text-volt"
              >
                {l.label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              try {
                window.scrollTo({ top: 0, behavior: "smooth" });
              } catch {
                /* no-op */
              }
            }}
            className="btn-swiss mt-5 border-2 border-paper/60 px-4 py-2 font-mono text-[10px] font-extrabold tracking-[0.25em] text-paper hover:bg-volt hover:text-ink"
          >
            НАВЕРХ ↑
          </button>
        </div>
      </div>

      {/* Честный блок от автора о разработке с ИИ */}
      <div className="border-t border-white/10">
        <div className="mx-auto grid max-w-[1400px] gap-4 px-6 py-10 md:grid-cols-[220px_1fr] md:gap-10 md:px-12">
          <p className="inline-flex items-center gap-2 self-start border-2 border-volt px-3 py-2 font-mono text-[10px] font-extrabold tracking-[0.18em] text-volt">
            <span className="h-2 w-2 shrink-0 bg-volt" aria-hidden="true" />
            // ЧЕСТНО О РАЗРАБОТКЕ
          </p>
          <p className="max-w-3xl text-[15px] font-medium leading-relaxed text-paper/75">
            Этот сайт создан с помощью ИИ — я сам не умею кодить, и само приложение тоже
            будет создано с помощью ИИ. У меня нет опыта в программировании, но я хочу
            сделать продукт максимально качественно и удобно: такое приложение, которым
            я бы с удовольствием пользовался сам.
          </p>
        </div>
      </div>

      {/* Нижняя строка */}
      <div className="border-t border-paper/15">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-6 py-5 font-mono text-[9.5px] tracking-[0.2em] text-paper/45 md:flex-row md:items-center md:justify-between md:px-12">
          <p>© 2026 // SHIFT. ALL TWEAKS RESERVED.</p>
          <p className="text-paper/70">
            НЕ СВЯЗАНО С <span className="font-bold text-signal">FACEPUNCH STUDIOS</span> // RUST IS A TRADEMARK OF FACEPUNCH STUDIOS
          </p>
          <p>SWISS MODERNISM // NO GLASSMORPHISM</p>
        </div>
      </div>
    </footer>
  );
}