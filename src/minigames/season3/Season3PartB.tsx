import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, RotateCw, Zap, Flame } from 'lucide-react';
import type { MinigameProps } from '../Ep01CustomsGame';
import { CharacterSprite } from '../../components/CharacterSprite';
import { audioEngine } from '../../engine/audioEngine';

/* ================= EP 21: PALANGA & DİŞLİ FABRİKASI ================= */
export const Ep21SimpleMachinesLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [strands, setStrands] = useState(1); // 1, 2, 4, 6 strands carrying 400 N -> need F <= 100 N (strands >= 4)
  const [gearSmallTurns, setGearSmallTurns] = useState(2); // Big r=3 does 2 turns => Small r=1 does 6 turns!
  const requiredForce = Math.round(400 / strands);
  const ropePullDist = 1 * strands; // to lift 1m, must pull strands * 1m (Work = 400 J ALWAYS!)
  const pulleyOk = requiredForce <= 100;
  const gearOk = gearSmallTurns === 6;

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7', display: 'grid', gap: '1rem' }}>
      <div className="grid-2">
        <div className="comic-panel-dark" style={{ padding: '1rem' }}>
          <strong style={{ color: '#FEF08A' }}>1. Palanga (400 N Kasa, Max Gücün = 100 N)</strong>
          <div style={{ display: 'flex', gap: '0.45rem', margin: '0.65rem 0', flexWrap: 'wrap' }}>
            {[1, 2, 4, 5].map((n) => (
              <button
                key={n}
                id={`ep21-strand-${n}`}
                className={`btn btn-sm ${strands === n ? 'btn-primary' : ''}`}
                onClick={() => {
                  audioEngine.playSfx('click');
                  setStrands(n);
                }}
              >
                {n} İp Kolu
              </button>
            ))}
          </div>
          <div className="font-mono" style={{ fontSize: '0.88rem', color: pulleyOk ? '#34D399' : '#FCA5A5' }}>
            Gereken Kuvvet: F = 400/{strands} = {requiredForce} N {pulleyOk ? '✓' : '(Çok ağır!)'}
          </div>
          <div className="font-mono" style={{ fontSize: '0.82rem', color: '#38BDF8', marginTop: '0.2rem' }}>
            1 m kaldırmak için çekilen ip: {ropePullDist} m ⇒ İş = {requiredForce}×{ropePullDist} = 400 J (İŞ SABİT!)
          </div>
        </div>

        <div className="comic-panel-dark" style={{ padding: '1rem' }}>
          <strong style={{ color: '#FEF08A' }}>2. Dişli Çark: r₁=3r (2 tur) → r₂=r (? tur)</strong>
          <p style={{ fontSize: '0.84rem', color: '#CBD5E1', margin: '0.45rem 0' }}>
            n₁·r₁ = n₂·r₂ eşitliğinden küçük dişlinin tur sayısını ayarla!
          </p>
          <input
            type="range"
            min={1}
            max={10}
            value={gearSmallTurns}
            onChange={(e) => setGearSmallTurns(Number(e.target.value))}
            className="physics-slider"
          />
          <div className="font-mono" style={{ fontSize: '0.9rem', marginTop: '0.45rem', color: gearOk ? '#34D399' : '#FEF08A' }}>
            Küçük Dişli: {gearSmallTurns} Tur {gearOk ? '✓ (2×3 = 6×1)' : ''}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button id="minigame-complete-btn" className="btn btn-emerald" disabled={!(pulleyOk && gearOk)} onClick={() => onComplete(100)}>
          <ShieldCheck size={18} /> Sensei Kurtuldu — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 22: PARALEL LEVHALAR ELEKTRON SLALOMU ================= */
