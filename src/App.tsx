import { useCallback, useEffect, useMemo, useState } from 'react';
import { CodexDrawer, type CodexTab } from './components/CodexDrawer';
import { EndingScreen } from './components/EndingScreen';
import { TitleScreen } from './components/TitleScreen';
import { VnHud } from './components/VnHud';
import { VnOverlay } from './components/VnOverlay';
import { VnStage } from './components/VnStage';
import { CODEX_ENTRIES } from './data/codexData';
import { INITIAL_SCENE_ID, resolveEnding, VN_SCENES } from './data/storyGraph';
import type { ChoiceRecord, SceneId, VnChoice } from './types';
import { gameAudio } from './utils/gameAudio';

type AppScreen = 'title' | 'playing' | 'ending';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('title');
  const [sceneId, setSceneId] = useState<SceneId>(INITIAL_SCENE_ID);
  const [courageCount, setCourageCount] = useState(0);
  const [choicesHistory, setChoicesHistory] = useState<ChoiceRecord[]>([]);
  const [unlockedIds, setUnlockedIds] = useState<string[]>(
    VN_SCENES[INITIAL_SCENE_ID].unlockCodexIds
  );

  const [codexOpen, setCodexOpen] = useState(false);
  const [codexTab, setCodexTab] = useState<CodexTab>('story');

  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [voiceProgress, setVoiceProgress] = useState(0);

  const currentScene = VN_SCENES[sceneId];

  const unlockCodex = useCallback((ids: string[]) => {
    if (!ids.length) return;
    setUnlockedIds((prev) => Array.from(new Set([...prev, ...ids])));
  }, []);

  // Preload all 12 gouache illustrations once so scene swaps are crisp and immediate
  useEffect(() => {
    Object.values(VN_SCENES).forEach((sc) => {
      const img = new Image();
      img.src = sc.image;
    });
  }, []);

  useEffect(() => {
    const unsubState = gameAudio.subscribeVoiceState(setVoicePlaying);
    const unsubProgress = gameAudio.subscribeVoiceProgress((ev) => {
      setVoiceProgress(ev.progress);
    });
    return () => {
      unsubState();
      unsubProgress();
      gameAudio.stopVoice();
    };
  }, []);

  // Auto-play Tagalog voiceover & mood pad whenever active scene changes
  useEffect(() => {
    if (screen === 'title') {
      gameAudio.stopVoice();
      return;
    }
    gameAudio.setMood(currentScene.mood);
    if (screen === 'playing') {
      gameAudio.playVoice(currentScene.voiceFile);
    }
  }, [screen, currentScene.id, currentScene.mood, currentScene.voiceFile]);

  const startFreshPlaythrough = useCallback(() => {
    gameAudio.unlockFromGesture();
    gameAudio.playSfx('ui');
    setSceneId(INITIAL_SCENE_ID);
    setCourageCount(0);
    setChoicesHistory([]);
    setUnlockedIds(VN_SCENES[INITIAL_SCENE_ID].unlockCodexIds);
    setScreen('playing');
  }, []);

  const handleChoose = useCallback(
    (choice: VnChoice) => {
      gameAudio.unlockFromGesture();
      gameAudio.playSfx('choice');
      const nextScene = VN_SCENES[choice.targetSceneId];
      setCourageCount((c) => c + choice.courageDelta);
      const step = currentScene.dayStep === 4 ? 3 : currentScene.dayStep;
      setChoicesHistory((prev) => [
        ...prev.filter((r) => r.dayStep !== step),
        {
          dayStep: step,
          timeLabel: currentScene.timeLabel,
          choiceId: choice.id,
          label: choice.label,
          isCourage: choice.courageDelta > 0,
        },
      ]);
      unlockCodex([...choice.unlockCodexIds, ...nextScene.unlockCodexIds]);
      setSceneId(nextScene.id);
    },
    [currentScene.dayStep, currentScene.timeLabel, unlockCodex]
  );

  const handleContinue = useCallback(() => {
    gameAudio.unlockFromGesture();
    gameAudio.playSfx('step');
    if (currentScene.kind === 'ending') {
      setScreen('ending');
      return;
    }
    const target = currentScene.nextSceneId;
    if (!target) {
      setScreen('ending');
      return;
    }
    const resolvedId: SceneId =
      target === 'DYNAMIC_ENDING' ? resolveEnding(courageCount) : target;
    const nextScene = VN_SCENES[resolvedId];
    unlockCodex(nextScene.unlockCodexIds);
    setSceneId(resolvedId);
  }, [courageCount, currentScene.kind, currentScene.nextSceneId, unlockCodex]);

  const handleJumpToScene = useCallback(
    (targetId: SceneId) => {
      gameAudio.unlockFromGesture();
      gameAudio.playSfx('ui');
      const targetScene = VN_SCENES[targetId];
      unlockCodex(targetScene.unlockCodexIds);
      setSceneId(targetId);
      setScreen('playing');
    },
    [unlockCodex]
  );

  const handleSwitchEnding = useCallback(
    (endingId: SceneId) => {
      gameAudio.unlockFromGesture();
      gameAudio.playSfx('ui');
      const targetScene = VN_SCENES[endingId];
      unlockCodex(targetScene.unlockCodexIds);
      setSceneId(endingId);
      gameAudio.playVoice(targetScene.voiceFile);
    },
    [unlockCodex]
  );

  const handleOpenCodex = useCallback((initial: CodexTab = 'story') => {
    gameAudio.unlockFromGesture();
    gameAudio.playSfx('codex');
    setCodexTab(initial);
    setCodexOpen(true);
  }, []);

  const handleReturnHome = useCallback(() => {
    gameAudio.stopVoice();
    gameAudio.playSfx('ui');
    setScreen('title');
  }, []);

  const endingDisplayScene = useMemo(() => {
    if (currentScene.kind === 'ending') return currentScene;
    return VN_SCENES[resolveEnding(courageCount)];
  }, [courageCount, currentScene]);

  return (
    <div className="min-h-screen w-full bg-walnut text-parchment relative overflow-x-hidden">
      {screen === 'title' ? (
        <TitleScreen
          onStart={startFreshPlaythrough}
          onOpenCodex={() => handleOpenCodex('story')}
        />
      ) : (
        <>
          <VnStage
            sceneKey={screen === 'ending' ? endingDisplayScene.id : currentScene.id}
            imageSrc={screen === 'ending' ? endingDisplayScene.image : currentScene.image}
            alt={screen === 'ending' ? endingDisplayScene.title : currentScene.title}
          />

          <VnHud
            dayStep={screen === 'ending' ? 4 : currentScene.dayStep}
            voiceEnabled={voiceEnabled}
            musicEnabled={musicEnabled}
            unlockedCount={unlockedIds.length}
            totalCodexCount={CODEX_ENTRIES.length}
            onHome={handleReturnHome}
            onToggleVoice={() => setVoiceEnabled(gameAudio.setVoiceEnabled(!voiceEnabled))}
            onToggleMusic={() => setMusicEnabled(gameAudio.setMusicEnabled(!musicEnabled))}
            onOpenCodex={() => handleOpenCodex('story')}
          />

          {screen === 'playing' ? (
            <VnOverlay
              scene={currentScene}
              voicePlaying={voicePlaying}
              voiceProgress={voiceProgress}
              voiceEnabled={voiceEnabled}
              onReplayVoice={() => {
                gameAudio.unlockFromGesture();
                gameAudio.playVoice(currentScene.voiceFile);
              }}
              onChoose={handleChoose}
              onContinue={handleContinue}
            />
          ) : (
            <EndingScreen
              endingScene={endingDisplayScene}
              courageCount={courageCount}
              choicesHistory={choicesHistory}
              onSwitchEnding={handleSwitchEnding}
              onOpenBreakdown={() => handleOpenCodex('story')}
              onReplay={startFreshPlaythrough}
            />
          )}
        </>
      )}

      <CodexDrawer
        isOpen={codexOpen}
        initialTab={codexTab}
        unlockedIds={unlockedIds}
        currentSceneId={currentScene.id}
        onClose={() => setCodexOpen(false)}
        onJumpToScene={handleJumpToScene}
      />
    </div>
  );
}
