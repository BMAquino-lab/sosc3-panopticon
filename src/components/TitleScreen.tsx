import React from 'react';
import { BookOpen, Play, Sparkles } from 'lucide-react';
import { EXHIBITION_META } from '../data/codexData';

interface TitleScreenProps {
  onStart: () => void;
  onOpenCodex: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ onStart, onOpenCodex }) => {
  return (
    <main
      className="relative min-h-screen w-full overflow-hidden flex items-end sm:items-end justify-start bg-walnut"
      data-testid="title-screen"
    >
      {/* Full-bleed anchor gouache illustration */}
      <img
        src="./media/vn/01_dorm_mirror.jpg"
        alt="Si Miguel sa harap ng salamin sa kanyang dorm sa Los Baños"
        className="absolute inset-0 h-full w-full object-cover object-center animate-vn-breath select-none pointer-events-none"
        data-testid="title-hero-image"
      />

      {/* Gentle bottom-left gradient vignette so the illustration stays bright and readable */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-walnut/95 via-walnut/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-walnut via-walnut/75 to-transparent" />

      <section className="relative z-10 w-full max-w-2xl px-5 sm:px-10 pb-7 sm:pb-10 pt-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-walnut/85 backdrop-blur-md px-3 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-gold shadow">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Isang Araw sa Los Baños · Kuwentong SOSC 3</span>
        </div>

        <h1 className="mt-3 font-display text-4xl sm:text-6xl font-bold tracking-tight text-parchment vn-title-shadow leading-[1.02]">
          Ang Salamin at ang Tore
        </h1>

        <p className="mt-2.5 max-w-xl text-sm sm:text-base text-parchment/95 leading-relaxed vn-text-shadow">
          Samahan si <strong className="text-gold font-semibold">Miguel</strong> mula 6:40 AM sa
          dorm, hanggang sa pasilyo ng klase kasama si <strong className="text-parchment">Sam</strong>,
          hanggang sa ingay ng telepono sa gabi. Tatlong simpleng desisyon sa isang ordinaryong araw—ikaw
          ang pipili ng umaga niya bukas.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onStart}
            data-testid="start-game-btn"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold to-[#F2C366] px-5 py-3 font-sans text-sm sm:text-base font-bold text-walnut shadow-[0_10px_28px_rgba(230,174,79,0.28)] hover:brightness-105 transition-all"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Simulan ang Araw ni Miguel</span>
          </button>

          <button
            type="button"
            onClick={onOpenCodex}
            data-testid="title-codex-btn"
            className="inline-flex items-center gap-2 rounded-xl border border-parchment/25 bg-walnut/80 backdrop-blur-md px-4 py-3 font-mono text-xs font-semibold text-parchment hover:border-gold hover:text-gold transition-colors"
          >
            <BookOpen className="h-4 w-4 text-gold" />
            <span>SOSC 3 Notes (Prof)</span>
          </button>
        </div>

        <p className="mt-4 font-mono text-[11px] text-mist/90 vn-text-shadow">
          {EXHIBITION_META.student} · {EXHIBITION_META.course} · Instructor:{' '}
          {EXHIBITION_META.instructor}
        </p>
      </section>
    </main>
  );
};
