import React, { useEffect, useRef, useState } from 'react';
import { Play, ShieldCheck } from 'lucide-react';
import type { MinigameProps } from './Ep01CustomsGame';
import { audioEngine } from '../engine/audioEngine';

const G = 10;

export const Ep04EnergyRamp: React.FC<MinigameProps> = ({ onComplete }) => {
  const [height, setHeight] = useState(5); // 2..16 m
  const [mass, setMass] = useState(40); // 20..100 kg
  const [frictionOn, setFrictionOn] = useState(false);

  const [m1Done, setM1Done] = useState(false); // Reach v >= 14 m/s (h >= 10m, friction off)
  const [m2Done, setM2Done] = useState(false); // Change mass >= 80kg & launch to see same speed!
  const [m3Done, setM3Done] = useState(false); // Turn friction ON & launch to see heat energy!

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef({ active: false, phase: 0, bottomSpeed: 0 });

  const allDone = m1Done && m2Done && m3Done;

  const launchSkater = () => {
    audioEngine.playSfx('confirm');
    animRef.current.active = true;
    animRef.current.phase = 0;

    const eff = frictionOn ? 0.72 : 1.0;
    const vBottom = Math.sqrt(2 * G * height * eff);
    animRef.current.bottomSpeed = vBottom;

    if (!frictionOn && height >= 10 && !m1Done) {
      setM1Done(true);
      audioEngine.playSfx('correct');
    }
    if (!frictionOn && height >= 10 && mass >= 80 && !m2Done) {
      setM2Done(true);
      audioEngine.playSfx('correct');
    }
    if (frictionOn && !m3Done) {
      setM3Done(true);
      audioEngine.playSfx('correct');
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const anim = animRef.current;
      if (anim.active) {
        anim.phase += dt * 1.15;
        if (anim.phase >= Math.PI) {
          anim.phase = Math.PI;
          anim.active = false;
        }
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Sky & Roof backdrop
      ctx.fillStyle = '#E0F2FE';
      ctx.fillRect(0, 0, w, h);

      // U-Ramp geometry (left side)
      const rampLeft = 45;
      const rampRight = 465;
      const rampMid = (rampLeft + rampRight) / 2;
      const bottomY = h - 24;
      const maxAmpY = 148;
      const ampY = (height / 16) * maxAmpY;

      ctx.beginPath();
      for (let x = rampLeft; x <= rampRight; x += 6) {
        const norm = (x - rampMid) / ((rampRight - rampLeft) / 2); // -1..1
        const y = bottomY - norm * norm * maxAmpY;
        if (x === rampLeft) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(rampRight, h);
      ctx.lineTo(rampLeft, h);
      ctx.closePath();
      ctx.fillStyle = '#CBD5E1';
      ctx.fill();
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Skater position along cosine oscillation
      const p = anim.phase; // 0 (left high) -> PI/2 (bottom) -> PI (right high)
      const maxNorm = Math.sqrt(ampY / maxAmpY);
      const decay = frictionOn ? 1 - (p / Math.PI) * 0.28 : 1;
      const curNorm = -Math.cos(p) * maxNorm * decay;
      const sx = rampMid + curNorm * ((rampRight - rampLeft) / 2);
      const sy = bottomY - curNorm * curNorm * maxAmpY;

      // Current energies
      const curH = (curNorm * curNorm) * 16;
      const totalE = mass * G * height;
      const heatE = frictionOn ? totalE * (p / Math.PI) * 0.38 : 0;
      const ep = Math.min(totalE - heatE, mass * G * curH);
      const ek = Math.max(0, totalE - ep - heatE);
      const curV = Math.sqrt((2 * ek) / mass);

      // Draw Skater (Efe on skateboard)
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 2.5;
      ctx.fillRect(sx - 18, sy - 10, 36, 7);
      ctx.strokeRect(sx - 18, sy - 10, 36, 7);
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(sx, sy - 24, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Live speed label on ramp
      ctx.fillStyle = '#18181B';
      ctx.font = 'bold 13px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`Anlık Hız: v = ${curV.toFixed(1)} m/s`, 20, 26);
      ctx.fillText(`Anlık Yükseklik: h = ${curH.toFixed(1)} m`, 20, 46);

      // RIGHT PANEL: Live Energy Bars (Ep, Ek, E_ısı, E_toplam)
      const bx = 500;
      const bw = 240;
      ctx.fillStyle = '#162338';
      ctx.fillRect(bx, 14, bw, h - 28);
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, 14, bw, h - 28);

      ctx.fillStyle = '#FEF08A';
      ctx.font = 'bold 13px monospace';
      ctx.fillText('CANLI ENERJİ BARLARI', bx + 14, 38);

      const maxE = Math.max(totalE, 1);
      const bars = [
        { label: 'E_p (mgh)', val: ep, color: '#38BDF8' },
        { label: 'E_k (½mv²)', val: ek, color: '#10B981' },
        { label: 'E_ısı', val: heatE, color: '#F97316' },
        { label: 'E_TOPLAM', val: ep + ek + heatE, color: '#FACC15' },
      ];

      bars.forEach((b, i) => {
        const y = 62 + i * 44;
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 11px monospace';
        ctx.fillText(`${b.label}: ${Math.round(b.val)} J`, bx + 14, y);
        const fillW = Math.min(bw - 28, (b.val / maxE) * (bw - 28));
        ctx.fillStyle = '#334155';
        ctx.fillRect(bx + 14, y + 6, bw - 28, 16);
        ctx.fillStyle = b.color;
        ctx.fillRect(bx + 14, y + 6, fillW, 16);
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 2;
        ctx.strokeRect(bx + 14, y + 6, bw - 28, 16);
      });

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [height, mass, frictionOn]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        <span className={`tag ${m1Done ? 'tag-emerald' : 'tag-gold'}`}>
          {m1Done ? '✓' : '1.'} Sürtünmesizde h ≥ 10m ile v ≥ 14 m/s yakala
        </span>
        <span className={`tag ${m2Done ? 'tag-emerald' : 'tag-cobalt'}`}>
          {m2Done ? '✓' : '2.'} Kütleyi ≥ 80 kg yap &amp; hızın değişmediğini gör
        </span>
        <span className={`tag ${m3Done ? 'tag-emerald' : 'tag-tangerine'}`}>
          {m3Done ? '✓' : '3.'} Sürtünmeyi AÇ &amp; E_ısı artarken E_toplam’ı izle
        </span>
      </div>

      <div className="canvas-frame" style={{ marginBottom: '0.9rem' }}>
        <canvas ref={canvasRef} width={760} height={245} />
      </div>

      <div className="grid-3" style={{ marginBottom: '0.9rem' }}>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>
            📏 Yükseklik (h): <span className="font-mono">{height} m</span>
          </label>
          <input
            type="range"
            min={2}
            max={16}
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="physics-slider"
          />
        </div>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>
            ⚖️ Kütle (m): <span className="font-mono">{mass} kg</span>
          </label>
          <input
            type="range"
            min={20}
            max={100}
            step={10}
            value={mass}
            onChange={(e) => setMass(Number(e.target.value))}
            className="physics-slider"
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button
            id="ep04-friction-toggle"
            className={`btn ${frictionOn ? 'btn-crimson' : ''}`}
            style={{ width: '100%' }}
            onClick={() => {
              audioEngine.playSfx('click');
              setFrictionOn((f) => !f);
            }}
          >
            Sürtünme: {frictionOn ? 'AÇIK (Isı Var)' : 'KAPALI (İdeal)'}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <span className="font-mono" style={{ fontSize: '0.9rem', fontWeight: 700 }}>
          Dip Hızı Formülü (Sürtünmesiz): v = √(2·g·h) = {Math.sqrt(2 * G * height).toFixed(1)} m/s
        </span>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button id="ep04-launch-btn" className="btn btn-primary" onClick={launchSkater}>
            <Play size={18} /> Kaykayı Bırak!
          </button>
          {allDone && (
            <button
              id="minigame-complete-btn"
              className="btn btn-emerald"
              onClick={() => {
                audioEngine.playSfx('fanfare');
                onComplete(100);
              }}
            >
              <ShieldCheck size={18} /> 3 Görev Tamam — Devam Et!
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
