import React, { useState } from 'react';
import { ShieldCheck, Sparkles, Zap, Flame } from 'lucide-react';
import type { MinigameProps } from '../Ep01CustomsGame';
import { CharacterSprite } from '../../components/CharacterSprite';
import { audioEngine } from '../../engine/audioEngine';

/* ================= EP 31: BOHR ASANSÖRÜ & KUARK MUTFAĞI ================= */
export const Ep31AtomQuarkLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [photonEv, setPhotonEv] = useState(9.0); // Exact 10.2 eV excites n=1 -> n=2!
  const [bohrOk, setBohrOk] = useState(false);
  const [quarks, setQuarks] = useState<('u' | 'd')[]>([]);
  const [protonOk, setProtonOk] = useState(false);
  const [neutronOk, setNeutronOk] = useState(false);

  const firePhoton = () => {
    if (Math.abs(photonEv - 10.2) < 0.05) {
      setBohrOk(true);
      audioEngine.playSfx('correct');
    } else {
      audioEngine.playSfx('wrong');
    }
  };

  const addQuark = (q: 'u' | 'd') => {
    audioEngine.playSfx('click');
    const next = [...quarks, q];
    if (next.length === 3) {
      const uCount = next.filter((x) => x === 'u').length;
      if (uCount === 2) {
        setProtonOk(true);
        audioEngine.playSfx('correct');
      } else if (uCount === 1) {
        setNeutronOk(true);
        audioEngine.playSfx('correct');
      } else {
        audioEngine.playSfx('wrong');
      }
      setQuarks([]);
    } else {
      setQuarks(next);
    }
  };

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7', display: 'grid', gap: '1rem' }}>
      <div className="grid-2">
        <div className="comic-panel-dark" style={{ padding: '1rem' }}>
          <strong style={{ color: '#FEF08A' }}>1. Bohr Elektron Asansörü (Foton = Ya Hep Ya Hiç!)</strong>
          <p style={{ fontSize: '0.84rem', color: '#CBD5E1', margin: '0.4rem 0' }}>
            n=1 → n=2 uyarma enerjisi tam <strong>10.2 eV</strong>. Tam eşit foton ateşle!
          </p>
          <input type="range" min={9.0} max={11.4} step={0.2} value={photonEv} onChange={(e) => setPhotonEv(Number(e.target.value))} className="physics-slider" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.6rem', gap: '0.5rem' }}>
            <span className="font-mono" style={{ color: bohrOk ? '#34D399' : '#38BDF8', fontWeight: 800 }}>
              E = {photonEv.toFixed(1)} eV {bohrOk ? '✓ UYARILDI!' : ''}
            </span>
            <button id="ep31-fire-photon" className="btn btn-sm btn-primary" onClick={firePhoton}>
              Foton Yolla!
            </button>
          </div>
        </div>

        <div className="comic-panel-dark" style={{ padding: '1rem' }}>
          <strong style={{ color: '#FEF08A' }}>2. Kuark Mutfağı (3 Kuark Seç!)</strong>
          <p style={{ fontSize: '0.84rem', color: '#CBD5E1', margin: '0.4rem 0' }}>
            1 Proton (<strong>uud</strong>) ve 1 Nötron (<strong>udd</strong>) pişir! Tava: [{quarks.join(' ')}]
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
            <button id="ep31-add-u" className="btn btn-sm btn-cobalt" onClick={() => addQuark('u')}>+ u Kuark (+2/3)</button>
            <button id="ep31-add-d" className="btn btn-sm btn-crimson" onClick={() => addQuark('d')}>+ d Kuark (−1/3)</button>
          </div>
          <div className="font-mono" style={{ fontSize: '0.84rem', color: '#34D399' }}>
            Proton (uud): {protonOk ? '✓ HAZIR' : '…'}  |  Nötron (udd): {neutronOk ? '✓ HAZIR' : '…'}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button id="minigame-complete-btn" className="btn btn-emerald" disabled={!(bohrOk && protonOk && neutronOk)} onClick={() => onComplete(100)}>
          <ShieldCheck size={18} /> Atomlar Onarıldı — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 32: FOTOELEKTRİK FOTON TOPU & GÖRELİLİK (+ EINSTEIN EASTER EGG!) ================= */
