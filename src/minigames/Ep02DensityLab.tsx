import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import type { MinigameProps } from './Ep01CustomsGame';
import { audioEngine } from '../engine/audioEngine';

export const Ep02DensityLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1: Density Aquarium (Pisi-0 density = 1.10 g/cm³; Liquid A = 0.70, Liquid B = 1.90)
  const [ratioA, setRatioA] = useState(20); // % of Liquid A (0.70)
  const mixDensity = Number(((ratioA * 0.7 + (100 - ratioA) * 1.9) / 100).toFixed(2));
  const step1Solved = mixDensity <= 1.05;

  // Step 2: Surface Tension Bug (detergent drops vs salt spoons)
  const [detergent, setDetergent] = useState(4);
  const [salt, setSalt] = useState(0);
  const surfaceTension = Math.max(10, 72 - detergent * 14 + salt * 7);
  const step2Solved = surfaceTension >= 78;

  // Step 3: Giant Ant Cube-Square Law (scale k = 1..8)
  const [scaleK, setScaleK] = useState(1);
  const durabilityPct = Math.round((1 / scaleK) * 100);
  const step3Solved = scaleK >= 5;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;
    let catY = 55;

    const render = () => {
      t += 0.04;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (step === 1) {
        // Density Aquarium
        ctx.fillStyle = '#E0F2FE';
        ctx.fillRect(0, 0, w, h);

        // Tank liquid color blends with density
        const blueAlpha = 0.25 + ((mixDensity - 0.7) / 1.2) * 0.55;
        ctx.fillStyle = `rgba(2, 132, 199, ${blueAlpha.toFixed(2)})`;
        ctx.fillRect(40, 48, w - 80, h - 68);
        ctx.strokeStyle = '#18181B';
        ctx.lineWidth = 4;
        ctx.strokeRect(40, 48, w - 80, h - 68);

        // Cozy cushion at bottom
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(w / 2 - 70, h - 42, 140, 20);
        ctx.strokeRect(w / 2 - 70, h - 42, 140, 20);
        ctx.fillStyle = '#18181B';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MİNDER (HEDEF)', w / 2, h - 28);

        // Target cat Y based on buoyancy: cat d = 1.10
        const targetY = mixDensity > 1.12 ? 68 : mixDensity > 1.05 ? 145 : h - 76;
        catY += (targetY - catY) * 0.08;
        const bob = Math.sin(t * 2) * (step1Solved ? 1.5 : 5);

        // Draw Pisi-0 inside bubble
        const cx = w / 2;
        const cy = catY + bob;
        ctx.beginPath();
        ctx.arc(cx, cy, 30, 0, Math.PI * 2);
        ctx.fillStyle = '#FB923C';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#18181B';
        ctx.stroke();

        // Cat ears
        ctx.beginPath();
        ctx.moveTo(cx - 24, cy - 16);
        ctx.lineTo(cx - 18, cy - 38);
        ctx.lineTo(cx - 4, cy - 26);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx + 24, cy - 16);
        ctx.lineTo(cx + 18, cy - 38);
        ctx.lineTo(cx + 4, cy - 26);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Eyes & Label
        ctx.fillStyle = '#18181B';
        ctx.beginPath();
        ctx.arc(cx - 10, cy - 4, 3.5, 0, Math.PI * 2);
        ctx.arc(cx + 10, cy - 4, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 13px monospace';
        ctx.fillText('Pisi-0 (d=1.10)', cx, cy + 48);

        // HUD text
        ctx.textAlign = 'left';
        ctx.fillStyle = '#18181B';
        ctx.font = 'bold 14px monospace';
        ctx.fillText(`Karışım Özkütlesi: d = ${mixDensity.toFixed(2)} g/cm³`, 52, 34);
        ctx.fillStyle = step1Solved ? '#059669' : '#E11D48';
        ctx.fillText(
          step1Solved ? '✓ d_sıvı < d_kedi → Pisi-0 mindere indi!' : '✗ d_sıvı > d_kedi → Hâlâ yüzüyor!',
          w - 340,
          34
        );
      } else if (step === 2) {
        // Surface tension pond
        ctx.fillStyle = '#FEF9C3';
        ctx.fillRect(0, 0, w, 120);
        ctx.fillStyle = '#0EA5E9';
        ctx.fillRect(0, 120, w, h - 120);

        // Wavy surface film
        ctx.beginPath();
        for (let x = 0; x <= w; x += 12) {
          const y = 120 + Math.sin(x * 0.04 + t * 2.4) * (step2Solved ? 3 : 6);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = step2Solved ? '#FFFFFF' : '#E11D48';
        ctx.lineWidth = step2Solved ? 5 : 2;
        ctx.stroke();

        // Water strider bug
        const bugX = step2Solved ? ((t * 60) % (w - 120)) + 60 : w / 2;
        const bugY = step2Solved ? 112 : 178 + Math.sin(t * 3) * 5;
        ctx.fillStyle = '#18181B';
        ctx.beginPath();
        ctx.ellipse(bugX, bugY, 20, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#18181B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(bugX - 10, bugY);
        ctx.lineTo(bugX - 28, bugY + 12);
        ctx.moveTo(bugX + 10, bugY);
        ctx.lineTo(bugX + 28, bugY + 12);
        ctx.stroke();

        ctx.fillStyle = '#18181B';
        ctx.font = 'bold 14px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`Yüzey Gerilimi: ${surfaceTension} mN/m (Gereken ≥ 78)`, 24, 34);
        ctx.fillStyle = step2Solved ? '#059669' : '#E11D48';
        ctx.fillText(
          step2Solved ? '✓ Su böceği yüzeyde güvenle yürüyor!' : '✗ Deterjan yüzeyi bozdu — böcek batıyor!',
          24,
          60
        );
      } else {
        // Step 3: Giant Ant Cube-Square Law
        ctx.fillStyle = '#FEF3C7';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#94A3B8';
        ctx.fillRect(0, h - 38, w, 38);
        ctx.strokeStyle = '#18181B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, h - 38);
        ctx.lineTo(w, h - 38);
        ctx.stroke();

        const cx = w * 0.34;
        const r = 10 + scaleK * 8;
        const collapsed = scaleK >= 5;
        const wobble = collapsed ? Math.sin(t * 14) * 4 : 0;
        const antY = collapsed ? h - 38 - r * 0.65 : h - 38 - r * 1.45;

        // Ant legs
        ctx.strokeStyle = collapsed ? '#E11D48' : '#18181B';
        ctx.lineWidth = Math.max(2, scaleK * 0.8);
        for (const dx of [-r * 0.9, 0, r * 0.9]) {
          ctx.beginPath();
          ctx.moveTo(cx + dx + wobble, antY + r * 0.4);
          ctx.lineTo(cx + dx * 1.4, h - 38);
          ctx.stroke();
        }
        // Ant body
        ctx.fillStyle = '#991B1B';
        ctx.beginPath();
        ctx.ellipse(cx + wobble, antY, r * 1.15, r * 0.65, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#18181B';
        ctx.lineWidth = 3;
        ctx.stroke();

        if (collapsed) {
          ctx.fillStyle = '#E11D48';
          ctx.font = 'bold 16px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('ÇAT! Kendi ağırlığını taşıyamadı!', cx, 42);
        }

        // Right-side Live Bars: Leg Strength (k²) vs Weight (k³)
        const bx = w * 0.62;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#18181B';
        ctx.font = 'bold 13px monospace';
        ctx.fillText(`Boyut: ${scaleK}x  |  Dayanıklılık (1/h): %${durabilityPct}`, bx, 42);

        const maxVal = 512;
        const legBar = Math.min(200, ((scaleK * scaleK) / maxVal) * 450 + 18);
        const weightBar = Math.min(200, ((scaleK * scaleK * scaleK) / maxVal) * 200 + 18);

        ctx.fillStyle = '#2563EB';
        ctx.fillRect(bx, 70, legBar, 26);
        ctx.strokeRect(bx, 70, legBar, 26);
        ctx.fillStyle = '#18181B';
        ctx.fillText(`Bacak Kesiti (k² = ${scaleK * scaleK}x)`, bx, 64);

        ctx.fillStyle = '#E11D48';
        ctx.fillRect(bx, 136, weightBar, 26);
        ctx.strokeRect(bx, 136, weightBar, 26);
        ctx.fillStyle = '#18181B';
        ctx.fillText(`Hacim / Ağırlık (k³ = ${scaleK * scaleK * scaleK}x)`, bx, 130);
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [step, mixDensity, step1Solved, surfaceTension, step2Solved, scaleK, durabilityPct]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      {/* Experiment Step Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
        <span className={`tag ${step === 1 ? 'tag-gold' : step1Solved ? 'tag-emerald' : ''}`}>
          1. Özkütle Akvaryumu {step1Solved ? '✓' : ''}
        </span>
        <span className={`tag ${step === 2 ? 'tag-gold' : step2Solved ? 'tag-emerald' : ''}`}>
          2. Yüzey Gerilimi {step2Solved ? '✓' : ''}
        </span>
        <span className={`tag ${step === 3 ? 'tag-gold' : step3Solved ? 'tag-emerald' : ''}`}>
          3. Dev Karınca (1/h) {step3Solved ? '✓' : ''}
        </span>
      </div>

      <div className="canvas-frame" style={{ marginBottom: '1rem' }}>
        <canvas ref={canvasRef} width={760} height={240} />
      </div>

      {step === 1 && (
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.4rem' }}>
            Hafif Sıvı A (0,70 g/cm³) Oranı: <span className="font-mono">%{ratioA}</span> — Ağır Sıvı B (1,90 g/cm³): <span className="font-mono">%{100 - ratioA}</span>
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={ratioA}
            onChange={(e) => setRatioA(Number(e.target.value))}
            className="physics-slider"
          />
          <div style={{ marginTop: '0.9rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span className="tag tag-cobalt">Görev: Karışım özkütlesini ≤ 1.05 g/cm³ yap ki Pisi-0 mindere insin!</span>
            <button
              id="ep02-step1-next"
              className="btn btn-emerald"
              disabled={!step1Solved}
              onClick={() => {
                audioEngine.playSfx('correct');
                setStep(2);
              }}
            >
              <CheckCircle2 size={18} /> 2. Deneye Geç →
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="grid-2">
          <div>
            <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem' }}>
              🫧 Deterjan Damlası (Yüzey Gerilimini AZALTIR): <span className="font-mono">{detergent}</span>
            </label>
            <input
              type="range"
              min={0}
              max={5}
              value={detergent}
              onChange={(e) => setDetergent(Number(e.target.value))}
              className="physics-slider"
            />
          </div>
          <div>
            <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem' }}>
              🧂 Yemek Tuzu (Yüzey Gerilimini ARTIRIR): <span className="font-mono">{salt}</span>
            </label>
            <input
              type="range"
              min={0}
              max={4}
              value={salt}
              onChange={(e) => setSalt(Number(e.target.value))}
              className="physics-slider"
            />
          </div>
          <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span className="tag tag-cobalt">Görev: Deterjanı azaltıp tuz ekleyerek yüzey gerilimini ≥ 78 mN/m yap!</span>
            <button
              id="ep02-step2-next"
              className="btn btn-emerald"
              disabled={!step2Solved}
              onClick={() => {
                audioEngine.playSfx('correct');
                setStep(3);
              }}
            >
              <CheckCircle2 size={18} /> 3. Deneye Geç →
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.4rem' }}>
            🐜 Karınca Boyut Büyütme Çarpanı (k): <span className="font-mono">{scaleK}x</span> (Dayanıklılık = 1/k = %{durabilityPct})
          </label>
          <input
            type="range"
            min={1}
            max={8}
            value={scaleK}
            onChange={(e) => {
              const v = Number(e.target.value);
              setScaleK(v);
              if (v === 5) audioEngine.playSfx('bonk');
            }}
            className="physics-slider"
          />
          <div style={{ marginTop: '0.9rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span className="tag tag-cobalt">Görev: Karıncayı 5x+ büyütüp ağırlığın (k³) kesiti (k²) nasıl ezdiğini kanıtla!</span>
            <button
              id="minigame-complete-btn"
              className="btn btn-emerald"
              disabled={!step3Solved}
              onClick={() => {
                audioEngine.playSfx('fanfare');
                onComplete(90);
              }}
            >
              <ShieldCheck size={18} /> Deneyler Tamam — Tuzak Savunmasına Geç!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
