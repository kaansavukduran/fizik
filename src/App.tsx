import React, { useEffect, useState } from 'react';
import { Zap, Volume2, VolumeX, Music, BookOpen, Map, RotateCcw } from 'lucide-react';
import type { EasterEggId, GameMode, SaveState } from './types/game';
import {
  loadSave,
  mergeEpisodeCompletion,
  resetSave,
  unlockEasterEggInState,
  writeSave,
} from './engine/saveSystem';
import { audioEngine } from './engine/audioEngine';
import { EASTER_EGGS } from './data/curriculum';
import { getAnyEpisodeById } from './data/allEpisodes';
import { TitleScreen } from './components/TitleScreen';
import { WorldMap } from './components/WorldMap';
import { EpisodeRunner } from './components/EpisodeRunner';
import { CodexModal } from './components/CodexModal';

type Screen = 'title' | 'map' | 'episode';

export const App: React.FC = () => {
  const [save, setSave] = useState<SaveState>(() => loadSave());
  const [screen, setScreen] = useState<Screen>('title');
  const [activeEpisodeId, setActiveEpisodeId] = useState<number | null>(null);
  const [codexOpen, setCodexOpen] = useState(false);
  const [toastEgg, setToastEgg] = useState<EasterEggId | null>(null);

  // Persist save state & sync audio settings
  useEffect(() => {
    writeSave(save);
    audioEngine.setSettings(save.soundEnabled, save.musicEnabled);
  }, [save]);

  // Menu & map ambient music
  useEffect(() => {
    if (screen === 'title') audioEngine.playMusic('menu');
    else if (screen === 'map') audioEngine.playMusic('school');
  }, [screen]);

  const handleUnlockEasterEgg = (id: EasterEggId) => {
    setSave((prev) => {
      const { next, isNew } = unlockEasterEggInState(prev, id);
      if (isNew) {
        audioEngine.playSfx('easter');
        setToastEgg(id);
        window.setTimeout(() => setToastEgg((cur) => (cur === id ? null : cur)), 4200);
      }
      return next;
    });
  };

  const handleCompleteEpisode = (
    episodeId: number,
    stars: 1 | 2 | 3,
    score: number,
    maxScore: number
  ) => {
    setSave((prev) =>
      mergeEpisodeCompletion(prev, episodeId, {
        stars,
        bestScore: score,
        maxScore,
        completedAt: new Date().toISOString(),
      })
    );
  };

  const activeEpisode = activeEpisodeId !== null ? getAnyEpisodeById(activeEpisodeId) : undefined;
  const eggDef = toastEgg ? EASTER_EGGS.find((e) => e.id === toastEgg) : undefined;

  return (
    <>
      {/* Persistent Top Comic HUD */}
      <header className="top-hud">
        <div className="top-hud-left">
          <button
            id="brand-home-btn"
            className="brand-mark"
            onClick={() => {
              audioEngine.unlock();
              audioEngine.playSfx('click');
              setScreen('title');
            }}
          >
            <span className="brand-bolt">
              <Zap size={18} fill="#E11D48" />
            </span>
            <span>FİZİK KAOS</span>
          </button>

          {screen !== 'map' && (
            <button
              id="hud-map-btn"
              className="btn btn-sm"
              onClick={() => {
                audioEngine.unlock();
                audioEngine.playSfx('click');
                setScreen('map');
              }}
            >
              <Map size={15} /> Harita
            </button>
          )}
        </div>

        <div className="top-hud-right">
          <button
            id="hud-codex-btn"
            className="btn btn-sm btn-primary"
            onClick={() => {
              audioEngine.unlock();
              audioEngine.playSfx('click');
              setCodexOpen(true);
            }}
          >
            <BookOpen size={15} /> Kodeks ({save.easterEggsFound.length}🥚)
          </button>

          <button
            id="hud-music-btn"
            className={`btn btn-sm ${save.musicEnabled ? 'btn-cobalt' : ''}`}
            onClick={() => {
              audioEngine.unlock();
              setSave((s) => ({ ...s, musicEnabled: !s.musicEnabled }));
            }}
            title="Müzik Aç/Kapat"
          >
            <Music size={15} /> {save.musicEnabled ? 'Müzik' : 'Sessiz'}
          </button>

          <button
            id="hud-sfx-btn"
            className={`btn btn-sm ${save.soundEnabled ? 'btn-emerald' : ''}`}
            onClick={() => {
              audioEngine.unlock();
              setSave((s) => ({ ...s, soundEnabled: !s.soundEnabled }));
            }}
            title="Ses Efektleri Aç/Kapat"
          >
            {save.soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {screen === 'map' && (
            <button
              className="btn btn-sm"
              title="İlerlemeyi Sıfırla"
              onClick={() => {
                if (window.confirm('Tüm oyun ilerlemesini ve yıldızları sıfırlamak istiyor musun?')) {
                  setSave(resetSave());
                  setScreen('title');
                }
              }}
            >
              <RotateCcw size={14} />
            </button>
          )}
        </div>
      </header>

      {/* Main Active Screen */}
      <main style={{ flex: 1 }}>
        {screen === 'title' && (
          <TitleScreen
            save={save}
            onUpdateName={(name) => setSave((s) => ({ ...s, playerName: name }))}
            onUpdateMode={(mode: GameMode) => setSave((s) => ({ ...s, gameMode: mode }))}
            onStart={() => setScreen('map')}
            onOpenCodex={() => setCodexOpen(true)}
            onUnlockEasterEgg={handleUnlockEasterEgg}
          />
        )}

        {screen === 'map' && (
          <WorldMap
            save={save}
            onSelectEpisode={(epId) => {
              setActiveEpisodeId(epId);
              setScreen('episode');
            }}
            onToggleFreeStudy={() => setSave((s) => ({ ...s, freeStudyMode: !s.freeStudyMode }))}
            onUpdateMode={(mode: GameMode) => setSave((s) => ({ ...s, gameMode: mode }))}
            onPickBuff={(buff) => setSave((s) => ({ ...s, canteenBuff: buff }))}
          />
        )}

        {screen === 'episode' && activeEpisode && (
          <EpisodeRunner
            key={activeEpisode.id}
            episode={activeEpisode}
            playerName={save.playerName.trim() || 'Efe'}
            gameMode={save.gameMode}
            canteenBuff={save.canteenBuff}
            onExit={() => setScreen('map')}
            onCompleteEpisode={(stars, score, maxScore) =>
              handleCompleteEpisode(activeEpisode.id, stars, score, maxScore)
            }
            onUnlockEasterEgg={handleUnlockEasterEgg}
            onOpenCodex={() => setCodexOpen(true)}
          />
        )}
      </main>

      {/* Pisi-0 Formula & Easter Egg Codex Modal */}
      {codexOpen && (
        <CodexModal
          save={save}
          onClose={() => setCodexOpen(false)}
          onUnlockEasterEgg={handleUnlockEasterEgg}
        />
      )}

      {/* Easter Egg Unlocked Toast */}
      {eggDef && (
        <div
          className="ee-toast"
          role="status"
          onClick={() => setToastEgg(null)}
          style={{ cursor: 'pointer' }}
          title="Kapatmak için tıkla"
        >
          <div style={{ fontSize: '2rem', lineHeight: 1 }}>{eggDef.icon}</div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.8rem', color: '#9F1239' }}>
              🎉 GİZLİ EASTER EGG AÇILDI! (Kapat ✕)
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.05rem' }}>
              {eggDef.title}
            </div>
            <p style={{ fontSize: '0.84rem', marginTop: '0.15rem' }}>{eggDef.description}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
