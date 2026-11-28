import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import type { MinigameProps } from '../Ep01CustomsGame';
import { audioEngine } from '../../engine/audioEngine';

/* ================= EP 08: CANLI DEVRE TAMİRCİSİ (OHM & SERİ/PARALEL) ================= */
export const Ep08CircuitLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [mode, setMode] = useState<'seri' | 'paralel'>('seri');
  const [voltage, setVoltage] = useState(12); // 6..24 V
  const r1 = 6;
  const r2 = 3;
  const rEq = mode === 'seri' ? r1 + r2 : (r1 * r2) / (r1 + r2); // 9 Ω vs 2 Ω
  const current = Number((voltage / rEq).toFixed(2));
  const solved = mode === 'paralel' && Math.abs(current - 6) < 0.05;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rafId = 0;
    let offset = 0;

    const draw = () => {
      offset += Math.min(5, current * 0.45);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, w, h);

      // Wires
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 6;
      ctx.strokeRect(90, 70, w - 180, h - 116);
      if (mode === 'paralel') {
        ctx.beginPath();
        ctx.moveTo(220, 70);
        ctx.lineTo(220, 134);
        ctx.lineTo(w - 220, 134);
        ctx.lineTo(w - 220, 70);
        ctx.stroke();
      }

      // Animated Electron Flow Dots
      ctx.fillStyle = '#FACC15';
      for (let i = 0; i < 16; i++) {
        const pos = ((i * 55 + offset * 4) % (w - 180));
        ctx.beginPath();
        ctx.arc(90 + pos, 70, 4.5, 0, Math.PI * 2);
        ctx.arc(w - 90 - pos, h - 46, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Battery on left
      ctx.fillStyle = '#E11D48';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.fillRect(52, h / 2 - 22, 76, 60);
      ctx.strokeRect(52, h / 2 - 22, 76, 60);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 16px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${voltage} V`, 90, h / 2 + 14);

      // Bulbs / Resistors glowing with power
      const glow = Math.min(1, current / 7);
      const drawBulb = (x: number, y: number, label: string) => {
        ctx.beginPath();
        ctx.arc(x, y, 25, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 204, 21, ${(0.2 + glow * 0.8).toFixed(2)})`;
        ctx.fill();
        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = '#18181B';
        ctx.font = 'bold 12px monospace';
        ctx.fillText(label, x, y + 4);
      };

      if (mode === 'seri') {
        drawBulb(w * 0.38, 70, 'R₁=6Ω');
        drawBulb(w * 0.65, 70, 'R₂=3Ω');
      } else {
        drawBulb(w * 0.5, 70, 'R₁=6Ω');
        drawBulb(w * 0.5, 134, 'R₂=3Ω');
      }

      // Ammeter HUD
      ctx.textAlign = 'left';
      ctx.fillStyle = '#FEF08A';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(`Bağlantı: ${mode.toUpperCase()}  |  R_eş = ${rEq} Ω  |  Akım I = V/R_eş = ${current} A`, 24, 26);
      ctx.fillStyle = solved ? '#34D399' : '#38BDF8';
      ctx.fillText(solved ? '✓ HEDEF TUTTU: PARALEL + 6.0 A!' : 'Hedef: PARALEL bağla ve ana kol akımını tam 6.0 A yap!', 24, h - 14);

      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [mode, voltage, rEq, current, solved]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div className="canvas-frame" style={{ marginBottom: '0.9rem' }}>
        <canvas ref={canvasRef} width={760} height={230} />
      </div>
      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.85rem', alignItems: 'center' }}>
        <button
          id="ep08-mode-seri"
          className={`btn btn-sm ${mode === 'seri' ? 'btn-crimson' : ''}`}
          onClick={() => {
            audioEngine.playSfx('click');
            setMode('seri');
          }}
        >
          Seri Bağla (R_eş = 9 Ω)
        </button>
        <button
          id="ep08-mode-paralel"
          className={`btn btn-sm ${mode === 'paralel' ? 'btn-emerald' : ''}`}
          onClick={() => {
            audioEngine.playSfx('confirm');
            setMode('paralel');
          }}
        >
          Paralel Bağla (R_eş = 2 Ω)
        </button>
      </div>
      <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem' }}>
        🔋 Üreteç Gerilimi (V): <span className="font-mono">{voltage} V</span>
      </label>
      <input
        type="range"
        min={6}
        max={24}
        step={2}
        value={voltage}
        onChange={(e) => setVoltage(Number(e.target.value))}
        className="physics-slider"
      />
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
          <ShieldCheck size={18} /> Şehir Işıkları Yandı — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 09: ELEKTROMIKNATIS VİNCİ & PUSULA ================= */
export const Ep09MagnetLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [turns, setTurns] = useState(20);
  const [amps, setAmps] = useState(1);
  const [compassPick, setCompassPick] = useState<'N' | 'S' | null>(null);
  const pullForce = turns * amps; // need >= 100 N
  const lifted = pullForce >= 100;
  const solved = lifted && compassPick === 'S';

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rafId = 0;
    let crateY = 172;

    const draw = () => {
      const targetY = lifted ? 102 : 172;
      crateY += (targetY - crateY) * 0.08;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = '#E0F2FE';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#64748B';
      ctx.fillRect(0, h - 28, w, 28);

      // Crane Electromagnet Coil
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(220, 0);
      ctx.lineTo(220, 48);
      ctx.stroke();

      ctx.fillStyle = '#EA580C';
      ctx.fillRect(165, 48, 110, 42);
      ctx.strokeRect(165, 48, 110, 42);
      ctx.fillStyle = '#FEF08A';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`N=${turns} • I=${amps}A`, 220, 74);

      // Steel Hurda Crate (100 N)
      ctx.fillStyle = '#475569';
      ctx.fillRect(170, crateY, 100, 42);
      ctx.strokeRect(170, crateY, 100, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('HURDA 100 N', 220, crateY + 25);

      // Right side: Earth Magnet Compass Quiz Diagram
      ctx.fillStyle = '#162338';
      ctx.fillRect(430, 24, 300, 175);
      ctx.strokeRect(430, 24, 300, 175);
      ctx.fillStyle = '#FEF08A';
      ctx.font = 'bold 13px monospace';
      ctx.fillText('PUSULA SORUSU', 580, 48);
      ctx.fillStyle = '#E2E8F0';
      ctx.font = '12px sans-serif';
      ctx.fillText('Pusulanın N ucu Coğrafi Kuzeyi gösterir.', 580, 78);
      ctx.fillText('Coğrafi Kuzey yakınında Dünya’nın', 580, 100);
      ctx.fillText('hangi MANYETİK kutbu bulunur?', 580, 122);
      ctx.fillStyle = compassPick === 'S' ? '#34D399' : '#FACC15';
      ctx.font = 'bold 15px monospace';
      ctx.fillText(compassPick === 'S' ? '✓ DOĞRU: MANYETİK GÜNEY (S)!' : 'Aşağıdan N veya S seç!', 580, 166);

      ctx.textAlign = 'left';
      ctx.fillStyle = lifted ? '#059669' : '#E11D48';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(`Çekim Gücü: ${pullForce} N / 100 N`, 20, 26);

      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [turns, amps, lifted, pullForce, compassPick]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div className="canvas-frame" style={{ marginBottom: '0.9rem' }}>
        <canvas ref={canvasRef} width={760} height={225} />
      </div>
      <div className="grid-2" style={{ marginBottom: '0.85rem' }}>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>
            🌀 Sarım Sayısı (N): <span className="font-mono">{turns}</span>
          </label>
          <input type="range" min={10} max={50} step={5} value={turns} onChange={(e) => setTurns(Number(e.target.value))} className="physics-slider" />
        </div>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>
            ⚡ Akım (I): <span className="font-mono">{amps} A</span>
          </label>
          <input type="range" min={1} max={5} step={1} value={amps} onChange={(e) => setAmps(Number(e.target.value))} className="physics-slider" />
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <strong style={{ fontSize: '0.9rem' }}>Coğrafi Kuzey ≈ Manyetik:</strong>
          <button
            className={`btn btn-sm ${compassPick === 'N' ? 'btn-crimson' : ''}`}
            onClick={() => {
              audioEngine.playSfx('wrong');
              setCompassPick('N');
            }}
          >
            Kuzey (N)
          </button>
          <button
            id="ep09-compass-s"
            className={`btn btn-sm ${compassPick === 'S' ? 'btn-emerald' : 'btn-primary'}`}
            onClick={() => {
              audioEngine.playSfx('correct');
              setCompassPick('S');
            }}
          >
            Güney (S)
          </button>
        </div>
        <button
          id="minigame-complete-btn"
          className="btn btn-emerald"
          disabled={!solved}
          onClick={() => {
            audioEngine.playSfx('fanfare');
            onComplete(95);
          }}
        >
          <ShieldCheck size={18} /> Yol Açıldı &amp; Pusula Tamam!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 10: PASCAL PRESİ & BERNOULLİ RÜZGAR TÜNELİ ================= */
export const Ep10PressureLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [f1, setF1] = useState(100); // Small piston S1 = 1, Big piston S2 = 20 => F2 = 20 * f1 (Need >= 12000 N -> f1 >= 600!)
  const [windSpeed, setWindSpeed] = useState(140); // km/h (Need <= 50 km/h to settle Bernoulli roof!)
  const f2 = f1 * 20;
  const busLifted = f2 >= 12000;
  const roofSafe = windSpeed <= 50;
  const solved = busLifted && roofSafe;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rafId = 0;
    let t = 0;

    const draw = () => {
      t += 0.06;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Left Half: Pascal Hydraulic Press
      ctx.fillStyle = '#E0F2FE';
      ctx.fillRect(0, 0, w / 2, h);
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(45, 130, 50, 75);
      ctx.fillRect(45, 175, 250, 30);
      ctx.fillRect(165, busLifted ? 95 : 130, 130, busLifted ? 110 : 75);
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 3;
      ctx.strokeRect(45, 175, 250, 30);

      // Bus on big piston
      const busY = busLifted ? 50 : 85;
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(172, busY, 116, 44);
      ctx.strokeRect(172, busY, 116, 44);
      ctx.fillStyle = '#18181B';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('SERVİS 12.000 N', 230, busY + 26);
      ctx.fillText(`F₂ = ${f2} N`, 230, 224);
      ctx.fillText(`F₁=${f1}N (S₁=1)`, 75, 120);

      // Right Half: Bernoulli Roof Tunnel
      ctx.fillStyle = '#FEF9C3';
      ctx.fillRect(w / 2, 0, w / 2, h);
      ctx.strokeStyle = '#18181B';
      ctx.beginPath();
      ctx.moveTo(w / 2, 0);
      ctx.lineTo(w / 2, h);
      ctx.stroke();

      // Wind streaks
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        const sx = w / 2 + ((t * windSpeed * 0.5 + i * 95) % (w / 2 - 40));
        const sy = 24 + i * 16;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 38, sy);
        ctx.stroke();
      }

      // House & Floating Roof
      const lift = roofSafe ? 0 : Math.min(58, (windSpeed - 50) * 0.65) + Math.sin(t * 2) * 3;
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(470, 140, 190, 75);
      ctx.strokeRect(470, 140, 190, 75);
      ctx.fillStyle = '#E11D48';
      ctx.beginPath();
      ctx.moveTo(455, 140 - lift);
      ctx.lineTo(565, 92 - lift);
      ctx.lineTo(675, 140 - lift);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#18181B';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(`Rüzgâr: ${windSpeed} km/s (Üst P ${roofSafe ? 'NORMAL' : 'ÇOK DÜŞÜK!'})`, 565, 228);

      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [f1, f2, busLifted, windSpeed, roofSafe]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div className="canvas-frame" style={{ marginBottom: '0.9rem' }}>
        <canvas ref={canvasRef} width={760} height={240} />
      </div>
      <div className="grid-2" style={{ marginBottom: '0.85rem' }}>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>
            🔧 Pascal Küçük Piston F₁ (S₂/S₁ = 20): <span className="font-mono">{f1} N → F₂ = {f2} N</span>
          </label>
          <input type="range" min={100} max={800} step={50} value={f1} onChange={(e) => setF1(Number(e.target.value))} className="physics-slider" />
        </div>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>
            🌪️ Bernoulli Rüzgâr Hızı: <span className="font-mono">{windSpeed} km/s</span> (≤ 50 yap!)
          </label>
          <input type="range" min={20} max={150} step={10} value={windSpeed} onChange={(e) => setWindSpeed(Number(e.target.value))} className="physics-slider" />
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span className="tag tag-cobalt">
          Pascal {busLifted ? '✓' : '…'} | Bernoulli Çatı {roofSafe ? '✓' : '…'}
        </span>
        <button
          id="minigame-complete-btn"
          className="btn btn-emerald"
          disabled={!solved}
          onClick={() => {
            audioEngine.playSfx('fanfare');
            onComplete(95);
          }}
        >
          <ShieldCheck size={18} /> Otobüs Kalktı &amp; Çatı İndi!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 11: DENİZALTI BALAST & TAŞIRMA KABI ================= */
export const Ep11BuoyancyLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [ballast, setBallast] = useState(50); // d_sub = 0.60 + ballast * 0.008 (Water d = 1.00 => ballast = 50 -> 1.00!)
  const [step, setStep] = useState<1 | 2>(1);
  const [droppedItem, setDroppedItem] = useState<'none' | 'wood' | 'stone'>('none');
  const dSub = Number((0.6 + ballast * 0.008).toFixed(2));
  const suspended = Math.abs(dSub - 1.0) <= 0.04;

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
        <span className={`tag ${step === 1 ? 'tag-gold' : 'tag-emerald'}`}>1. Denizaltı Askıda Geçiş {step === 2 ? '✓' : ''}</span>
        <span className={`tag ${step === 2 ? 'tag-gold' : ''}`}>2. Taşırma Kabı Ağırlaşma Testi</span>
      </div>

      {step === 1 ? (
        <div>
          <div
            className="comic-panel"
            style={{
              height: 205,
              background: 'linear-gradient(180deg, #7DD3FC 0%, #0284C7 35%, #1E3A8A 100%)',
              position: 'relative',
              overflow: 'hidden',
              marginBottom: '0.85rem',
            }}
          >
            <div style={{ position: 'absolute', top: 10, left: 16, color: '#FFFFFF', fontFamily: 'var(--font-mono)', fontWeight: 800 }}>
              d_su = 1.00 g/cm³ | d_denizaltı = {dSub.toFixed(2)} g/cm³
            </div>
            {/* Safe Middle Corridor */}
            <div
              style={{
                position: 'absolute',
                top: 76,
                left: 0,
                right: 0,
                height: 54,
                borderTop: '2px dashed #FEF08A',
                borderBottom: '2px dashed #FEF08A',
                background: 'rgba(16,185,129,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                paddingRight: '1rem',
                color: '#FEF08A',
                fontFamily: 'var(--font-mono)',
                fontWeight: 800,
                fontSize: '0.8rem',
              }}
            >
              GÜVENLİ ASKIDA KORİDOR (d = 1.00)
            </div>
            {/* Submarine */}
            <div
              style={{
                position: 'absolute',
                left: '28%',
                top: dSub < 0.96 ? 26 : dSub > 1.04 ? 146 : 86,
                transition: 'top 0.35s ease',
                background: '#FACC15',
                border: '3px solid #18181B',
                borderRadius: 999,
                padding: '0.45rem 1.2rem',
                fontWeight: 900,
                fontFamily: 'var(--font-mono)',
              }}
            >
              🚤 DENİZALTI ({dSub < 0.96 ? 'YÜZÜYOR' : dSub > 1.04 ? 'BATIYOR' : 'ASKIDA ✓'})
            </div>
          </div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>
            💧 Balast Suyu Pompası (d = 1.00 g/cm³ yap!): <span className="font-mono">%{ballast}</span>
          </label>
          <input type="range" min={10} max={90} step={5} value={ballast} onChange={(e) => setBallast(Number(e.target.value))} className="physics-slider" />
          <div style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'flex-end' }}>
            <button
              id="ep11-step1-next"
              className="btn btn-emerald"
              disabled={!suspended}
              onClick={() => {
                audioEngine.playSfx('correct');
                setStep(2);
              }}
            >
              <CheckCircle2 size={18} /> 2. Deney: Taşırma Kabı →
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '0.85rem' }}>
          <div className="comic-panel-dark" style={{ padding: '1rem', textAlign: 'center' }}>
            <div className="font-mono" style={{ color: '#FEF08A', fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.4rem' }}>
              AĞZINA KADAR DOLU TAŞIRMA KABI TARTISI (Başlangıç = 100 N)
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, color: droppedItem === 'wood' ? '#34D399' : droppedItem === 'stone' ? '#FCA5A5' : '#FFFFFF' }}>
              {droppedItem === 'none' && '⚖️ Terazi: 100 N (Bir cisim bırak!)'}
              {droppedItem === 'wood' && '🪵 YÜZEN TAHTA (40 N) → 40 N su taştı → Terazi: 100 N (ΔG = 0!)'}
              {droppedItem === 'stone' && '🪨 BATAN TAŞ (40 N, F_k = 20 N) → 20 N su taştı → Terazi: 120 N (ΔG = +20 N!)'}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              id="ep11-drop-wood"
              className="btn btn-primary"
              onClick={() => {
                audioEngine.playSfx('splash');
                setDroppedItem('wood');
              }}
            >
              🪵 Yüzen Tahta Bırak (40 N)
            </button>
            <button
              id="ep11-drop-stone"
              className="btn btn-cobalt"
              onClick={() => {
                audioEngine.playSfx('splash');
                setDroppedItem('stone');
              }}
            >
              🪨 Batan Taş Bırak (40 N)
            </button>
          </div>
          {droppedItem !== 'none' && (
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                id="minigame-complete-btn"
                className="btn btn-emerald"
                onClick={() => {
                  audioEngine.playSfx('fanfare');
                  onComplete(95);
                }}
              >
                <ShieldCheck size={18} /> Arşimet Kanıtlandı — Devam Et!
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
