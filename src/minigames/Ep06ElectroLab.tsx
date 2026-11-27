import React, { useEffect, useRef, useState } from 'react';
import { Zap, ShieldCheck, CheckCircle2 } from 'lucide-react';
import type { MinigameProps } from './Ep01CustomsGame';
import { audioEngine } from '../engine/audioEngine';

export const Ep06ElectroLab: React.FC<MinigameProps> = ({ onComplete, onUnlockEasterEgg }) => {
  const [step, setStep] = useState<1 | 2>(1);

  // Step 1: Rub Rod + Electroscope (Goal: Charge electroscope to NEGATIVE with leaf angle >= 36°)
  const [rodType, setRodType] = useState<'ebonit' | 'cam'>('ebonit');
  const [rubCount, setRubCount] = useState(0);
  const [electroCharge, setElectroCharge] = useState(0); // negative = -, positive = +
  const step1Solved = electroCharge <= -4;

  // Step 2: Faraday Cage Lightning Storm (Move Efe into conducting cage center: x = 490..610)
  const [efeX, setEfeX] = useState(140);
  const [lightningNow, setLightningNow] = useState(false);
  const [survivedStrike, setSurvivedStrike] = useState(false);
  const inCage = efeX >= 455 && efeX <= 605;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleRub = () => {
    const next = rubCount + 1;
    setRubCount(next);
    audioEngine.playSfx('zap');
    if (next >= 12) {
      onUnlockEasterEgg('super_static');
    }
  };

  const handleTouchElectroscope = () => {
    if (rubCount === 0) {
      audioEngine.playSfx('wrong');
      return;
    }
    const delta = rodType === 'ebonit' ? -Math.min(6, rubCount) : Math.min(6, rubCount);
    setElectroCharge((prev) => Math.max(-6, Math.min(6, prev + delta)));
    audioEngine.playSfx('shield');
    setRubCount(0);
  };

  const handleTriggerLightning = () => {
    setLightningNow(true);
    audioEngine.playSfx('zap');
    if (inCage) {
      setSurvivedStrike(true);
      window.setTimeout(() => audioEngine.playSfx('correct'), 220);
    } else {
      audioEngine.playSfx('wrong');
    }
    window.setTimeout(() => setLightningNow(false), 900);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (step === 1) {
        ctx.fillStyle = '#FEF9C3';
        ctx.fillRect(0, 0, w, h);

        // Left: Charged Rod
        const rx = 90;
        const ry = 105;
        ctx.fillStyle = rodType === 'ebonit' ? '#27272A' : '#38BDF8';
        ctx.strokeStyle = '#18181B';
        ctx.lineWidth = 3;
        ctx.fillRect(rx, ry, 180, 26);
        ctx.strokeRect(rx, ry, 180, 26);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'center';
        const rodSign = rodType === 'ebonit' ? '−' : '+';
        ctx.fillText(
          `${rodType === 'ebonit' ? 'EBONİT (−)' : 'CAM (+)'} • Yük: ${rubCount > 0 ? rodSign.repeat(Math.min(5, rubCount)) : 'Nötr'}`,
          rx + 90,
          ry + 17
        );

        if (rubCount >= 12) {
          ctx.fillStyle = '#E11D48';
          ctx.font = 'bold 14px monospace';
          ctx.fillText('⚡ SÜPER STATİK MODU AÇILDI! ⚡', rx + 90, ry - 18);
        }

        // Right: Gold-leaf Electroscope
        const ex = 530;
        const ey = 42;
        // Metal knob (topuz)
        ctx.fillStyle = '#94A3B8';
        ctx.beginPath();
        ctx.arc(ex, ey, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Glass jar
        ctx.fillStyle = 'rgba(224, 242, 254, 0.7)';
        ctx.fillRect(ex - 66, ey + 28, 132, 122);
        ctx.strokeRect(ex - 66, ey + 28, 132, 122);

        // Metal stem
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(ex, ey + 20);
        ctx.lineTo(ex, ey + 86);
        ctx.stroke();

        // Gold leaves opening angle proportional to |electroCharge|
        const angleRad = (Math.abs(electroCharge) / 6) * 0.85 + 0.05;
        const leafLen = 48;
        ctx.strokeStyle = '#EAB308';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(ex, ey + 84);
        ctx.lineTo(ex - Math.sin(angleRad) * leafLen, ey + 84 + Math.cos(angleRad) * leafLen);
        ctx.moveTo(ex, ey + 84);
        ctx.lineTo(ex + Math.sin(angleRad) * leafLen, ey + 84 + Math.cos(angleRad) * leafLen);
        ctx.stroke();

        // Charge labels
        const signStr = electroCharge === 0 ? 'NÖTR (0)' : electroCharge < 0 ? `NEGATİF (${electroCharge}q)` : `POZİTİF (+${electroCharge}q)`;
        ctx.fillStyle = '#18181B';
        ctx.font = 'bold 13px monospace';
        ctx.fillText(`Elektroskop: ${signStr}`, ex, ey + 174);
      } else {
        // Step 2: Faraday Cage Storm
        ctx.fillStyle = lightningNow ? '#334155' : '#1E293B';
        ctx.fillRect(0, 0, w, h);

        // Storm cloud
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.ellipse(w / 2, 26, 260, 24, 0, 0, Math.PI * 2);
        ctx.fill();

        // Ground
        ctx.fillStyle = '#64748B';
        ctx.fillRect(0, h - 36, w, 36);

        // Conducting Faraday Cage on right (x = 435..625)
        const cageX = 435;
        const cageW = 190;
        const cageY = 74;
        const cageH = h - 110;
        ctx.strokeStyle = '#FACC15';
        ctx.lineWidth = 5;
        ctx.strokeRect(cageX, cageY, cageW, cageH);
        for (let bx = cageX + 24; bx < cageX + cageW; bx += 24) {
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(bx, cageY);
          ctx.lineTo(bx, cageY + cageH);
          ctx.stroke();
        }
        ctx.fillStyle = '#FEF08A';
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('FARADAY KAFESİ (E_iç = 0)', cageX + cageW / 2, cageY - 10);

        // Draw Efe
        ctx.fillStyle = '#2563EB';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.5;
        ctx.fillRect(efeX - 16, h - 86, 32, 48);
        ctx.strokeRect(efeX - 16, h - 86, 32, 48);
        ctx.fillStyle = '#FDE1C3';
        ctx.beginPath();
        ctx.arc(efeX, h - 102, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Lightning Bolt!
        if (lightningNow) {
          ctx.strokeStyle = '#FACC15';
          ctx.lineWidth = 5;
          ctx.beginPath();
          if (inCage) {
            // Lightning hits exterior of cage and flows around outer edges to ground!
            ctx.moveTo(cageX + cageW / 2, 42);
            ctx.lineTo(cageX + cageW / 2 - 14, 58);
            ctx.lineTo(cageX + cageW / 2, cageY);
            ctx.stroke();
            ctx.strokeStyle = '#38BDF8';
            ctx.lineWidth = 4;
            ctx.strokeRect(cageX, cageY, cageW, cageH);
            ctx.fillStyle = '#10B981';
            ctx.font = 'bold 16px monospace';
            ctx.fillText('✓ AKIM DIŞ YÜZEYDEN TOPRAĞA AKTI! (E_iç = 0)', w / 2, 62);
          } else {
            ctx.moveTo(efeX, 42);
            ctx.lineTo(efeX - 16, 85);
            ctx.lineTo(efeX + 14, 110);
            ctx.lineTo(efeX, h - 116);
            ctx.stroke();
            ctx.fillStyle = '#E11D48';
            ctx.font = 'bold 16px monospace';
            ctx.fillText('⚡ ZAAAAP! Açık alanda çarpıldın — Kafesin içine gir!', w / 2, 62);
          }
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [step, rodType, rubCount, electroCharge, efeX, lightningNow, inCage]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
        <span className={`tag ${step === 1 ? 'tag-gold' : step1Solved ? 'tag-emerald' : ''}`}>
          1. Elektroskopu Negatif (−4q+) Yükle {step1Solved ? '✓' : ''}
        </span>
        <span className={`tag ${step === 2 ? 'tag-gold' : survivedStrike ? 'tag-emerald' : ''}`}>
          2. Yıldırımda Faraday Kafesi {survivedStrike ? '✓' : ''}
        </span>
      </div>

      <div className="canvas-frame" style={{ marginBottom: '0.9rem' }}>
        <canvas ref={canvasRef} width={760} height={240} />
      </div>

      {step === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              className={`btn btn-sm ${rodType === 'ebonit' ? 'btn-dark' : ''}`}
              onClick={() => {
                setRodType('ebonit');
                setRubCount(0);
              }}
            >
              Ebonit + Yün (−)
            </button>
            <button
              className={`btn btn-sm ${rodType === 'cam' ? 'btn-cobalt' : ''}`}
              onClick={() => {
                setRodType('cam');
                setRubCount(0);
              }}
            >
              Cam + İpek (+)
            </button>
            <button id="ep06-rub-btn" className="btn btn-primary" onClick={handleRub}>
              <Zap size={16} /> Kumaşa Sürt! ({rubCount})
            </button>
            <button id="ep06-touch-btn" className="btn btn-cobalt" onClick={handleTouchElectroscope}>
              Topuza Dokundur →
            </button>
            <button
              className="btn btn-sm"
              onClick={() => {
                setElectroCharge(0);
                audioEngine.playSfx('click');
              }}
            >
              Toprakla (0)
            </button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span className="tag tag-cobalt">Görev: Ebonit çubuğu yüne sürtüp elektroskobu ≤ −4q negatif yükle!</span>
            <button
              id="ep06-step1-next"
              className="btn btn-emerald"
              disabled={!step1Solved}
              onClick={() => {
                audioEngine.playSfx('correct');
                setStep(2);
              }}
            >
              <CheckCircle2 size={18} /> 2. Aşamaya Geç: Faraday Kafesi →
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem' }}>
            🏃 Karakter Konumu: <span className="font-mono">{inCage ? 'FARADAY KAFESİ İÇİNDE (GÜVENLİ!)' : 'AÇIK ALANDA (TEHLİKELİ!)'}</span>
          </label>
          <input
            type="range"
            min={70}
            max={650}
            value={efeX}
            onChange={(e) => setEfeX(Number(e.target.value))}
            className="physics-slider"
          />
          <div style={{ marginTop: '0.9rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button id="ep06-lightning-btn" className="btn btn-crimson" onClick={handleTriggerLightning}>
              <Zap size={18} /> Şimşek Fırtınasını Test Et!
            </button>
            {survivedStrike && (
              <button
                id="minigame-complete-btn"
                className="btn btn-emerald"
                onClick={() => {
                  audioEngine.playSfx('fanfare');
                  onComplete(100);
                }}
              >
                <ShieldCheck size={18} /> Yıldırımdan Kurtuldun — Devam Et!
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
