import React from 'react';
import { BookOpen, Home, Music, Volume2, VolumeX } from 'lucide-react';

interface VnHudProps {
  dayStep: 1 | 2 | 3 | 4;
  voiceEnabled: boolean;
  musicEnabled: boolean;
  unlockedCount: number;
  totalCodexCount: number;
  onHome: () => void;
  onToggleVoice: () => void;
  onToggleMusic: () => void;
  onOpenCodex: () => void;
}

const DAY_LABELS: ReadonlyArray<{ step: 1 | 2 | 3 | 4; label: string }> = [
  { step: 1, label: 'Umaga' },
  { step: 2, label: 'Pasilyo' },
  { step: 3, label: 'Gabi' },
  { step: 4, label: 'Kinabukasan' },
];

export const VnHud: React.FC<VnHudProps> = ({
  dayStep,
  voiceEnabled,
  musicEnabled,
  unlockedCount,
  totalCodexCount,
  onHome,
  onToggleVoice,
  onToggleMusic,
  onOpenCodex,
}) => {
  return (
    <header
      className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-3 sm:px-5 pt-2.5 sm:pt-3 pointer-events-none"
      data-testid="vn-hud"
    >
      {/* Left: Home & 4-Step Day Progress */}
      <div className="pointer-events-auto inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-parchment/15 bg-walnut/80 backdrop-blur-md px-2.5 py-1 shadow-lg">
        <button
          type="button"
          onClick={onHome}
          title="Bumalik sa Simula"
          aria-label="Bumalik sa Simula"
          data-testid="hud-home-btn"
          className="inline-flex h-6 w-6 items-center justify-center rounded-full text-mist hover:bg-parchment/10 hover:text-parchment transition-colors"
        >
          <Home className="h-3.5 w-3.5" />
        </button>

        <nav className="flex items-center gap-1 sm:gap-1.5" aria-label="Daloy ng Araw">
          {DAY_LABELS.map((item, idx) => {
            const active = item.step === dayStep;
            const past = item.step < dayStep;
            return (
              <React.Fragment key={item.step}>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
                    active
                      ? 'bg-gold/25 text-gold font-semibold border border-gold/45'
                      : past
                      ? 'text-emerald'
                      : 'text-mist/65'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      active ? 'bg-gold' : past ? 'bg-emerald' : 'bg-mist/35'
                    }`}
                  />
                  <span className={active ? 'inline' : 'hidden md:inline'}>{item.label}</span>
                </span>
                {idx < DAY_LABELS.length - 1 && (
                  <span className="hidden md:inline text-mist/30 font-mono text-[9px]">·</span>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      {/* Right: Voice, Music, SOSC 3 Notes */}
      <div className="pointer-events-auto inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-parchment/15 bg-walnut/80 backdrop-blur-md px-2 py-1 shadow-lg">
        <button
          type="button"
          onClick={onToggleVoice}
          data-testid="toggle-voice-btn"
          aria-label={voiceEnabled ? 'I-mute ang Boses' : 'Buksan ang Boses'}
          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 font-mono text-[10px] sm:text-[11px] transition-colors whitespace-nowrap shrink-0 ${
            voiceEnabled
              ? 'bg-emerald/20 text-emerald'
              : 'text-mist hover:bg-parchment/10 hover:text-parchment'
          }`}
        >
          {voiceEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">Boses</span>
        </button>

        <button
          type="button"
          onClick={onToggleMusic}
          data-testid="toggle-music-btn"
          aria-label={musicEnabled ? 'I-mute ang Musika' : 'Buksan ang Musika'}
          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 font-mono text-[10px] sm:text-[11px] transition-colors whitespace-nowrap shrink-0 ${
            musicEnabled
              ? 'bg-gold/20 text-gold'
              : 'text-mist hover:bg-parchment/10 hover:text-parchment'
          }`}
        >
          <Music className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Musika</span>
        </button>

        <span className="h-3.5 w-px bg-parchment/15" aria-hidden="true" />

        <button
          type="button"
          onClick={onOpenCodex}
          data-testid="open-codex-btn"
          className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-gold/15 px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-semibold text-gold hover:bg-gold hover:text-walnut transition-colors whitespace-nowrap shrink-0"
        >
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          <span className="sm:hidden">SOSC 3</span>
          <span className="hidden sm:inline">SOSC 3 Notes (Prof)</span>
          <span className="hidden lg:inline opacity-75">
            {unlockedCount}/{totalCodexCount}
          </span>
        </button>
      </div>
    </header>
  );
};
