import React, { useEffect, useRef, useState } from 'react';
import { Play, ShieldCheck, Wind } from 'lucide-react';
import type { MinigameProps } from '../Ep01CustomsGame';
import { audioEngine } from '../../engine/audioEngine';

/* ================= EP 16: VEKTÖR KAPTANI (NEHİR PROBLEMİ) ================= */
export const Ep16VectorRiver: React.FC<MinigameProps> = ({ onComplete }) => {
  // River width d = 60m, Current = +4 m/s right.
  // Boat speed v_boat = 5 m/s. Player picks horizontal steering vx (-5..+5) -> vy = sqrt(25 - vx²).
  // To land straight across (drift = 0), set vx = -4 m/s! (Net vx = -4 + 4 = 0, vy = 3 m/s!)
  const [vxBoat, setVxBoat] = useState(0); // -4..+3
  const vCurrent = 4;
  const vBoatTotal = 5;
  const vy = Number(Math.sqrt(Math.max(1, vBoatTotal * vBoatTotal - vxBoat * vxBoat)).toFixed(2));
  const netVx = vxBoat + vCurrent;
  const crossTime = Number((60 / vy).toFixed(1));
  const drift = Number((netVx * crossTime).toFixed(1));
  const solved = Math.abs(drift) <= 4;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Banks & River
    ctx.fillStyle = '#16A34A';
    ctx.fillRect(0, 0, w, 34);
    ctx.fillRect(0, h - 34, w, 34);
    ctx.fillStyle = '#0284C7';
    ctx.fillRect(0, 34, w, h - 68);

    // Target Dock straight across at x = 320
    const startX = 320;
    ctx.fillStyle = solved ? '#10B981' : '#FACC15';
    ctx.fillRect(startX - 42, 8, 84, 24);
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 3;
    ctx.strokeRect(startX - 42, 8, 84, 24);
    ctx.fillStyle = '#18181B';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('İSKELE (x=0)', startX, 24);

    // Boat Start
    const startY = h - 42;
    const landX = Math.max(40, Math.min(w - 40, startX + drift * 3.5));

    // Boat vector (blue)
    ctx.strokeStyle = '#FEF08A';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(startX + vxBoat * 18, startY - vy * 18);
    ctx.stroke();

    // Resultant Path (green/red dashed)
    ctx.strokeStyle = solved ? '#34D399' : '#F43F5E';
    ctx.lineWidth = 4;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(landX, 34);
    ctx.stroke();
    ctx.setLineDash([]);

    // Ferry Icon
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(startX, startY, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 13px monospace';
    ctx.fillText(`v_akıntı = +4 m/s →  |  v_motor,x = ${vxBoat} m/s  |  t_karşı = ${crossTime} s  |  Sapma = ${drift} m`, 16, h - 11);
  }, [vxBoat, vy, crossTime, drift, solved]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div className="canvas-frame" style={{ marginBottom: '0.9rem' }}>
        <canvas ref={canvasRef} width={760} height={225} />
      </div>
      <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem' }}>
        🚤 Motorun Yatay Bileşeni (v_x): <span className="font-mono">{vxBoat} m/s</span> (Akıntı +4 m/s’yi sıfırlamak için sola yönel!)
      </label>
      <input type="range" min={-4} max={3} step={1} value={vxBoat} onChange={(e) => setVxBoat(Number(e.target.value))} className="physics-slider" />
      <div style={{ marginTop: '0.9rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button
          id="minigame-complete-btn"
          className="btn btn-emerald"
          disabled={!solved}
          onClick={() => {
            audioEngine.playSfx('fanfare');
            onComplete(95);
          }}
        >
          <ShieldCheck size={18} /> Tam İskeleye Yanaştın — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 17: ATWOOD MAKARASI MÜHENDİSİ ================= */
export const Ep17AtwoodLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [m1, setM1] = useState(1); // kg
  const [m2, setM2] = useState(4); // kg
  const a = Number((((m2 - m1) * 10) / (m1 + m2)).toFixed(2));
  const tension = Number(((2 * m1 * m2 * 10) / (m1 + m2)).toFixed(1));
  const solved = Math.abs(a - 2.0) < 0.05 && Math.abs(tension - 24.0) < 0.5; // m1=2, m2=3 => a=2, T=24N!

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7', display: 'grid', gap: '0.9rem' }}>
      <div className="comic-panel-dark" style={{ padding: '1.1rem', display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.2rem' }}>⚙️</div>
          <div style={{ display: 'flex', gap: '2.5rem', marginTop: '0.4rem' }}>
            <div style={{ background: '#2563EB', border: '3px solid #FFFFFF', borderRadius: 10, padding: '0.6rem 1rem', fontWeight: 900 }}>
              m₁ = {m1} kg
            </div>
            <div style={{ background: '#E11D48', border: '3px solid #FFFFFF', borderRadius: 10, padding: '0.6rem 1rem', fontWeight: 900 }}>
              m₂ = {m2} kg
            </div>
          </div>
        </div>
        <div className="font-mono" style={{ display: 'grid', gap: '0.35rem' }}>
          <div style={{ color: '#FEF08A', fontSize: '1.05rem', fontWeight: 800 }}>
            İvme a = (m₂−m₁)·g / (m₁+m₂) = {a} m/s²
          </div>
          <div style={{ color: '#38BDF8', fontSize: '1.05rem', fontWeight: 800 }}>
            İp Gerilmesi T = m₁·(g + a) = {tension} N
          </div>
          <div style={{ color: solved ? '#34D399' : '#FCA5A5', fontWeight: 800 }}>
            {solved ? '✓ HEDEF KİLİT TUTTU: a = 2.0 m/s² & T = 24 N!' : 'Hedef: a = 2.0 m/s² ve T = 24 N ayarla (m₁=2, m₂=3 dene!)'}
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>🔵 Sol Kütle m₁: <span className="font-mono">{m1} kg</span></label>
          <input type="range" min={1} max={5} step={1} value={m1} onChange={(e) => setM1(Number(e.target.value))} className="physics-slider" />
        </div>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>🔴 Sağ Kütle m₂: <span className="font-mono">{m2} kg</span></label>
          <input type="range" min={1} max={6} step={1} value={m2} onChange={(e) => setM2(Number(e.target.value))} className="physics-slider" />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          id="minigame-complete-btn"
          className="btn btn-emerald"
          disabled={!solved}
          onClick={() => {
            audioEngine.playSfx('fanfare');
            onComplete(95);
          }}
        >
          <ShieldCheck size={18} /> Asansör Kilidi Açıldı — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 18: AYT FİZİK TOPÇUSU (ATIŞLAR + HAVA DİRENCİ EASTER EGG) ================= */
export const Ep18ProjectileLab: React.FC<MinigameProps> = ({ onComplete, onUnlockEasterEgg }) => {
  const [angle, setAngle] = useState(37); // 15..75 deg
  const [v0, setV0] = useState(25); // 15..35 m/s (Target drone at x = 60..76 m => v0=28, angle=45 => R = 78.4 or v0=26, 45° => 67.6m!)
  const [airMod, setAirMod] = useState(false);
  const [airNote, setAirNote] = useState<string | null>(null);
  const [hit, setHit] = useState(false);

  const rad = (angle * Math.PI) / 180;
  const vx = v0 * Math.cos(rad);
  const vy = v0 * Math.sin(rad);
  const tFlight = (2 * vy) / 10;
  const range = vx * tFlight;
  const hMax = (vy * vy) / 20;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const projRef = useRef({ active: false, t: 0, x: 0, y: 0 });

  const fireCannon = () => {
    audioEngine.playSfx('hit');
    projRef.current = { active: true, t: 0, x: 0, y: 0 };
    if (airMod) {
      setAirNote('🌪️ RÜZGAR MERMİYİ SAVURDU! Sensei: "Kapat şu %100 Gerçekçilik modunu, müfredat dışı!!"');
      window.setTimeout(() => setAirMod(false), 2400);
      return;
    }
    if (range >= 58 && range <= 76) {
      setHit(true);
      audioEngine.playSfx('correct');
    } else {
      audioEngine.playSfx('wrong');
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rafId = 0;

    const draw = () => {
      const p = projRef.current;
      if (p.active) {
        p.t += 0.08;
        const windDrag = airMod ? -14 * p.t * p.t : 0;
        p.x = vx * p.t + windDrag;
        p.y = vy * p.t - 5 * p.t * p.t;
        if (p.y < 0) {
          p.y = 0;
          p.active = false;
        }
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, h - 26, w, 26);

      const scaleX = (w - 80) / 100;
      const scaleY = (h - 50) / 50;
      const toX = (m: number) => 40 + m * scaleX;
      const toY = (m: number) => h - 26 - m * scaleY;

      // Target Drone Zone (58m - 76m)
      ctx.fillStyle = hit ? 'rgba(16,185,129,0.45)' : 'rgba(225,29,72,0.38)';
      ctx.fillRect(toX(58), toY(9), toX(76) - toX(58), toY(0) - toY(9));
      ctx.strokeStyle = hit ? '#34D399' : '#F43F5E';
      ctx.lineWidth = 3;
      ctx.strokeRect(toX(58), toY(9), toX(76) - toX(58), toY(0) - toY(9));
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DRONE (58–76 m)', toX(67), toY(12));

      // Parabolic Preview Curve
      ctx.strokeStyle = 'rgba(250,204,21,0.5)';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      for (let t = 0; t <= tFlight; t += 0.1) {
        const px = toX(vx * t);
        const py = toY(Math.max(0, vy * t - 5 * t * t));
        if (t === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Flying Projectile
      if (p.active || hit) {
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(toX(Math.max(0, p.x)), toY(Math.max(0, p.y)), 8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.textAlign = 'left';
      ctx.fillStyle = '#FEF08A';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(`v_0x=${vx.toFixed(1)} | v_0y=${vy.toFixed(1)} | h_max=${hMax.toFixed(1)}m | Menzil X=${range.toFixed(1)}m`, 16, 22);

      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [vx, vy, tFlight, range, hMax, hit, airMod]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div className="canvas-frame" style={{ marginBottom: '0.85rem' }}>
        <canvas ref={canvasRef} width={760} height={225} />
      </div>
      {airNote && (
        <div style={{ background: '#FFE4E6', border: '2px solid #E11D48', borderRadius: 8, padding: '0.5rem 0.75rem', fontWeight: 700, marginBottom: '0.75rem' }}>
          {airNote}
        </div>
      )}
      <div className="grid-2" style={{ marginBottom: '0.85rem' }}>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>📐 Namlu Açısı (θ): <span className="font-mono">{angle}°</span></label>
          <input type="range" min={15} max={75} step={1} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="physics-slider" />
        </div>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>🚀 İlk Hız (v₀): <span className="font-mono">{v0} m/s</span></label>
          <input type="range" min={15} max={35} step={1} value={v0} onChange={(e) => setV0(Number(e.target.value))} className="physics-slider" />
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
        <button
          id="ep18-air-ee-btn"
          className={`btn btn-sm ${airMod ? 'btn-crimson' : ''}`}
          onClick={() => {
            audioEngine.playSfx('glitch');
            setAirMod(true);
            onUnlockEasterEgg('air_resistance_real');
            setAirNote('🌪️ Gerçekçilik %100 AÇILDI! Şimdi ateşle de gör!');
          }}
        >
          <Wind size={15} /> Gizli Ayar: Hava Direnci %100
        </button>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button id="ep18-fire-btn" className="btn btn-primary" onClick={fireCannon}>
            <Play size={17} /> Ateşle!
          </button>
          {hit && (
            <button id="minigame-complete-btn" className="btn btn-emerald" onClick={() => onComplete(100)}>
              <ShieldCheck size={18} /> Drone Vuruldu — Devam Et!
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

/* ================= EP 19: KOZMİK BİLARDO & MOMENTUM ================= */
export const Ep19MomentumLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [v1, setV1] = useState(5); // m1 = 2 kg hits stationary m2 = 3 kg -> v_ort = (2*v1)/5. Target v_ort = 4.0 m/s => v1 = 10!
  const vOrt = Number(((2 * v1) / 5).toFixed(1));
  const solved = Math.abs(vOrt - 4.0) < 0.05;

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7', display: 'grid', gap: '0.9rem' }}>
      <div className="comic-panel-dark" style={{ padding: '1.1rem', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '0.7rem' }}>
          <div style={{ background: '#2563EB', border: '3px solid #FFFFFF', borderRadius: 12, padding: '0.7rem 1.2rem', fontWeight: 900 }}>
            m₁ = 2 kg • v₁ = {v1} m/s →
          </div>
          <span style={{ fontSize: '1.8rem' }}>💥</span>
          <div style={{ background: '#E11D48', border: '3px solid #FFFFFF', borderRadius: 12, padding: '0.7rem 1.2rem', fontWeight: 900 }}>
            m₂ = 3 kg • v₂ = 0
          </div>
        </div>
        <div className="font-mono" style={{ color: '#FEF08A', fontSize: '1.05rem', fontWeight: 800 }}>
          m₁·v₁ + m₂·v₂ = (m₁ + m₂)·v_ort ⇒ {2 * v1} = 5 · v_ort ⇒ v_ort = {vOrt} m/s
        </div>
        <div style={{ color: solved ? '#34D399' : '#38BDF8', fontWeight: 700, marginTop: '0.35rem' }}>
          {solved ? '✓ TAM İSABET! Kalkanı kıracak ortak hız (4.0 m/s) tutturuldu!' : 'Hedef: Yapışan arabaların ortak hızını tam 4.0 m/s yap!'}
        </div>
      </div>

      <label style={{ display: 'block', fontWeight: 700 }}>
        🚀 2 kg’lık Araba Fırlatma Hızı (v₁): <span className="font-mono">{v1} m/s</span>
      </label>
      <input type="range" min={2} max={15} step={1} value={v1} onChange={(e) => setV1(Number(e.target.value))} className="physics-slider" />

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button id="minigame-complete-btn" className="btn btn-emerald" disabled={!solved} onClick={() => onComplete(95)}>
          <ShieldCheck size={18} /> Kalkan Kırıldı — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 20: DENGE TAHTEREVALLİSİ (TORK + İP KOPMA EASTER EGG) ================= */
export const Ep20TorqueLab: React.FC<MinigameProps> = ({ onComplete, onUnlockEasterEgg }) => {
  // Left torque = 40 N * 3 m = 120 N*m
  const [rightForce, setRightForce] = useState(20); // 10..60 N
  const [rightDist, setRightDist] = useState(2); // 1..6 m
  const [ropeClicks, setRopeClicks] = useState(0);

  const leftTorque = 120;
  const rightTorque = rightForce * rightDist;
  const balanced = leftTorque === rightTorque;
  const tiltDeg = Math.max(-18, Math.min(18, (rightTorque - leftTorque) * 0.16));

  const clickRope = () => {
    const n = ropeClicks + 1;
    setRopeClicks(n);
    audioEngine.playSfx(n >= 8 ? 'bonk' : 'click');
    if (n >= 8) onUnlockEasterEgg('rope_snap');
  };

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7', display: 'grid', gap: '0.9rem' }}>
      <div className="comic-panel-dark" style={{ padding: '1.1rem', textAlign: 'center', overflow: 'hidden' }}>
        <button
          id="ep20-rope-ee"
          className="btn btn-sm"
          onClick={clickRope}
          style={{ marginBottom: '0.8rem', background: ropeClicks >= 8 ? '#E11D48' : '#334155', color: '#FEF08A' }}
        >
          🪢 {ropeClicks >= 8 ? 'ÇAT! KÜTLESİ ÖNEMSİZ İP KOPTU! (Sensei: ÖSYM YASAKLAMIŞTI!)' : `Kütlesi Önemsiz Tavan İpi (${ropeClicks}/8)`}
        </button>

        {/* Animated Tilting Seesaw */}
        <div style={{ height: 105, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div
            style={{
              width: '82%',
              maxWidth: 480,
              height: 14,
              background: balanced ? '#10B981' : '#FACC15',
              border: '3px solid #18181B',
              borderRadius: 6,
              transform: `rotate(${tiltDeg}deg)`,
              transition: 'transform 0.3s ease',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0 0.6rem',
            }}
          >
            <span style={{ transform: 'translateY(-24px)', background: '#E11D48', padding: '0.2rem 0.5rem', borderRadius: 6, fontSize: '0.78rem', fontWeight: 900 }}>
              40 N × 3m = 120
            </span>
            <span style={{ transform: 'translateY(-24px)', background: '#2563EB', padding: '0.2rem 0.5rem', borderRadius: 6, fontSize: '0.78rem', fontWeight: 900 }}>
              {rightForce} N × {rightDist}m = {rightTorque}
            </span>
          </div>
          <div style={{ width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderBottom: '26px solid #FACC15' }} />
        </div>

        <div className="font-mono" style={{ color: balanced ? '#34D399' : '#FCA5A5', fontWeight: 800 }}>
          {balanced ? '✓ Στ = 0! TOST KULESİ TAM DENGEDE!' : `Sol Tork = 120 N·m | Sağ Tork = ${rightTorque} N·m (Eşitle!)`}
        </div>
      </div>

      <div className="grid-2">
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>⚖️ Sağ Yük (F): <span className="font-mono">{rightForce} N</span></label>
          <input type="range" min={10} max={60} step={10} value={rightForce} onChange={(e) => setRightForce(Number(e.target.value))} className="physics-slider" />
        </div>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>📏 Destekten Uzaklık (d): <span className="font-mono">{rightDist} m</span></label>
          <input type="range" min={1} max={6} step={1} value={rightDist} onChange={(e) => setRightDist(Number(e.target.value))} className="physics-slider" />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button id="minigame-complete-btn" className="btn btn-emerald" disabled={!balanced} onClick={() => onComplete(100)}>
          <ShieldCheck size={18} /> Kule Dengelendi — Devam Et!
        </button>
      </div>
    </div>
  );
};
