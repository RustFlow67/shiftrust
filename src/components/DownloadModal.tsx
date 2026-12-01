import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, X } from "lucide-react";
import { CONTACT_EMAIL } from "../lib/data";
import { copyTextSafely } from "../lib/hooks";

/* ============================================================
   // SHIFT. — DOWNLOAD MODAL
   Честное сообщение о статусе сборки v0.1 + копирование email
   в буфер обмена (Clipboard API -> fallback execCommand).
   ============================================================ */

type CopyState = "idle" | "copied" | "failed";

export default function DownloadModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const panelRef = useRef<HTMLDivElement>(null);

  // Esc + блокировка скролла + фокус
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    try {
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
      panelRef.current?.focus();
    } catch {
      /* no-op */
    }
    return () => {
      try {
        window.removeEventListener("keydown", onKey);
        document.body.style.overflow = "";
      } catch {
        /* no-op */
      }
    };
  }, [open, onClose]);

  const handleCopy = async () => {
    const ok = await copyTextSafely(CONTACT_EMAIL);
    setCopyState(ok ? "copied" : "failed");
    try {
      window.setTimeout(() => setCopyState("idle"), 2600);
    } catch {
      /* no-op */
    }
  };

  if (!open) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[110] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Статус установки SHIFT"
    >
      {/* Плотный фон без glassmorphism */}
      <div className="absolute inset-0 bg-ink/85" onClick={onClose} aria-hidden="true" />

      <div
        ref={panelRef}
        tabIndex={-1}
        className="animate-modal-in relative w-full max-w-lg border-4 border-ink bg-paper text-ink shadow-[14px_14px_0_#E61E14] focus:outline-none"
      >
        {/* Цветная шапка модалки */}
        <div className="flex items-center justify-between border-b-4 border-ink bg-volt px-5 py-3">
          <p className="font-mono text-[10px] font-extrabold tracking-[0.3em] text-ink">
            BUILD STATUS // v0.1
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно"
            className="flex h-8 w-8 items-center justify-center border-2 border-ink bg-paper transition-colors hover:bg-signal hover:text-paper"
          >
            <X className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 md:p-8">
          {/* Геометрия */}
          <div className="mb-4 flex gap-1.5" aria-hidden="true">
            <span className="h-3 w-10 bg-signal" />
            <span className="h-3 w-10 bg-electric" />
            <span className="h-3 w-10 bg-jade" />
            <span className="h-3 w-10 bg-magenta" />
          </div>

          <h3 className="text-3xl font-black tracking-[-0.04em]">
            СКОРО В ЭФИРЕ<span className="text-signal">.</span>
          </h3>

          <p className="mt-4 text-[15px] font-medium leading-relaxed text-ink/85">
            Установщик SHIFT v0.1 сейчас находится в финальной сборке и скоро
            появится здесь. Хотите протестировать первым или предложить функцию?
            Напишите мне на почту!
          </p>

          {/* Email + копирование */}
          <div className="mt-6 border-2 border-ink bg-ink">
            <div className="flex items-stretch">
              <span className="flex min-w-0 flex-1 items-center px-4 py-3 font-mono text-[12px] font-bold tracking-[0.04em] text-paper">
                <span className="truncate select-all">{CONTACT_EMAIL}</span>
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className={`flex shrink-0 items-center gap-2 border-l-2 border-ink px-4 font-mono text-[10px] font-extrabold tracking-[0.18em] transition-colors ${
                  copyState === "copied"
                    ? "bg-jade text-ink"
                    : copyState === "failed"
                    ? "bg-volt text-ink"
                    : "bg-signal text-paper hover:bg-volt hover:text-ink"
                }`}
              >
                {copyState === "copied" ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                    СКОПИРОВАНО
                  </>
                ) : copyState === "failed" ? (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    ВЫДЕЛИТЕ ВРУЧНУЮ
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    КОПИРОВАТЬ
                  </>
                )}
              </button>
            </div>
          </div>

          {copyState === "failed" && (
            <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-signal">
              {"// буфер недоступен — выделите адрес мышью и скопируйте (Ctrl+C)"}
            </p>
          )}

          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Тестер SHIFT v0.1")}`}
            className="btn-swiss hard-shadow-sm mt-5 inline-flex w-full items-center justify-center gap-2.5 border-2 border-ink bg-electric px-5 py-3.5 font-mono text-[11px] font-extrabold tracking-[0.2em] text-paper hover:bg-ink"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            НАПИСАТЬ ПИСЬМО — СТАТЬ ТЕСТЕРОМ ↗
          </a>

          <p className="mt-4 text-center font-mono text-[9px] tracking-[0.22em] text-ink/45">
            ОТВЕЧАЮ НА КАЖДОЕ ПИСЬМО // {CONTACT_EMAIL}
          </p>
        </div>
      </div>
    </div>
  );
}