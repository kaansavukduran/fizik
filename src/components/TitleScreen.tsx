import React, { useState } from 'react';
import { Play, Flame, BookOpen, Calculator, X, Sparkles } from 'lucide-react';
import type { EasterEggId, GameMode, SaveState } from '../types/game';
import { CharacterSprite } from './CharacterSprite';
import { audioEngine } from '../engine/audioEngine';

interface TitleScreenProps {
  save: SaveState;
  onUpdateName: (name: string) => void;
  onUpdateMode: (mode: GameMode) => void;
  onStart: () => void;
  onOpenCodex: () => void;
  onUnlockEasterEgg: (id: EasterEggId) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  save,
  onUpdateName,
  onUpdateMode,
  onStart,
  onOpenCodex,
  onUnlockEasterEgg,
}) => {
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcDisplay, setCalcDisplay] = useState('0');
  const [calcQuip, setCalcQuip] = useState('Bu oyunda bana gerek yok... ama çok özlediysen tuşlara bas!');

  const completedCount = Object.keys(save.completedEpisodes).length;

  const openOldCalculator = () => {
    audioEngine.unlock();
    audioEngine.playSfx('easter');
    onUnlockEasterEgg('old_calculator');
    setCalcOpen(true);
  };

  const pressCalc = (key: string) => {
    audioEngine.playSfx('click');
    if (key === 'C') {
      setCalcDisplay('0');
      setCalcQuip('Sıfırlandı! (Tıpkı 02:47’deki fizik netin gibi... şaka!)');
      return;
    }
    if (key === '=') {
      const jokes = [
        'Sonuç: F = m·a! (Sayıyı boş ver, formülü bil!)',
        'HATA 404: Sürtünme katsayısı bulunamadı!',
        'Cevap: 42 (ama birimi ne? Birimsiz sayı olmaz!)',
        'Sensei uyarısı: YKS’de hesap makinesi yasak evlat!',
      ];
      try {
        // Safe simple arithmetic for +, -, *, /
        const sanitized = calcDisplay.replace(/[^0-9+\-*/.]/g, '');
        if (/^[0-9.]+([+\-*/][0-9.]+)*$/.test(sanitized)) {
          const tokens = sanitized.match(/[0-9.]+|[+\-*/]/g) ?? [];
          let acc = parseFloat(tokens[0] ?? '0');
          for (let i = 1; i < tokens.length; i += 2) {
            const op = tokens[i];
            const rhs = parseFloat(tokens[i + 1] ?? '0');
            if (op === '+') acc += rhs;
            else if (op === '-') acc -= rhs;
            else if (op === '*') acc *= rhs;
            else if (op === '/') acc = rhs === 0 ? Infinity : acc / rhs;
          }
          if (!Number.isFinite(acc)) {
            setCalcDisplay('EVREN ÇÖKTÜ');
            setCalcQuip('Sıfıra böldün! Kara delik açıldı, hemen kapat!');
          } else {
            setCalcDisplay(String(Number(acc.toFixed(3))));
            setCalcQuip(jokes[Math.floor(Math.random() * jokes.length)]);
          }
        }
      } catch {
        setCalcDisplay('HATA');
      }
      return;
    }
    setCalcDisplay((prev) => (prev === '0' || prev === 'EVREN ÇÖKTÜ' ? key : (prev + key).slice(0, 12)));
  };

  return (
    <div className="page-shell" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Hero Comic Cover Panel */}
      <section
        className="comic-panel"
        style={{
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #162338 0%, #1E3A8A 62%, #0F172A 100%)',
          color: '#FFFFFF',
          padding: '2rem 1.75rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 360px' }}>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
              <span className="tag tag-gold">⚡ TYT + AYT FİZİK 2D MACERA</span>
              <span className="tag tag-crimson">SAAT 02:47 • UNIVERSE.INI BOZUK</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
                lineHeight: 1.06,
                marginBottom: '0.7rem',
                color: '#FEF08A',
                textShadow: '4px 4px 0 #18181B',
              }}
            >
              FİZİK KAOS:
              <br />
              SÜRTÜNMESİZ KIYAMET
            </h1>

            <p style={{ fontSize: '1.05rem', color: '#E2E8F0', maxWidth: 540, marginBottom: '1.25rem' }}>
              Prize dökülen bir bardak demli çay, Evrenin Fizik Motoru’nu kısa devre yaptı!
              <strong> Fizik Sensei</strong> ve kuantum kedisi <strong>Pisi-0</strong> ile sıfırdan ileri seviyeye
              tüm <strong>YKS TYT &amp; AYT Fizik</strong> konularını 2D simülasyonlarla öğren, kötü adamları durdur ve evreni kurtar!
            </p>

            {/* Name + Difficulty + Start Controls */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxWidth: 500 }}>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <label htmlFor="player-name-input" style={{ fontWeight: 700, fontSize: '0.92rem', color: '#FEF08A' }}>
                  Öğrenci Adın:
                </label>
                <input
                  id="player-name-input"
                  className="comic-input"
                  value={save.playerName}
                  maxLength={18}
                  onChange={(e) => onUpdateName(e.target.value)}
                  placeholder="Efe"
                  style={{ width: 180 }}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button
                  id="mode-story-btn"
                  className={`btn btn-sm ${save.gameMode === 'story' ? 'btn-emerald' : ''}`}
                  onClick={() => {
                    audioEngine.unlock();
                    audioEngine.playSfx('click');
                    onUpdateMode('story');
                  }}
                >
                  <Sparkles size={15} /> Hikaye &amp; Öğrenme Modu
                </button>
                <button
                  id="mode-hardcore-btn"
                  className={`btn btn-sm ${save.gameMode === 'hardcore' ? 'btn-crimson' : ''}`}
                  onClick={() => {
                    audioEngine.unlock();
                    audioEngine.playSfx('click');
                    onUpdateMode('hardcore');
                  }}
                >
                  <Flame size={15} /> YKS Hardcore (Can + Süre)
                </button>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
                <button
                  id="start-game-btn"
                  className="btn btn-primary btn-lg"
                  onClick={() => {
                    audioEngine.unlock();
                    audioEngine.playSfx('confirm');
                    onStart();
                  }}
                >
                  <Play size={22} /> {completedCount > 0 ? `Maceraya Devam Et (${completedCount}/34)` : 'Maceraya Başla (34 Epizot)!'}
                </button>
                <button className="btn btn-lg" onClick={onOpenCodex}>
                  <BookOpen size={20} /> Pisi-0 Kodeksi
                </button>
              </div>
            </div>
          </div>

          {/* Right Cast Showcase + Hidden Dusty Calculator Prop */}
          <div style={{ flex: '1 1 280px', maxWidth: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
            <div className="cast-trio">
              <CharacterSprite character="efe" expression="shocked" size={115} />
              <CharacterSprite character="sensei" expression="smug" size={135} />
              <CharacterSprite
                character="pisi"
                expression="happy"
                size={98}
                onClick={() => {
                  audioEngine.unlock();
                  audioEngine.playSfx('meow');
                  onUnlockEasterEgg('pisi_quantum');
                }}
              />
            </div>

            {/* Subtle Dusty Old Calculator Easter Egg! */}
            <button
              id="old-calculator-ee-btn"
              onClick={openOldCalculator}
              className="btn btn-sm"
              style={{
                background: '#334155',
                color: '#CBD5E1',
                borderStyle: 'dashed',
                fontSize: '0.78rem',
              }}
              title="Masada duran eski, tozlu bir hesap makinesi..."
            >
              <Calculator size={15} /> Tozlu Eski Hesap Makinesi (Tıkla?)
            </button>
          </div>
        </div>
      </section>

      {/* Quick Feature Strip — Clean 3 Comic Cards */}
      <section className="grid-3">
        <div className="comic-panel-warm" style={{ padding: '1.1rem' }}>
          <span className="tag tag-cobalt" style={{ marginBottom: '0.45rem' }}>5 AŞAMALI SENSEİ DÖNGÜSÜ</span>
          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.3rem' }}>Sıfırdan YKS Uzmanlığına</h2>
          <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
            Absürd kriz sahnesi → 1 dakikalık görsel Sensei dersi → 60 FPS 2D fizik deneyi → ÖSYM Tuzak Savunması → Boss düellosu!
          </p>
        </div>

        <div className="comic-panel-warm" style={{ padding: '1.1rem' }}>
          <span className="tag tag-tangerine" style={{ marginBottom: '0.45rem' }}>34 BENZERSİZ 2D DENEY</span>
          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.3rem' }}>Ezber Yok, Dokunarak Öğren!</h2>
          <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
            KISA MUZ, v–t grafiği, devreler, optik lazerler, eğik atış, tork, Sağ El Dojosu, Kepler, Young girişimi ve fotoelektrik!
          </p>
        </div>

        <div className="comic-panel-warm" style={{ padding: '1.1rem' }}>
          <span className="tag tag-emerald" style={{ marginBottom: '0.45rem' }}>TÜM TYT + AYT %100 HAZIR</span>
          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.3rem' }}>4 Sezon &amp; 3 Büyük Plot Twist!</h2>
          <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
            9, 10, 11 ve 12. sınıfın tamamı sıfırdan zirveye eksiksiz oynanabilir! Baron Entropi’nin maskesini düşür ve evreni kurtar!
          </p>
        </div>
      </section>

      {/* Easter Egg Modal: Dusty Old Calculator! */}
      {calcOpen && (
        <div className="modal-backdrop" onClick={() => setCalcOpen(false)}>
          <div
            className="comic-panel-dark"
            style={{ width: '100%', maxWidth: 330, padding: '1.25rem' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span className="tag tag-gold">🧮 ESKİ DOST HESAP MAKİNESİ</span>
              <button className="btn btn-sm" onClick={() => setCalcOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <div
              className="font-mono"
              style={{
                background: '#A3E635',
                color: '#18181B',
                border: '3px solid #18181B',
                borderRadius: 8,
                padding: '0.6rem 0.75rem',
                fontSize: '1.45rem',
                fontWeight: 800,
                textAlign: 'right',
                marginBottom: '0.6rem',
              }}
            >
              {calcDisplay}
            </div>
            <p style={{ fontSize: '0.84rem', color: '#FEF08A', marginBottom: '0.75rem', minHeight: 38 }}>
              “{calcQuip}”
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.45rem' }}>
              {['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', 'C', '0', '=', '+'].map((k) => (
                <button
                  key={k}
                  className={`btn btn-sm ${k === '=' ? 'btn-primary' : k === 'C' ? 'btn-crimson' : ''}`}
                  onClick={() => pressCalc(k)}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
