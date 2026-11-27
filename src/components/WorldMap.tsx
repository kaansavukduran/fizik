import React, { useState } from 'react';
import { Lock, Play, Star, Unlock, Flame, Coffee, Sandwich, Sparkles } from 'lucide-react';
import type { GameMode, SaveState } from '../types/game';
import { CURRICULUM_EPISODES, SEASONS } from '../data/curriculum';
import { CharacterSprite } from './CharacterSprite';
import { audioEngine } from '../engine/audioEngine';

interface WorldMapProps {
  save: SaveState;
  onSelectEpisode: (episodeId: number) => void;
  onToggleFreeStudy: () => void;
  onUpdateMode: (mode: GameMode) => void;
  onPickBuff: (buff: 'none' | 'tost' | 'cay') => void;
}

export const WorldMap: React.FC<WorldMapProps> = ({
  save,
  onSelectEpisode,
  onToggleFreeStudy,
  onUpdateMode,
  onPickBuff,
}) => {
  const [activeSeason, setActiveSeason] = useState<1 | 2 | 3 | 4>(1);
  const [teaserMsg, setTeaserMsg] = useState<string | null>(null);

  const seasonMeta = SEASONS.find((s) => s.id === activeSeason)!;
  const seasonEpisodes = CURRICULUM_EPISODES.filter((ep) => ep.season === activeSeason);

  const s1Completed = CURRICULUM_EPISODES.filter(
    (ep) => ep.season === 1 && Boolean(save.completedEpisodes[ep.id])
  ).length;
  const totalStars = Object.values(save.completedEpisodes).reduce((sum, c) => sum + c.stars, 0);

  const isEpisodeUnlocked = (epId: number): boolean => {
    if (epId === 1) return true;
    if (save.freeStudyMode) return true;
    return Boolean(save.completedEpisodes[epId - 1]);
  };

  return (
    <div className="page-shell" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      {/* Top Progress + Kantinci Nuri Abi Buff + Free Study Controls */}
      <section className="comic-panel-warm" style={{ padding: '1.15rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
              <span className="tag tag-cobalt">KRONOLOJİK YKS HARİTASI</span>
              <span className="tag tag-gold">⭐ {totalStars} / 21 Yıldız (Sezon 1)</span>
              <span className="tag tag-emerald">Sezon 1: {s1Completed} / 7 Tamam</span>
            </div>
            <h1 style={{ fontSize: '1.6rem' }}>
              Hoş geldin {save.playerName}! Hangi fizik yasasını onarıyoruz?
            </h1>
          </div>

          <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
            <button
              id="free-study-toggle"
              className={`btn btn-sm ${save.freeStudyMode ? 'btn-emerald' : ''}`}
              onClick={() => {
                audioEngine.playSfx('confirm');
                onToggleFreeStudy();
              }}
              title="Hikaye kilidini açarak Sezon 1’deki tüm konulara anında eriş"
            >
              {save.freeStudyMode ? <Unlock size={15} /> : <Lock size={15} />}
              Serbest Çalışma: {save.freeStudyMode ? 'AÇIK' : 'KAPALI'}
            </button>

            <button
              id="map-mode-toggle"
              className={`btn btn-sm ${save.gameMode === 'hardcore' ? 'btn-crimson' : 'btn-cobalt'}`}
              onClick={() => {
                audioEngine.playSfx('click');
                onUpdateMode(save.gameMode === 'story' ? 'hardcore' : 'story');
              }}
            >
              {save.gameMode === 'hardcore' ? <Flame size={15} /> : <Sparkles size={15} />}
              Mod: {save.gameMode === 'hardcore' ? 'YKS Hardcore' : 'Hikaye & Öğrenme'}
            </button>
          </div>
        </div>

        {/* Kantinci Nuri Abi Seasonal Buff Bar */}
        <div
          style={{
            marginTop: '0.9rem',
            padding: '0.7rem 0.9rem',
            background: '#FFEDD5',
            border: '2px solid #18181B',
            borderRadius: 12,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <CharacterSprite character="nuri" expression="happy" size={56} />
            <div>
              <strong style={{ fontSize: '0.92rem' }}>Kantinci Nuri Abi’nin İkramı (Bölüm Güçlendirmesi):</strong>
              <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                Savaşa girmeden birini seç — beleş!
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              className={`btn btn-sm ${save.canteenBuff === 'tost' ? 'btn-primary' : ''}`}
              onClick={() => {
                audioEngine.playSfx('confirm');
                onPickBuff(save.canteenBuff === 'tost' ? 'none' : 'tost');
              }}
            >
              <Sandwich size={15} /> Kaşarlı Tost (+1 Hardcore Can)
            </button>
            <button
              className={`btn btn-sm ${save.canteenBuff === 'cay' ? 'btn-primary' : ''}`}
              onClick={() => {
                audioEngine.playSfx('confirm');
                onPickBuff(save.canteenBuff === 'cay' ? 'none' : 'cay');
              }}
            >
              <Coffee size={15} /> İnce Belli Çay (Otomatik Pisi-0 İpucu)
            </button>
          </div>
        </div>
      </section>

      {/* 4 Season Tabs (TYT 9 → TYT 10 → AYT 11 → AYT 12) */}
      <nav style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.65rem' }}>
        {SEASONS.map((s) => {
          const active = activeSeason === s.id;
          return (
            <button
              key={s.id}
              id={`season-tab-${s.id}`}
              className="btn"
              onClick={() => {
                audioEngine.playSfx('click');
                setActiveSeason(s.id);
                setTeaserMsg(null);
              }}
              style={{
                flexDirection: 'column',
                alignItems: 'flex-start',
                textAlign: 'left',
                padding: '0.85rem 1rem',
                background: active ? s.accentColor : '#FFFFFF',
                color: active ? '#FFFFFF' : '#18181B',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <span className="tag tag-gold">{s.exam} • {s.grade}</span>
                <span style={{ fontSize: '0.78rem', fontWeight: 800 }}>
                  {s.id === 1 ? 'OYNANABİLİR ✓' : `FAZ ${s.id} YOL HARİTASI`}
                </span>
              </div>
              <div style={{ fontSize: '0.96rem', marginTop: '0.35rem' }}>{s.title}</div>
            </button>
          );
        })}
      </nav>

      {/* Active Season Header */}
      <section
        className="comic-panel-dark"
        style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}
      >
        <div>
          <span className="tag tag-gold">{seasonMeta.exam} • {seasonMeta.grade}</span>
          <h2 style={{ fontSize: '1.35rem', color: '#FEF08A', marginTop: '0.3rem' }}>{seasonMeta.title}</h2>
          <p style={{ color: '#CBD5E1', fontSize: '0.92rem' }}>{seasonMeta.subtitle}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="font-mono" style={{ fontSize: '0.82rem', color: '#FCA5A5', fontWeight: 700 }}>
            SEZON BOSS: {seasonMeta.bossName}
          </div>
          {seasonMeta.twistNote && (
            <div style={{ fontSize: '0.82rem', color: '#FEF08A', marginTop: '0.2rem' }}>
              🎬 {seasonMeta.twistNote}
            </div>
          )}
        </div>
      </section>

      {teaserMsg && (
        <div className="comic-panel" style={{ padding: '0.85rem 1.1rem', background: '#FEF9C3', fontWeight: 700 }}>
          🥋 {teaserMsg}
        </div>
      )}

      {/* Episode Nodes Grid */}
      <section className="grid-2">
        {seasonEpisodes.map((ep) => {
          const completion = save.completedEpisodes[ep.id];
          const unlocked = ep.playable && isEpisodeUnlocked(ep.id);

          return (
            <article
              key={ep.id}
              className="comic-panel"
              style={{
                padding: '1.1rem',
                background: ep.isBoss
                  ? '#FFF1F2'
                  : completion
                    ? '#F0FDF4'
                    : ep.playable
                      ? '#FFFFFF'
                      : '#F8FAFC',
                opacity: ep.playable ? (unlocked ? 1 : 0.78) : 0.85,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
                  <span className={`tag ${ep.isBoss ? 'tag-crimson' : ep.playable ? 'tag-cobalt' : ''}`}>
                    {ep.code} • {ep.yksTopic}
                  </span>
                  {completion ? (
                    <div style={{ display: 'flex', gap: '0.15rem' }}>
                      {[1, 2, 3].map((n) => (
                        <Star
                          key={n}
                          size={18}
                          fill={n <= completion.stars ? '#FACC15' : '#E2E8F0'}
                          color="#18181B"
                        />
                      ))}
                    </div>
                  ) : !ep.playable ? (
                    <span className="tag">YAKINDA (FAZ {ep.season})</span>
                  ) : !unlocked ? (
                    <span className="tag"><Lock size={12} /> Kilitli</span>
                  ) : (
                    <span className="tag tag-gold">HAZIR!</span>
                  )}
                </div>

                <h3 style={{ fontSize: '1.18rem', marginBottom: '0.3rem' }}>{ep.title}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>{ep.subtopics}</p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                {ep.playable ? (
                  <button
                    id={`play-ep-${ep.id}`}
                    className={`btn btn-sm ${ep.isBoss ? 'btn-crimson' : completion ? 'btn-emerald' : 'btn-primary'}`}
                    disabled={!unlocked}
                    onClick={() => {
                      audioEngine.playSfx('confirm');
                      onSelectEpisode(ep.id);
                    }}
                  >
                    {unlocked ? <Play size={15} /> : <Lock size={15} />}
                    {!unlocked
                      ? 'Önceki Bölümü Bitir'
                      : completion
                        ? 'Tekrar Oyna'
                        : ep.isBoss
                          ? 'BOSS SAVAŞINA GİR!'
                          : 'Bölümü Başlat'}
                  </button>
                ) : (
                  <button
                    className="btn btn-sm"
                    onClick={() => {
                      audioEngine.playSfx('meow');
                      setTeaserMsg(
                        ep.teaserQuote ??
                          `Sensei: "${ep.yksTopic} konusu Faz ${ep.season} güncellemesinde 2D simülasyonuyla birlikte geliyor! Şimdilik Sezon 1’i %100 yap!"`
                      );
                    }}
                  >
                    👀 Sensei İpucu Al
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
