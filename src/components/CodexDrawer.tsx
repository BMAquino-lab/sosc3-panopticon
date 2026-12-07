import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  GitBranch,
  GraduationCap,
  Layers,
  Lock,
  MinusCircle,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CODEX_ENTRIES,
  COURSE_OUTCOMES,
  EXHIBITION_META,
  SCHOLARLY_REFERENCES,
} from '../data/codexData';
import {
  ENDING_COMPARE_ITEMS,
  GRADER_JUMPS,
  STORY_BRIDGE_ITEMS,
  VN_SCENES,
} from '../data/storyGraph';
import type { CodexEntry, SceneId } from '../types';

export type CodexTab = 'story' | 'notes' | 'matrix' | 'jumps';
type CoFilter = 'ALL' | 'CO1' | 'CO2' | 'CO3' | 'CO4';

interface CodexDrawerProps {
  isOpen: boolean;
  initialTab?: CodexTab;
  unlockedIds: string[];
  currentSceneId: SceneId;
  onClose: () => void;
  onJumpToScene: (id: SceneId) => void;
}

const CO_FILTERS: ReadonlyArray<{ id: CoFilter; label: string }> = [
  { id: 'ALL', label: 'Lahat (18)' },
  { id: 'CO1', label: 'CO1' },
  { id: 'CO2', label: 'CO2' },
  { id: 'CO3', label: 'CO3' },
  { id: 'CO4', label: 'CO4' },
];

