import React, { useState } from 'react';
import { CheckCircle2, XCircle, ShieldCheck } from 'lucide-react';
import type { EasterEggId } from '../types/game';
import { audioEngine } from '../engine/audioEngine';

export interface MinigameProps {
  onComplete: (bonusScore: number) => void;
  onUnlockEasterEgg: (id: EasterEggId) => void;
}

interface PassportCard {
  id: string;
  title: string;
  badge: string;
  claimedUnit: string;
  claimedType: string;
  isValid: boolean;
  reason: string;
}

const CARDS: PassportCard[] = [
  {
    id: 'c1',
    title: 'SICAKLIK',
    badge: 'KISA MUZ — S',
    claimedUnit: 'SI Birimi: Santigrat (°C)',
    claimedType: 'Temel & Skaler',
    isValid: false,
    reason: 'SAHTE PASAPORT! Sıcaklığın SI birimi °C değil KELVİN (K)’dir!',
  },
  {
    id: 'c2',
    title: 'AKIM ŞİDDETİ',
    badge: 'KISA MUZ — A',
    claimedUnit: 'SI Birimi: Amper (A)',
    claimedType: 'Temel & Skaler',
    isValid: true,
    reason: 'DOĞRU! Akım şiddeti KISA MUZ’un A’sıdır, SI birimi Amper (A) ve skalerdir!',
  },
  {
    id: 'c3',
    title: 'AĞIRLIK',
    badge: 'G = m · g',
    claimedUnit: 'SI Birimi: Kilogram (kg)',
    claimedType: 'Temel & Skaler',
    isValid: false,
    reason: 'SAHTE PASAPORT! Kilogram KÜTLE birimidir; Ağırlık bir kuvvettir → Türetilmiş, Vektörel ve birimi Newton (N)!',
  },
  {
    id: 'c4',
    title: 'YER DEĞİŞTİRME',
    badge: 'Δx →',
    claimedUnit: 'SI Birimi: Metre (m)',
    claimedType: 'Vektörel Büyüklük',
    isValid: true,
    reason: 'DOĞRU! Yer değiştirme yönlü olduğu için vektöreldir ve SI birimi metredir!',
  },
  {
    id: 'c5',
    title: 'FİBER OPTİK KABLO',
    badge: 'KAMYONET Kamyonu',
    claimedUnit: 'Alt Dal: Nükleer Fizik',
    claimedType: 'Işık Kırılması & Tam Yansıma',
    isValid: false,
    reason: 'YANLIŞ KAMYON! Fiber optik ışıkla çalışır → Alt dalı Nükleer Fizik değil OPTİK’tir!',
  },
  {
    id: 'c6',
    title: 'CERN PARÇACIK ÇARPIŞTIRICISI',
    badge: 'KAMYONET Kamyonu',
    claimedUnit: 'Alt Dal: Yüksek Enerji & Plazma',
    claimedType: 'Uluslararası Bilim Merkezi',
    isValid: true,
    reason: 'DOĞRU! CERN, Yüksek Enerji ve Plazma Fiziği alanında dünyanın en büyük laboratuvarıdır!',
  },
];

export const Ep01CustomsGame: React.FC<MinigameProps> = ({ onComplete }) => {
  const [index, setIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [stamp, setStamp] = useState<'approved' | 'rejected' | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const card = CARDS[index];
  const finished = index >= CARDS.length;

  const handleDecision = (approve: boolean) => {
    if (stamp || !card) return;
    const isRight = approve === card.isValid;
    setStamp(approve ? 'approved' : 'rejected');
    setFeedback({ ok: isRight, text: card.reason });

    if (isRight) {
      setCorrectCount((c) => c + 1);
      audioEngine.playSfx('correct');
    } else {
      audioEngine.playSfx('wrong');
    }
  };

  const nextCard = () => {
    audioEngine.playSfx('click');
    setStamp(null);
    setFeedback(null);
    setIndex((i) => i + 1);
  };

  if (finished) {
    return (
      <div className="comic-panel-warm" style={{ padding: '1.5rem', textAlign: 'center' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🛂⚡</div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
          Okul Kapısı Gümrüğü Temizlendi!
        </h3>
        <p style={{ color: 'var(--ink-muted)', marginBottom: '1rem' }}>
          <strong>{correctCount} / {CARDS.length}</strong> fizik pasaportunu tek hamlede doğru damgaladın!
        </p>
        <button
          id="minigame-complete-btn"
          className="btn btn-emerald btn-lg"
          onClick={() => {
            audioEngine.playSfx('fanfare');
            onComplete(correctCount * 15);
          }}
        >
          <ShieldCheck size={20} /> ÖSYM Tuzak Savunmasına Geç!
        </button>
      </div>
    );
  }

  return (
    <div className="comic-panel" style={{ padding: '1.25rem', background: '#FFFDF7' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span className="tag tag-cobalt">PASAPORT {index + 1} / {CARDS.length}</span>
        <span className="tag tag-gold">DOĞRU DAMGA: {correctCount}</span>
      </div>

      {/* Animated Passport Card */}
      <div
        className="comic-panel"
        style={{
          maxWidth: 520,
          margin: '0 auto 1rem',
          padding: '1.25rem',
          background: '#FEF9C3',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
          <span className="tag tag-dark">SI FİZİK PASAPORTU</span>
          <span className="tag tag-tangerine">{card.badge}</span>
        </div>

        <h3 style={{ fontSize: '1.6rem', color: '#18181B', marginBottom: '0.75rem' }}>
          {card.title}
        </h3>

        <div
          style={{
            background: '#FFFFFF',
            border: '2px solid #18181B',
            borderRadius: 10,
            padding: '0.8rem',
            display: 'grid',
            gap: '0.4rem',
          }}
        >
          <div className="font-mono" style={{ fontSize: '0.95rem', fontWeight: 700 }}>
            📏 {card.claimedUnit}
          </div>
          <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#1E3A8A' }}>
            🏷️ Sınıf: {card.claimedType}
          </div>
        </div>

        {stamp && (
          <div
            className="anim-pop"
            style={{
              position: 'absolute',
              top: '38%',
              right: '10%',
              padding: '0.35rem 0.9rem',
              border: '4px solid',
              borderColor: stamp === 'approved' ? '#059669' : '#E11D48',
              color: stamp === 'approved' ? '#059669' : '#E11D48',
              background: 'rgba(255,255,255,0.92)',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.4rem',
              borderRadius: 10,
              transform: 'rotate(-10deg)',
            }}
          >
            {stamp === 'approved' ? 'ONAYLANDI!' : 'RED / SAHTE!'}
          </div>
        )}
      </div>

      {/* Controls or Feedback */}
      {!feedback ? (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <button
            id="stamp-approve-btn"
            className="btn btn-emerald btn-lg"
            onClick={() => handleDecision(true)}
          >
            <CheckCircle2 size={20} /> DOĞRU — ONAYLA
          </button>
          <button
            id="stamp-reject-btn"
            className="btn btn-crimson btn-lg"
            onClick={() => handleDecision(false)}
          >
            <XCircle size={20} /> HATALI — RED BAS!
          </button>
        </div>
      ) : (
        <div
          className="comic-panel"
          style={{
            padding: '0.9rem 1.1rem',
            background: feedback.ok ? '#D1FAE5' : '#FFE4E6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <p style={{ fontWeight: 600, flex: 1 }}>
            {feedback.ok ? '✅ ' : '⚠️ '}
            {feedback.text}
          </p>
          <button id="next-passport-btn" className="btn btn-primary" onClick={nextCard}>
            Sıradaki Pasaport →
          </button>
        </div>
      )}
    </div>
  );
};
