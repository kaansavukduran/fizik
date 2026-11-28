import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Volume2 } from 'lucide-react';
import type { MinigameProps } from '../Ep01CustomsGame';
import { audioEngine } from '../../engine/audioEngine';

/* ================= EP 26: ÖLÜM ÇEMBERİ (DÜŞEY ÇEMBERSEL) ================= */
export const Ep26CircularLoopLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [speed, setSpeed] = useState(6); // r = 10m, g = 10 => min top speed v = sqrt(g*r) = 10 m/s!
  const safe = speed >= 10;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rafId = 0;
    let theta = Math.PI / 2;

    const draw = () => {
      theta -= 0.012 * speed;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#090D16';
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2 + 8;
      const rPx = 76;

      // Vertical Loop Track
      ctx.strokeStyle = safe ? '#34D399' : '#F43F5E';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
      ctx.stroke();

      // Rollercoaster Car
      const carX = cx + Math.cos(theta) * rPx;
      const carY = safe ? cy + Math.sin(theta) * rPx : Math.max(cy - 18, cy + Math.sin(theta) * rPx);
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(carX, carY, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FEF08A';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(`Ray Yarıçapı r = 10 m  |  Tepe Hızı v = ${speed} m/s  |  v_min = √(g·r) = 10 m/s`, 20, 24);
      ctx.fillStyle = safe ? '#34D399' : '#FCA5A5';
      ctx.fillText(safe ? '✓ MERKEZCİL YETERLİ — RAYDAN DÜŞMEDEN TAM TUR!' : '✗ Hız yetersiz! Tepeden düşüyor — v ≥ 10 m/s yap!', 20, h - 12);

      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [speed, safe]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div className="canvas-frame" style={{ marginBottom: '0.85rem' }}>
        <canvas ref={canvasRef} width={760} height={225} />
      </div>
      <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem' }}>
        🎢 Tepe Noktası Hızı (v): <span className="font-mono">{speed} m/s</span> (N ≥ 0 için v ≥ √(g·r) = 10 m/s!)
      </label>
      <input type="range" min={4} max={16} step={1} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="physics-slider" />
      <div style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button id="minigame-complete-btn" className="btn btn-emerald" disabled={!safe} onClick={() => onComplete(95)}>
          <ShieldCheck size={18} /> Ölüm Çemberi Geçildi — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 27: BUZ PATENCİSİ UZAY İSTASYONU (L = I·ω) ================= */
export const Ep27AngularMomLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [armSpan, setArmSpan] = useState(20); // 20..100 -> I proportional to armSpan; L = 120 constant => omega = 120 / armSpan!
  const omega = Number((120 / armSpan).toFixed(2));
  const safe = omega <= 2.0; // need armSpan >= 60!
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rafId = 0;
    let ang = 0;

    const draw = () => {
      ang += omega * 0.035;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2 + 6;
      const armLen = 30 + armSpan * 0.9;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      // Solar arms extending out
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(-armLen, 0);
      ctx.lineTo(armLen, 0);
      ctx.stroke();
      // Weighted pods at tips
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(-armLen - 14, -14, 28, 28);
      ctx.fillRect(armLen - 14, -14, 28, 28);
      // Station core
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#FEF08A';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(`L = I·ω = 120 (SABİT)  |  I = ${armSpan} kg·m²  |  ω = ${omega} rad/s`, 20, 24);
      ctx.fillStyle = safe ? '#34D399' : '#FCA5A5';
      ctx.fillText(safe ? '✓ KOLLAR AÇILDI: I ARTTI, ω YAVAŞLADI (GÜVENLİ!)' : '✗ İstasyon çok hızlı dönüyor! Panelleri aç (ω ≤ 2.0 rad/s)!', 20, h - 12);

      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [armSpan, omega, safe]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div className="canvas-frame" style={{ marginBottom: '0.85rem' }}>
        <canvas ref={canvasRef} width={760} height={225} />
      </div>
      <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem' }}>
        🛰️ Güneş Paneli Açıklığı (Eylemsizlik Momenti I): <span className="font-mono">{armSpan} kg·m²</span>
      </label>
      <input type="range" min={20} max={100} step={5} value={armSpan} onChange={(e) => setArmSpan(Number(e.target.value))} className="physics-slider" />
      <div style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button id="minigame-complete-btn" className="btn btn-emerald" disabled={!safe} onClick={() => onComplete(95)}>
          <ShieldCheck size={18} /> İstasyon Dengelendi — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 28: YÖRÜNGE MİMARI (KEPLER 2 & 3) ================= */
export const Ep28KeplerOrbitLab: React.FC<MinigameProps> = ({ onComplete }) => {
  // Kepler 3: R^3 / T^2 = 1. If R = 4 AU => T must be sqrt(64) = 8!
  const [periodT, setPeriodT] = useState(3); // 1..12
  const ratio = Number((64 / (periodT * periodT)).toFixed(2));
  const locked = periodT === 8;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rafId = 0;
    let ang = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2 + 8;
      const a = 220;
      const b = 74;
      const sunX = cx - 95;

      // Orbit
      ctx.strokeStyle = locked ? '#34D399' : '#38BDF8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Sun at focus
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(sunX, cy, 24, 0, Math.PI * 2);
      ctx.fill();

      // Kepler 2 speed: faster near sun (cos(ang) < 0 -> close to left focus!)
      const px = cx + Math.cos(ang) * a;
      const py = cy + Math.sin(ang) * b;
      const dist = Math.hypot(px - sunX, py - cy);
      ang += Math.min(0.09, 8.5 / Math.max(45, dist));

      ctx.fillStyle = '#2563EB';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(px, py, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FEF08A';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(`Kepler 3 (R = 4): R³ / T² = 64 / ${periodT}² = ${ratio} (Hedef = 1.00!)`, 20, 24);
      ctx.fillStyle = locked ? '#34D399' : '#38BDF8';
      ctx.fillText(locked ? '✓ R³/T² = 1 KİLİTLENDİ! Yakınken hızlandığını gör (Kepler 2)!' : 'R = 4 için T periyodunu tam R³/T² = 1 yap!', 20, h - 12);

      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [periodT, ratio, locked]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div className="canvas-frame" style={{ marginBottom: '0.85rem' }}>
        <canvas ref={canvasRef} width={760} height={225} />
      </div>
      <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem' }}>
        🌕 Yörünge Periyodu (T): <span className="font-mono">{periodT}</span> (R = 4 için 4³ = T² ⇒ T = ?)
      </label>
      <input type="range" min={1} max={12} step={1} value={periodT} onChange={(e) => setPeriodT(Number(e.target.value))} className="physics-slider" />
      <div style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button id="minigame-complete-btn" className="btn btn-emerald" disabled={!locked} onClick={() => onComplete(95)}>
          <ShieldCheck size={18} /> Ay Yörüngeye Oturdu — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 29: BHH SARKAÇ SENKRONİZASYONU (TaMeK & ToLGa) ================= */
export const Ep29ShmPendulumLab: React.FC<MinigameProps> = ({ onComplete }) => {
  // Using pi = 3, g = 10:
  // Spring TaMeK: T = 6 * sqrt(m / k). With k = 36, need T = 2.0 s => m = 4 kg!
  // Pendulum ToLGa: T = 6 * sqrt(L / 10). Need T = 3.0 s => sqrt(L/10) = 0.5 => L = 2.5 m!
  const [mass, setMass] = useState(1); // 1..9 kg (k=36)
  const [length, setLength] = useState(1.0); // 0.5..4.0 m (step 0.5)

  const tSpring = Number((6 * Math.sqrt(mass / 36)).toFixed(2));
  const tPend = Number((6 * Math.sqrt(length / 10)).toFixed(2));
  const springOk = Math.abs(tSpring - 2.0) < 0.05;
  const pendOk = Math.abs(tPend - 3.0) < 0.05;

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7', display: 'grid', gap: '1rem' }}>
      <div className="grid-2">
        <div className="comic-panel-dark" style={{ padding: '1rem' }}>
          <strong style={{ color: '#FEF08A' }}>1. Yay Sarkacı — TaMeK (k = 36 N/m, π = 3)</strong>
          <p style={{ fontSize: '0.84rem', color: '#CBD5E1', margin: '0.35rem 0' }}>
            Hedef: T = 2π√(m/k) = <strong>2.00 s</strong> yakala!
          </p>
          <input type="range" min={1} max={9} step={1} value={mass} onChange={(e) => setMass(Number(e.target.value))} className="physics-slider" />
          <div className="font-mono" style={{ marginTop: '0.45rem', color: springOk ? '#34D399' : '#38BDF8', fontWeight: 800 }}>
            m = {mass} kg ⇒ T_yay = {tSpring.toFixed(2)} s {springOk ? '✓ TUTTU!' : ''}
          </div>
        </div>

        <div className="comic-panel-dark" style={{ padding: '1rem' }}>
          <strong style={{ color: '#FEF08A' }}>2. Basit Sarkaç — ToLGa (g = 10, π = 3)</strong>
          <p style={{ fontSize: '0.84rem', color: '#CBD5E1', margin: '0.35rem 0' }}>
            Hedef: T = 2π√(L/g) = <strong>3.00 s</strong> yakala!
          </p>
          <input type="range" min={0.5} max={4.0} step={0.5} value={length} onChange={(e) => setLength(Number(e.target.value))} className="physics-slider" />
          <div className="font-mono" style={{ marginTop: '0.45rem', color: pendOk ? '#34D399' : '#38BDF8', fontWeight: 800 }}>
            L = {length.toFixed(1)} m ⇒ T_sarkaç = {tPend.toFixed(2)} s {pendOk ? '✓ TUTTU!' : ''}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button id="minigame-complete-btn" className="btn btn-emerald" disabled={!(springOk && pendOk)} onClick={() => onComplete(100)}>
          <ShieldCheck size={18} /> Harmonik Zaman Kapısı Açıldı!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 30: YOUNG ÇİFT YARIK & DOPPLER RADARI ================= */
export const Ep30WaveInterferenceLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [lambdaNm, setLambdaNm] = useState(450); // 400..700 nm
  const [slitD, setSlitD] = useState(3); // 1..5
  const [dopplerAnswer, setDopplerAnswer] = useState<'none' | 'approach' | 'recede'>('none');

  const deltaX = Number(((lambdaNm / 100) / slitD * 10).toFixed(1)); // target 24..34 px
  const fringeOk = deltaX >= 24 && deltaX <= 34;
  const dopplerOk = dopplerAnswer === 'approach';

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#090D16';
    ctx.fillRect(0, 0, w, h);

    const color = lambdaNm > 600 ? '#EF4444' : lambdaNm > 520 ? '#22C55E' : '#3B82F6';
    const cx = w / 2;
    for (let k = -8; k <= 8; k++) {
      const x = cx + k * deltaX * 2;
      ctx.fillStyle = color;
      ctx.globalAlpha = Math.max(0.2, 1 - Math.abs(k) * 0.1);
      ctx.fillRect(x - deltaX * 0.5, 32, deltaX, h - 64);
    }
    ctx.globalAlpha = 1;

    // Target sensor markers at ±56px (matches deltaX ~ 28)
    ctx.strokeStyle = fringeOk ? '#34D399' : '#FACC15';
    ctx.lineWidth = 3;
    ctx.strokeRect(cx + 56 - 14, 24, 28, h - 48);
    ctx.strokeRect(cx - 56 - 14, 24, 28, h - 48);

    ctx.fillStyle = '#FEF08A';
    ctx.font = 'bold 13px monospace';
    ctx.fillText(`Δx = (L·λ)/(d·n) = ${deltaX} mm  |  ${fringeOk ? '✓ SAÇAKLAR SENSÖRLERE KİLİTLENDİ!' : 'λ ve d oynatarak Δx = 24–34 mm yap!'}`, 18, 22);
  }, [lambdaNm, slitD, deltaX, fringeOk]);

  const playDopplerSound = () => {
    audioEngine.playHz(440, 0.2);
    window.setTimeout(() => audioEngine.playHz(620, 0.25), 210);
  };

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7', display: 'grid', gap: '0.85rem' }}>
      <div className="canvas-frame">
        <canvas ref={canvasRef} width={760} height={190} />
      </div>
      <div className="grid-2">
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>🌈 Dalga Boyu (λ): <span className="font-mono">{lambdaNm} nm</span></label>
          <input type="range" min={400} max={700} step={25} value={lambdaNm} onChange={(e) => setLambdaNm(Number(e.target.value))} className="physics-slider" />
        </div>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>📏 Yarık Aralığı (d): <span className="font-mono">{slitD} mm</span></label>
          <input type="range" min={1} max={5} step={1} value={slitD} onChange={(e) => setSlitD(Number(e.target.value))} className="physics-slider" />
        </div>
      </div>

      <div className="comic-panel-dark" style={{ padding: '0.8rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button className="btn btn-sm btn-cobalt" onClick={playDopplerSound}>
            <Volume2 size={15} /> Doppler Sinyalini Dinle (Tizleşiyor!)
          </button>
          <span style={{ fontSize: '0.88rem', color: '#FEF08A', fontWeight: 700 }}>Kaynak ne yapıyor?</span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            id="ep30-doppler-approach"
            className={`btn btn-sm ${dopplerOk ? 'btn-emerald' : 'btn-primary'}`}
            onClick={() => {
              audioEngine.playSfx('correct');
              setDopplerAnswer('approach');
            }}
          >
            Yaklaşıyor (f ↑) {dopplerOk ? '✓' : ''}
          </button>
          <button
            className={`btn btn-sm ${dopplerAnswer === 'recede' ? 'btn-crimson' : ''}`}
            onClick={() => {
              audioEngine.playSfx('wrong');
              setDopplerAnswer('recede');
            }}
          >
            Uzaklaşıyor (f ↓)
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button id="minigame-complete-btn" className="btn btn-emerald" disabled={!(fringeOk && dopplerOk)} onClick={() => onComplete(100)}>
          <ShieldCheck size={18} /> Young &amp; Doppler Kilitlendi — Devam Et!
        </button>
      </div>
    </div>
  );
};
