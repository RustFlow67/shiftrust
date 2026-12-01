import { NAV_ITEMS } from "../lib/data";
import { scrollToSection, useActiveSection } from "../lib/hooks";
import { ColorStrip } from "./ui";

/* ============================================================
   // SHIFT. — FIXED HEADER
   Слева: логотип «// SHIFT.». По центру: пункты разделов
   с плавным скроллом. Справа — чистое швейцарское пространство.
   ============================================================ */

const IDS = NAV_ITEMS.map((n) => n.id);

export default function Header() {
  const active = useActiveSection(IDS);

  return (
    <header className="fixed inset-x-0 top-0 z-[90]">
      <ColorStrip />
      <div className="relative flex h-16 items-center border-b border-white/15 bg-[#0A0A0A]/60 backdrop-blur-md">
        {/* Логотип */}
        <button
          type="button"
          onClick={() => {
            try {
              window.scrollTo({ top: 0, behavior: "smooth" });
            } catch {
              /* no-op */
            }
          }}
          className="absolute left-4 flex items-baseline gap-0 text-xl font-black tracking-[-0.04em] text-paper transition-colors hover:text-volt md:left-8"
          aria-label="// SHIFT. — наверх"
        >
          <span className="text-signal">//</span>&nbsp;SHIFT.
        </button>

        {/* Центральная навигация */}
        <nav
          aria-label="Разделы сайта"
          className="absolute left-1/2 flex -translate-x-1/2 items-stretch"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`group border-l border-white/15 px-3 py-2 font-mono text-[10px] font-bold tracking-[0.16em] transition-colors duration-150 last:border-r md:px-4 md:text-[11px] ${
                  isActive
                    ? "bg-volt text-ink"
                    : "text-paper/95 hover:bg-paper hover:text-ink"
                }`}
              >
                <span className={isActive ? "text-ink" : "text-signal"}>
                  {item.num}
                </span>
                <span className="mx-1.5 opacity-60">/</span>
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Правая часть — чистое пространство по швейцарской сетке */}
      </div>
    </header>
  );
}