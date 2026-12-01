import { useCallback, useState } from "react";
import BackgroundVideo from "./components/BackgroundVideo";
import Book3D from "./components/Book3D";
import CustomCursor from "./components/CustomCursor";
import Download from "./components/Download";
import DownloadModal from "./components/DownloadModal";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import IntroSplash from "./components/IntroSplash";
import Launcher3D from "./components/Launcher3D";
import TaskManager3D from "./components/TaskManager3D";
import { Marquee } from "./components/ui";
import { MARQUEE_PHRASES } from "./lib/data";
import { useParallax } from "./lib/motion";

/* ============================================================
   // SHIFT. — APP SHELL
   SYS.TWEAKER // RUST EDITION
   Десктопный сайт-плакат в духе швейцарского модернизма:
   фикс-видео хайлайтов Rust фоном, интро-погружение,
   кастомный радиационный курсор и четыре интерактивные 3D-сцены.
   ============================================================ */

export default function App() {
  // Глобальный мышиный параллакс для декоративных фигур
  useParallax();

  const [introVisible, setIntroVisible] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);
  const finishIntro = useCallback(() => setIntroVisible(false), []);

  return (
    <div className="relative min-h-screen bg-ink text-paper">
      {/* Фоновое видео Rust Highlights (muted, loop, start=12) */}
      <BackgroundVideo />

      {/* Интро-погружение: цветные блоки раздвигаются за 1.1с */}
      {introVisible && <IntroSplash onFinish={finishIntro} />}

      {/* Кастомный курсор-радиация (только точные указатели) */}
      <CustomCursor />

      <Header />

      <main className="relative z-10">
        {/* Первый экран */}
        <Hero onDownload={openModal} />

        {/* 01 / О НАС — 3D-книга */}
        <Book3D />

        <Marquee phrases={MARQUEE_PHRASES} className="border-signal bg-signal text-paper" />

        {/* 02 / О ПРОЕКТЕ — 3D-лаунчер */}
        <Launcher3D />

        {/* 03 / ФУНКЦИИ — планируемые возможности (концепт) */}
        <Features />

        <Marquee
          phrases={["ПРОТОКОЛ SHIFT", "СТАБИЛЬНЫЙ FPS", "НИЗКИЙ ПИНГ", "ЧИСТЫЙ ПК", "RUST EDITION", "// SHIFT."]}
          className="border-ink bg-paper text-ink"
          fast
        />

        {/* 03 / СИСТЕМНЫЕ ТРЕБОВАНИЯ И FAQ — 3D Task Manager */}
        <TaskManager3D />

        {/* 04 / СКАЧАТЬ */}
        <Download onDownload={openModal} />
      </main>

      <Footer />

      {/* Модальное окно статуса сборки */}
      <DownloadModal open={modalOpen} onClose={closeModal} />

      {/* Плёночное зерно поверх всего (кроме курсора и модалки) */}
      <div
        aria-hidden="true"
        className="grain pointer-events-none fixed inset-0 z-[100] opacity-[0.05]"
      />
    </div>
  );
}