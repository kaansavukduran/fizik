import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Volume2, Flame, Zap } from 'lucide-react';
import type { MinigameProps } from '../Ep01CustomsGame';
import { CharacterSprite } from '../../components/CharacterSprite';
import { audioEngine } from '../../engine/audioEngine';

/* ================= EP 12: DALGA MİKSERİ & GERÇEK Hz SES REZONANSI ================= */
export const Ep12WavesLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [myAmp, setMyAmp] = useState(25); // DJ wave amp = +40 -> cancel with -40!
  const [freqHz, setFreqHz] = useState(300); // real sound tone slider!
  const cancelled = myAmp === -40;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rafId = 0;
    let t = 0;

    const draw = () => {
      t += 0.08;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#162338';
      ctx.fillRect(0, 0, w, h);

      const midY = h / 2;
      const k = 0.02 + ((freqHz - 200) / 600) * 0.025;

      // DJ incoming wave (+40)
      ctx.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const y = midY - Math.sin(x * k - t) * 40;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.55)';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Player wave
      ctx.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const y = midY - Math.sin(x * k - t) * myAmp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Resultant Superposition Wave!
      const resAmp = 40 + myAmp;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const y = midY - Math.sin(x * k - t) * resAmp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = cancelled ? '#34D399' : '#FACC15';
      ctx.lineWidth = 5;
      ctx.stroke();

      ctx.fillStyle = '#FEF08A';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(`DJ Dalgası: +40  |  Senin Dalgan: ${myAmp}  |  Bileşke Genlik: ${resAmp}`, 18, 26);
      ctx.fillStyle = cancelled ? '#34D399' : '#FCA5A5';
      ctx.fillText(
        cancelled ? '✓ TAM SÖNÜMLEYİCİ GİRİŞİM! Camlar kurtuldu!' : 'Sönümlemek için genliği tam −40 yap!',
        18,
        h - 16
      );

      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [myAmp, freqHz, cancelled]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div className="canvas-frame" style={{ marginBottom: '0.9rem' }}>
        <canvas ref={canvasRef} width={760} height={220} />
      </div>
      <div className="grid-2" style={{ marginBottom: '0.85rem' }}>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>
            🌊 Karşı Dalga Genliği (Sönümlemek için −40): <span className="font-mono">{myAmp}</span>
          </label>
          <input type="range" min={-50} max={50} step={5} value={myAmp} onChange={(e) => setMyAmp(Number(e.target.value))} className="physics-slider" />
        </div>
        <div>
          <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.3rem' }}>
            🔊 Ses Yüksekliği (Frekans f): <span className="font-mono">{freqHz} Hz</span> (λ = v/f)
          </label>
          <input type="range" min={200} max={800} step={50} value={freqHz} onChange={(e) => setFreqHz(Number(e.target.value))} className="physics-slider" />
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
        <button className="btn btn-cobalt btn-sm" onClick={() => audioEngine.playHz(freqHz, 0.35)}>
          <Volume2 size={16} /> Gerçek {freqHz} Hz Tonunu Dinle!
        </button>
        <button
          id="minigame-complete-btn"
          className="btn btn-emerald"
          disabled={!cancelled}
          onClick={() => {
            audioEngine.playSfx('fanfare');
            onComplete(95);
          }}
        >
          <ShieldCheck size={18} /> DJ Desibel Susturuldu — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 13: AYNA LAZER BULMACASI ================= */
