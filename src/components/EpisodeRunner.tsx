import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Star, Trophy, Sparkles } from 'lucide-react';
import type { EasterEggId, EpisodeData, GameMode } from '../types/game';
import { CHARACTERS } from '../data/curriculum';
import { Stage2D } from './Stage2D';
import { LessonVisuals } from './LessonVisuals';
import { TrapBattle } from './TrapBattle';
import { Ep01CustomsGame } from '../minigames/Ep01CustomsGame';
import { Ep02DensityLab } from '../minigames/Ep02DensityLab';
import { Ep03FrictionSurf } from '../minigames/Ep03FrictionSurf';
import { Ep04EnergyRamp } from '../minigames/Ep04EnergyRamp';
import { Ep05ThermoTea } from '../minigames/Ep05ThermoTea';
import { Ep06ElectroLab } from '../minigames/Ep06ElectroLab';
import { Ep07Season1Boss } from '../minigames/Ep07Season1Boss';
import {
  Ep08CircuitLab,
  Ep09MagnetLab,
  Ep10PressureLab,
  Ep11BuoyancyLab,
} from '../minigames/season2/Season2PartA';
import {
  Ep12WavesLab,
  Ep13OpticsMirrors,
  Ep14OpticsLenses,
  Ep15TytBoss,
} from '../minigames/season2/Season2PartB';
import {
  Ep16VectorRiver,
  Ep17AtwoodLab,
  Ep18ProjectileLab,
  Ep19MomentumLab,
  Ep20TorqueLab,
} from '../minigames/season3/Season3PartA';
import {
  Ep21SimpleMachinesLab,
  Ep22ElectricPlatesLab,
  Ep23RightHandDojo,
  Ep24InductionAcLab,
  Ep25Season3Boss,
} from '../minigames/season3/Season3PartB';
import {
  Ep26CircularLoopLab,
  Ep27AngularMomLab,
  Ep28KeplerOrbitLab,
  Ep29ShmPendulumLab,
  Ep30WaveInterferenceLab,
} from '../minigames/season4/Season4PartA';
import {
  Ep31AtomQuarkLab,
  Ep32ModernPhysicsLab,
  Ep33ModernTechLab,
  Ep34FinalBoss,
} from '../minigames/season4/Season4PartB';
import { audioEngine } from '../engine/audioEngine';

interface EpisodeRunnerProps {
  episode: EpisodeData;
  playerName: string;
  gameMode: GameMode;
  canteenBuff: 'none' | 'tost' | 'cay';
  onExit: () => void;
  onCompleteEpisode: (stars: 1 | 2 | 3, score: number, maxScore: number) => void;
  onUnlockEasterEgg: (id: EasterEggId) => void;
  onOpenCodex: () => void;
}

type RunnerStage = 'intro' | 'lesson' | 'minigame' | 'battle' | 'outro' | 'victory';

