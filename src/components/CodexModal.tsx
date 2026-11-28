import React, { useState } from 'react';
import { X, BookOpen, Award, Lock } from 'lucide-react';
import type { EasterEggId, SaveState } from '../types/game';
import { ALL_EPISODES } from '../data/allEpisodes';
import { EASTER_EGGS } from '../data/curriculum';
import { audioEngine } from '../engine/audioEngine';

interface CodexModalProps {
  save: SaveState;
  onClose: () => void;
  onUnlockEasterEgg: (id: EasterEggId) => void;
}

export const CodexModal: React.FC<CodexModalProps> = ({ save, onClose, onUnlockEasterEgg }) => {
  const [tab, setTab] = useState<'formulas' | 'eggs'>('formulas');
  const [seasonFilter, setSeasonFilter] = useState<1 | 2 | 3 | 4>(1);
  const [teaState, setTeaState] = useState<'closed' | 'intact' | 'spilled'>('closed');

  const openSchrodingerBox = () => {
    audioEngine.playSfx('meow');
    onUnlockEasterEgg('schrodinger_tea');
    setTeaState((prev) => {
      if (prev === 'closed') return Math.random() > 0.5 ? 'intact' : 'spilled';
      return prev === 'intact' ? 'spilled' : 'intact';
    });
  };

  const filteredEpisodes = ALL_EPISODES.filter((ep) => ep.season === seasonFilter);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ fontSize: '1.8rem' }}>🐱</span>
            <div>
              <h2 style={{ fontSize: '1.45rem' }}>Pisi-0’nun Formül &amp; Kavram Kodeksi (34 Epizot)</h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                Tüm TYT (9–10) &amp; AYT (11–12) Fizik formülleri, Sensei şifreleri ve ÖSYM tuzakları!
              </p>
            </div>
          </div>
          <button id="codex-close-btn" className="btn btn-sm" onClick={onClose} aria-label="Kapat">
            <X size={18} />
          </button>
        </div>

        {/* Main Tabs */}
        <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '0.85rem', flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${tab === 'formulas' ? 'btn-primary' : ''}`}
            onClick={() => {
              audioEngine.playSfx('click');
              setTab('formulas');
            }}
          >
            <BookOpen size={15} /> Formüller &amp; Notlar (34 Konu)
          </button>
          <button
            className={`btn btn-sm ${tab === 'eggs' ? 'btn-primary' : ''}`}
            onClick={() => {
              audioEngine.playSfx('click');
              setTab('eggs');
            }}
          >
            <Award size={15} /> Easter Egg’ler ({save.easterEggsFound.length}/{EASTER_EGGS.length})
          </button>
        </div>

        {tab === 'formulas' && (
          <div style={{ display: 'grid', gap: '0.85rem' }}>
            {/* Season Filter Strip */}
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {[
                { id: 1 as const, label: 'Sezon 1 • TYT 9' },
                { id: 2 as const, label: 'Sezon 2 • TYT 10' },
                { id: 3 as const, label: 'Sezon 3 • AYT 11' },
                { id: 4 as const, label: 'Sezon 4 • AYT 12' },
              ].map((s) => (
                <button
                  key={s.id}
                  id={`codex-season-${s.id}`}
                  className={`btn btn-sm ${seasonFilter === s.id ? 'btn-cobalt' : ''}`}
                  onClick={() => {
                    audioEngine.playSfx('click');
                    setSeasonFilter(s.id);
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {filteredEpisodes.map((ep) => {
              const unlocked = save.freeStudyMode || Boolean(save.completedEpisodes[ep.id]);
              return (
                <div
                  key={ep.id}
                  className="comic-panel"
                  style={{
                    padding: '1rem',
                    background: unlocked ? '#FFFFFF' : '#F1F5F9',
                    opacity: unlocked ? 1 : 0.75,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.45rem' }}>
                    <h3 style={{ fontSize: '1.1rem' }}>
                      {ep.code}: {ep.codex.title}
                    </h3>
                    <span className="tag tag-cobalt">{ep.codex.grade}</span>
                  </div>

                  {!unlocked ? (
                    <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                      <Lock size={15} /> Bu notu açmak için {ep.code} bölümünü tamamla (veya Serbest Çalışma’yı aç)!
                    </p>
                  ) : (
                    <div style={{ display: 'grid', gap: '0.6rem' }}>
                      <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)' }}>{ep.codex.summary}</p>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {ep.codex.formulas.map((f, idx) => (
                          <div
                            key={idx}
                            style={{
                              background: '#162338',
                              color: '#FEF08A',
                              border: '2px solid #18181B',
                              borderRadius: 8,
                              padding: '0.35rem 0.65rem',
                              fontSize: '0.82rem',
                            }}
                          >
                            <strong className="font-mono">{f.expr}</strong> — <span style={{ color: '#E2E8F0' }}>{f.meaning}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{ background: '#FEF9C3', borderRadius: 8, padding: '0.5rem 0.75rem', border: '1.5px solid #18181B', fontSize: '0.88rem' }}>
                        <strong>💡 Sensei Şifreleri:</strong> {ep.codex.mnemonics.join(' • ')}
                      </div>
                      <div style={{ background: '#FFE4E6', borderRadius: 8, padding: '0.5rem 0.75rem', border: '1.5px solid #E11D48', fontSize: '0.88rem', color: '#9F1239' }}>
                        <strong>⚠️ ÖSYM Tuzakları:</strong> {ep.codex.osymTraps.join(' | ')}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {tab === 'eggs' && (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {/* Interactive Schrödinger's Tea Box Easter Egg! */}
            <div
              className="comic-panel-dark"
              style={{
                padding: '1rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <span className="tag tag-gold">📦 GİZLİ DENEY KUTUSU</span>
                <h3 style={{ color: '#FEF08A', marginTop: '0.35rem' }}>Schrödinger’in Çay Bardağı</h3>
                <p style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>
                  {teaState === 'closed' && 'Kutu kapalıyken içerideki çay süperpozisyonda: hem dökülmüş hem sağlam!'}
                  {teaState === 'intact' && '☕ GÖZLEM ÇÖKTÜ: Çay sapasağlam ve sıcak! (Afiyet olsun!)'}
                  {teaState === 'spilled' && '💥 GÖZLEM ÇÖKTÜ: Çay yine üçlü prize döküldü! Evren.ini titriyor!'}
                </p>
              </div>
              <button id="schrodinger-box-btn" className="btn btn-primary" onClick={openSchrodingerBox}>
                {teaState === 'closed' ? '📦 Kutuyu Aç (Gözlemle!)' : '🔄 Tekrar Gözlemle!'}
              </button>
            </div>

            <div className="grid-2">
              {EASTER_EGGS.map((egg) => {
                const found = save.easterEggsFound.includes(egg.id);
                return (
                  <div
                    key={egg.id}
                    className="comic-panel"
                    style={{
                      padding: '0.9rem',
                      background: found ? '#FEF9C3' : '#F8FAFC',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem' }}>
                      <span style={{ fontSize: '1.6rem', filter: found ? 'none' : 'grayscale(1)' }}>{egg.icon}</span>
                      <strong>{found ? egg.title : '??? (Gizli Sürpriz)'}</strong>
                    </div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                      {found ? egg.description : `İpucu: ${egg.hint}`}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