export const Ep22ElectricPlatesLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [voltage, setVoltage] = useState(20); // 10..100 V (Target upward deflection to green sensor at y = 55..85 => V=60..80 with d=20!)
  const [gapCm, setGapCm] = useState(20); // 10..30 cm
  const eField = Number((voltage / (gapCm / 100)).toFixed(0)); // V/m
  // Electron deflects upward toward (+) top plate proportional to E!
  const endY = Math.max(24, Math.min(185, 145 - eField * 0.25));
  const hitSensor = endY >= 46 && endY <= 86;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, w, h);

    // Top (+) plate & Bottom (-) plate
    ctx.fillStyle = '#E11D48';
    ctx.fillRect(90, 20, 500, 12);
    ctx.fillStyle = '#38BDF8';
    ctx.fillRect(90, 185, 500, 12);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('(+) ÜST LEVHA', 100, 16);
    ctx.fillText('(−) ALT LEVHA', 100, 214);

    // Target Sensor on Right
    ctx.fillStyle = hitSensor ? '#10B981' : '#FACC15';
    ctx.fillRect(625, 46, 30, 40);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('HEDEF', 615, 38);

    // Electron parabolic path deflecting UP toward (+) plate!
    ctx.strokeStyle = hitSensor ? '#34D399' : '#FACC15';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(60, 145);
    ctx.quadraticCurveTo(340, 145, 625, endY);
    ctx.stroke();

    ctx.fillStyle = '#FEF08A';
    ctx.fillText(`E = V / d = ${eField} V/m  |  ${hitSensor ? '✓ ELEKTRON HEDEF SENSÖRE GİRDİ!' : 'V ve d ayarlayıp elektronu yeşil hedefe bük!'}`, 240, 214);
  }, [voltage, gapCm, eField, endY, hitSensor]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div className="canvas-frame" style={{ marginBottom: '0.85rem' }}>
        <canvas ref={canvasRef} width={760} height={225} />
      </div>
      <div className="grid-2" style={{ marginBottom: '0.85rem' }}>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>⚡ Voltaj (V): <span className="font-mono">{voltage} V</span></label>
          <input type="range" min={10} max={100} step={5} value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="physics-slider" />
        </div>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>📏 Levha Aralığı (d): <span className="font-mono">{gapCm} cm</span></label>
          <input type="range" min={10} max={30} step={5} value={gapCm} onChange={(e) => setGapCm(Number(e.target.value))} className="physics-slider" />
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button id="minigame-complete-btn" className="btn btn-emerald" disabled={!hitSensor} onClick={() => onComplete(95)}>
          <ShieldCheck size={18} /> Elektron Hedefe Ulaştı — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 23: SAĞ EL DOJOSU & SİKLOTRON (+ KRAMP EASTER EGG) ================= */