export const CodexDrawer: React.FC<CodexDrawerProps> = ({
  isOpen,
  initialTab = 'story',
  unlockedIds,
  currentSceneId,
  onClose,
  onJumpToScene,
}) => {
  const [tab, setTab] = useState<CodexTab>(initialTab);
  const [revealAllForGrader, setRevealAllForGrader] = useState(false);
  const [coFilter, setCoFilter] = useState<CoFilter>('ALL');
  const [expandedNoteIds, setExpandedNoteIds] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const unlockedSet = new Set(unlockedIds);
  const momentJumps = GRADER_JUMPS.filter((j) => j.group === 'moments');
  const consequenceJumps = GRADER_JUMPS.filter((j) => j.group === 'consequences');
  const endingJumps = GRADER_JUMPS.filter((j) => j.group === 'endings');

  const filteredNotes: CodexEntry[] =
    coFilter === 'ALL'
      ? CODEX_ENTRIES
      : CODEX_ENTRIES.filter((entry) => entry.courseOutcome === coFilter);

  const toggleNoteExpand = (id: string) => {
    setExpandedNoteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleRevealAll = () => {
    setRevealAllForGrader((prev) => {
      const next = !prev;
      if (next) {
        setExpandedNoteIds(new Set(CODEX_ENTRIES.map((e) => e.id)));
      } else {
        setExpandedNoteIds(new Set());
      }
      return next;
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="SOSC 3 Notes at Story Breakdown"
      data-testid="codex-drawer"
    >
      <div className="w-full max-w-2xl h-full bg-gradient-to-b from-espresso to-walnut border-l border-gold/35 flex flex-col shadow-[0_0_60px_rgba(0,0,0,0.85)]">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-parchment/10 flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
              {EXHIBITION_META.course} · {EXHIBITION_META.instructor}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-parchment">
              SOSC 3 Visual Breakdown &amp; Notes
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            data-testid="close-codex-btn"
            aria-label="Isara ang SOSC 3 Notes"
            className="p-2 rounded-xl border border-parchment/15 bg-parchment/5 text-mist hover:text-parchment hover:border-gold/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs (4 Tabs) */}
        <div className="px-5 sm:px-6 pt-3 pb-2.5 border-b border-parchment/10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('story')}
            data-testid="codex-tab-story"
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] transition-all ${
              tab === 'story'
                ? 'bg-gradient-to-r from-gold to-[#F2C366] text-walnut font-bold'
                : 'border border-parchment/15 bg-parchment/5 text-mist hover:text-parchment hover:border-gold/45'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Story → SOSC 3</span>
          </button>

          <button
            type="button"
            onClick={() => setTab('notes')}
            data-testid="codex-tab-notes"
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] transition-all ${
              tab === 'notes'
                ? 'bg-gradient-to-r from-gold to-[#F2C366] text-walnut font-bold'
                : 'border border-parchment/15 bg-parchment/5 text-mist hover:text-parchment hover:border-gold/45'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>
              Field Notes ({unlockedIds.length}/{CODEX_ENTRIES.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTab('matrix')}
            data-testid="codex-tab-matrix"
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] transition-all ${
              tab === 'matrix'
                ? 'bg-gradient-to-r from-gold to-[#F2C366] text-walnut font-bold'
                : 'border border-parchment/15 bg-parchment/5 text-mist hover:text-parchment hover:border-gold/45'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>CO1–CO4 &amp; {SCHOLARLY_REFERENCES.length} Refs</span>
          </button>

          <button
            type="button"
            onClick={() => setTab('jumps')}
            data-testid="codex-tab-jumps"
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] transition-all ${
              tab === 'jumps'
                ? 'bg-gradient-to-r from-gold to-[#F2C366] text-walnut font-bold'
                : 'border border-parchment/15 bg-parchment/5 text-mist hover:text-parchment hover:border-gold/45'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Grader Jump (12)</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="vn-scroll flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-5">
          {/* TAB 1: VISUAL STORYBOARD TIMELINE + 3-ENDING COMPARISON */}
          {tab === 'story' && (
            <div className="space-y-5" data-testid="story-bridge-list">
              <p className="font-mono text-[11px] text-mist">
                Paano konektado ang bawat eksena sa SOSC 3 — i-click ang kahit anong larawan para
                pumunta roon.
              </p>

              {/* 3 Connected Decision Moments */}
              <div className="relative pl-4 ml-1.5 border-l-2 border-gold/30 space-y-3.5">
                {STORY_BRIDGE_ITEMS.map((item) => (
                  <article
                    key={item.id}
                    className="relative rounded-xl border border-gold/25 bg-parchment/[0.04] p-3 space-y-2.5"
                  >
                    <span
                      className="absolute -left-[23px] top-4 h-3 w-3 rounded-full border-2 border-walnut bg-gold"
                      aria-hidden="true"
                    />

                    <div className="flex flex-col sm:flex-row gap-3 items-start">
                      <button
                        type="button"
                        onClick={() => {
                          onJumpToScene(item.sceneId);
                          onClose();
                        }}
                        className="group relative w-full sm:w-32 aspect-video shrink-0 overflow-hidden rounded-lg border border-parchment/15 focus:outline-none focus:border-gold"
                        title={`Buksan: ${item.momentTitle}`}
                      >
                        <img
                          src={item.image}
                          alt={item.momentTitle}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute bottom-1 right-1 rounded bg-walnut/85 px-1.5 py-0.5 font-mono text-[9px] text-gold">
                          Tingnan →
                        </span>
                      </button>

                      <div className="min-w-0 flex-1">
                        <span className="inline-block rounded-full bg-gold/15 border border-gold/35 px-2 py-0.5 font-mono text-[10px] font-semibold text-gold">
                          {item.timeLabel}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold text-parchment leading-tight">
                          {item.momentTitle}
                        </h3>
                        <p className="mt-0.5 text-xs text-parchment/85">{item.oneLiner}</p>
                      </div>
                    </div>

                    {/* Choice A vs Choice B Visual Split */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                      <div className="flex items-start gap-1.5 rounded-lg border border-emerald/25 bg-emerald/10 px-2.5 py-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <span className="font-semibold text-parchment">{item.choiceALabel}</span>
                          <span className="block text-[10px] text-emerald">
                            → {item.choiceAConcept}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-1.5 rounded-lg border border-terracotta/25 bg-terracotta/10 px-2.5 py-1.5">
                        <MinusCircle className="h-3.5 w-3.5 text-terracotta shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <span className="font-semibold text-parchment">{item.choiceBLabel}</span>
                          <span className="block text-[10px] text-terracotta">
                            → {item.choiceBConcept}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Concept Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {item.conceptTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-parchment/15 bg-walnut/80 px-2 py-0.5 font-mono text-[10px] text-mist"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              {/* 3-Ending Visual Comparison Strip */}
              <div className="space-y-2.5 pt-1">
                <h3 className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-gold">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>3 Posibleng Umaga Bukas (7:00 AM)</span>
                </h3>

                <div
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                  data-testid="ending-compare-grid"
                >
                  {ENDING_COMPARE_ITEMS.map((end) => {
                    const pillTone =
                      end.tone === 'free'
                        ? 'bg-emerald/20 text-emerald border-emerald/40'
                        : end.tone === 'middle'
                        ? 'bg-gold/20 text-gold border-gold/40'
                        : 'bg-terracotta/20 text-terracotta border-terracotta/40';
                    return (
                      <button
                        key={end.sceneId}
                        type="button"
                        onClick={() => {
                          onJumpToScene(end.sceneId);
                          onClose();
                        }}
                        data-testid={`story-ending-${end.sceneId}`}
                        className="group text-left rounded-xl border border-parchment/15 bg-parchment/[0.04] overflow-hidden hover:border-gold/60 transition-colors flex flex-col"
                      >
                        <div className="relative aspect-video w-full overflow-hidden">
                          <img
                            src={end.image}
                            alt={end.title}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <span
                            className={`absolute top-1.5 left-1.5 rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold backdrop-blur-sm bg-walnut/80 ${pillTone}`}
                          >
                            {end.requirement}
                          </span>
                        </div>
                        <div className="p-2.5 space-y-1 flex-1">
                          <div className="font-mono text-[10px] text-gold font-semibold">
                            {end.badge} · {end.coreConcept}
                          </div>
                          <div className="font-display text-base font-bold text-parchment leading-snug">
                            {end.title}
                          </div>
                          <p className="text-[11px] text-mist leading-snug">{end.oneLiner}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CO-FILTERED ACCORDION FIELD NOTES (18) */}
          {tab === 'notes' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by CO">
                  {CO_FILTERS.map((flt) => (
                    <button
                      key={flt.id}
                      type="button"
                      onClick={() => setCoFilter(flt.id)}
                      data-testid={`filter-${flt.id}`}
                      className={`rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors ${
                        coFilter === flt.id
                          ? 'bg-parchment text-walnut font-bold'
                          : 'border border-parchment/15 bg-parchment/5 text-mist hover:text-parchment hover:border-gold/45'
                      }`}
                    >
                      {flt.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleToggleRevealAll}
                  data-testid="toggle-reveal-codex"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-gold/15 px-3 py-1 font-mono text-[11px] font-semibold text-gold hover:bg-gold hover:text-walnut transition-colors"
                >
                  <Eye className="w-3 h-3" />
                  <span>{revealAllForGrader ? 'Tiklupin Lahat' : 'Buksan Lahat (Grader)'}</span>
                </button>
              </div>

              <div className="space-y-2" data-testid="notes-accordion-list">
                {filteredNotes.map((entry) => {
                  const unlocked = revealAllForGrader || unlockedSet.has(entry.id);
                  const expanded = expandedNoteIds.has(entry.id);
                  return (
                    <article
                      key={entry.id}
                      className={`rounded-xl border transition-colors ${
                        unlocked
                          ? 'border-gold/25 bg-parchment/[0.04]'
                          : 'border-parchment/10 bg-black/25 opacity-70'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => unlocked && toggleNoteExpand(entry.id)}
                        disabled={!unlocked}
                        aria-expanded={unlocked ? expanded : false}
                        data-testid={`note-toggle-${entry.id}`}
                        className="w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                            <span className="rounded bg-gold/20 border border-gold/45 px-1.5 py-0.5 font-bold text-gold">
                              {entry.courseOutcome}
                            </span>
                            <span className="text-gold/85 font-semibold">{entry.code}</span>
                            <span className="text-mist truncate">· {entry.theorist}</span>
                          </div>
                          <h3 className="mt-1 font-display text-lg font-bold text-parchment leading-snug">
                            {entry.title}
                          </h3>
                        </div>

                        <span className="shrink-0 text-mist">
                          {!unlocked ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[10px]">
                              <Lock className="w-3.5 h-3.5" />
                            </span>
                          ) : expanded ? (
                            <ChevronUp className="w-4 h-4 text-gold" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </span>
                      </button>

                      {unlocked && expanded && (
                        <div className="px-3.5 pb-3 pt-1 border-t border-parchment/10 space-y-2">
                          <p className="text-xs sm:text-sm text-parchment/90 leading-relaxed">
                            {entry.taglishSummary}
                          </p>
                          <p className="rounded-r border-l-2 border-gold bg-parchment/[0.03] pl-2.5 py-1.5 text-xs text-mist">
                            <strong className="text-gold">Sa Pilipinas:</strong>{' '}
                            {entry.philippineContext}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </>
          )}

          {/* TAB 3: COMPACT 2x2 CO GRID + 22 REFERENCES */}
          {tab === 'matrix' && (
            <>
              <div className="space-y-2.5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-gold">
                  Course Outcomes Map (CO1–CO4)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" data-testid="co-grid">
                  {COURSE_OUTCOMES.map((row) => (
                    <div
                      key={row.code}
                      className="rounded-xl border border-gold/25 bg-parchment/[0.04] p-3.5 space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-gold/20 border border-gold/50 px-2 py-0.5 font-mono text-xs font-bold text-gold shrink-0">
                          {row.code}
                        </span>
                        <h4 className="font-display text-base font-bold text-parchment leading-tight">
                          {row.title}
                        </h4>
                      </div>
                      <p className="text-[11px] text-emerald leading-snug rounded-lg bg-emerald/10 border border-emerald/25 px-2 py-1">
                        {row.gameMapping}
                      </p>
                      <p className="font-mono text-[10px] text-mist leading-snug">
                        {row.keyTheories}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-gold">
                  Kumpletong Sanggunian ({SCHOLARLY_REFERENCES.length} Texts)
                </h3>
                <ol className="space-y-1.5" data-testid="references-list">
                  {SCHOLARLY_REFERENCES.map((ref, idx) => (
                    <li
                      key={ref.id}
                      className="rounded-lg border border-parchment/10 bg-walnut/80 px-3 py-2 text-xs flex items-start gap-2.5"
                    >
                      <span className="font-mono text-[10px] font-bold text-gold shrink-0 mt-0.5">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-parchment/95 leading-snug">{ref.citation}</p>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <span className="rounded bg-gold/15 px-1.5 py-0.5 font-mono text-[9px] text-gold">
                            {ref.moduleTag}
                          </span>
                          <span className="text-[11px] text-mist">{ref.usage}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          )}

          {/* TAB 4: VISUAL 12-SCENE THUMBNAIL GALLERY FOR GRADER JUMP */}
          {tab === 'jumps' && (
            <div className="space-y-5">
              <p className="font-mono text-[11px] text-mist">
                Para kay <strong className="text-parchment">{EXHIBITION_META.instructor}</strong>:
                i-click ang kahit anong eksena sa 12-scene storyboard para direktang mapanood.
              </p>

              {/* 3 Main Moments */}
              <div className="space-y-2">
                <h3 className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-gold">
                  <Compass className="h-3.5 w-3.5" />
                  <span>3 Main Decision Moments</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {momentJumps.map((jump) => {
                    const isCurrent = jump.id === currentSceneId;
                    return (
                      <button
                        key={jump.id}
                        type="button"
                        data-testid={`jump-${jump.id}`}
                        onClick={() => {
                          onJumpToScene(jump.id);
                          onClose();
                        }}
                        className={`group text-left rounded-xl border overflow-hidden transition-all flex flex-col ${
                          isCurrent
                            ? 'border-gold ring-1 ring-gold bg-gold/15'
                            : 'border-parchment/15 bg-parchment/[0.04] hover:border-gold/60'
                        }`}
                      >
                        <div className="relative aspect-video w-full overflow-hidden">
                          <img
                            src={VN_SCENES[jump.id].image}
                            alt={jump.label}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <span className="absolute top-1.5 right-1.5 rounded-full border border-gold/50 bg-walnut/85 px-2 py-0.5 font-mono text-[9px] font-bold text-gold">
                            {jump.tag}
                          </span>
                        </div>
                        <span className="p-2 text-[11px] font-semibold text-parchment leading-snug">
                          {jump.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6 Choice Consequences */}
              <div className="space-y-2">
                <h3 className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-emerald">
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>6 Immediate Choice Consequences</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {consequenceJumps.map((jump) => {
                    const isCurrent = jump.id === currentSceneId;
                    const isCourage = jump.tag === 'Tapang';
                    return (
                      <button
                        key={jump.id}
                        type="button"
                        data-testid={`jump-${jump.id}`}
                        onClick={() => {
                          onJumpToScene(jump.id);
                          onClose();
                        }}
                        className={`group text-left rounded-xl border overflow-hidden transition-all flex flex-col ${
                          isCurrent
                            ? 'border-gold ring-1 ring-gold bg-gold/15'
                            : isCourage
                            ? 'border-emerald/35 bg-emerald/10 hover:border-emerald'
                            : 'border-terracotta/35 bg-terracotta/10 hover:border-terracotta'
                        }`}
                      >
                        <div className="relative aspect-video w-full overflow-hidden">
                          <img
                            src={VN_SCENES[jump.id].image}
                            alt={jump.label}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <span
                            className={`absolute top-1.5 right-1.5 rounded-full px-2 py-0.5 font-mono text-[9px] font-bold bg-walnut/85 border ${
                              isCourage
                                ? 'border-emerald/50 text-emerald'
                                : 'border-terracotta/50 text-terracotta'
                            }`}
                          >
                            {jump.tag}
                          </span>
                        </div>
                        <span className="p-2 text-[11px] font-semibold text-parchment leading-snug">
                          {jump.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3 Earned Endings */}
              <div className="space-y-2">
                <h3 className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-terracotta">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>3 Earned Endings</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {endingJumps.map((jump) => {
                    const isCurrent = jump.id === currentSceneId;
                    return (
                      <button
                        key={jump.id}
                        type="button"
                        data-testid={`jump-${jump.id}`}
                        onClick={() => {
                          onJumpToScene(jump.id);
                          onClose();
                        }}
                        className={`group text-left rounded-xl border overflow-hidden transition-all flex flex-col ${
                          isCurrent
                            ? 'border-gold ring-1 ring-gold bg-gold/15'
                            : 'border-parchment/15 bg-parchment/[0.04] hover:border-gold/60'
                        }`}
                      >
                        <div className="relative aspect-video w-full overflow-hidden">
                          <img
                            src={VN_SCENES[jump.id].image}
                            alt={jump.label}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <span className="absolute top-1.5 right-1.5 rounded-full border border-gold/50 bg-walnut/85 px-2 py-0.5 font-mono text-[9px] font-bold text-gold">
                            {jump.tag}
                          </span>
                        </div>
                        <span className="p-2 text-[11px] font-semibold text-parchment leading-snug">
                          {jump.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
