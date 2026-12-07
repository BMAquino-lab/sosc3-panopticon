import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Volume2 } from 'lucide-react';
import type { VnChoice, VnScene } from '../types';

interface VnOverlayProps {
  scene: VnScene;
  voicePlaying: boolean;
  voiceProgress: number;
  voiceEnabled: boolean;
  onReplayVoice: () => void;
  onChoose: (choice: VnChoice) => void;
  onContinue: () => void;
}

export const VnOverlay: React.FC<VnOverlayProps> = ({
  scene,
  voicePlaying,
  voiceProgress,
  voiceEnabled,
  onReplayVoice,
  onChoose,
  onContinue,
}) => {
  const [manualBeatIdx, setManualBeatIdx] = useState(0);

  // Reset beat index cleanly on scene switch
  useEffect(() => {
    setManualBeatIdx(0);
  }, [scene.id]);

  // Fallback gentle timed beat progression when audio is muted or blocked by browser autoplay
  useEffect(() => {
    if (voicePlaying && voiceEnabled) return;
    if (scene.beats.length <= 1) return;
    const id = window.setInterval(() => {
      setManualBeatIdx((prev) => (prev + 1 < scene.beats.length ? prev + 1 : prev));
    }, 3400);
    return () => window.clearInterval(id);
  }, [scene.id, scene.beats.length, voicePlaying, voiceEnabled]);

  const activeBeatIndex = useMemo(() => {
    if (voicePlaying && voiceEnabled) {
      let idx = 0;
      for (let i = 0; i < scene.beats.length; i += 1) {
        if (voiceProgress >= scene.beats[i].atProgress) {
          idx = i;
        }
      }
      return idx;
    }
    return Math.min(manualBeatIdx, scene.beats.length - 1);
  }, [manualBeatIdx, scene.beats, voiceEnabled, voicePlaying, voiceProgress]);

  const activeBeatText = scene.beats[activeBeatIndex]?.text ?? scene.fullTranscript;

  // Keyboard shortcuts for crisp VN play
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (scene.kind === 'choice' && scene.choices) {
        const key = e.key.toLowerCase();
        if (key === '1' || key === 'a') {
          e.preventDefault();
          onChoose(scene.choices[0]);
        } else if (key === '2' || key === 'b') {
          e.preventDefault();
          onChoose(scene.choices[1]);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onContinue();
      } else if (e.key === 'ArrowRight') {
        setManualBeatIdx((prev) => (prev + 1) % scene.beats.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [scene, onChoose, onContinue]);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-20 px-3 sm:px-6 pb-2.5 sm:pb-3.5 pt-2 pointer-events-none"
      data-testid="vn-overlay"
    >
      <div className="pointer-events-auto mx-auto max-w-4xl rounded-2xl border border-parchment/15 bg-walnut/85 backdrop-blur-md px-3.5 sm:px-5 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
        {/* Top micro-bar: timestamp, location, beat dots & replay voice */}
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 rounded-full bg-gold/20 border border-gold/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-gold shrink-0">
              {scene.timeLabel}
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] text-mist truncate">
              {scene.locationLabel} · <strong className="text-parchment font-medium">{scene.title}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-1" aria-label="Daloy ng pangungusap">
              {scene.beats.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setManualBeatIdx(i)}
                  aria-label={`Pangungusap ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === activeBeatIndex
                      ? 'w-4 bg-gold'
                      : i < activeBeatIndex
                      ? 'w-1.5 bg-emerald/80'
                      : 'w-1.5 bg-parchment/25'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={onReplayVoice}
              data-testid="replay-voice-btn"
              title="Ulitin ang boses"
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] transition-colors ${
                voicePlaying
                  ? 'border-emerald/55 bg-emerald/15 text-emerald'
                  : 'border-parchment/20 bg-parchment/5 text-mist hover:text-parchment hover:border-gold/50'
              }`}
            >
              {voicePlaying ? <Volume2 className="h-3 w-3" /> : <RotateCcw className="h-3 w-3" />}
              <span className="hidden sm:inline">{voicePlaying ? 'Nagsasalita' : 'Ulitin'}</span>
            </button>
          </div>
        </div>

        {/* Subtitle beat line — 100% verbatim match to spoken Tagalog */}
        <p
          onClick={() => setManualBeatIdx((prev) => (prev + 1) % scene.beats.length)}
          data-testid="subtitle-text"
          className="cursor-pointer font-sans text-sm sm:text-[15.5px] font-medium leading-snug text-parchment vn-text-shadow line-clamp-2"
          title="I-click para lumipat sa susunod na pangungusap"
        >
          “{activeBeatText}”
        </p>

        {/* Choices or Continue CTA */}
        {scene.kind === 'choice' && scene.choices ? (
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {scene.choices.map((choice) => {
              const isA = choice.id === 'A';
              return (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => onChoose(choice)}
                  data-testid={`choice-${choice.id}`}
                  className={`group flex items-center gap-2.5 rounded-xl border px-3 py-1.5 text-left transition-all ${
                    isA
                      ? 'border-emerald/45 bg-emerald/15 hover:bg-emerald/25 hover:border-emerald'
                      : 'border-terracotta/45 bg-terracotta/15 hover:bg-terracotta/25 hover:border-terracotta'
                  }`}
                >
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                      isA ? 'bg-emerald text-walnut' : 'bg-terracotta text-walnut'
                    }`}
                  >
                    {choice.id}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs sm:text-[13px] font-bold text-parchment truncate">
                      {choice.label}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-mist truncate">
                      {choice.subtext}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-2 flex items-center justify-end">
            <button
              type="button"
              onClick={onContinue}
              data-testid={scene.kind === 'ending' ? 'view-ending-btn' : 'continue-btn'}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-gold to-[#F2C366] px-4 py-1.5 font-sans text-xs sm:text-sm font-bold text-walnut shadow hover:brightness-105 transition-all"
            >
              <span>{scene.kind === 'ending' ? 'Tingnan ang Wakas' : 'Susunod'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
