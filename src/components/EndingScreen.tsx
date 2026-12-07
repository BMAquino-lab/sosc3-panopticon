import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  MinusCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { VN_SCENES } from '../data/storyGraph';
import type { ChoiceRecord, SceneId, VnScene } from '../types';

interface EndingScreenProps {
  endingScene: VnScene;
  courageCount: number;
  choicesHistory: ChoiceRecord[];
  onSwitchEnding: (id: SceneId) => void;
  onOpenBreakdown: () => void;
  onReplay: () => void;
}

const ENDING_OPTIONS: ReadonlyArray<{ id: SceneId; shortLabel: string }> = [
  { id: '04_end_trapped', shortLabel: 'Wakas 1 · Guwardiya' },
  { id: '04_end_middle', shortLabel: 'Wakas 2 · "Okay Lang"' },
  { id: '04_end_free', shortLabel: 'Wakas 3 · Bagong Salamin' },
];

export const EndingScreen: React.FC<EndingScreenProps> = ({
  endingScene,
  courageCount,
  choicesHistory,
  onSwitchEnding,
  onOpenBreakdown,
  onReplay,
}) => {
  const accentClass =
    endingScene.id === '04_end_free'
      ? 'border-emerald/45 text-emerald'
      : endingScene.id === '04_end_middle'
      ? 'border-gold/50 text-gold'
      : 'border-terracotta/50 text-terracotta';

  return (
    <div
      className="fixed inset-0 z-20 flex flex-col justify-end px-3 sm:px-6 pb-3 sm:pb-5 pt-16 pointer-events-none"
      data-testid="ending-screen"
    >
      <section className="pointer-events-auto mx-auto w-full max-w-4xl rounded-2xl border border-parchment/20 bg-walnut/95 backdrop-blur-md p-4 sm:p-5 shadow-[0_14px_48px_rgba(0,0,0,0.75)] vn-scroll max-h-[82vh] overflow-y-auto">
        {/* Top Row: Location Badge & 3-Dot Tapang Meter */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border bg-walnut/80 px-3 py-0.5 font-mono text-[11px] font-semibold ${accentClass}`}
          >
            <Sparkles className="h-3 w-3" />
            <span>
              {endingScene.timeLabel} · {endingScene.locationLabel}
            </span>
          </span>

          <div
            className="inline-flex items-center gap-2 rounded-full border border-parchment/15 bg-espresso/90 px-2.5 py-1"
            aria-label={`Tapang: ${courageCount} sa 3`}
          >
            <div className="flex items-center gap-1">
              {[0, 1, 2].map((idx) => (
                <span
                  key={idx}
                  className={`h-2 w-2 rounded-full ${
                    idx < courageCount ? 'bg-emerald' : 'bg-parchment/20'
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-[11px] font-semibold text-parchment">
              {courageCount}/3 Tapang
            </span>
          </div>
        </div>

        {/* Title & 1-line Takeaway */}
        <h2
          className="mt-2 font-display text-2xl sm:text-4xl font-bold text-parchment"
          data-testid="ending-title"
        >
          {endingScene.title}
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-parchment/90 leading-snug">
          {endingScene.sosc3Bridge.shortTakeaway}
        </p>

        {/* Visual 3-Step Journey Flow */}
        {choicesHistory.length > 0 && (
          <div
            className="mt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5"
            data-testid="ending-choices-recap"
          >
            {choicesHistory.map((item, idx) => (
              <React.Fragment key={`${item.dayStep}-${item.choiceId}`}>
                <div className="flex-1 flex items-center gap-2 rounded-xl border border-parchment/15 bg-espresso/85 px-2.5 py-2 text-xs min-w-0">
                  {item.isCourage ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald" />
                  ) : (
                    <MinusCircle className="h-4 w-4 shrink-0 text-terracotta" />
                  )}
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] text-mist">{item.timeLabel}</div>
                    <div className="font-semibold text-parchment truncate">{item.label}</div>
                  </div>
                </div>
                {idx < choicesHistory.length - 1 && (
                  <ChevronRight
                    className="hidden sm:block h-4 w-4 shrink-0 text-gold/65"
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* Compact SOSC 3 Concept Tag Pills */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5" data-testid="ending-concept-tags">
          {endingScene.sosc3Bridge.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 font-mono text-[10px] text-gold font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions & Ending Switcher */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenBreakdown}
              data-testid="ending-breakdown-btn"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-gold to-[#F2C366] px-4 py-2 font-sans text-xs sm:text-sm font-bold text-walnut shadow hover:brightness-105 transition-all"
            >
              <BookOpen className="h-4 w-4" />
              <span>Visual Breakdown (SOSC 3)</span>
            </button>

            <button
              type="button"
              onClick={onReplay}
              data-testid="replay-btn"
              className="inline-flex items-center gap-1.5 rounded-xl border border-parchment/25 bg-espresso/85 px-3.5 py-2 font-mono text-xs font-semibold text-parchment hover:border-gold hover:text-gold transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Maglaro Ulit</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {ENDING_OPTIONS.map((opt) => {
              const active = opt.id === endingScene.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSwitchEnding(opt.id)}
                  data-testid={`switch-ending-${opt.id}`}
                  aria-label={VN_SCENES[opt.id].title}
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors ${
                    active
                      ? 'bg-parchment text-walnut font-bold'
                      : 'border border-parchment/20 bg-walnut/80 text-mist hover:text-parchment hover:border-gold/55'
                  }`}
                >
                  {opt.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