export const EpisodeRunner: React.FC<EpisodeRunnerProps> = ({
  episode,
  playerName,
  gameMode,
  canteenBuff,
  onExit,
  onCompleteEpisode,
  onUnlockEasterEgg,
  onOpenCodex,
}) => {
  const [stage, setStage] = useState<RunnerStage>('intro');
  const [lineIdx, setLineIdx] = useState(0);
  const [choiceReply, setChoiceReply] = useState<{
    speaker: EpisodeData['introDialogue'][number]['speaker'];
    expression: EpisodeData['introDialogue'][number]['expression'];
    text: string;
  } | null>(null);

  const [slideIdx, setSlideIdx] = useState(0);
  const [miniBonus, setMiniBonus] = useState(0);
  const [result, setResult] = useState<{ score: number; maxScore: number; stars: 1 | 2 | 3 } | null>(null);

  const formatText = (txt: string) => txt.replaceAll('{PLAYER}', playerName || 'Efe');

  // Switch dynamic music per stage
  useEffect(() => {
    if (stage === 'intro') audioEngine.playMusic(episode.musicTheme);
    else if (stage === 'lesson') audioEngine.playMusic('dojo');
    else if (stage === 'minigame') audioEngine.playMusic(episode.isBoss ? 'boss' : 'lab');
    else if (stage === 'battle') audioEngine.playMusic('boss');
    else if (stage === 'outro')
      audioEngine.playMusic(episode.id === 7 || episode.id === 15 || episode.id === 34 ? 'twist' : 'school');
    else if (stage === 'victory') audioEngine.playMusic('menu');
  }, [stage, episode.musicTheme, episode.isBoss, episode.id]);

  // Play voice blip on dialogue advance
  const currentDialogueList = stage === 'intro' ? episode.introDialogue : episode.outroDialogue;
  const currentLine = currentDialogueList[lineIdx];

  useEffect(() => {
    if ((stage === 'intro' || stage === 'outro') && currentLine) {
      audioEngine.playVoiceBlip(currentLine.speaker);
      if (currentLine.shake) audioEngine.playSfx('hit');
    }
  }, [stage, lineIdx, currentLine]);

  const advanceDialogue = () => {
    audioEngine.playSfx('click');
    setChoiceReply(null);
    if (lineIdx + 1 < currentDialogueList.length) {
      setLineIdx((i) => i + 1);
    } else if (stage === 'intro') {
      setStage('lesson');
      setSlideIdx(0);
    } else {
      setStage('victory');
      audioEngine.playSfx('fanfare');
    }
  };

  const renderMinigame = () => {
    const props = {
      onComplete: (bonus: number) => {
        setMiniBonus(bonus);
        setStage('battle');
      },
      onUnlockEasterEgg,
    };

    switch (episode.id) {
      case 1: return <Ep01CustomsGame {...props} />;
      case 2: return <Ep02DensityLab {...props} />;
      case 3: return <Ep03FrictionSurf {...props} />;
      case 4: return <Ep04EnergyRamp {...props} />;
      case 5: return <Ep05ThermoTea {...props} />;
      case 6: return <Ep06ElectroLab {...props} />;
      case 7: return <Ep07Season1Boss {...props} />;
      case 8: return <Ep08CircuitLab {...props} />;
      case 9: return <Ep09MagnetLab {...props} />;
      case 10: return <Ep10PressureLab {...props} />;
      case 11: return <Ep11BuoyancyLab {...props} />;
      case 12: return <Ep12WavesLab {...props} />;
      case 13: return <Ep13OpticsMirrors {...props} />;
      case 14: return <Ep14OpticsLenses {...props} />;
      case 15: return <Ep15TytBoss {...props} />;
      case 16: return <Ep16VectorRiver {...props} />;
      case 17: return <Ep17AtwoodLab {...props} />;
      case 18: return <Ep18ProjectileLab {...props} />;
      case 19: return <Ep19MomentumLab {...props} />;
      case 20: return <Ep20TorqueLab {...props} />;
      case 21: return <Ep21SimpleMachinesLab {...props} />;
      case 22: return <Ep22ElectricPlatesLab {...props} />;
      case 23: return <Ep23RightHandDojo {...props} />;
      case 24: return <Ep24InductionAcLab {...props} />;
      case 25: return <Ep25Season3Boss {...props} />;
      case 26: return <Ep26CircularLoopLab {...props} />;
      case 27: return <Ep27AngularMomLab {...props} />;
      case 28: return <Ep28KeplerOrbitLab {...props} />;
      case 29: return <Ep29ShmPendulumLab {...props} />;
      case 30: return <Ep30WaveInterferenceLab {...props} />;
      case 31: return <Ep31AtomQuarkLab {...props} />;
      case 32: return <Ep32ModernPhysicsLab {...props} />;
      case 33: return <Ep33ModernTechLab {...props} />;
      default: return <Ep34FinalBoss {...props} />;
    }
  };

  const steps: { id: RunnerStage; label: string }[] = [
    { id: 'intro', label: '1. Kriz' },
    { id: 'lesson', label: '2. Sensei Dersi' },
    { id: 'minigame', label: '3. 2D Lab' },
    { id: 'battle', label: '4-5. Tuzak & Düello' },
    { id: 'outro', label: 'Sonuç' },
  ];
  const stageOrder: RunnerStage[] = ['intro', 'lesson', 'minigame', 'battle', 'outro', 'victory'];
  const curOrderIdx = stageOrder.indexOf(stage);

  return (
    <div className="page-shell">
      {/* Top Episode Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button id="ep-back-map-btn" className="btn btn-sm" onClick={onExit}>
            <ArrowLeft size={16} /> Haritaya Dön
          </button>
          <span className={`tag ${episode.isBoss ? 'tag-crimson' : 'tag-cobalt'}`}>
            {episode.code} • {episode.yksTopic}
          </span>
          <h2 style={{ fontSize: '1.25rem' }}>{episode.title}</h2>
        </div>

        <button className="btn btn-sm btn-primary" onClick={onOpenCodex}>
          <BookOpen size={15} /> Pisi-0 Kodeksi
        </button>
      </div>

      {/* 5-Stage Sensei Stepper */}
      <div className="stage-stepper">
        {steps.map((s, idx) => {
          const done = curOrderIdx > idx;
          const active = stage === s.id;
          return (
            <span key={s.id} className={`stage-step ${active ? 'active' : done ? 'done' : ''}`}>
              {done ? '✓ ' : ''}
              {s.label}
            </span>
          );
        })}
      </div>

      {/* STAGE 1 & OUTRO: 2D ANIMATED STORY DIALOGUE */}
      {(stage === 'intro' || stage === 'outro') && currentLine && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Stage2D
            bg={currentLine.bg ?? episode.defaultBg}
            leftChar={currentLine.leftChar}
            leftExpr={
              choiceReply && currentLine.leftChar === choiceReply.speaker
                ? choiceReply.expression
                : currentLine.leftExpr
            }
            rightChar={currentLine.rightChar}
            rightExpr={
              choiceReply && currentLine.rightChar === choiceReply.speaker
                ? choiceReply.expression
                : currentLine.rightExpr
            }
            activeSpeaker={choiceReply ? choiceReply.speaker : currentLine.speaker}
            sfxBurst={currentLine.sfxBurst}
            glitch={currentLine.glitch}
            shake={currentLine.shake}
            onUnlockEasterEgg={onUnlockEasterEgg}
          />

          <div className="speech-box">
            {(() => {
              const activeSpk = choiceReply ? choiceReply.speaker : currentLine.speaker;
              const info = CHARACTERS[activeSpk];
              return (
                <div
                  className="speaker-pill"
                  style={{ background: info.badgeBg, color: info.badgeText }}
                >
                  {activeSpk === 'efe' ? playerName : info.name}
                </div>
              );
            })()}

            <p style={{ fontSize: '1.1rem', fontWeight: 600, marginTop: '0.5rem', marginBottom: '1rem' }}>
              {formatText(choiceReply ? choiceReply.text : currentLine.text)}
            </p>

            {/* Branching funny choices if present */}
            {currentLine.choices && !choiceReply ? (
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {currentLine.choices.map((ch, idx) => (
                  <button
                    key={idx}
                    id={`dialogue-choice-${idx}`}
                    className="btn btn-primary"
                    onClick={() => {
                      audioEngine.playVoiceBlip(ch.replySpeaker);
                      setChoiceReply({
                        speaker: ch.replySpeaker,
                        expression: ch.replyExpression,
                        text: ch.replyText,
                      });
                    }}
                  >
                    💬 {ch.label}
                  </button>
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  Sahne {lineIdx + 1} / {currentDialogueList.length}
                </span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {stage === 'intro' && (
                    <button
                      className="btn btn-sm"
                      onClick={() => {
                        audioEngine.playSfx('click');
                        setStage('lesson');
                        setSlideIdx(0);
                      }}
                    >
                      Hikayeyi Atla ⏭
                    </button>
                  )}
                  <button id="dialogue-next-btn" className="btn btn-primary" onClick={advanceDialogue}>
                    {lineIdx + 1 < currentDialogueList.length
                      ? 'Devam Et'
                      : stage === 'intro'
                        ? 'Sensei Dersine Geç!'
                        : 'Ödülleri Gör! 🏆'}
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* STAGE 2: SENSEI'S 1-MINUTE VISUAL LESSON */}
      {stage === 'lesson' && (() => {
        const slide = episode.lessonSlides[slideIdx];
        return (
          <div className="comic-panel-warm" style={{ padding: '1.35rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.9rem' }}>
              <span className="tag tag-gold">🥋 FİZİK SENSEİ DOJO DERSİ</span>
              <span className="tag tag-dark">
                Kart {slideIdx + 1} / {episode.lessonSlides.length}
              </span>
            </div>

            <h3 style={{ fontSize: '1.45rem', marginBottom: '0.45rem', color: '#1E3A8A' }}>
              {slide.title}
            </h3>
            <p style={{ fontWeight: 700, fontSize: '1.02rem', marginBottom: '1rem', color: '#18181B' }}>
              “{formatText(slide.senseiLine)}”
            </p>

            {/* Visual Animated Diagram */}
            <div
              className="comic-panel"
              style={{ padding: '0.85rem', marginBottom: '1rem', background: '#FFFFFF' }}
            >
              <LessonVisuals type={slide.visualType} />
            </div>

            {/* Formula & Mnemonic */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1rem' }}>
              {slide.formula && (
                <div>
                  <div className="formula-box">📐 {slide.formula}</div>
                </div>
              )}
              {slide.mnemonic && (
                <div
                  style={{
                    background: '#FEF9C3',
                    border: '2px solid #18181B',
                    borderRadius: 10,
                    padding: '0.65rem 0.9rem',
                    fontWeight: 700,
                  }}
                >
                  💡 <strong>Sensei Şifresi:</strong> {slide.mnemonic}
                </div>
              )}
            </div>

            {/* Bullet Key Points */}
            <ul style={{ paddingLeft: '1.25rem', display: 'grid', gap: '0.45rem', marginBottom: '1rem', fontWeight: 500 }}>
              {slide.keyPoints.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>

            {slide.osymWarning && (
              <div
                style={{
                  background: '#FFE4E6',
                  border: '2.5px solid #E11D48',
                  borderRadius: 10,
                  padding: '0.7rem 0.95rem',
                  fontWeight: 700,
                  color: '#9F1239',
                  marginBottom: '1rem',
                }}
              >
                ⚠️ ÖSYM TUZAĞI: {slide.osymWarning}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                className="btn"
                disabled={slideIdx === 0}
                onClick={() => {
                  audioEngine.playSfx('click');
                  setSlideIdx((i) => Math.max(0, i - 1));
                }}
              >
                <ArrowLeft size={16} /> Önceki Kart
              </button>

              {slideIdx + 1 < episode.lessonSlides.length ? (
                <button
                  id="lesson-next-btn"
                  className="btn btn-cobalt"
                  onClick={() => {
                    audioEngine.playSfx('confirm');
                    setSlideIdx((i) => i + 1);
                  }}
                >
                  Sonraki Ders Kartı <ArrowRight size={18} />
                </button>
              ) : (
                <button
                  id="lesson-to-minigame-btn"
                  className="btn btn-primary btn-lg"
                  onClick={() => {
                    audioEngine.playSfx('confirm');
                    setStage('minigame');
                  }}
                >
                  🧪 2D Fizik Laboratuvarına Gir! <ArrowRight size={18} />
                </button>
              )}
            </div>
          </div>
        );
      })()}

      {/* STAGE 3: INTERACTIVE 2D PHYSICS MINI-GAME */}
      {stage === 'minigame' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div className="comic-panel-dark" style={{ padding: '0.9rem 1.15rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span className="tag tag-gold">🧪 2D İNTERAKTİF DENEY</span>
              <h3 style={{ fontSize: '1.15rem', color: '#FEF08A' }}>{episode.minigameTitle}</h3>
            </div>
            <p style={{ color: '#E2E8F0', fontSize: '0.94rem' }}>{episode.minigameBrief}</p>
          </div>
          {renderMinigame()}
        </div>
      )}

      {/* STAGE 4 & 5: ÖSYM TRAP DEFENSE + QUESTION DUEL */}
      {stage === 'battle' && (
        <TrapBattle
          mode={gameMode}
          villain={episode.villain}
          traps={episode.traps}
          questions={episode.questions}
          canteenBuff={canteenBuff}
          onFinish={(score, maxScore, stars) => {
            const totalScore = score + miniBonus;
            const totalMax = maxScore + 100;
            setResult({ score: totalScore, maxScore: totalMax, stars });
            onCompleteEpisode(stars, totalScore, totalMax);
            setStage('outro');
            setLineIdx(0);
          }}
        />
      )}

      {/* VICTORY SUMMARY SCREEN */}
      {stage === 'victory' && result && (
        <div className="comic-panel-warm" style={{ padding: '2rem 1.5rem', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', padding: '0.75rem', borderRadius: '50%', background: '#FEF9C3', border: '3px solid #18181B', marginBottom: '0.75rem' }}>
            <Trophy size={42} color="#CA8A04" />
          </div>
          <h2 style={{ fontSize: '1.9rem', marginBottom: '0.35rem' }}>
            {episode.code} TAMAMLANDI! ⚡
          </h2>
          <p style={{ fontWeight: 700, color: '#1E3A8A', marginBottom: '1rem' }}>
            {episode.yksTopic} — Pisi-0’nun Formül Kodeksine Eklendi!
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                size={40}
                fill={n <= result.stars ? '#FACC15' : '#E2E8F0'}
                color="#18181B"
                strokeWidth={2.5}
              />
            ))}
          </div>

          <div className="formula-box" style={{ marginBottom: '1.5rem' }}>
            <Sparkles size={18} /> Skor: {result.score} / {result.maxScore}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <button className="btn btn-cobalt" onClick={onOpenCodex}>
              <BookOpen size={18} /> Kodeks Notunu İncele
            </button>
            <button id="victory-back-map-btn" className="btn btn-primary btn-lg" onClick={onExit}>
              Haritaya Dön &amp; İlerle →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