export const Ep23RightHandDojo: React.FC<MinigameProps> = ({ onComplete, onUnlockEasterEgg }) => {
  const [bField, setBField] = useState(2); // 1..6 T -> r = mv/(qB) = 120 / B. Target r = 30..45 => B = 3 or 4 T!
  const [handFlips, setHandFlips] = useState(0);
  const radius = Math.round(120 / bField);
  const hit = radius >= 28 && radius <= 44;

  const flipHand = () => {
    const next = handFlips + 1;
    setHandFlips(next);
    audioEngine.playSfx(next >= 8 ? 'bonk' : 'click');
    if (next >= 8) onUnlockEasterEgg('right_hand_cramp');
  };

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7', display: 'grid', gap: '0.9rem' }}>
      <div className="comic-panel-dark" style={{ padding: '1.1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ flex: '1 1 280px' }}>
          <span className="tag tag-gold">MAVİ KÜBA: r = m·v / (q·B)</span>
          <h3 style={{ color: '#FEF08A', margin: '0.45rem 0' }}>
            Siklotron Yörünge Yarıçapı: r = {radius} cm
          </h3>
          <p style={{ color: hit ? '#34D399' : '#CBD5E1', fontWeight: 700 }}>
            {hit ? '✓ HEDEF DEDEKTÖR TUTTU (28–44 cm arası)!' : 'Hedef: Manyetik alanı (B) ayarlayıp yarıçapı 28–44 cm arasına bük!'}
          </p>
        </div>

        <button
          id="ep23-hand-flip-btn"
          className={`btn ${handFlips >= 8 ? 'btn-crimson' : 'btn-primary'}`}
          onClick={flipHand}
        >
          <RotateCw size={18} />
          {handFlips >= 8 ? '🩹 SAĞ EL KRAMP GİRDİ! (AYT Sendromu!)' : `🖐️ Sağ El Yön Çevir (${handFlips % 2 === 0 ? '⊙ Dışa' : '⊗ İçe'})`}
        </button>
      </div>

      <label style={{ display: 'block', fontWeight: 700 }}>
        🧲 Manyetik Alan Şiddeti (B): <span className="font-mono">{bField} Tesla</span> (B büyüdükçe r küçülür!)
      </label>
      <input type="range" min={1} max={6} step={1} value={bField} onChange={(e) => setBField(Number(e.target.value))} className="physics-slider" />

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button id="minigame-complete-btn" className="btn btn-emerald" disabled={!hit} onClick={() => onComplete(95)}>
          <ShieldCheck size={18} /> Siklotron Kilitlendi — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 24: LENZ BOBİNİ, RLC REZONANS & TRAFO ================= */
export const Ep24InductionAcLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [xlVal, setXlVal] = useState(20); // Target X_C = 50 Ω -> set X_L = 50 Ω for resonance!
  const [nsTurns, setNsTurns] = useState(500); // Vp = 1000 V, Np = 1000 => Need Vs = 200 V => Ns = 200!
  const vs = Math.round((1000 * nsTurns) / 1000);
  const resOk = xlVal === 50;
  const trafoOk = vs === 200;

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7', display: 'grid', gap: '1rem' }}>
      <div className="grid-2">
        <div className="comic-panel-dark" style={{ padding: '1rem' }}>
          <strong style={{ color: '#FEF08A' }}>1. RLC Rezonans Kilidi (X_C = 50 Ω)</strong>
          <p style={{ fontSize: '0.84rem', color: '#CBD5E1', margin: '0.4rem 0' }}>
            Rezonans için indüktif reaktansı (X_L = 2πfL) tam X_C’ye eşitle!
          </p>
          <input type="range" min={10} max={90} step={10} value={xlVal} onChange={(e) => setXlVal(Number(e.target.value))} className="physics-slider" />
          <div className="font-mono" style={{ marginTop: '0.4rem', color: resOk ? '#34D399' : '#38BDF8', fontWeight: 700 }}>
            X_L = {xlVal} Ω | X_C = 50 Ω {resOk ? '✓ REZONANS (Akım MAX)!' : ''}
          </div>
        </div>

        <div className="comic-panel-dark" style={{ padding: '1rem' }}>
          <strong style={{ color: '#FEF08A' }}>2. İdeal Trafo (Giriş: 1000 V AC, N_p=1000)</strong>
          <p style={{ fontSize: '0.84rem', color: '#CBD5E1', margin: '0.4rem 0' }}>
            Şehir güvenliği için çıkışı tam 200 V AC yap (V_p/V_s = N_p/N_s)!
          </p>
          <input type="range" min={100} max={800} step={100} value={nsTurns} onChange={(e) => setNsTurns(Number(e.target.value))} className="physics-slider" />
          <div className="font-mono" style={{ marginTop: '0.4rem', color: trafoOk ? '#34D399' : '#FCA5A5', fontWeight: 700 }}>
            N_s = {nsTurns} Sarım ⇒ Çıkış V_s = {vs} V {trafoOk ? '✓ GÜVENLİ!' : ''}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button id="minigame-complete-btn" className="btn btn-emerald" disabled={!(resOk && trafoOk)} onClick={() => onComplete(100)}>
          <ShieldCheck size={18} /> Trafo Kulesi Söndürüldü — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 25: SEZON 3 BOSS (MEGA-MECHA ROBOT) ================= */
export const Ep25Season3Boss: React.FC<MinigameProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<1 | 2 | 3>(1);
  const [hp, setHp] = useState(100);
  const [msg, setMsg] = useState('FAZ 1 (Atış Kalkanı): 45 m yükseklikten serbest bırakılan mermi kaç saniyede yere çarpar? (g = 10)');

  const hitBoss = (nextHp: number, nextPhase: 1 | 2 | 3 | null, nextMsg: string) => {
    setHp(nextHp);
    setMsg(nextMsg);
    audioEngine.playSfx(nextHp === 0 ? 'fanfare' : 'hit');
    if (nextPhase) setPhase(nextPhase);
  };

  return (
    <div className="comic-panel-dark" style={{ padding: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <CharacterSprite character="general" expression={hp <= 66 ? 'hurt' : 'angry'} size={82} />
          <CharacterSprite character="induksiyon" expression={hp <= 33 ? 'hurt' : 'smug'} size={82} />
          <div>
            <span className="tag tag-crimson">AYT 11. SINIF BOSS</span>
            <h3 style={{ color: '#FEF08A', marginTop: '0.25rem' }}>Mega-Mecha Robot Çekirdeği</h3>
          </div>
        </div>
        <div style={{ minWidth: 200, flex: 1, maxWidth: 290 }}>
          <div className="font-mono" style={{ fontSize: '0.82rem', marginBottom: '0.25rem' }}>ROBOT HP: %{hp}</div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${hp}%`, background: '#EA580C' }} />
          </div>
        </div>
      </div>

      <div style={{ background: '#223452', border: '2.5px solid #FACC15', borderRadius: 12, padding: '0.9rem', marginBottom: '1rem', fontWeight: 600 }}>
        {msg}
      </div>

      {hp > 0 && phase === 1 && (
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          {[2, 3, 4.5, 9].map((v) => (
            <button
              key={v}
              className="btn btn-primary"
              onClick={() =>
                v === 3
                  ? hitBoss(66, 2, '💥 FAZ 2 (Bavul İndüksiyonu): B=2 T alanda 3 m/s hızla çekilen 0,5 m çubuğun uçlarındaki emk (ε = BvL) kaç Volt?')
                  : (audioEngine.playSfx('wrong'), setMsg('❌ h = 5·t² → 45 = 5·t² → t² = 9!'))
              }
            >
              <Flame size={16} /> {v} s
            </button>
          ))}
        </div>
      )}

      {hp > 0 && phase === 2 && (
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          {[1.5, 3, 6, 12].map((v) => (
            <button
              key={v}
              className="btn btn-cobalt"
              onClick={() =>
                v === 3
                  ? hitBoss(33, 3, '💥 FAZ 3 (Sığaç Çekirdeği): Sığası C = 4 F olan kondansatör 10 V pile bağlanırsa yükü (Q = C·V) kaç Coulomb olur?')
                  : (audioEngine.playSfx('wrong'), setMsg('❌ ε = B · v · L = 2 × 3 × 0,5!'))
              }
            >
              <Zap size={16} /> {v} V
            </button>
          ))}
        </div>
      )}

      {hp > 0 && phase === 3 && (
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          {[2.5, 14, 40, 200].map((v) => (
            <button
              key={v}
              className="btn btn-primary"
              onClick={() =>
                v === 40
                  ? hitBoss(0, null, '🏆 MEGA-MECHA ROBOT DEVİRDİN! Son AYT-11 düellosuna geç!')
                  : (audioEngine.playSfx('wrong'), setMsg('❌ Güveç: Q = C · V = 4 × 10!'))
              }
            >
              {v} C
            </button>
          ))}
        </div>
      )}

      {hp === 0 && (
        <div style={{ textAlign: 'center' }}>
          <button id="minigame-complete-btn" className="btn btn-emerald btn-lg" onClick={() => onComplete(150)}>
            <ShieldCheck size={20} /> Robot Çöktü — Son Düelloya Geç!
          </button>
        </div>
      )}
    </div>
  );
};
