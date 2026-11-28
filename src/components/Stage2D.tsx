import React, { useState } from 'react';
import type { CharacterId, EasterEggId, Expression, GlitchType, SceneBg } from '../types/game';
import { CharacterSprite } from './CharacterSprite';
import { audioEngine } from '../engine/audioEngine';

interface Stage2DProps {
  bg: SceneBg;
  leftChar?: CharacterId;
  leftExpr?: Expression;
  rightChar?: CharacterId;
  rightExpr?: Expression;
  activeSpeaker?: CharacterId;
  sfxBurst?: string;
  glitch?: GlitchType;
  shake?: boolean;
  onUnlockEasterEgg?: (id: EasterEggId) => void;
}

export const Stage2D: React.FC<Stage2DProps> = ({
  bg,
  leftChar,
  leftExpr = 'normal',
  rightChar,
  rightExpr = 'normal',
  activeSpeaker,
  sfxBurst,
  glitch = 'none',
  shake = false,
  onUnlockEasterEgg,
}) => {
  const [appleDropped, setAppleDropped] = useState(false);
  const [pisiQuantum, setPisiQuantum] = useState(false);

  const handleNewtonClick = () => {
    setAppleDropped(true);
    audioEngine.playSfx('bonk');
    onUnlockEasterEgg?.('newton_apple');
    window.setTimeout(() => setAppleDropped(false), 1800);
  };

  const handlePisiClick = () => {
    setPisiQuantum(true);
    audioEngine.playSfx('meow');
    onUnlockEasterEgg?.('pisi_quantum');
    window.setTimeout(() => setPisiQuantum(false), 1200);
  };

  const glitchClass =
    glitch === 'zero_gravity'
      ? 'glitch-zero_gravity'
      : glitch === 'zero_friction'
        ? 'glitch-zero_friction'
        : glitch === 'thermal_freeze'
          ? 'glitch-thermal_freeze'
          : glitch === 'static_shock'
            ? 'glitch-static_shock'
            : '';

  return (
    <div
      className={`comic-panel ${shake ? 'anim-shake' : ''}`}
      style={{
        width: '100%',
        height: 290,
        overflow: 'hidden',
        position: 'relative',
        background: '#1E293B',
      }}
    >
      {/* Dynamic Illustrated 2D SVG Background */}
      <svg
        viewBox="0 0 900 300"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      >
        {bg === 'bedroom_0247' && (
          <g>
            <rect width="900" height="300" fill="#172038" />
            {/* Window with moon */}
            <rect x="60" y="30" width="160" height="130" rx="8" fill="#0F172A" stroke="#18181B" strokeWidth="4" />
            <circle cx="170" cy="70" r="22" fill="#FEF08A" />
            <circle cx="179" cy="64" r="19" fill="#0F172A" />
            <line x1="140" y1="30" x2="140" y2="160" stroke="#334155" strokeWidth="4" />
            <line x1="60" y1="95" x2="220" y2="95" stroke="#334155" strokeWidth="4" />
            {/* Digital clock 02:47 */}
            <rect x="370" y="34" width="160" height="58" rx="10" fill="#090D16" stroke="#18181B" strokeWidth="4" />
            <text x="450" y="74" textAnchor="middle" fill="#F43F5E" fontSize="34" fontWeight="900" fontFamily="monospace">
              02:47
            </text>
            {/* Desk & Spilled Tea + Power Strip */}
            <rect x="0" y="218" width="900" height="82" fill="#92400E" stroke="#18181B" strokeWidth="4" />
            <ellipse cx="465" cy="242" rx="70" ry="14" fill="#B91C1C" opacity="0.85" />
            <rect x="520" y="228" width="90" height="22" rx="5" fill="#E2E8F0" stroke="#18181B" strokeWidth="3" />
            <path d="M555 225 L570 198 L580 218 L596 190" fill="none" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
            {/* Poster */}
            <rect x="690" y="35" width="140" height="105" rx="6" fill="#FEF9C3" stroke="#18181B" strokeWidth="3.5" />
            <text x="760" y="74" textAnchor="middle" fontSize="16" fontWeight="900" fill="#18181B">
              YKS FİZİK
            </text>
            <text x="760" y="102" textAnchor="middle" fontSize="22" fontWeight="900" fill="#E11D48" fontFamily="monospace">
              -0,25 NET
            </text>
          </g>
        )}

        {bg === 'school_hallway' && (
          <g>
            <rect width="900" height="215" fill="#FEF3C7" />
            <rect x="0" y="215" width="900" height="85" fill="#CBD5E1" stroke="#18181B" strokeWidth="4" />
            {/* Lockers */}
            {[40, 115, 190, 650, 725, 800].map((x) => (
              <g key={x}>
                <rect x={x} y="65" width="66" height="150" fill="#3B82F6" stroke="#18181B" strokeWidth="3.5" />
                <line x1={x + 12} y1="86" x2={x + 54} y2="86" stroke="#1E3A8A" strokeWidth="4" />
                <line x1={x + 12} y1="98" x2={x + 54} y2="98" stroke="#1E3A8A" strokeWidth="4" />
                <circle cx={x + 52} cy="142" r="4" fill="#FACC15" stroke="#18181B" strokeWidth="2" />
              </g>
            ))}
            {/* Classroom Door & Sign */}
            <rect x="380" y="55" width="140" height="160" fill="#D97706" stroke="#18181B" strokeWidth="4" />
            <rect x="398" y="22" width="104" height="28" rx="6" fill="#1E293B" stroke="#18181B" strokeWidth="3" />
            <text x="450" y="41" textAnchor="middle" fill="#FEF08A" fontSize="14" fontWeight="800" fontFamily="monospace">
              12-F SINIFI
            </text>
            {/* Slick friction shine on floor */}
            <path d="M120 250 L260 250 M420 264 L620 264 M700 245 L820 245" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
          </g>
        )}

        {bg === 'physics_basement' && (
          <g>
            <rect width="900" height="225" fill="#1E293B" />
            <rect x="0" y="225" width="900" height="75" fill="#334155" stroke="#18181B" strokeWidth="4" />
            {/* Giant chalkboard */}
            <rect x="260" y="28" width="380" height="155" rx="8" fill="#0F3D2E" stroke="#92400E" strokeWidth="8" />
            <text x="450" y="68" textAnchor="middle" fill="#E2E8F0" fontSize="20" fontWeight="700" fontFamily="monospace">
              UNIVERSE.INI [BOZUK!]
            </text>
            <text x="450" y="106" textAnchor="middle" fill="#FACC15" fontSize="18" fontFamily="monospace">
              g = 9.8 m/s² | μ = ???
            </text>
            <text x="450" y="142" textAnchor="middle" fill="#38BDF8" fontSize="16" fontFamily="monospace">
              KISA MUZ &amp; KAMYONET
            </text>
            {/* Glowing Control Console */}
            <rect x="70" y="130" width="130" height="95" rx="8" fill="#475569" stroke="#18181B" strokeWidth="4" />
            <circle cx="105" cy="162" r="10" fill="#E11D48" stroke="#18181B" strokeWidth="2.5" />
            <circle cx="135" cy="162" r="10" fill="#FACC15" stroke="#18181B" strokeWidth="2.5" />
            <circle cx="165" cy="162" r="10" fill="#10B981" stroke="#18181B" strokeWidth="2.5" />
            {/* Clickable Newton Portrait Easter Egg! */}
            <g
              onClick={handleNewtonClick}
              style={{ cursor: 'pointer' }}
            >
              <rect x="715" y="34" width="115" height="118" rx="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="6" />
              <circle cx="772" cy="80" r="22" fill="#FCD5B5" stroke="#18181B" strokeWidth="3" />
              <path d="M746 86 Q746 52 772 52 Q798 52 798 86" fill="none" stroke="#94A3B8" strokeWidth="10" />
              <text x="772" y="138" textAnchor="middle" fontSize="11" fontWeight="900" fill="#18181B">
                NEWTON (Tıkla!)
              </text>
              {/* Falling Apple */}
              <circle
                cx="772"
                cy={appleDropped ? 220 : 54}
                r="10"
                fill="#E11D48"
                stroke="#18181B"
                strokeWidth="2.5"
                style={{ transition: 'all 0.45s cubic-bezier(0.55, 0.05, 0.85, 0.2)' }}
              />
            </g>
          </g>
        )}

        {bg === 'canteen' && (
          <g>
            <rect width="900" height="215" fill="#FFEDD5" />
            <rect x="0" y="215" width="900" height="85" fill="#FDE68A" stroke="#18181B" strokeWidth="4" />
            {/* Striped awning */}
            {[0, 90, 180, 270, 360, 450, 540, 630, 720, 810].map((x, idx) => (
              <rect
                key={x}
                x={x}
                y="0"
                width="90"
                height="42"
                fill={idx % 2 === 0 ? '#E11D48' : '#FFFFFF'}
                stroke="#18181B"
                strokeWidth="2.5"
              />
            ))}
            {/* Menu board */}
            <rect x="300" y="60" width="300" height="96" rx="10" fill="#18181B" stroke="#FACC15" strokeWidth="4" />
            <text x="450" y="96" textAnchor="middle" fill="#FACC15" fontSize="22" fontWeight="900">
              NURİ ABİ KANTİNİ
            </text>
            <text x="450" y="128" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontFamily="monospace">
              Çay 100°C | Tost: P = G / S
            </text>
            {/* Tea samovar */}
            <rect x="690" y="122" width="76" height="92" rx="10" fill="#94A3B8" stroke="#18181B" strokeWidth="3.5" />
            <path d="M715 112 Q725 92 715 76 M740 112 Q750 92 740 76" stroke="#CBD5E1" strokeWidth="4" fill="none" />
          </g>
        )}

        {bg === 'school_rooftop' && (
          <g>
            <rect width="900" height="220" fill="#7DD3FC" />
            <circle cx="760" cy="68" r="36" fill="#FACC15" stroke="#18181B" strokeWidth="3.5" />
            {/* Clouds */}
            <ellipse cx="180" cy="70" rx="58" ry="22" fill="#FFFFFF" stroke="#18181B" strokeWidth="3" />
            <ellipse cx="480" cy="54" rx="70" ry="24" fill="#FFFFFF" stroke="#18181B" strokeWidth="3" />
            {/* City skyline */}
            <rect x="60" y="135" width="70" height="85" fill="#64748B" stroke="#18181B" strokeWidth="3" />
            <rect x="145" y="110" width="85" height="110" fill="#475569" stroke="#18181B" strokeWidth="3" />
            <rect x="670" y="120" width="90" height="100" fill="#475569" stroke="#18181B" strokeWidth="3" />
            {/* Rooftop concrete & railing */}
            <rect x="0" y="218" width="900" height="82" fill="#94A3B8" stroke="#18181B" strokeWidth="4" />
            <line x1="0" y1="184" x2="900" y2="184" stroke="#18181B" strokeWidth="4" />
            {[50, 150, 250, 350, 450, 550, 650, 750, 850].map((x) => (
              <line key={x} x1={x} y1="184" x2={x} y2="218" stroke="#18181B" strokeWidth="3.5" />
            ))}
          </g>
        )}

        {bg === 'school_yard' && (
          <g>
            <rect width="900" height="215" fill="#BAE6FD" />
            {/* School building */}
            <rect x="240" y="55" width="420" height="160" fill="#FDE68A" stroke="#18181B" strokeWidth="4" />
            <polygon points="220,58 450,14 680,58" fill="#DC2626" stroke="#18181B" strokeWidth="4" />
            <text x="450" y="102" textAnchor="middle" fill="#18181B" fontSize="18" fontWeight="900">
              ANADOLU FİZİK LİSESİ
            </text>
            {/* Asphalt */}
            <rect x="0" y="215" width="900" height="85" fill="#64748B" stroke="#18181B" strokeWidth="4" />
            <line x1="0" y1="256" x2="900" y2="256" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="18 14" />
          </g>
        )}

        {bg === 'satellite_twist' && (
          <g>
            <rect width="900" height="300" fill="#090D16" />
            {/* Stars */}
            {[40, 110, 180, 290, 340, 510, 620, 740, 820, 860].map((x, i) => (
              <circle key={x} cx={x} cy={25 + ((i * 37) % 140)} r={i % 2 === 0 ? 2.5 : 1.5} fill="#FEF08A" />
            ))}
            {/* Earth curvature */}
            <ellipse cx="450" cy="360" rx="480" ry="145" fill="#1D4ED8" stroke="#38BDF8" strokeWidth="5" />
            <path d="M220 260 Q360 225 490 250 Q620 230 720 265" fill="none" stroke="#10B981" strokeWidth="18" strokeLinecap="round" opacity="0.7" />
            {/* TÜBİTAK-CERN-NASA Satellite */}
            <g transform="translate(370, 55)">
              <rect x="-55" y="16" width="52" height="24" fill="#2563EB" stroke="#93C5FD" strokeWidth="2.5" />
              <rect x="65" y="16" width="52" height="24" fill="#2563EB" stroke="#93C5FD" strokeWidth="2.5" />
              <rect x="0" y="8" width="62" height="40" rx="6" fill="#E2E8F0" stroke="#18181B" strokeWidth="3" />
              <circle cx="31" cy="28" r="10" fill="#E11D48" />
              <text x="31" y="66" textAnchor="middle" fill="#FACC15" fontSize="11" fontWeight="800" fontFamily="monospace">
                UYDU BAĞLANTISI: AKTİF!
              </text>
            </g>
            {/* Red alert beam */}
            <polygon points="401,95 340,260 462,260" fill="#E11D48" opacity="0.22" />
          </g>
        )}

        {bg === 'city_power_grid' && (
          <g>
            <rect width="900" height="225" fill="#0F172A" />
            <rect x="0" y="225" width="900" height="75" fill="#334155" stroke="#18181B" strokeWidth="4" />
            {/* City buildings */}
            {[40, 140, 260, 620, 740].map((x, idx) => (
              <rect key={x} x={x} y={95 + (idx % 2) * 30} width="85" height={130 - (idx % 2) * 30} fill="#1E293B" stroke="#18181B" strokeWidth="3" />
            ))}
            {/* High-voltage Pylon */}
            <polygon points="410,225 450,40 490,225" fill="none" stroke="#94A3B8" strokeWidth="5" />
            <line x1="365" y1="90" x2="535" y2="90" stroke="#94A3B8" strokeWidth="5" />
            <line x1="385" y1="140" x2="515" y2="140" stroke="#94A3B8" strokeWidth="4" />
            <path d="M365 90 Q240 130 80 110 M535 90 Q680 130 860 110" fill="none" stroke="#FACC15" strokeWidth="3" />
            <text x="450" y="54" textAnchor="middle" fill="#FEF08A" fontSize="15" fontWeight="900" fontFamily="monospace">
              ⚡ ŞEHİR TRAFO ŞEBEKESİ: V = I · R ⚡
            </text>
          </g>
        )}

        {bg === 'flooded_yard' && (
          <g>
            <rect width="900" height="160" fill="#7DD3FC" />
            <rect x="0" y="160" width="900" height="140" fill="#0284C7" stroke="#18181B" strokeWidth="4" />
            <path d="M0 160 Q60 146 120 160 T240 160 T360 160 T480 160 T600 160 T720 160 T840 160 T900 160" fill="none" stroke="#FFFFFF" strokeWidth="4" />
            {/* Flying Roof & Submarine */}
            <polygon points="290,74 450,36 610,74" fill="#DC2626" stroke="#18181B" strokeWidth="4" />
            <text x="450" y="66" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="900">BERNOULLİ UÇAN ÇATI!</text>
            <ellipse cx="450" cy="230" rx="110" ry="30" fill="#FACC15" stroke="#18181B" strokeWidth="4" />
            <rect x="435" y="182" width="30" height="26" fill="#FACC15" stroke="#18181B" strokeWidth="3.5" />
            <circle cx="415" cy="230" r="10" fill="#38BDF8" stroke="#18181B" strokeWidth="2.5" />
            <circle cx="450" cy="230" r="10" fill="#38BDF8" stroke="#18181B" strokeWidth="2.5" />
            <circle cx="485" cy="230" r="10" fill="#38BDF8" stroke="#18181B" strokeWidth="2.5" />
          </g>
        )}

        {bg === 'mirror_hall' && (
          <g>
            <rect width="900" height="300" fill="#134E4A" />
            {[80, 260, 440, 620, 760].map((x) => (
              <rect key={x} x={x} y="30" width="88" height="200" rx="8" fill="rgba(224,242,254,0.28)" stroke="#5EEAD4" strokeWidth="4" />
            ))}
            {/* Rainbow Laser Beams */}
            <line x1="0" y1="90" x2="450" y2="150" stroke="#FFFFFF" strokeWidth="5" />
            <line x1="450" y1="150" x2="900" y2="70" stroke="#F43F5E" strokeWidth="4" />
            <line x1="450" y1="150" x2="900" y2="145" stroke="#10B981" strokeWidth="4" />
            <line x1="450" y1="150" x2="900" y2="220" stroke="#38BDF8" strokeWidth="4" />
            <polygon points="415,180 450,115 485,180" fill="rgba(255,255,255,0.45)" stroke="#FACC15" strokeWidth="3.5" />
            <rect x="0" y="232" width="900" height="68" fill="#0F172A" stroke="#18181B" strokeWidth="4" />
          </g>
        )}

        {bg === 'river_ferry' && (
          <g>
            <rect width="900" height="100" fill="#BAE6FD" />
            <rect x="0" y="100" width="900" height="145" fill="#0284C7" stroke="#18181B" strokeWidth="4" />
            <rect x="0" y="245" width="900" height="55" fill="#16A34A" stroke="#18181B" strokeWidth="4" />
            {/* River Current Vector Arrows */}
            {[120, 340, 560, 760].map((x) => (
              <g key={x} stroke="#FEF08A" strokeWidth="4">
                <line x1={x} y1="172" x2={x + 70} y2="172" />
                <polygon points={`${x + 70},164 ${x + 86},172 ${x + 70},180`} fill="#FEF08A" stroke="none" />
              </g>
            ))}
            <text x="450" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900" fontFamily="monospace">
              V_akıntı →   |   AYT GERÇEK FİZİK MOTORU AKTİF!
            </text>
          </g>
        )}

        {bg === 'mecha_factory' && (
          <g>
            <rect width="900" height="225" fill="#292524" />
            <rect x="0" y="225" width="900" height="75" fill="#44403C" stroke="#18181B" strokeWidth="4" />
            {/* Giant Gears */}
            <circle cx="170" cy="110" r="65" fill="none" stroke="#F59E0B" strokeWidth="14" strokeDasharray="16 10" />
            <circle cx="730" cy="110" r="65" fill="none" stroke="#38BDF8" strokeWidth="14" strokeDasharray="16 10" />
            {/* Tesla Coil Center */}
            <rect x="425" y="75" width="50" height="150" fill="#B45309" stroke="#18181B" strokeWidth="4" />
            <circle cx="450" cy="60" r="24" fill="#E2E8F0" stroke="#18181B" strokeWidth="4" />
            <path d="M474 60 L540 35 L525 70 L610 40" fill="none" stroke="#38BDF8" strokeWidth="4" />
            <path d="M426 60 L360 35 L375 70 L290 40" fill="none" stroke="#FACC15" strokeWidth="4" />
          </g>
        )}

        {bg === 'space_station' && (
          <g>
            <rect width="900" height="300" fill="#020617" />
            {[60, 140, 230, 390, 520, 640, 780, 850].map((x, i) => (
              <circle key={x} cx={x} cy={22 + ((i * 47) % 160)} r={i % 2 === 0 ? 2.5 : 1.5} fill="#FEF08A" />
            ))}
            {/* Elliptical Kepler Orbit */}
            <ellipse cx="450" cy="130" rx="280" ry="72" fill="none" stroke="#38BDF8" strokeWidth="3" strokeDasharray="8 6" />
            <circle cx="340" cy="130" r="32" fill="#FACC15" stroke="#EA580C" strokeWidth="4" />
            <circle cx="725" cy="130" r="16" fill="#2563EB" stroke="#93C5FD" strokeWidth="3" />
            <rect x="0" y="238" width="900" height="62" fill="#1E293B" stroke="#38BDF8" strokeWidth="3" />
          </g>
        )}

        {bg === 'quantum_realm' && (
          <g>
            <rect width="900" height="300" fill="#090D16" />
            {/* Young Interference Glow Stripes */}
            {[90, 170, 250, 330, 410, 490, 570, 650, 730, 810].map((x, idx) => (
              <rect
                key={x}
                x={x}
                y="0"
                width="34"
                height="300"
                fill={idx % 2 === 0 ? 'rgba(56,189,248,0.16)' : 'rgba(250,204,21,0.13)'}
              />
            ))}
            {/* Glowing Atom Orbits */}
            <ellipse cx="450" cy="148" rx="180" ry="48" fill="none" stroke="#F43F5E" strokeWidth="3" transform="rotate(-18 450 148)" />
            <ellipse cx="450" cy="148" rx="180" ry="48" fill="none" stroke="#38BDF8" strokeWidth="3" transform="rotate(18 450 148)" />
            <text x="450" y="68" textAnchor="middle" fill="#FEF08A" fontSize="15" fontWeight="900" fontFamily="monospace">
              E = m·c²  |  E_foton = h·f  |  KUANTUM ÇEKİRDEĞİ
            </text>
            <rect x="0" y="242" width="900" height="58" fill="#162338" stroke="#FACC15" strokeWidth="3" />
          </g>
        )}

        {/* Glitch Overlays */}
        {glitch === 'zero_gravity' && (
          <g opacity="0.9">
            <text x="450" y="34" textAnchor="middle" fill="#E11D48" fontSize="15" fontWeight="900" fontFamily="monospace">
              ⚠ UYARI: ÖZKÜTLE &amp; YERÇEKİMİ BOZUK! ⚠
            </text>
          </g>
        )}
        {glitch === 'zero_friction' && (
          <g stroke="#38BDF8" strokeWidth="3" opacity="0.65">
            <line x1="20" y1="60" x2="220" y2="60" />
            <line x1="650" y1="95" x2="880" y2="95" />
            <line x1="80" y1="175" x2="310" y2="175" />
          </g>
        )}
        {glitch === 'thermal_freeze' && (
          <rect width="900" height="300" fill="none" stroke="#38BDF8" strokeWidth="14" opacity="0.55" />
        )}
        {glitch === 'static_shock' && (
          <g stroke="#FACC15" strokeWidth="4" fill="none">
            <path d="M120 10 L145 55 L125 60 L160 115" />
            <path d="M770 10 L745 55 L765 60 L730 115" />
          </g>
        )}
      </svg>

      {/* Characters Layer */}
      <div
        className={glitchClass}
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          padding: '0 2rem 0.5rem',
          pointerEvents: 'none',
        }}
      >
        <div style={{ pointerEvents: 'auto' }}>
          {leftChar && (
            <CharacterSprite
              character={leftChar}
              expression={leftExpr}
              size={165}
              talking={activeSpeaker === leftChar}
              onClick={leftChar === 'pisi' ? handlePisiClick : undefined}
              quantumGlitch={leftChar === 'pisi' && pisiQuantum}
            />
          )}
        </div>

        <div style={{ pointerEvents: 'auto' }}>
          {rightChar && (
            <CharacterSprite
              character={rightChar}
              expression={rightExpr}
              size={165}
              talking={activeSpeaker === rightChar}
              flip={rightChar === 'efe' || rightChar === 'sensei'}
              onClick={rightChar === 'pisi' ? handlePisiClick : undefined}
              quantumGlitch={rightChar === 'pisi' && pisiQuantum}
            />
          )}
        </div>
      </div>

      {/* Comic Action SFX Burst */}
      {sfxBurst && (
        <div
          key={sfxBurst}
          className="anim-pop"
          style={{
            position: 'absolute',
            top: '18%',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 5,
            background: '#FACC15',
            color: '#E11D48',
            border: '3px solid #18181B',
            boxShadow: '4px 4px 0 #18181B',
            borderRadius: 14,
            padding: '0.35rem 1.1rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '1.5rem',
            letterSpacing: '0.04em',
            pointerEvents: 'none',
          }}
        >
          {sfxBurst}
        </div>
      )}

      {/* Newton Apple Bonk Callout */}
      {appleDropped && (
        <div
          className="anim-pop"
          style={{
            position: 'absolute',
            top: '52%',
            right: '14%',
            zIndex: 6,
            background: '#E11D48',
            color: '#FFFFFF',
            border: '2.5px solid #18181B',
            borderRadius: 10,
            padding: '0.25rem 0.7rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '0.9rem',
          }}
        >
          🍎 BONK! Yerçekimi çalışıyor!
        </div>
      )}
    </div>
  );
};