export const Ep32ModernPhysicsLab: React.FC<MinigameProps> = ({ onComplete, onUnlockEasterEgg }) => {
  const [photonColor, setPhotonColor] = useState<'red' | 'green' | 'uv'>('red');
  const [intensity, setIntensity] = useState(50);
  const [speedC, setSpeedC] = useState(0.5); // 0.1..1.05 -> >= 1.0 triggers Einstein Tongue Easter Egg!
  const [einsteinPop, setEinsteinPop] = useState(false);

  const energyMap = { red: 1.8, green: 2.5, uv: 4.8 };
  const ePhoton = energyMap[photonColor];
  const eWork = 3.5; // metal binding energy
  const ekMax = Math.max(0, Number((ePhoton - eWork).toFixed(1)));
  const photoOk = ekMax > 0;
  const gamma = Number((1 / Math.sqrt(Math.max(0.002, 1 - Math.min(0.999, speedC) ** 2))).toFixed(2));

  const handleSpeedChange = (val: number) => {
    if (val >= 1.0) {
      setSpeedC(0.999);
      setEinsteinPop(true);
      audioEngine.playSfx('easter');
      onUnlockEasterEgg('einstein_tongue');
    } else {
      setSpeedC(val);
    }
  };

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7', display: 'grid', gap: '1rem' }}>
      <div className="grid-2">
        <div className="comic-panel-dark" style={{ padding: '1rem' }}>
          <strong style={{ color: '#FEF08A' }}>1. Fotoelektrik Topu (Metal E₀ = 3.5 eV)</strong>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', margin: '0.6rem 0' }}>
            <button className={`btn btn-sm ${photonColor === 'red' ? 'btn-crimson' : ''}`} onClick={() => setPhotonColor('red')}>Kırmızı (1.8 eV)</button>
            <button className={`btn btn-sm ${photonColor === 'green' ? 'btn-emerald' : ''}`} onClick={() => setPhotonColor('green')}>Yeşil (2.5 eV)</button>
            <button id="ep32-uv-btn" className={`btn btn-sm ${photonColor === 'uv' ? 'btn-cobalt' : 'btn-primary'}`} onClick={() => { audioEngine.playSfx('correct'); setPhotonColor('uv'); }}>Morötesi (4.8 eV)</button>
          </div>
          <label className="font-mono" style={{ fontSize: '0.82rem', color: '#CBD5E1' }}>Işık Şiddeti (Parlaklık): %{intensity}</label>
          <input type="range" min={10} max={100} value={intensity} onChange={(e) => setIntensity(Number(e.target.value))} className="physics-slider" style={{ margin: '0.35rem 0' }} />
          <div className="font-mono" style={{ fontSize: '0.88rem', color: photoOk ? '#34D399' : '#FCA5A5', fontWeight: 800 }}>
            {photoOk
              ? `✓ ELEKTRON KOPTU! E_k = 4.8 − 3.5 = ${ekMax} eV (Sayısı ∝ %${intensity})`
              : '✗ E_foton < 3.5 eV ⇒ Işık %100 parlak olsa bile 0 elektron kopar!'}
          </div>
        </div>

        <div className="comic-panel-dark" style={{ padding: '1rem' }}>
          <strong style={{ color: '#FEF08A' }}>2. Özel Görelilik Hız Sürgüsü (Işık Hızı c)</strong>
          <p style={{ fontSize: '0.84rem', color: '#CBD5E1', margin: '0.4rem 0' }}>
            Uzay gemisi hızı: <strong className="font-mono">{speedC}c</strong> → Zaman Genişlemesi: <strong className="font-mono">{gamma}x yavaş!</strong>
          </p>
          <input
            id="ep32-relativity-slider"
            type="range"
            min={0.1}
            max={1.05}
            step={0.05}
            value={speedC}
            onChange={(e) => handleSpeedChange(Number(e.target.value))}
            className="physics-slider"
          />
          {einsteinPop && (
            <div style={{ marginTop: '0.55rem', background: '#FEF9C3', color: '#18181B', borderRadius: 8, padding: '0.45rem 0.65rem', fontWeight: 800, fontSize: '0.85rem' }}>
              👅 EINSTEIN: “Işık hızını (c) geçemezsin evlat! 0.999c’de kilitledim!”
            </div>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button id="minigame-complete-btn" className="btn btn-emerald" disabled={!photoOk} onClick={() => onComplete(100)}>
          <ShieldCheck size={18} /> Fotoelektrik Kalkan Delindi — Devam Et!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 33: TEKNOLOJİ DEDEKTİFİ & MAGLEV SÜPER İLETKEN ================= */
export const Ep33ModernTechLab: React.FC<MinigameProps> = ({ onComplete }) => {
  const [mrWave, setMrWave] = useState<'none' | 'radyo' | 'x'>('none');
  const [usWave, setUsWave] = useState<'none' | 'ses' | 'gama'>('none');
  const [tempK, setTempK] = useState(260); // Critical Tc = 90 K -> cool below 90 K for Meissner Maglev!

  const mrOk = mrWave === 'radyo';
  const usOk = usWave === 'ses';
  const maglevOk = tempK <= 90;

  return (
    <div className="comic-panel" style={{ padding: '1.15rem', background: '#FFFDF7', display: 'grid', gap: '1rem' }}>
      <div className="grid-2">
        <div className="comic-panel" style={{ padding: '0.9rem', background: '#E0F2FE' }}>
          <strong>1. MR Cihazı hangi dalgayı kullanır?</strong>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button id="ep33-mr-radyo" className={`btn btn-sm ${mrOk ? 'btn-emerald' : 'btn-primary'}`} onClick={() => { audioEngine.playSfx('correct'); setMrWave('radyo'); }}>Radyo Dalgası {mrOk ? '✓' : ''}</button>
            <button className={`btn btn-sm ${mrWave === 'x' ? 'btn-crimson' : ''}`} onClick={() => { audioEngine.playSfx('wrong'); setMrWave('x'); }}>X-Işını</button>
          </div>
        </div>

        <div className="comic-panel" style={{ padding: '0.9rem', background: '#D1FAE5' }}>
          <strong>2. Ultrason hangi dalgayı kullanır?</strong>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button id="ep33-us-ses" className={`btn btn-sm ${usOk ? 'btn-emerald' : 'btn-primary'}`} onClick={() => { audioEngine.playSfx('correct'); setUsWave('ses'); }}>Ses Dalgası {usOk ? '✓' : ''}</button>
            <button className={`btn btn-sm ${usWave === 'gama' ? 'btn-crimson' : ''}`} onClick={() => { audioEngine.playSfx('wrong'); setUsWave('gama'); }}>Gama Işını</button>
          </div>
        </div>
      </div>

      <div className="comic-panel-dark" style={{ padding: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.45rem' }}>
          <strong style={{ color: '#FEF08A' }}>3. Süper İletken Maglev Rayı (Kritik T_c = 90 K)</strong>
          <span className={`tag ${maglevOk ? 'tag-emerald' : 'tag-crimson'}`}>
            {maglevOk ? '🚄 MEISSNER AKTİF: R = 0, TREN HAVALANDI!' : `Sıcaklık: ${tempK} K (≤ 90 K soğut!)`}
          </span>
        </div>
        <input type="range" min={20} max={280} step={10} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="physics-slider" />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button id="minigame-complete-btn" className="btn btn-emerald" disabled={!(mrOk && usOk && maglevOk)} onClick={() => onComplete(100)}>
          <ShieldCheck size={18} /> CERN Süper Üssü Geçildi — Büyük Finale!
        </button>
      </div>
    </div>
  );
};

/* ================= EP 34: 👑 BÜYÜK FİNAL BOSS: BARON ENTROPİ 4-FAZLI SENFONİ ================= */
export const Ep34FinalBoss: React.FC<MinigameProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<1 | 2 | 3 | 4>(1);
  const [hp, setHp] = useState(100);
  const [msg, setMsg] = useState('MÜHÜR 1 (TYT + AYT Mekanik): Sürtünmesiz ortamda 20 m yüksekten bırakılan cisim dibe kaç m/s hızla iner? (g=10)');

  const hit = (nextHp: number, nextPhase: 1 | 2 | 3 | 4 | null, nextMsg: string) => {
    setHp(nextHp);
    setMsg(nextMsg);
    audioEngine.playSfx(nextHp === 0 ? 'fanfare' : 'hit');
    if (nextPhase) setPhase(nextPhase);
  };

  return (
    <div className="comic-panel-dark" style={{ padding: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <CharacterSprite character="baron_true" expression={hp === 0 ? 'happy' : hp <= 50 ? 'hurt' : 'angry'} size={92} />
          <div>
            <span className="tag tag-gold">👑 BÜYÜK FİNAL • 4 KOZMİK MÜHÜR</span>
            <h3 style={{ color: '#FEF08A', marginTop: '0.25rem' }}>Baron Entropi (2046’daki SEN)</h3>
          </div>
        </div>
        <div style={{ minWidth: 200, flex: 1, maxWidth: 290 }}>
          <div className="font-mono" style={{ fontSize: '0.82rem', marginBottom: '0.25rem' }}>KARANLIK ZIRH: %{hp}</div>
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
          {[10, 20, 40, 200].map((v) => (
            <button
              key={v}
              className="btn btn-primary"
              onClick={() =>
                v === 20
                  ? hit(75, 2, '✨ MÜHÜR 2 (Elektromanyetizma): N_p=100, N_s=400 ideal AC transformatör girişine 50 V uygulanırsa çıkış kaç V olur?')
                  : (audioEngine.playSfx('wrong'), setMsg('❌ v = √(2·g·h) = √(2 × 10 × 20) = √400!'))
              }
            >
              <Flame size={16} /> {v} m/s
            </button>
          ))}
        </div>
      )}

      {hp > 0 && phase === 2 && (
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          {[12.5, 50, 200, 400].map((v) => (
            <button
              key={v}
              className="btn btn-cobalt"
              onClick={() =>
                v === 200
                  ? hit(50, 3, '✨ MÜHÜR 3 (BHH & Kepler): Yay sarkacını Dünya’dan Ay’a götürürsek periyodu (TaMeK) nasıl değişir?')
                  : (audioEngine.playSfx('wrong'), setMsg('❌ N_s / N_p = 4 kat yükseltici → 50 × 4 = ?'))
              }
            >
              <Zap size={16} /> {v} V
            </button>
          ))}
        </div>
      )}

      {hp > 0 && phase === 3 && (
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          {['Artar', 'Azalır', 'Değişmez!', 'Sıfır olur'].map((v) => (
            <button
              key={v}
              className="btn btn-primary"
              onClick={() =>
                v === 'Değişmez!'
                  ? hit(25, 4, '✨ SON MÜHÜR 4 (Kuantum & Modern): E_0 = 3 eV metale 5 eV foton düşerse maksimum kinetik enerji kaç eV olur?')
                  : (audioEngine.playSfx('wrong'), setMsg('❌ TaMeK: T = 2π√(m/k) — g harfi yok, Ay’da DEĞİŞMEZ!'))
              }
            >
              {v}
            </button>
          ))}
        </div>
      )}

      {hp > 0 && phase === 4 && (
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          {[2, 3, 5, 8].map((v) => (
            <button
              key={v}
              className="btn btn-emerald"
              onClick={() =>
                v === 2
                  ? hit(0, null, '👑 TÜM 4 KOZMİK MÜHÜR TAMAMLANDI! Baron Entropi ikna olmak üzere — son düelloyu bitir!')
                  : (audioEngine.playSfx('wrong'), setMsg('❌ E_foton = E_0 + E_k → 5 = 3 + E_k!'))
              }
            >
              <Sparkles size={16} /> {v} eV
            </button>
          ))}
        </div>
      )}

      {hp === 0 && (
        <div style={{ textAlign: 'center' }}>
          <button id="minigame-complete-btn" className="btn btn-emerald btn-lg" onClick={() => onComplete(200)}>
            <ShieldCheck size={20} /> Zırh Parçalandı — Final İkna Düellosuna Geç!
          </button>
        </div>
      )}
    </div>
  );
};