export const Ep13OpticsMirrors: React.FC<MinigameProps> = ({ onComplete }) => {
  const [mirrorAngle, setMirrorAngle] = useState(25); // 15..65 deg — 45° reflects vertical laser horizontally into concave mirror -> Focus F!
  const hit = Math.abs(mirrorAngle - 45) <= 2;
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

    // Principal axis
    const axisY = 125;
    ctx.strokeStyle = 'rgba(148,163,184,0.35)';
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(40, axisY);
    ctx.lineTo(w - 40, axisY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Concave Mirror on Right
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(640, 42);
    ctx.quadraticCurveTo(680, axisY, 640, 208);
    ctx.stroke();

    // Focus F where real Kont hides!
    const fx = 520;
    ctx.fillStyle = hit ? '#10B981' : '#E11D48';
    ctx.beginPath();
    ctx.arc(fx, axisY, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('F (KONT)', fx, axisY - 22);

    // Laser emitter top-left pointing down to plane mirror at (140, 72)
    const mx = 140;
    const my = 72;
    ctx.fillStyle = '#FACC15';
    ctx.fillRect(mx - 14, 6, 28, 18);

    // Plane mirror rotated by mirrorAngle
    const rad = (mirrorAngle * Math.PI) / 180;
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(mx - Math.cos(rad) * 34, my - Math.sin(rad) * 34);
    ctx.lineTo(mx + Math.cos(rad) * 34, my + Math.sin(rad) * 34);
    ctx.stroke();

    // Incident Laser Ray (straight down)
    ctx.strokeStyle = '#F43F5E';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(mx, 24);
    ctx.lineTo(mx, my);
    ctx.stroke();

    // Reflected ray from plane mirror (45° mirror -> 0° horizontal right!)
    const reflRad = ((90 - 2 * mirrorAngle) * Math.PI) / 180;
    const targetX = 652;
    const endY = my + Math.tan(reflRad) * (targetX - mx);
    ctx.strokeStyle = hit ? '#34D399' : '#FACC15';
    ctx.beginPath();
    ctx.moveTo(mx, my);
    ctx.lineTo(targetX, endY);
    if (hit) {
      // Parallel ray reflects straight through Focus F!
      ctx.lineTo(fx, axisY);
    }
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#FEF08A';
    ctx.font = 'bold 13px monospace';
    ctx.fillText(`Düzlem Ayna Açısı: ${mirrorAngle}°  |  ${hit ? '✓ PARALEL GELEN → ODAKTAN (F) GEÇTİ!' : 'Lazeri paralel yansıtmak için 45° yakala!'}`, 20, h - 14);
  }, [mirrorAngle, hit]);

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7' }}>
      <div className="canvas-frame" style={{ marginBottom: '0.9rem' }}>
        <canvas ref={canvasRef} width={760} height={235} />
      </div>
      <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.35rem' }}>
        🪞 Düzlem Ayna Açısı (θ): <span className="font-mono">{mirrorAngle}°</span>
      </label>
      <input type="range" min={15} max={65} step={1} value={mirrorAngle} onChange={(e) => setMirrorAngle(Number(e.target.value))} className="physics-slider" />
      <div style={{ marginTop: '0.9rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button
          id="minigame-complete-btn"
          className="btn btn-emerald"
          disabled={!hit}
          onClick={() => {
            audioEngine.playSfx('fanfare');
            onComplete(95);
          }}
        >
          <ShieldCheck size={18} /> Gerçek Kont Vuruldu — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 14: FİBER OPTİK TAM YANSIMA, GÖZLÜKÇÜ & RGB ================= */
export const Ep14OpticsLenses: React.FC<MinigameProps> = ({ onComplete }) => {
  const [angle, setAngle] = useState(28); // Critical angle = 42° -> need >= 45° for Total Internal Reflection!
  const [miyopLens, setMiyopLens] = useState<'none' | 'ince' | 'kalin'>('none');
  const [rgbR, setRgbR] = useState(false);
  const [rgbG, setRgbG] = useState(false);
  const [rgbB, setRgbB] = useState(true);

  const fiberOk = angle >= 45;
  const lensOk = miyopLens === 'kalin';
  const colorOk = rgbR && rgbG && !rgbB; // Yellow = Red + Green!
  const allOk = fiberOk && lensOk && colorOk;

  const mixHex =
    rgbR && rgbG && rgbB ? '#FFFFFF'
      : rgbR && rgbG ? '#FACC15'
        : rgbR && rgbB ? '#EC4899'
          : rgbG && rgbB ? '#06B6D4'
            : rgbR ? '#E11D48'
              : rgbG ? '#10B981'
                : rgbB ? '#2563EB'
                  : '#18181B';

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7', display: 'grid', gap: '1rem' }}>
      {/* 1. Fiber Optic TIR */}
      <div className="comic-panel-dark" style={{ padding: '0.9rem 1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.4rem' }}>
          <strong style={{ color: '#FEF08A' }}>1. Fiber Optik Tam Yansıma (Sınır Açısı θ_sınır = 42°)</strong>
          <span className={`tag ${fiberOk ? 'tag-emerald' : 'tag-crimson'}`}>
            {fiberOk ? '✓ TAM YANSIMA AKTİF!' : '✗ Işık dışarı kaçıyor!'}
          </span>
        </div>
        <label className="font-mono" style={{ fontSize: '0.88rem', color: '#E2E8F0' }}>
          Gelme Açısı: {angle}° (Tam yansıma için &gt; 42° yap!)
        </label>
        <input type="range" min={20} max={70} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="physics-slider" style={{ marginTop: '0.4rem' }} />
      </div>

      {/* 2. Eye Lens & 3. RGB Mixer */}
      <div className="grid-2">
        <div className="comic-panel" style={{ padding: '0.9rem', background: '#FEF9C3' }}>
          <strong>2. Miyop Öğrenciye Gözlük Tak (MY-KK!):</strong>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.6rem', flexWrap: 'wrap' }}>
            <button
              className={`btn btn-sm ${miyopLens === 'ince' ? 'btn-crimson' : ''}`}
              onClick={() => {
                audioEngine.playSfx('wrong');
                setMiyopLens('ince');
              }}
            >
              İnce Kenarlı
            </button>
            <button
              id="ep14-lens-kalin"
              className={`btn btn-sm ${miyopLens === 'kalin' ? 'btn-emerald' : 'btn-primary'}`}
              onClick={() => {
                audioEngine.playSfx('correct');
                setMiyopLens('kalin');
              }}
            >
              Kalın Kenarlı {lensOk ? '✓' : ''}
            </button>
          </div>
        </div>

        <div className="comic-panel" style={{ padding: '0.9rem', background: '#FFFFFF' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <strong>3. RGB Kilit: SARI Işık Yak!</strong>
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: mixHex,
                border: '2.5px solid #18181B',
                display: 'inline-block',
              }}
            />
          </div>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <button id="ep14-rgb-r" className={`btn btn-sm ${rgbR ? 'btn-crimson' : ''}`} onClick={() => setRgbR((v) => !v)}>Kırmızı</button>
            <button id="ep14-rgb-g" className={`btn btn-sm ${rgbG ? 'btn-emerald' : ''}`} onClick={() => setRgbG((v) => !v)}>Yeşil</button>
            <button id="ep14-rgb-b" className={`btn btn-sm ${rgbB ? 'btn-cobalt' : ''}`} onClick={() => setRgbB((v) => !v)}>Mavi</button>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          id="minigame-complete-btn"
          className="btn btn-emerald"
          disabled={!allOk}
          onClick={() => {
            audioEngine.playSfx('fanfare');
            onComplete(100);
          }}
        >
          <ShieldCheck size={18} /> 3 Optik Kilit Açıldı — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 15: TYT FİNAL BOSS (KONT KIRILIM 3'LÜ KALE) ================= */
export const Ep15TytBoss: React.FC<MinigameProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<1 | 2 | 3>(1);
  const [hp, setHp] = useState(100);
  const [msg, setMsg] = useState('FAZ 1 (Elektrik Kalesi): 12 Ω ve 4 Ω iki direnç PARALEL bağlanırsa eşdeğer direnç R_eş kaç Ω olur?');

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
          <CharacterSprite character="kont" expression={hp <= 33 ? 'hurt' : 'smug'} size={86} />
          <div>
            <span className="tag tag-crimson">TYT BÜYÜK FİNAL BOSS</span>
            <h3 style={{ color: '#FEF08A', marginTop: '0.25rem' }}>Kont Kırılım’ın 3’lü Kalesi</h3>
          </div>
        </div>
        <div style={{ minWidth: 210, flex: 1, maxWidth: 300 }}>
          <div className="font-mono" style={{ fontSize: '0.82rem', marginBottom: '0.25rem' }}>KALE HP: %{hp}</div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${hp}%`, background: '#E11D48' }} />
          </div>
        </div>
      </div>

      <div style={{ background: '#223452', border: '2.5px solid #FACC15', borderRadius: 12, padding: '0.9rem', marginBottom: '1rem', fontWeight: 600 }}>
        {msg}
      </div>

      {hp > 0 && phase === 1 && (
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          {[3, 8, 16, 48].map((v) => (
            <button
              key={v}
              id={`ep15-p1-${v}`}
              className="btn btn-primary"
              onClick={() =>
                v === 3
                  ? hitBoss(66, 2, '💥 FAZ 2 (Dalgalar Kalesi): Frekansı 5 Hz, dalga boyu 8 cm olan dalganın yayılma hızı kaç cm/s’dir?')
                  : (audioEngine.playSfx('wrong'), setMsg('❌ Paralel formül: (12 × 4) / (12 + 4) = 48 / 16 = ?'))
              }
            >
              <Zap size={16} /> {v} Ω
            </button>
          ))}
        </div>
      )}

      {hp > 0 && phase === 2 && (
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          {[13, 20, 40, 80].map((v) => (
            <button
              key={v}
              id={`ep15-p2-${v}`}
              className="btn btn-cobalt"
              onClick={() =>
                v === 40
                  ? hitBoss(33, 3, '💥 FAZ 3 (Optik Çekirdek): Eğrilik yarıçapı R = 24 cm olan çukur aynanın odak uzaklığı (f) kaç cm’dir?')
                  : (audioEngine.playSfx('wrong'), setMsg('❌ Formül: v = λ · f = 8 × 5!'))
              }
            >
              <Flame size={16} /> {v} cm/s
            </button>
          ))}
        </div>
      )}

      {hp > 0 && phase === 3 && (
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          {[6, 12, 24, 48].map((v) => (
            <button
              key={v}
              id={`ep15-p3-${v}`}
              className="btn btn-primary"
              onClick={() =>
                v === 12
                  ? hitBoss(0, null, '🏆 KONT KIRILIM’IN TYT KALESİ ÇÖKTÜ! Son darbe için Tuzak & Düelloya geç!')
                  : (audioEngine.playSfx('wrong'), setMsg('❌ Hatırla: f = R / 2 = 24 / 2!'))
              }
            >
              {v} cm
            </button>
          ))}
        </div>
      )}

      {hp === 0 && (
        <div style={{ textAlign: 'center' }}>
          <button id="minigame-complete-btn" className="btn btn-emerald btn-lg" onClick={() => onComplete(150)}>
            <ShieldCheck size={20} /> Kale Yıkıldı — Son TYT Düellosuna Geç!
          </button>
        </div>
      )}
    </div>
  );
};
