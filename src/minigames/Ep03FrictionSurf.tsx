import React, { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, ShieldCheck } from 'lucide-react';
import type { MinigameProps } from './Ep01CustomsGame';
import { audioEngine } from '../engine/audioEngine';

const TARGET_MIN = 22;
const TARGET_MAX = 30;
const G = 10;

export const Ep03FrictionSurf: React.FC<MinigameProps> = ({ onComplete, onUnlockEasterEgg }) => {
  const [v0, setV0] = useState(12); // m/s
  const [mu, setMu] = useState(0.15); // friction coefficient 0.00 - 0.80
  const [running, setRunning] = useState(false);
  const [solved, setSolved] = useState(false);
  const [statusMsg, setStatusMsg] = useState('v₀ ve sürtünme katsayısını (μ) ayarla, Nuri Abi’yi 22–30 m arasındaki Kantin Bölgesinde durdur!');
  const [cowVisible, setCowVisible] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const simRef = useRef({
    x: 0,
    v: 0,
    t: 0,
    points: [] as { t: number; v: number }[],
    cowX: -80,
    zeroTimer: 0,
  });

  // Easter Egg trigger: μ === 0.00!
  useEffect(() => {
    if (mu > 0) {
      simRef.current.zeroTimer = 0;
      return;
    }
    const timer = window.setTimeout(() => {
      setCowVisible(true);
      simRef.current.cowX = -60;
      audioEngine.playSfx('cow');
      onUnlockEasterEgg('spherical_cow');
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [mu, onUnlockEasterEgg]);

  const handleLaunch = () => {
    audioEngine.playSfx('confirm');
    simRef.current.x = 0;
    simRef.current.v = v0;
    simRef.current.t = 0;
    simRef.current.points = [{ t: 0, v: v0 }];
    setRunning(true);
    setStatusMsg('Kayıyor! Canlı v–t grafiğinin altındaki alan yer değiştirmeyi (Δx) veriyor...');
  };

  const handleReset = () => {
    setRunning(false);
    simRef.current.x = 0;
    simRef.current.v = 0;
    simRef.current.t = 0;
    simRef.current.points = [];
    setStatusMsg('Yeni değerler dene: Δx = v₀² / (2 · μ · g) formülünü hatırla (g = 10 m/s²).');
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

      const sim = simRef.current;
      if (running) {
        const a = mu * G;
        sim.t += dt;
        if (mu === 0) {
          sim.x += sim.v * dt;
        } else {
          const nextV = Math.max(0, sim.v - a * dt);
          sim.x += ((sim.v + nextV) / 2) * dt;
          sim.v = nextV;
        }
        sim.points.push({ t: sim.t, v: sim.v });

        if (sim.v <= 0.01 && mu > 0) {
          setRunning(false);
          if (sim.x >= TARGET_MIN && sim.x <= TARGET_MAX) {
            setSolved(true);
            audioEngine.playSfx('correct');
            setStatusMsg(`🎯 MÜKEMMEL! Nuri Abi tam ${sim.x.toFixed(1)} m’de kantinin önünde durdu!`);
          } else if (sim.x < TARGET_MIN) {
            audioEngine.playSfx('wrong');
            setStatusMsg(`Çok erken durdu (${sim.x.toFixed(1)} m)! Hızı artır veya sürtünmeyi azalt.`);
          } else {
            audioEngine.playSfx('wrong');
            setStatusMsg(`Kantini geçti (${sim.x.toFixed(1)} m)! Sürtünmeyi (μ) artır veya hızı azalt.`);
          }
        } else if (sim.x > 46) {
          setRunning(false);
          audioEngine.playSfx('bonk');
          setStatusMsg('💥 Sürtünme yetersiz! Nuri Abi müdürün kapısına tosladı! (μ değerini artır!)');
        }
      }

      if (cowVisible) {
        sim.cowX += 110 * dt;
        if (sim.cowX > canvas.width + 80) {
          sim.cowX = -80;
        }
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // TOP HALF: Hallway track (0..45 m)
      const trackTop = 14;
      const trackH = 128;
      ctx.fillStyle = '#FEF3C7';
      ctx.fillRect(0, trackTop, w, trackH);
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(0, trackTop + 92, w, 36);

      const mToPx = (m: number) => 45 + (m / 45) * (w - 80);

      // Target Canteen Zone (22m - 30m)
      const tx1 = mToPx(TARGET_MIN);
      const tx2 = mToPx(TARGET_MAX);
      ctx.fillStyle = 'rgba(16, 185, 129, 0.35)';
      ctx.fillRect(tx1, trackTop + 12, tx2 - tx1, 116);
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 3;
      ctx.strokeRect(tx1, trackTop + 12, tx2 - tx1, 116);
      ctx.fillStyle = '#065F46';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('KANTİN HEDEF (22–30m)', (tx1 + tx2) / 2, trackTop + 30);

      // Meter ticks
      ctx.fillStyle = '#334155';
      ctx.font = '11px monospace';
      for (let m = 0; m <= 45; m += 5) {
        const px = mToPx(m);
        ctx.fillRect(px, trackTop + 92, 2, 10);
        ctx.fillText(`${m}m`, px, trackTop + 118);
      }

      // Draw Spherical Cow Easter Egg if unlocked!
      if (cowVisible) {
        const cx = sim.cowX;
        const cy = trackTop + 56;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#18181B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#18181B';
        ctx.beginPath();
        ctx.arc(cx - 7, cy - 5, 6, 0, Math.PI * 2);
        ctx.arc(cx + 8, cy + 6, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E11D48';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('🐄 KÜRESEL İNEK (μ=0)', cx, cy - 28);
      }

      // Draw Nuri Abi sliding
      const nx = mToPx(Math.min(45, sim.x));
      const ny = trackTop + 74;
      ctx.fillStyle = '#EA580C';
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 3;
      ctx.fillRect(nx - 16, ny - 22, 32, 36);
      ctx.strokeRect(nx - 16, ny - 22, 32, 36);
      // Head
      ctx.fillStyle = '#F5C79C';
      ctx.beginPath();
      ctx.arc(nx, ny - 34, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Toast tray
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(nx + 14, ny - 16, 22, 7);
      ctx.strokeRect(nx + 14, ny - 16, 22, 7);

      // BOTTOM HALF: Live v-t Graph!
      const gx = 55;
      const gy = 165;
      const gw = w - 95;
      const gh = 115;
      ctx.fillStyle = '#162338';
      ctx.fillRect(gx, gy, gw, gh);
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 3;
      ctx.strokeRect(gx, gy, gw, gh);

      ctx.fillStyle = '#FEF08A';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`CANLI v–t GRAFİĞİ  |  Δx (Taralı Alan) = ${sim.x.toFixed(1)} m  |  v = ${sim.v.toFixed(1)} m/s`, gx + 10, gy + 18);

      // Axes
      const plotX = gx + 16;
      const plotY = gy + gh - 16;
      const plotW = gw - 36;
      const plotH = gh - 42;
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(plotX, gy + 26);
      ctx.lineTo(plotX, plotY);
      ctx.lineTo(plotX + plotW, plotY);
      ctx.stroke();

      if (sim.points.length > 1) {
        const maxT = Math.max(6, sim.t);
        const maxV = 18;
        ctx.beginPath();
        ctx.moveTo(plotX, plotY);
        sim.points.forEach((pt) => {
          const px = plotX + (pt.t / maxT) * plotW;
          const py = plotY - (pt.v / maxV) * plotH;
          ctx.lineTo(px, py);
        });
        const lastPt = sim.points[sim.points.length - 1];
        ctx.lineTo(plotX + (lastPt.t / maxT) * plotW, plotY);
        ctx.closePath();
        ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
        ctx.fill();

        ctx.beginPath();
        sim.points.forEach((pt, idx) => {
          const px = plotX + (pt.t / maxT) * plotW;
          const py = plotY - (pt.v / maxV) * plotH;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.strokeStyle = '#FACC15';
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [running, mu, cowVisible]);

  const predictedDist = mu > 0 ? (v0 * v0) / (2 * mu * G) : Infinity;

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div className="canvas-frame" style={{ marginBottom: '0.9rem' }}>
        <canvas ref={canvasRef} width={760} height={295} />
      </div>

      <div className="grid-2" style={{ marginBottom: '0.9rem' }}>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>
            🚀 Başlangıç Hızı (v₀): <span className="font-mono">{v0} m/s</span>
          </label>
          <input
            type="range"
            min={6}
            max={16}
            step={1}
            value={v0}
            disabled={running}
            onChange={(e) => setV0(Number(e.target.value))}
            className="physics-slider"
          />
        </div>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>
            👟 Zemin Sürtünme Katsayısı (μ): <span className="font-mono">{mu.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min={0}
            max={0.6}
            step={0.05}
            value={mu}
            disabled={running}
            onChange={(e) => setMu(Number(e.target.value))}
            className="physics-slider"
          />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <div className="font-mono" style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
            Teorik İvme: a = −μ·g = −{(mu * G).toFixed(1)} m/s² | Tahmini Mesafe:{' '}
            {predictedDist === Infinity ? '∞ (Durmaz!)' : `${predictedDist.toFixed(1)} m`}
          </div>
          <p style={{ fontWeight: 700, marginTop: '0.25rem' }}>{statusMsg}</p>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button id="ep03-launch-btn" className="btn btn-primary" onClick={handleLaunch} disabled={running}>
            <Play size={18} /> Fırlat!
          </button>
          <button className="btn" onClick={handleReset}>
            <RotateCcw size={18} /> Sıfırla
          </button>
          {solved && (
            <button
              id="minigame-complete-btn"
              className="btn btn-emerald"
              onClick={() => {
                audioEngine.playSfx('fanfare');
                onComplete(95);
              }}
            >
              <ShieldCheck size={18} /> Harika! Devam Et →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
