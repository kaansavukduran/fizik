import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import type { MinigameProps } from './Ep01CustomsGame';
import { audioEngine } from '../engine/audioEngine';

export const Ep05ThermoTea: React.FC<MinigameProps> = ({ onComplete }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1: Bimetallic Strip Lock (λ_top > λ_bottom → heating bends DOWN onto unlock contact!)
  const [stripTemp, setStripTemp] = useState(20); // -40 .. +120 °C
  const step1Solved = stripTemp >= 85 && stripTemp <= 105;

  // Step 2: Tea & Ice Heating/Equilibrium (Add Heat Q to 0°C ice-water mix to hit target 60°C tea!)
  const [heatQ, setHeatQ] = useState(0); // 0..160 kJ
  // 0..40 kJ = melting plateau at 0°C (Q = mL); 40..160 kJ = warming linearly 0°C -> 100°C (Q = mcΔT)
  const teaTemp = heatQ <= 40 ? 0 : Math.min(100, Math.round(((heatQ - 40) / 120) * 100));
  const iceFraction = heatQ >= 40 ? 0 : Number((1 - heatQ / 40).toFixed(2));
  const step2Solved = teaTemp >= 78 && teaTemp <= 88;

  // Step 3: Winter Lake +4°C Anomaly
  const [airTemp, setAirTemp] = useState(8); // +10 .. -12 °C
  const step3Solved = airTemp <= -5;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    const draw = () => {
      t += 0.04;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (step === 1) {
        // Bimetallic Door Lock
        ctx.fillStyle = '#FEF3C7';
        ctx.fillRect(0, 0, w, h);

        // Fixed wall clamp on left
        ctx.fillStyle = '#475569';
        ctx.fillRect(60, 70, 34, 100);
        ctx.strokeStyle = '#18181B';
        ctx.lineWidth = 3;
        ctx.strokeRect(60, 70, 34, 100);

        // Target unlock switch button at bottom-right
        ctx.fillStyle = step1Solved ? '#10B981' : '#FACC15';
        ctx.fillRect(465, 165, 95, 30);
        ctx.strokeRect(465, 165, 95, 30);
        ctx.fillStyle = '#18181B';
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('KİLİT PİMİ', 512, 184);

        // Bending curve proportional to (stripTemp - 20)
        // Top metal (Bakır, λ büyük) expands more → bends DOWN when heated!
        const bend = ((stripTemp - 20) / 80) * 62;
        const startX = 94;
        const endX = 505;
        const baseY = 115;

        // Top layer (Copper - orange)
        ctx.beginPath();
        ctx.moveTo(startX, baseY - 6);
        ctx.quadraticCurveTo(300, baseY - 6 + bend * 0.4, endX, baseY - 6 + bend);
        ctx.strokeStyle = '#EA580C';
        ctx.lineWidth = 10;
        ctx.stroke();

        // Bottom layer (Steel - blue-gray)
        ctx.beginPath();
        ctx.moveTo(startX, baseY + 4);
        ctx.quadraticCurveTo(300, baseY + 4 + bend * 0.4, endX, baseY + 4 + bend);
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 10;
        ctx.stroke();

        // Labels
        ctx.textAlign = 'left';
        ctx.fillStyle = '#18181B';
        ctx.font = 'bold 13px monospace';
        ctx.fillText(`Sıcaklık: ${stripTemp}°C (${stripTemp + 273} K)`, 24, 30);
        ctx.fillStyle = '#EA580C';
        ctx.fillText('Üst Metal (Bakır): λ BÜYÜK', 24, 52);
        ctx.fillStyle = '#2563EB';
        ctx.fillText('Alt Metal (Çelik): λ KÜÇÜK', 265, 52);
        ctx.fillStyle = step1Solved ? '#059669' : '#E11D48';
        ctx.fillText(
          step1Solved ? '✓ ÇIT! Bimetal aşağı bükülüp kilidi açtı!' : 'Üst metal daha çok uzayınca şerit AŞAĞI kıvrılır!',
          24,
          224
        );
      } else if (step === 2) {
        // Tea Samovar + Live Heating Curve (Q vs T)
        ctx.fillStyle = '#FFF7ED';
        ctx.fillRect(0, 0, w, h);

        // Left: Glass of Tea/Ice
        const gx = 65;
        const gy = 50;
        ctx.fillStyle = teaTemp === 0 ? '#BAE6FD' : teaTemp < 50 ? '#FDBA74' : '#B91C1C';
        ctx.fillRect(gx, gy + 30, 120, 120);
        ctx.strokeStyle = '#18181B';
        ctx.lineWidth = 4;
        ctx.strokeRect(gx, gy, 120, 150);

        // Ice cubes if still melting
        if (iceFraction > 0) {
          const iceSz = 16 + iceFraction * 18;
          ctx.fillStyle = '#E0F2FE';
          ctx.fillRect(gx + 22, gy + 40, iceSz, iceSz);
          ctx.strokeRect(gx + 22, gy + 40, iceSz, iceSz);
          ctx.fillRect(gx + 65, gy + 52, iceSz * 0.9, iceSz * 0.9);
          ctx.strokeRect(gx + 65, gy + 52, iceSz * 0.9, iceSz * 0.9);
        }

        // Steam if hot
        if (teaTemp >= 60) {
          ctx.strokeStyle = '#94A3B8';
          ctx.lineWidth = 3;
          for (let i = 0; i < 3; i++) {
            const sx = gx + 30 + i * 30;
            ctx.beginPath();
            ctx.moveTo(sx, gy - 4);
            ctx.quadraticCurveTo(sx + Math.sin(t * 3 + i) * 8, gy - 20, sx, gy - 36);
            ctx.stroke();
          }
        }

        ctx.fillStyle = '#18181B';
        ctx.font = 'bold 14px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`T = ${teaTemp}°C`, gx + 60, gy + 174);
        ctx.font = 'bold 11px monospace';
        ctx.fillText(iceFraction > 0 ? 'ERİYOR! (T SABİT)' : 'ISINIYOR (Q=mcΔT)', gx + 60, gy + 194);

        // Right: Live Q–T Heating Graph
        const px = 250;
        const py = 28;
        const pw = 480;
        const ph = 185;
        ctx.fillStyle = '#162338';
        ctx.fillRect(px, py, pw, ph);
        ctx.strokeStyle = '#18181B';
        ctx.lineWidth = 3;
        ctx.strokeRect(px, py, pw, ph);

        const ox = px + 36;
        const oy = py + ph - 26;
        const plotW = pw - 56;
        const plotH = ph - 52;

        // Target 78-88°C band
        const bandTop = oy - (88 / 100) * plotH;
        const bandBot = oy - (78 / 100) * plotH;
        ctx.fillStyle = 'rgba(16, 185, 129, 0.35)';
        ctx.fillRect(ox, bandTop, plotW, bandBot - bandTop);

        // Axes
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ox, py + 20);
        ctx.lineTo(ox, oy);
        ctx.lineTo(ox + plotW, oy);
        ctx.stroke();

        // Ideal curve guide
        const meltEndX = ox + (40 / 160) * plotW;
        ctx.strokeStyle = 'rgba(255,255,255,0.25)';
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(meltEndX, oy);
        ctx.lineTo(ox + plotW, oy - plotH);
        ctx.stroke();
        ctx.setLineDash([]);

        // Active Progress Line
        const curX = ox + (heatQ / 160) * plotW;
        const curY = oy - (teaTemp / 100) * plotH;
        ctx.strokeStyle = '#FACC15';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        if (heatQ <= 40) {
          ctx.lineTo(curX, oy);
        } else {
          ctx.lineTo(meltEndX, oy);
          ctx.lineTo(curX, curY);
        }
        ctx.stroke();

        ctx.fillStyle = '#E11D48';
        ctx.beginPath();
        ctx.arc(curX, curY, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FEF08A';
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('HAL DEĞİŞİMİ & ISINMA GRAFİĞİ (Hedef Çay: 78–88°C)', px + 14, py + 18);
        ctx.fillStyle = '#38BDF8';
        ctx.fillText('Q=mL (0°C sabit!)', ox + 4, oy - 8);
      } else {
        // Step 3: +4°C Lake Anomaly
        const freezing = airTemp <= 0;
        ctx.fillStyle = freezing ? '#BAE6FD' : '#E0F2FE';
        ctx.fillRect(0, 0, w, 72);

        // Lake Water Layers
        ctx.fillStyle = '#0284C7';
        ctx.fillRect(0, 72, w, 170);

        // Ice crust on TOP when air <= 0!
        if (freezing) {
          const iceThick = Math.min(34, Math.abs(airTemp) * 2.8);
          ctx.fillStyle = '#F0F9FF';
          ctx.fillRect(0, 72, w, iceThick);
          ctx.strokeStyle = '#18181B';
          ctx.lineWidth = 3;
          ctx.strokeRect(0, 72, w, iceThick);
          ctx.fillStyle = '#0369A1';
          ctx.font = 'bold 12px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('❄️ BUZ TABAKASI (ÜSTTE — d_buz = 0.92 < d_su)', w / 2, 72 + iceThick / 2 + 4);
        }

        // Bottom +4°C warm dense zone
        ctx.fillStyle = '#1E3A8A';
        ctx.fillRect(0, 178, w, 64);

        // Happy Fish swimming at the bottom (+4°C)!
        const fishX = ((t * 55) % (w - 100)) + 50;
        const fishY = 205 + Math.sin(t * 2.5) * 6;
        ctx.fillStyle = '#FACC15';
        ctx.strokeStyle = '#18181B';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(fishX, fishY, 22, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(fishX - 20, fishY);
        ctx.lineTo(fishX - 34, fishY - 10);
        ctx.lineTo(fishX - 34, fishY + 10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Layer temperature labels
        ctx.textAlign = 'left';
        ctx.fillStyle = '#18181B';
        ctx.font = 'bold 14px monospace';
        ctx.fillText(`Hava Sıcaklığı: ${airTemp}°C`, 20, 32);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(freezing ? 'Buzun hemen altı: 0°C' : `Üst Su: ${Math.max(4, airTemp)}°C`, 20, 134);
        ctx.fillStyle = '#FEF08A';
        ctx.fillText('Gölün Dibi (EN YOĞUN SU): +4°C — Balıklar Güvende! 🐟', 20, 232);
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [step, stripTemp, step1Solved, heatQ, teaTemp, iceFraction, airTemp]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
        <span className={`tag ${step === 1 ? 'tag-gold' : step1Solved ? 'tag-emerald' : ''}`}>
          1. Bimetal Kapı Kilidi {step1Solved ? '✓' : ''}
        </span>
        <span className={`tag ${step === 2 ? 'tag-gold' : step2Solved ? 'tag-emerald' : ''}`}>
          2. Çay &amp; Hâl Değişimi {step2Solved ? '✓' : ''}
        </span>
        <span className={`tag ${step === 3 ? 'tag-gold' : step3Solved ? 'tag-emerald' : ''}`}>
          3. +4°C Göl Mucizesi {step3Solved ? '✓' : ''}
        </span>
      </div>

      <div className="canvas-frame" style={{ marginBottom: '0.9rem' }}>
        <canvas ref={canvasRef} width={760} height={240} />
      </div>

      {step === 1 && (
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem' }}>
            🔥 Bimetal Şerit Sıcaklığı: <span className="font-mono">{stripTemp}°C</span> (Hedef: 85–105°C arası ısıtıp kilit pimine değdir!)
          </label>
          <input
            type="range"
            min={-40}
            max={120}
            value={stripTemp}
            onChange={(e) => setStripTemp(Number(e.target.value))}
            className="physics-slider"
          />
          <div style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'flex-end' }}>
            <button
              id="ep05-step1-next"
              className="btn btn-emerald"
              disabled={!step1Solved}
              onClick={() => {
                audioEngine.playSfx('correct');
                setStep(2);
              }}
            >
              <CheckCircle2 size={18} /> Kapı Açıldı — 2. Deneye Geç →
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem' }}>
            ☕ Verilen Isı Enerjisi (Q): <span className="font-mono">{heatQ} kJ</span> → Çay Sıcaklığı: <span className="font-mono">{teaTemp}°C</span>
          </label>
          <input
            type="range"
            min={0}
            max={160}
            value={heatQ}
            onChange={(e) => setHeatQ(Number(e.target.value))}
            className="physics-slider"
          />
          <div style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span className="tag tag-cobalt">Önce 0–40 kJ’de buz erirken T’nin 0°C SABİT kaldığını gör, sonra 78–88°C yap!</span>
            <button
              id="ep05-step2-next"
              className="btn btn-emerald"
              disabled={!step2Solved}
              onClick={() => {
                audioEngine.playSfx('correct');
                setStep(3);
              }}
            >
              <CheckCircle2 size={18} /> Tavşankanı! 3. Deneye Geç →
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem' }}>
            ❄️ Dış Hava Sıcaklığı: <span className="font-mono">{airTemp}°C</span> (Hava −5°C altına inince gölün nasıl üstten donduğunu izle!)
          </label>
          <input
            type="range"
            min={-12}
            max={10}
            value={airTemp}
            onChange={(e) => setAirTemp(Number(e.target.value))}
            className="physics-slider"
          />
          <div style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'flex-end' }}>
            <button
              id="minigame-complete-btn"
              className="btn btn-emerald"
              disabled={!step3Solved}
              onClick={() => {
                audioEngine.playSfx('fanfare');
                onComplete(95);
              }}
            >
              <ShieldCheck size={18} /> Balıklar Kurtuldu — Tuzak Savunmasına Geç!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
