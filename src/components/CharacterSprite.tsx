import React from 'react';
import type { CharacterId, Expression } from '../types/game';

interface CharacterSpriteProps {
  character: CharacterId;
  expression?: Expression;
  size?: number;
  talking?: boolean;
  flip?: boolean;
  onClick?: () => void;
  quantumGlitch?: boolean;
}

function renderEyes(expr: Expression, y = 70, color = '#18181B') {
  switch (expr) {
    case 'shocked':
      return (
        <g>
          <circle cx="64" cy={y} r="9" fill="#FFFFFF" stroke="#18181B" strokeWidth="3" />
          <circle cx="64" cy={y} r="3" fill={color} />
          <circle cx="96" cy={y} r="9" fill="#FFFFFF" stroke="#18181B" strokeWidth="3" />
          <circle cx="96" cy={y} r="3" fill={color} />
        </g>
      );
    case 'happy':
      return (
        <g stroke="#18181B" strokeWidth="3.5" fill="none" strokeLinecap="round">
          <path d={`M57 ${y + 2} Q64 ${y - 8} 71 ${y + 2}`} />
          <path d={`M89 ${y + 2} Q96 ${y - 8} 103 ${y + 2}`} />
        </g>
      );
    case 'angry':
      return (
        <g>
          <circle cx="64" cy={y + 2} r="4.5" fill={color} />
          <circle cx="96" cy={y + 2} r="4.5" fill={color} />
          <path d={`M54 ${y - 9} L73 ${y - 2}`} stroke="#18181B" strokeWidth="4" strokeLinecap="round" />
          <path d={`M106 ${y - 9} L87 ${y - 2}`} stroke="#18181B" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case 'smug':
      return (
        <g>
          <path d={`M56 ${y - 4} L72 ${y - 2}`} stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />
          <path d={`M88 ${y - 2} L104 ${y - 6}`} stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="65" cy={y + 2} r="4" fill={color} />
          <circle cx="95" cy={y + 2} r="4" fill={color} />
        </g>
      );
    case 'hurt':
      return (
        <g stroke="#18181B" strokeWidth="3.5" strokeLinecap="round">
          <path d={`M58 ${y - 5} L70 ${y + 5} M70 ${y - 5} L58 ${y + 5}`} />
          <path d={`M90 ${y - 5} L102 ${y + 5} M102 ${y - 5} L90 ${y + 5}`} />
        </g>
      );
    case 'thinking':
      return (
        <g>
          <circle cx="64" cy={y} r="4.5" fill={color} />
          <circle cx="96" cy={y - 2} r="4.5" fill={color} />
          <path d={`M56 ${y - 10} Q64 ${y - 13} 72 ${y - 10}`} stroke="#18181B" strokeWidth="3" fill="none" />
          <path d={`M88 ${y - 14} Q96 ${y - 18} 104 ${y - 12}`} stroke="#18181B" strokeWidth="3" fill="none" />
        </g>
      );
    default:
      return (
        <g>
          <circle cx="64" cy={y} r="5" fill={color} />
          <circle cx="66" cy={y - 2} r="1.8" fill="#FFFFFF" />
          <circle cx="96" cy={y} r="5" fill={color} />
          <circle cx="98" cy={y - 2} r="1.8" fill="#FFFFFF" />
        </g>
      );
  }
}

function renderMouth(expr: Expression, y = 92) {
  switch (expr) {
    case 'shocked':
      return <ellipse cx="80" cy={y + 3} rx="9" ry="11" fill="#E11D48" stroke="#18181B" strokeWidth="3" />;
    case 'happy':
      return <path d={`M66 ${y - 2} Q80 ${y + 14} 94 ${y - 2} Z`} fill="#E11D48" stroke="#18181B" strokeWidth="3" />;
    case 'angry':
      return <path d={`M67 ${y + 7} Q80 ${y - 4} 93 ${y + 7}`} fill="none" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />;
    case 'smug':
      return <path d={`M68 ${y + 2} Q82 ${y + 9} 94 ${y - 3}`} fill="none" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />;
    case 'hurt':
      return <path d={`M68 ${y + 4} L74 ${y} L80 ${y + 5} L86 ${y} L92 ${y + 4}`} fill="none" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />;
    case 'thinking':
      return <path d={`M72 ${y + 2} L88 ${y}`} fill="none" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />;
    default:
      return <path d={`M70 ${y} Q80 ${y + 8} 90 ${y}`} fill="none" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" />;
  }
}

export const CharacterSprite: React.FC<CharacterSpriteProps> = ({
  character,
  expression = 'normal',
  size = 150,
  talking = false,
  flip = false,
  onClick,
  quantumGlitch = false,
}) => {
  if (character === 'narrator') return null;

  const animClass = quantumGlitch ? 'anim-quantum' : talking ? 'anim-talk' : 'anim-idle';

  return (
    <div
      onClick={onClick}
      className={animClass}
      style={{
        width: size,
        height: size,
        cursor: onClick ? 'pointer' : 'default',
        transform: flip ? 'scaleX(-1)' : undefined,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        userSelect: 'none',
      }}
      title={onClick ? 'Tıkla!' : undefined}
    >
      <svg
        viewBox="0 0 160 160"
        width={size}
        height={size}
        style={{ overflow: 'visible', filter: 'drop-shadow(3px 4px 0px rgba(24,24,27,0.35))' }}
      >
        {/* EFE — YKS Student */}
        {character === 'efe' && (
          <g>
            {/* Hoodie body */}
            <path d="M35 152 Q38 112 80 112 Q122 112 125 152 Z" fill="#2563EB" stroke="#18181B" strokeWidth="4" />
            <path d="M62 114 L80 132 L98 114" fill="none" stroke="#93C5FD" strokeWidth="3" />
            <line x1="70" y1="126" x2="70" y2="146" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <line x1="90" y1="126" x2="90" y2="146" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            {/* Neck & Head */}
            <rect x="70" y="98" width="20" height="18" fill="#FDE1C3" stroke="#18181B" strokeWidth="3" />
            <circle cx="80" cy="72" r="35" fill="#FDE1C3" stroke="#18181B" strokeWidth="4" />
            {/* Messy Hair */}
            <path
              d="M44 66 Q42 30 78 28 Q115 26 117 65 Q106 46 92 48 Q84 36 74 47 Q58 40 44 66 Z"
              fill="#27272A"
              stroke="#18181B"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Tired YKS eye bags */}
            <path d="M56 79 Q64 82 71 79" stroke="#C0846A" strokeWidth="2" fill="none" />
            <path d="M89 79 Q96 82 104 79" stroke="#C0846A" strokeWidth="2" fill="none" />
            {renderEyes(expression, 70)}
            {renderMouth(expression, 91)}
            {/* Eureka Lightbulb when happy/thinking */}
            {(expression === 'happy' || expression === 'thinking') && (
              <g transform="translate(116, 12)">
                <circle cx="14" cy="14" r="11" fill="#FACC15" stroke="#18181B" strokeWidth="2.5" />
                <rect x="10" y="24" width="8" height="5" rx="2" fill="#94A3B8" stroke="#18181B" strokeWidth="2" />
                <path d="M14 0 L14 -5 M28 14 L33 14 M24 4 L28 0" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
              </g>
            )}
          </g>
        )}

        {/* FİZİK SENSEİ — Usta Hikmet */}
        {character === 'sensei' && (
          <g>
            {/* Lab coat */}
            <path d="M30 154 Q34 110 80 110 Q126 110 130 154 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="4" />
            <path d="M62 111 L80 144 L98 111" fill="#1E293B" stroke="#18181B" strokeWidth="3" />
            <path d="M76 116 L80 138 L84 116 Z" fill="#E11D48" />
            {/* F=ma Badge */}
            <rect x="93" y="126" width="28" height="15" rx="4" fill="#FACC15" stroke="#18181B" strokeWidth="2" />
            <text x="107" y="137" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#18181B" fontFamily="monospace">
              F=ma
            </text>
            {/* Telescoping SI Ruler */}
            <g transform="rotate(-18 26 128)">
              <rect x="14" y="72" width="12" height="72" rx="3" fill="#FACC15" stroke="#18181B" strokeWidth="3" />
              <line x1="14" y1="86" x2="21" y2="86" stroke="#18181B" strokeWidth="2" />
              <line x1="14" y1="98" x2="21" y2="98" stroke="#18181B" strokeWidth="2" />
              <line x1="14" y1="110" x2="21" y2="110" stroke="#18181B" strokeWidth="2" />
              <line x1="14" y1="122" x2="21" y2="122" stroke="#18181B" strokeWidth="2" />
            </g>
            {/* Wild Einstein-style hair */}
            <path
              d="M36 74 Q22 50 44 38 Q48 16 74 25 Q90 12 106 28 Q132 24 126 52 Q140 68 122 78 Z"
              fill="#E2E8F0"
              stroke="#18181B"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Head */}
            <circle cx="80" cy="74" r="33" fill="#FCD5B5" stroke="#18181B" strokeWidth="4" />
            {/* Glasses */}
            <circle cx="64" cy="70" r="12" fill="rgba(219,234,254,0.65)" stroke="#18181B" strokeWidth="3" />
            <circle cx="96" cy="70" r="12" fill="rgba(219,234,254,0.65)" stroke="#18181B" strokeWidth="3" />
            <line x1="76" y1="70" x2="84" y2="70" stroke="#18181B" strokeWidth="3" />
            {renderEyes(expression, 70)}
            {/* Glorious white mustache */}
            <path
              d="M54 89 Q67 80 80 88 Q93 80 106 89 Q96 98 80 94 Q64 98 54 89 Z"
              fill="#F1F5F9"
              stroke="#18181B"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {expression === 'shocked' && (
              <ellipse cx="80" cy="99" rx="7" ry="6" fill="#E11D48" stroke="#18181B" strokeWidth="2.5" />
            )}
          </g>
        )}

        {/* PİSİ-0 — Schrödinger's Quantum Cat */}
        {character === 'pisi' && (
          <g>
            {/* Quantum Orbit Halo */}
            <ellipse
              cx="80"
              cy="86"
              rx="62"
              ry="20"
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.5"
              strokeDasharray="6 5"
              transform="rotate(-14 80 86)"
            />
            {/* Tail */}
            <path d="M116 128 Q144 114 134 88" fill="none" stroke="#EA580C" strokeWidth="10" strokeLinecap="round" />
            <path d="M116 128 Q144 114 134 88" fill="none" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
            {/* Body */}
            <ellipse cx="80" cy="126" rx="34" ry="26" fill="#FB923C" stroke="#18181B" strokeWidth="4" />
            <ellipse cx="80" cy="130" rx="18" ry="15" fill="#FFEDD5" />
            {/* Ears */}
            <polygon points="48,58 55,26 74,48" fill="#FB923C" stroke="#18181B" strokeWidth="3.5" strokeLinejoin="round" />
            <polygon points="112,58 105,26 86,48" fill="#FB923C" stroke="#18181B" strokeWidth="3.5" strokeLinejoin="round" />
            {/* Head */}
            <ellipse cx="80" cy="76" rx="36" ry="30" fill="#FB923C" stroke="#18181B" strokeWidth="4" />
            {/* Forehead stripes */}
            <path d="M74 48 L74 58 M80 46 L80 60 M86 48 L86 58" stroke="#9A3412" strokeWidth="3" strokeLinecap="round" />
            {renderEyes(expression, 74)}
            {/* Nose & whiskers */}
            <polygon points="76,84 84,84 80,89" fill="#E11D48" stroke="#18181B" strokeWidth="2" />
            <path d="M70 92 Q75 96 80 90 Q85 96 90 92" fill="none" stroke="#18181B" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M36 78 L54 81 M34 87 L53 86 M124 78 L106 81 M126 87 L107 86" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
            {/* Quantum ? Tag */}
            <circle cx="122" cy="34" r="13" fill="#FACC15" stroke="#18181B" strokeWidth="2.5" />
            <text x="122" y="39" textAnchor="middle" fontSize="14" fontWeight="900" fill="#18181B">
              ψ?
            </text>
          </g>
        )}

        {/* ZEYNEP — Science Hacker Friend */}
        {character === 'zeynep' && (
          <g>
            {/* Green jacket */}
            <path d="M36 152 Q40 112 80 112 Q120 112 124 152 Z" fill="#059669" stroke="#18181B" strokeWidth="4" />
            <rect x="68" y="114" width="24" height="36" fill="#ECFDF5" stroke="#18181B" strokeWidth="2.5" />
            {/* Hair back */}
            <circle cx="44" cy="74" r="18" fill="#1E293B" stroke="#18181B" strokeWidth="3.5" />
            <circle cx="116" cy="74" r="18" fill="#1E293B" stroke="#18181B" strokeWidth="3.5" />
            {/* Head */}
            <circle cx="80" cy="74" r="33" fill="#FDE1C3" stroke="#18181B" strokeWidth="4" />
            <path d="M46 66 Q50 32 80 32 Q110 32 114 66 Q98 48 80 52 Q62 48 46 66 Z" fill="#1E293B" stroke="#18181B" strokeWidth="3.5" />
            {/* Lab goggles on forehead */}
            <rect x="52" y="38" width="24" height="15" rx="7" fill="#38BDF8" stroke="#18181B" strokeWidth="3" />
            <rect x="84" y="38" width="24" height="15" rx="7" fill="#38BDF8" stroke="#18181B" strokeWidth="3" />
            <line x1="76" y1="45" x2="84" y2="45" stroke="#18181B" strokeWidth="3" />
            {renderEyes(expression, 72)}
            {renderMouth(expression, 92)}
          </g>
        )}

        {/* KANTİNCİ NURİ ABİ */}
        {character === 'nuri' && (
          <g>
            {/* Apron */}
            <path d="M28 154 Q34 108 80 108 Q126 108 132 154 Z" fill="#F8FAFC" stroke="#18181B" strokeWidth="4" />
            <rect x="46" y="118" width="68" height="36" fill="#EA580C" stroke="#18181B" strokeWidth="3" />
            <text x="80" y="140" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FEF08A">
              KANTİN
            </text>
            {/* Head */}
            <circle cx="80" cy="72" r="35" fill="#F5C79C" stroke="#18181B" strokeWidth="4" />
            {/* Chef/Canteen Cap */}
            <path d="M46 52 Q52 24 80 26 Q108 24 114 52 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="3.5" />
            {renderEyes(expression, 70)}
            {/* Thick dark mustache */}
            <path d="M56 88 Q80 78 104 88 Q92 98 80 93 Q68 98 56 88 Z" fill="#27272A" stroke="#18181B" strokeWidth="2.5" />
            {/* Turkish Tea Glass in hand */}
            <g transform="translate(118, 96)">
              <path d="M6 10 Q14 22 6 38 L24 38 Q16 22 24 10 Z" fill="#B91C1C" stroke="#18181B" strokeWidth="2.5" />
              <ellipse cx="15" cy="40" rx="14" ry="4" fill="#E2E8F0" stroke="#18181B" strokeWidth="2" />
              <path d="M12 4 Q16 -2 12 -7 M19 5 Q23 -1 19 -6" stroke="#94A3B8" strokeWidth="2" fill="none" />
            </g>
          </g>
        )}

        {/* SÜRTÜNMESİZ SABRİ — Teflon Skater Villain */}
        {character === 'sabri' && (
          <g>
            {/* Racing suit */}
            <path d="M32 154 Q38 110 80 110 Q122 110 128 154 Z" fill="#E11D48" stroke="#18181B" strokeWidth="4" />
            <path d="M58 112 L80 148 L102 112" fill="#FACC15" stroke="#18181B" strokeWidth="3" />
            <text x="80" y="132" textAnchor="middle" fontSize="11" fontWeight="900" fill="#18181B">
              μ=0
            </text>
            {/* Aero Helmet */}
            <path d="M42 74 Q42 26 82 26 Q124 26 120 74 Z" fill="#18181B" stroke="#18181B" strokeWidth="4" />
            <path d="M116 42 L144 30 L122 58 Z" fill="#FACC15" stroke="#18181B" strokeWidth="3" />
            {/* Face */}
            <circle cx="80" cy="76" r="32" fill="#FDE1C3" stroke="#18181B" strokeWidth="4" />
            {/* Sleek Neon Visor */}
            <path d="M48 64 L112 64 L106 80 L54 80 Z" fill="#06B6D4" stroke="#18181B" strokeWidth="3.5" />
            <line x1="56" y1="70" x2="76" y2="70" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            {renderMouth(expression === 'normal' ? 'smug' : expression, 94)}
          </g>
        )}

        {/* TERMO-TİRAN — Fire & Ice Villain */}
        {character === 'termo' && (
          <g>
            {/* Split Cape: Ice Blue / Lava Orange */}
            <path d="M24 154 L42 106 L80 112 L80 154 Z" fill="#0284C7" stroke="#18181B" strokeWidth="4" />
            <path d="M136 154 L118 106 L80 112 L80 154 Z" fill="#EA580C" stroke="#18181B" strokeWidth="4" />
            {/* Thermometer Crown */}
            <rect x="74" y="12" width="12" height="32" rx="6" fill="#FFFFFF" stroke="#18181B" strokeWidth="3" />
            <rect x="77" y="24" width="6" height="16" rx="3" fill="#E11D48" />
            <circle cx="80" cy="40" r="8" fill="#E11D48" stroke="#18181B" strokeWidth="3" />
            {/* Split Face */}
            <path d="M80 42 A34 34 0 0 0 80 110 Z" fill="#BAE6FD" stroke="#18181B" strokeWidth="4" />
            <path d="M80 42 A34 34 0 0 1 80 110 Z" fill="#FED7AA" stroke="#18181B" strokeWidth="4" />
            {renderEyes(expression === 'normal' ? 'angry' : expression, 72)}
            {renderMouth(expression === 'normal' ? 'smug' : expression, 94)}
          </g>
        )}

        {/* ŞİMŞEK ŞAKİR — Static Wool Sweater Villain */}
        {character === 'sakir' && (
          <g>
            {/* Fuzzy Wool Sweater */}
            <path d="M30 154 Q36 110 80 110 Q124 110 130 154 Z" fill="#CA8A04" stroke="#18181B" strokeWidth="4" />
            <path d="M44 132 L56 122 L68 132 L80 122 L92 132 L104 122 L116 132" fill="none" stroke="#FEF08A" strokeWidth="4" />
            {/* Wild Spiky Static Hair */}
            <polygon
              points="42,72 24,52 46,48 36,22 64,38 78,12 94,38 122,22 112,48 136,52 118,72"
              fill="#FACC15"
              stroke="#18181B"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Head */}
            <circle cx="80" cy="76" r="32" fill="#FDE1C3" stroke="#18181B" strokeWidth="4" />
            {renderEyes(expression === 'normal' ? 'shocked' : expression, 72)}
            {renderMouth(expression === 'normal' ? 'smug' : expression, 94)}
            {/* Sparks */}
            <path d="M18 92 L28 84 L23 96 L34 89" fill="none" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M130 92 L140 84 L135 96 L146 89" fill="none" stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}

        {/* AMPER AJANI — Season 2 Electric Villain */}
        {character === 'amper' && (
          <g>
            <path d="M32 154 Q38 110 80 110 Q122 110 128 154 Z" fill="#EAB308" stroke="#18181B" strokeWidth="4" />
            <text x="80" y="138" textAnchor="middle" fontSize="13" fontWeight="900" fill="#18181B" fontFamily="monospace">V=IR</text>
            {/* Plug Prongs on Helmet */}
            <rect x="60" y="14" width="9" height="24" rx="2" fill="#94A3B8" stroke="#18181B" strokeWidth="3" />
            <rect x="91" y="14" width="9" height="24" rx="2" fill="#94A3B8" stroke="#18181B" strokeWidth="3" />
            <path d="M44 74 Q44 32 80 32 Q116 32 116 74 Z" fill="#18181B" stroke="#18181B" strokeWidth="4" />
            <circle cx="80" cy="78" r="31" fill="#FDE1C3" stroke="#18181B" strokeWidth="4" />
            <rect x="50" y="64" width="60" height="16" rx="6" fill="#FACC15" stroke="#18181B" strokeWidth="3" />
            {renderEyes(expression, 72)}
            {renderMouth(expression === 'normal' ? 'smug' : expression, 96)}
          </g>
        )}

        {/* GİRDAP KAPTANI — Pressure & Buoyancy Pirate */}
        {character === 'girdap' && (
          <g>
            <path d="M28 154 Q36 108 80 108 Q124 108 132 154 Z" fill="#0369A1" stroke="#18181B" strokeWidth="4" />
            <path d="M62 110 L80 144 L98 110" fill="#FACC15" stroke="#18181B" strokeWidth="3" />
            <circle cx="80" cy="78" r="32" fill="#F5C79C" stroke="#18181B" strokeWidth="4" />
            {/* Pirate Hat */}
            <path d="M30 56 Q80 16 130 56 L116 62 L44 62 Z" fill="#0F172A" stroke="#18181B" strokeWidth="3.5" />
            <text x="80" y="48" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FACC15">⚓ P=hdg</text>
            {/* Eyepatch */}
            <line x1="48" y1="68" x2="112" y2="76" stroke="#18181B" strokeWidth="3" />
            <circle cx="64" cy="72" r="10" fill="#18181B" />
            <circle cx="96" cy="74" r="5" fill="#18181B" />
            {/* Sea Beard */}
            <path d="M52 94 Q80 118 108 94 Q92 98 80 96 Q68 98 52 94 Z" fill="#1E293B" stroke="#18181B" strokeWidth="3" />
          </g>
        )}

        {/* DJ DESİBEL — Waves & Resonance Villain */}
        {character === 'desibel' && (
          <g>
            <path d="M32 154 Q38 110 80 110 Q122 110 128 154 Z" fill="#DB2777" stroke="#18181B" strokeWidth="4" />
            <path d="M52 132 Q66 120 80 132 T108 132" fill="none" stroke="#FACC15" strokeWidth="4" />
            {/* Giant Headphones */}
            <path d="M40 72 Q40 24 80 24 Q120 24 120 72" fill="none" stroke="#18181B" strokeWidth="8" />
            <rect x="30" y="56" width="16" height="34" rx="6" fill="#38BDF8" stroke="#18181B" strokeWidth="3.5" />
            <rect x="114" y="56" width="16" height="34" rx="6" fill="#38BDF8" stroke="#18181B" strokeWidth="3.5" />
            <circle cx="80" cy="76" r="32" fill="#FDE1C3" stroke="#18181B" strokeWidth="4" />
            {/* Equalizer Shades */}
            <rect x="49" y="62" width="62" height="19" rx="4" fill="#18181B" stroke="#FACC15" strokeWidth="2.5" />
            <rect x="56" y="67" width="8" height="10" fill="#10B981" />
            <rect x="68" y="65" width="8" height="12" fill="#FACC15" />
            <rect x="82" y="68" width="8" height="9" fill="#E11D48" />
            <rect x="94" y="66" width="8" height="11" fill="#38BDF8" />
            {renderMouth(expression === 'normal' ? 'happy' : expression, 95)}
          </g>
        )}

        {/* KONT KIRILIM — Optics Illusionist (TYT Final Boss) */}
        {character === 'kont' && (
          <g>
            {/* Prism Rainbow Collar Cape */}
            <polygon points="22,154 44,104 116,104 138,154" fill="#0F766E" stroke="#18181B" strokeWidth="4" />
            <polygon points="56,112 80,148 104,112" fill="#FACC15" stroke="#18181B" strokeWidth="3" />
            {/* Prism Top Hat */}
            <polygon points="48,48 80,10 112,48" fill="#E0F2FE" stroke="#18181B" strokeWidth="3.5" />
            <line x1="20" y1="36" x2="62" y2="36" stroke="#FFFFFF" strokeWidth="4" />
            <line x1="98" y1="30" x2="140" y2="22" stroke="#E11D48" strokeWidth="3" />
            <line x1="98" y1="36" x2="140" y2="36" stroke="#10B981" strokeWidth="3" />
            <line x1="98" y1="42" x2="140" y2="50" stroke="#2563EB" strokeWidth="3" />
            <circle cx="80" cy="76" r="32" fill="#FDE1C3" stroke="#18181B" strokeWidth="4" />
            {renderEyes(expression === 'normal' ? 'smug' : expression, 73)}
            {/* Monocle */}
            <circle cx="96" cy="73" r="12" fill="rgba(56,189,248,0.4)" stroke="#FACC15" strokeWidth="3" />
            {renderMouth(expression === 'normal' ? 'smug' : expression, 94)}
          </g>
        )}

        {/* GENERAL VEKTÖR — AYT 11 Mechanics Commander */}
        {character === 'general' && (
          <g>
            <path d="M28 154 Q34 108 80 108 Q126 108 132 154 Z" fill="#991B1B" stroke="#18181B" strokeWidth="4" />
            <rect x="44" y="122" width="22" height="10" fill="#FACC15" stroke="#18181B" strokeWidth="2" />
            <rect x="94" y="122" width="22" height="10" fill="#FACC15" stroke="#18181B" strokeWidth="2" />
            <text x="80" y="144" textAnchor="middle" fontSize="12" fontWeight="900" fill="#FEF08A">↗ VEKTÖR</text>
            <circle cx="80" cy="76" r="32" fill="#F5C79C" stroke="#18181B" strokeWidth="4" />
            {/* Military Beret */}
            <path d="M40 58 Q46 28 92 30 Q126 32 120 56 Z" fill="#14532D" stroke="#18181B" strokeWidth="3.5" />
            <text x="88" y="47" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FACC15">↗</text>
            {renderEyes(expression === 'normal' ? 'angry' : expression, 72)}
            <path d="M58 92 L102 92" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}

        {/* DR. İNDÜKSİYON — AYT 11 Electromagnetism Lord */}
        {character === 'induksiyon' && (
          <g>
            {/* Copper Coil Shoulders */}
            <rect x="20" y="110" width="24" height="34" rx="5" fill="#EA580C" stroke="#18181B" strokeWidth="3" />
            <rect x="116" y="110" width="24" height="34" rx="5" fill="#EA580C" stroke="#18181B" strokeWidth="3" />
            <path d="M36 154 Q40 108 80 108 Q120 108 124 154 Z" fill="#1D4ED8" stroke="#18181B" strokeWidth="4" />
            <text x="80" y="138" textAnchor="middle" fontSize="11" fontWeight="900" fill="#FEF08A">⊗ ⊙ B·I·L</text>
            {/* Horseshoe Magnet Crown */}
            <path d="M56 48 V22 Q80 6 104 22 V48" fill="none" stroke="#E11D48" strokeWidth="9" />
            <circle cx="80" cy="76" r="32" fill="#FDE1C3" stroke="#18181B" strokeWidth="4" />
            {renderEyes(expression === 'normal' ? 'smug' : expression, 73)}
            {renderMouth(expression === 'normal' ? 'smug' : expression, 95)}
          </g>
        )}

        {/* BARON ENTROPİ — Mysterious Silhouette */}
        {character === 'baron_shadow' && (
          <g>
            <path d="M24 154 Q34 94 80 94 Q126 94 136 154 Z" fill="#0F172A" stroke="#18181B" strokeWidth="4" />
            <path d="M42 98 Q40 24 80 22 Q120 24 118 98 Z" fill="#1E293B" stroke="#18181B" strokeWidth="4" />
            <polygon points="56,64 72,70 58,74" fill="#FACC15" />
            <polygon points="104,64 88,70 102,74" fill="#FACC15" />
            <text x="80" y="132" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FACC15" fontFamily="monospace">
              ΔS → ∞
            </text>
          </g>
        )}

        {/* BARON ENTROPİ (UNMASKED — FUTURE 2046 VERSION OF PLAYER!) */}
        {character === 'baron_true' && (
          <g>
            <path d="M28 154 Q36 106 80 106 Q124 106 132 154 Z" fill="#1E293B" stroke="#18181B" strokeWidth="4" />
            <path d="M58 110 L80 144 L102 110" fill="#E11D48" stroke="#18181B" strokeWidth="3" />
            <text x="80" y="140" textAnchor="middle" fontSize="10" fontWeight="900" fill="#FEF08A">2046</text>
            <circle cx="80" cy="74" r="34" fill="#FDE1C3" stroke="#18181B" strokeWidth="4" />
            {/* Older messy hair with silver streak */}
            <path
              d="M44 68 Q42 28 78 26 Q116 26 117 66 Q104 46 92 48 Q84 36 74 48 Q58 40 44 68 Z"
              fill="#27272A"
              stroke="#18181B"
              strokeWidth="3.5"
            />
            <path d="M74 30 Q84 34 88 46" stroke="#E2E8F0" strokeWidth="5" fill="none" strokeLinecap="round" />
            {/* Broken Futuristic Monocle */}
            <rect x="85" y="60" width="22" height="16" rx="4" fill="rgba(250,204,21,0.45)" stroke="#18181B" strokeWidth="2.5" />
            {renderEyes(expression, 70)}
            {renderMouth(expression, 92)}
          </g>
        )}
      </svg>
    </div>
  );
};
