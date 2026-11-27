import React, { useState } from 'react';
import { ShieldCheck, Flame, Zap } from 'lucide-react';
import type { MinigameProps } from './Ep01CustomsGame';
import { CharacterSprite } from '../components/CharacterSprite';
import { audioEngine } from '../engine/audioEngine';

export const Ep07Season1Boss: React.FC<MinigameProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<1 | 2 | 3>(1);
  const [bossHp, setBossHp] = useState(100);
  const [shake, setShake] = useState(false);

  // Phase 1: Match target Net Force F_net = m * a (m = 5 kg, need a = 6 m/s² -> F_net = 30 N with friction 10 N => apply 40 N!)
  const [appliedF, setAppliedF] = useState(15);
  // Phase 2: Match Kelvin target (Termo-Tiran claims 27°C = ? K -> 300 K)
  const [kelvinGuess, setKelvinGuess] = useState(250);
  // Phase 3: Touching spheres (+12q and -4q, equal radii r and r -> each becomes +4q!)
  const [chargeChoice, setChargeChoice] = useState<number | null>(null);

  const [msg, setMsg] = useState(
    'FAZ 1 (Sürtünmesiz Sabri Kalkanı): m = 5 kg, sürtünme f_s = 10 N. Kalkanı delmek için a = 6 m/s² ivme şart! Kaç Newton kuvvet (F) uygulamalısın?'
  );

  const triggerHit = (newHp: number) => {
    setBossHp(newHp);
    setShake(true);
    audioEngine.playSfx('hit');
    window.setTimeout(() => setShake(false), 450);
  };

  const firePhase1 = () => {
    // F_net = F - 10 = 5 * 6 = 30 => F = 40 N!
    if (appliedF === 40) {
      triggerHit(66);
      setPhase(2);
      setMsg('💥 KALKAN 1 KIRILDI! FAZ 2 (Termo-Tiran Kubbesi): Kubbenin kilidi tam 27°C’nin SI (Kelvin) karşılığında açılıyor! Sürgüyü ayarla ve ateşle!');
    } else {
      audioEngine.playSfx('wrong');
      const aNow = ((appliedF - 10) / 5).toFixed(1);
      setMsg(`❌ Şu an a = (${appliedF} − 10) / 5 = ${aNow} m/s² oldu! İpucu: F_net = m·a = 5×6 = 30 N, sürtünme de 10 N!`);
    }
  };

  const firePhase2 = () => {
    if (kelvinGuess === 300) {
      triggerHit(33);
      setPhase(3);
      setMsg('💥 KALKAN 2 PATLADI! FAZ 3 (Elektrostatik Çekirdek): Özdeş iki kürenin yükleri +12q ve −4q. Birbirine dokundurulunca her birinin son yükü kaç q olur?');
    } else {
      audioEngine.playSfx('wrong');
      setMsg(`❌ ${kelvinGuess} K tutmadı! Hatırla: T(K) = T(°C) + 273 → 27 + 273 = ?`);
    }
  };

  const firePhase3 = (val: number) => {
    setChargeChoice(val);
    if (val === 4) {
      triggerHit(0);
      audioEngine.playSfx('fanfare');
      setMsg('🏆 ÜÇLÜ BOSS KALKANI TAMAMEN ÇÖKTÜ!! Şimdi son darbe için ÖSYM Tuzak Savunması & Final Düellosuna geç!');
    } else {
      audioEngine.playSfx('wrong');
      setMsg('❌ Yanlış yük! Toplam yük = (+12q) + (−4q) = +8q. İki özdeş küre bunu yarı yarıya paylaşır!');
    }
  };

  return (
    <div className={`comic-panel-dark ${shake ? 'anim-shake' : ''}`} style={{ padding: '1.25rem' }}>
      {/* Boss Header & HP Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <CharacterSprite character="sabri" expression={bossHp <= 66 ? 'hurt' : 'smug'} size={86} />
          <CharacterSprite character="termo" expression={bossHp <= 33 ? 'hurt' : 'angry'} size={86} />
          <div>
            <span className="tag tag-crimson">SEZON 1 BOSS KALKANI</span>
            <h3 style={{ fontSize: '1.25rem', color: '#FEF08A', marginTop: '0.25rem' }}>
              Sabri &amp; Termo-Tiran Çekirdeği
            </h3>
          </div>
        </div>
        <div style={{ minWidth: 220, flex: 1, maxWidth: 320 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
            <span>BOSS KALKAN HP</span>
            <span>%{bossHp}</span>
          </div>
          <div className="bar-track">
            <div
              className="bar-fill"
              style={{
                width: `${bossHp}%`,
                background: bossHp > 50 ? '#E11D48' : bossHp > 0 ? '#F97316' : '#10B981',
              }}
            />
          </div>
        </div>
      </div>

      {/* Mission Box */}
      <div
        style={{
          background: '#223452',
          border: '2.5px solid #FACC15',
          borderRadius: 12,
          padding: '0.9rem 1rem',
          marginBottom: '1rem',
          fontWeight: 600,
        }}
      >
        {msg}
      </div>

      {/* Phase Controls */}
      {bossHp > 0 && phase === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <label className="font-mono" style={{ color: '#FEF08A', fontWeight: 700 }}>
            Uygulanan Kuvvet (F): {appliedF} N  |  Sürtünme: 10 N  |  Kütle: 5 kg
          </label>
          <input
            type="range"
            min={10}
            max={60}
            step={5}
            value={appliedF}
            onChange={(e) => setAppliedF(Number(e.target.value))}
            className="physics-slider"
          />
          <div>
            <button id="boss-p1-fire" className="btn btn-primary" onClick={firePhase1}>
              <Flame size={18} /> Kalkan 1’e Ateşle (F = {appliedF} N)!
            </button>
          </div>
        </div>
      )}

      {bossHp > 0 && phase === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <label className="font-mono" style={{ color: '#7DD3FC', fontWeight: 700 }}>
            Termo Kilit Ayarı (27°C → Kelvin): {kelvinGuess} K
          </label>
          <input
            type="range"
            min={250}
            max={340}
            step={5}
            value={kelvinGuess}
            onChange={(e) => setKelvinGuess(Number(e.target.value))}
            className="physics-slider"
          />
          <div>
            <button id="boss-p2-fire" className="btn btn-cobalt" onClick={firePhase2}>
              <Zap size={18} /> Termo Kubbeyi Çöz ({kelvinGuess} K)!
            </button>
          </div>
        </div>
      )}

      {bossHp > 0 && phase === 3 && (
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {[2, 4, 8, -4].map((val) => (
            <button
              key={val}
              id={`boss-p3-opt-${val}`}
              className={`btn ${chargeChoice === val ? 'btn-crimson' : 'btn-primary'}`}
              onClick={() => firePhase3(val)}
            >
              {val > 0 ? `+${val}q` : `${val}q`}
            </button>
          ))}
        </div>
      )}

      {bossHp === 0 && (
        <div style={{ textAlign: 'center', paddingTop: '0.5rem' }}>
          <button
            id="minigame-complete-btn"
            className="btn btn-emerald btn-lg"
            onClick={() => onComplete(150)}
          >
            <ShieldCheck size={20} /> Boss Kalkanı Çöktü — Son Darbeye Geç!
          </button>
        </div>
      )}
    </div>
  );
};
