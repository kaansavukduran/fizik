import React, { useEffect, useState } from 'react';
import { Heart, Shield, HelpCircle, Timer, Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import type { CharacterId, GameMode, QuizQuestion, TrapAttack } from '../types/game';
import { CHARACTERS } from '../data/curriculum';
import { CharacterSprite } from './CharacterSprite';
import { audioEngine } from '../engine/audioEngine';

interface TrapBattleProps {
  mode: GameMode;
  villain: CharacterId;
  traps: TrapAttack[];
  questions: QuizQuestion[];
  canteenBuff: 'none' | 'tost' | 'cay';
  onFinish: (score: number, maxScore: number, stars: 1 | 2 | 3) => void;
}

export const TrapBattle: React.FC<TrapBattleProps> = ({
  mode,
  villain,
  traps,
  questions,
  canteenBuff,
  onFinish,
}) => {
  const [phase, setPhase] = useState<'trap' | 'quiz'>('trap');
  const [trapIdx, setTrapIdx] = useState(0);
  const [trapResolved, setTrapResolved] = useState(false);
  const [trapFeedback, setTrapFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(canteenBuff === 'cay');
  const [correctFirstTry, setCorrectFirstTry] = useState(0);
  const [wrongAttemptsOnCurrent, setWrongAttemptsOnCurrent] = useState(0);
  const [combo, setCombo] = useState(0);

  // Hardcore HP & Timer
  const maxHp = canteenBuff === 'tost' ? 4 : 3;
  const [hp, setHp] = useState(maxHp);
  const [timeLeft, setTimeLeft] = useState(25);
  const [failedHardcore, setFailedHardcore] = useState(false);
  const [shake, setShake] = useState(false);

  const currentTrap = traps[trapIdx];
  const currentQ = questions[qIdx];

  const triggerShake = () => {
    setShake(true);
    window.setTimeout(() => setShake(false), 450);
  };

  // Hardcore Countdown Timer
  useEffect(() => {
    if (mode !== 'hardcore' || phase !== 'quiz' || selectedOpt !== null || failedHardcore) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          audioEngine.playSfx('wrong');
          triggerShake();
          setCombo(0);
          setHp((h) => {
            const nextH = h - 1;
            if (nextH <= 0) setFailedHardcore(true);
            return nextH;
          });
          return 25;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, phase, selectedOpt, failedHardcore]);

  const handleTrapPick = (idx: number) => {
    if (trapResolved || !currentTrap) return;
    const opt = currentTrap.options[idx];
    setTrapFeedback({ ok: opt.isCorrect, text: opt.feedback });
    if (opt.isCorrect) {
      setTrapResolved(true);
      audioEngine.playSfx('shield');
    } else {
      audioEngine.playSfx('wrong');
      triggerShake();
    }
  };

  const nextAfterTrap = () => {
    audioEngine.playSfx('confirm');
    if (trapIdx + 1 < traps.length) {
      setTrapIdx((i) => i + 1);
      setTrapResolved(false);
      setTrapFeedback(null);
    } else {
      setPhase('quiz');
      setTimeLeft(25);
    }
  };

  const handleAnswer = (idx: number) => {
    if (!currentQ) return;
    // In Story Mode, if wrong, let them see explanation & retry; if right, lock in!
    const isCorrect = idx === currentQ.correctIndex;

    if (isCorrect) {
      setSelectedOpt(idx);
      audioEngine.playSfx('correct');
      if (wrongAttemptsOnCurrent === 0) {
        setCorrectFirstTry((c) => c + 1);
      }
      setCombo((c) => c + 1);
    } else {
      audioEngine.playSfx('wrong');
      triggerShake();
      setCombo(0);
      setWrongAttemptsOnCurrent((w) => w + 1);
      setSelectedOpt(idx);

      if (mode === 'hardcore') {
        const nextHp = hp - 1;
        setHp(nextHp);
        if (nextHp <= 0) {
          setFailedHardcore(true);
        }
      }
    }
  };

  const nextQuestion = () => {
    audioEngine.playSfx('click');
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1);
      setSelectedOpt(null);
      setWrongAttemptsOnCurrent(0);
      setShowHint(canteenBuff === 'cay');
      setTimeLeft(25);
    } else {
      const ratio = correctFirstTry / Math.max(1, questions.length);
      const stars: 1 | 2 | 3 = ratio >= 0.85 ? 3 : ratio >= 0.5 ? 2 : 1;
      onFinish(correctFirstTry * 100, questions.length * 100, stars);
    }
  };

  const retryHardcore = () => {
    audioEngine.playSfx('confirm');
    setHp(maxHp);
    setQIdx(0);
    setSelectedOpt(null);
    setWrongAttemptsOnCurrent(0);
    setCorrectFirstTry(0);
    setCombo(0);
    setTimeLeft(25);
    setFailedHardcore(false);
  };

  // Hardcore Game Over Screen
  if (failedHardcore) {
    return (
      <div className="comic-panel-dark" style={{ padding: '2rem', textAlign: 'center' }}>
        <CharacterSprite character="sensei" expression="shocked" size={120} />
        <h3 style={{ fontSize: '1.6rem', color: '#F43F5E', marginTop: '0.5rem' }}>
          YKS HARDCORE CANIN BİTTİ!
        </h3>
        <p style={{ color: '#CBD5E1', maxWidth: 460, margin: '0.5rem auto 1.25rem' }}>
          Pes etmek yok! Hardcore modda süre ve can affetmez — Sensei’nin notlarını hatırla ve hemen rövanşa çık!
        </p>
        <button className="btn btn-primary btn-lg" onClick={retryHardcore}>
          <RotateCcw size={18} /> Düelloyu Baştan Başlat!
        </button>
      </div>
    );
  }

  // STAGE 4: ÖSYM TRAP DEFENSE
  if (phase === 'trap' && currentTrap) {
    const attackerInfo = CHARACTERS[currentTrap.attacker];
    return (
      <div className={`comic-panel ${shake ? 'anim-shake' : ''}`} style={{ padding: '1.25rem', background: '#FFF1F2' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.9rem' }}>
          <span className="tag tag-crimson">
            <Shield size={14} /> ÖSYM TUZAK SAVUNMASI
          </span>
          <span className="tag tag-dark">{currentTrap.attackName}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <CharacterSprite
            character={currentTrap.attacker}
            expression={trapResolved ? 'hurt' : 'smug'}
            size={115}
          />
          <div className="speech-box" style={{ flex: 1, minWidth: 230, background: '#FFFFFF' }}>
            <div
              className="speaker-pill"
              style={{ background: attackerInfo.badgeBg, color: attackerInfo.badgeText }}
            >
              {attackerInfo.name} — HİLELİ SALDIRI!
            </div>
            <p style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '0.45rem' }}>
              “{currentTrap.misconceptionClaim}”
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '0.65rem' }}>
          {currentTrap.options.map((opt, i) => (
            <button
              key={i}
              id={`trap-opt-${i}`}
              className={`btn ${
                trapResolved && opt.isCorrect ? 'btn-emerald' : ''
              }`}
              style={{
                justifyContent: 'flex-start',
                textAlign: 'left',
                padding: '0.85rem 1rem',
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
              }}
              onClick={() => handleTrapPick(i)}
            >
              <span className="tag tag-gold" style={{ marginRight: '0.4rem' }}>
                KALKAN {String.fromCharCode(65 + i)}
              </span>
              {opt.text}
            </button>
          ))}
        </div>

        {trapFeedback && (
          <div
            className="comic-panel"
            style={{
              marginTop: '1rem',
              padding: '0.9rem 1.1rem',
              background: trapFeedback.ok ? '#D1FAE5' : '#FEF9C3',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, marginBottom: '0.2rem' }}>
                {trapFeedback.ok ? `🛡️ ${currentTrap.correctLawTitle}` : '⚠️ Tuzak İşledi — Tekrar Blokla!'}
              </div>
              <p style={{ fontWeight: 600 }}>{trapFeedback.text}</p>
            </div>
            {trapResolved && (
              <button id="trap-continue-btn" className="btn btn-emerald" onClick={nextAfterTrap}>
                Soru Düellosuna Geç <ArrowRight size={18} />
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  // STAGE 5: ACTION QUIZ DUEL
  const answeredCorrectly = selectedOpt === currentQ.correctIndex;
  const villainHpPct = Math.round(((questions.length - qIdx - (answeredCorrectly ? 1 : 0)) / questions.length) * 100);

  return (
    <div className={`comic-panel ${shake ? 'anim-shake' : ''}`} style={{ padding: '1.25rem', background: '#FFFDF7' }}>
      {/* Duel HUD */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className="tag tag-cobalt">
            SORU {qIdx + 1} / {questions.length}
          </span>
          <span className="tag tag-gold">{currentQ.topicTag}</span>
          {combo >= 2 && (
            <span className="tag tag-tangerine">
              <Sparkles size={13} /> {combo}x KOMBO!
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          {mode === 'hardcore' ? (
            <>
              <span className="tag tag-crimson">
                <Timer size={14} /> {timeLeft}s
              </span>
              <div style={{ display: 'flex', gap: '0.2rem' }}>
                {Array.from({ length: maxHp }).map((_, i) => (
                  <Heart
                    key={i}
                    size={20}
                    fill={i < hp ? '#E11D48' : '#E2E8F0'}
                    color="#18181B"
                  />
                ))}
              </div>
            </>
          ) : (
            <span className="tag tag-emerald">Hikaye &amp; Öğrenme Modu (Cezasız)</span>
          )}
        </div>
      </div>

      {/* Villain Mini-Bar */}
      <div
        className="comic-panel-dark"
        style={{
          padding: '0.7rem 1rem',
          marginBottom: '1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <CharacterSprite
          character={villain}
          expression={answeredCorrectly ? 'hurt' : 'angry'}
          size={72}
        />
        <div style={{ flex: 1, minWidth: 180 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
            <span>{CHARACTERS[villain].name}</span>
            <span>HP %{villainHpPct}</span>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${villainHpPct}%`, background: '#E11D48' }} />
          </div>
        </div>
        <button
          id="pisi-hint-btn"
          className="btn btn-sm btn-primary"
          onClick={() => {
            audioEngine.playSfx('meow');
            setShowHint(true);
          }}
        >
          <HelpCircle size={15} /> Pisi-0 İpucu
        </button>
      </div>

      {showHint && (
        <div
          style={{
            background: '#FEF9C3',
            border: '2px dashed #18181B',
            borderRadius: 10,
            padding: '0.65rem 0.9rem',
            marginBottom: '0.9rem',
            fontWeight: 600,
            fontSize: '0.92rem',
          }}
        >
          🐱 <strong>Pisi-0 Miyavı:</strong> {currentQ.hint}
        </div>
      )}

      {/* Question Prompt */}
      <h3 style={{ fontSize: '1.15rem', lineHeight: 1.45, marginBottom: '1rem' }}>
        {currentQ.prompt}
      </h3>

      {/* Options */}
      <div className="grid-2" style={{ marginBottom: '1rem' }}>
        {currentQ.options.map((opt, idx) => {
          const isPicked = selectedOpt === idx;
          const isRight = idx === currentQ.correctIndex;
          let btnClass = 'btn';
          if (answeredCorrectly && isRight) btnClass = 'btn btn-emerald';
          else if (isPicked && !isRight) btnClass = 'btn btn-crimson';

          return (
            <button
              key={idx}
              id={`quiz-opt-${idx}`}
              className={btnClass}
              disabled={answeredCorrectly}
              style={{
                justifyContent: 'flex-start',
                textAlign: 'left',
                padding: '0.85rem 1rem',
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
              }}
              onClick={() => handleAnswer(idx)}
            >
              <span className="tag tag-gold">{String.fromCharCode(65 + idx)}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {/* Feedback Banner */}
      {selectedOpt !== null && (
        <div
          className="comic-panel"
          style={{
            padding: '0.9rem 1.1rem',
            background: answeredCorrectly ? '#D1FAE5' : '#FFE4E6',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, marginBottom: '0.2rem' }}>
              {answeredCorrectly ? '⚡ TAM İSABET! Düşmana Hasar Verdin!' : '🥋 Sensei Notu: Az kalsın! Bir daha dene:'}
            </div>
            <p style={{ fontWeight: 600, fontSize: '0.94rem' }}>
              {answeredCorrectly ? currentQ.explanation : currentQ.hint}
            </p>
          </div>
          {answeredCorrectly && (
            <button id="quiz-next-btn" className="btn btn-emerald" onClick={nextQuestion}>
              {qIdx + 1 < questions.length ? 'Sonraki Soru →' : 'Zaferi İlan Et! 🏆'}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
