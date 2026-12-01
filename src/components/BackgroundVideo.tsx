import { useEffect, useRef } from "react";
import { YT_VIDEO_ID } from "../lib/data";

/* ============================================================
   // SHIFT. — BACKGROUND VIDEO (RUST HIGHLIGHTS)
   Фоновый YouTube-плеер на весь экран, без звука:
   - плеер растягивается до 16:9-«cover» на весь вьюпорт
   - затем контейнер масштабируется scale-[1.35] — обрезаются
     верхняя текстовая полоса и нижние элементы YouTube
   - mute=1, autoplay, controls=0, start=12 (пропуск заставки)
   - зацикливание: ENDED → seekTo(12) + страховочный таймер
   - pointer-events: none; поверх — оверлей rgba(10,10,10,0.72)
   ============================================================ */

const START_SECOND = 12;

interface YTPlayerLike {
  destroy: () => void;
  playVideo: () => void;
  mute: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getPlayerState: () => number;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: string | HTMLElement,
        opts: Record<string, unknown>
      ) => YTPlayerLike;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

const IFRAME_API_SRC = "https://www.youtube.com/iframe_api";

/** Однократная загрузка YouTube IFrame API, безопасная для StrictMode */
function loadYouTubeApi(): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      if (window.YT && window.YT.Player) {
        resolve();
        return;
      }
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        try {
          prev?.();
        } catch {
          /* no-op */
        }
        resolve();
      };
      if (!document.querySelector(`script[src="${IFRAME_API_SRC}"]`)) {
        const tag = document.createElement("script");
        tag.src = IFRAME_API_SRC;
        tag.async = true;
        tag.onerror = () => reject(new Error("YT API blocked"));
        document.head.appendChild(tag);
      }
    } catch (err) {
      reject(err);
    }
  });
}

export default function BackgroundVideo() {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let disposed = false;
    let player: YTPlayerLike | null = null;
    let interval = 0;

    const createPlayer = () => {
      try {
        const host = hostRef.current;
        if (disposed || !host || !window.YT || !window.YT.Player) return;

        // Свежий дочерний узел: YT заменяет его на iframe
        const target = document.createElement("div");
        target.className = "h-full w-full";
        host.appendChild(target);

        let origin: string | undefined;
        try {
          origin = window.location.origin;
        } catch {
          /* no-op */
        }

        player = new window.YT.Player(target, {
          videoId: YT_VIDEO_ID,
          width: "100%",
          height: "100%",
          playerVars: {
            autoplay: 1,
            mute: 1, // строго без звука
            controls: 0,
            modestbranding: 1,
            rel: 0,
            showinfo: 0,
            iv_load_policy: 3,
            disablekb: 1,
            start: START_SECOND, // пропуск заставки с QR-кодом
            loop: 1,
            playlist: YT_VIDEO_ID,
            playsinline: 1,
            cc_load_policy: 0,
            fs: 0,
            ...(origin ? { origin } : {}),
          },
          events: {
            onReady: (ev: { target: YTPlayerLike }) => {
              try {
                ev.target.mute();
                ev.target.seekTo(START_SECOND, true);
                ev.target.playVideo();
              } catch {
                /* no-op */
              }
            },
            onStateChange: (ev: { target: YTPlayerLike; data: number }) => {
              try {
                // 0 === YT.PlayerState.ENDED → бесконечный цикл с 12-й секунды
                if (ev.data === 0) {
                  ev.target.seekTo(START_SECOND, true);
                  ev.target.playVideo();
                }
              } catch {
                /* no-op */
              }
            },
            onError: () => {
              try {
                const host2 = hostRef.current;
                if (host2) host2.style.visibility = "hidden";
              } catch {
                /* no-op */
              }
            },
          },
        });

        // Страховка: если цикл не сработал — возвращаем на 12-ю секунду
        interval = window.setInterval(() => {
          try {
            const p = player;
            if (!p) return;
            const state = p.getPlayerState();
            const t = p.getCurrentTime();
            if (state === 1 && t >= 0 && t < START_SECOND - 0.5) {
              p.seekTo(START_SECOND, true);
            }
          } catch {
            /* no-op */
          }
        }, 4000);
      } catch {
        /* no-op */
      }
    };

    loadYouTubeApi()
      .then(() => {
        if (!disposed) createPlayer();
      })
      .catch(() => {
        /* без сети — остаётся тёмный фон */
      });

    return () => {
      disposed = true;
      if (interval) window.clearInterval(interval);
      try {
        player?.destroy();
      } catch {
        /* no-op */
      }
      player = null;
      try {
        if (hostRef.current) hostRef.current.innerHTML = "";
      } catch {
        /* no-op */
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink"
    >
      {/* Центрированный контейнер 16:9 «cover» + масштаб 1.35 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="shrink-0 scale-[1.35]"
          style={{
            width: "max(100vw, calc(100vh * 16 / 9))",
            height: "max(100vh, calc(100vw * 9 / 16))",
          }}
        >
          <div ref={hostRef} className="shift-bg-host h-full w-full" />
        </div>
      </div>

      {/* Контрастный оверлей по спецификации */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(10, 10, 10, 0.72)" }}
      />

      {/* Швейцарская сетка поверх видео */}
      <div className="bg-blueprint absolute inset-0" />
    </div>
  );
}
