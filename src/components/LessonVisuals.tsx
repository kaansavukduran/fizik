import React from 'react';
import type { LessonVisualType } from '../types/game';

interface LessonVisualsProps {
  type: LessonVisualType;
}

export const LessonVisuals: React.FC<LessonVisualsProps> = ({ type }) => {
  switch (type) {
    case 'kisa_muz':
      return (
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', justifyContent: 'center', padding: '0.5rem' }}>
          {[
            ['K', 'Kütle', 'kg'],
            ['I', 'Işık Şid.', 'cd'],
            ['S', 'Sıcaklık', 'K'],
            ['A', 'Akım', 'A'],
            ['M', 'Madde', 'mol'],
            ['U', 'Uzunluk', 'm'],
            ['Z', 'Zaman', 's'],
          ].map(([letter, label, unit]) => (
            <div
              key={letter}
              style={{
                background: '#FEF9C3',
                border: '2.5px solid #18181B',
                borderRadius: 10,
                boxShadow: '3px 3px 0 #18181B',
                padding: '0.45rem 0.65rem',
                textAlign: 'center',
                minWidth: 74,
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.3rem', color: '#E11D48' }}>
                {letter}
              </div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700 }}>{label}</div>
              <div className="font-mono" style={{ fontSize: '0.75rem', color: '#1D4ED8', fontWeight: 700 }}>
                ({unit})
              </div>
            </div>
          ))}
        </div>
      );

    case 'kamyonet':
      return (
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', justifyContent: 'center', padding: '0.5rem' }}>
          {[
            ['K', 'Katıhal'],
            ['A', 'Atom'],
            ['M', 'Mekanik'],
            ['Y', 'Yük. Enerji'],
            ['O', 'Optik'],
            ['N', 'Nükleer'],
            ['E', 'Elektromany.'],
            ['T', 'Termodin.'],
          ].map(([ch, name]) => (
            <div
              key={ch}
              style={{
                background: '#DBEAFE',
                border: '2.5px solid #18181B',
                borderRadius: 10,
                boxShadow: '2px 2px 0 #18181B',
                padding: '0.4rem 0.55rem',
                textAlign: 'center',
                minWidth: 74,
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.25rem', color: '#1E3A8A' }}>
                {ch}
              </div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700 }}>{name}</div>
            </div>
          ))}
        </div>
      );

    case 'density_layers':
      return (
        <svg viewBox="0 0 360 130" style={{ width: '100%', maxWidth: 360, display: 'block', margin: '0 auto' }}>
          <rect x="40" y="10" width="120" height="36" fill="#FEF08A" stroke="#18181B" strokeWidth="3" />
          <text x="100" y="33" textAnchor="middle" fontSize="12" fontWeight="800">Yağ (0.8 g/cm³)</text>
          <rect x="40" y="46" width="120" height="36" fill="#7DD3FC" stroke="#18181B" strokeWidth="3" />
          <text x="100" y="69" textAnchor="middle" fontSize="12" fontWeight="800">Su (1.0 g/cm³)</text>
          <rect x="40" y="82" width="120" height="36" fill="#94A3B8" stroke="#18181B" strokeWidth="3" />
          <text x="100" y="105" textAnchor="middle" fontSize="12" fontWeight="800">Cıva (13.6)</text>
          <text x="255" y="54" textAnchor="middle" fontSize="22" fontWeight="900" fontFamily="monospace" fill="#E11D48">
            d = m / V
          </text>
          <text x="255" y="82" textAnchor="middle" fontSize="12" fontWeight="700" fill="#18181B">
            Yoğun olan DİBE çöker!
          </text>
        </svg>
      );

    case 'durability_cube':
      return (
        <svg viewBox="0 0 380 120" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="35" y="58" width="42" height="42" fill="#34D399" stroke="#18181B" strokeWidth="3" />
          <text x="56" y="114" textAnchor="middle" fontSize="11" fontWeight="800">h → D = 1/h</text>
          <rect x="135" y="16" width="84" height="84" fill="#FB7185" stroke="#18181B" strokeWidth="3" />
          <text x="177" y="114" textAnchor="middle" fontSize="11" fontWeight="800">2h → D = 1/(2h) YARIYA İNER!</text>
          <text x="302" y="52" textAnchor="middle" fontSize="14" fontWeight="900" fill="#18181B">Kesit ∝ k²</text>
          <text x="302" y="76" textAnchor="middle" fontSize="14" fontWeight="900" fill="#E11D48">Ağırlık ∝ k³</text>
        </svg>
      );

    case 'adhesion_cohesion':
      return (
        <svg viewBox="0 0 380 120" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          {/* Water concave meniscus */}
          <rect x="45" y="18" width="90" height="82" fill="#FFFFFF" stroke="#18181B" strokeWidth="3" />
          <path d="M45 48 Q90 68 135 48 L135 100 L45 100 Z" fill="#38BDF8" stroke="#18181B" strokeWidth="2.5" />
          <text x="90" y="116" textAnchor="middle" fontSize="11" fontWeight="800">SU: Adezyon &gt; Kohezyon</text>
          {/* Mercury convex meniscus */}
          <rect x="225" y="18" width="90" height="82" fill="#FFFFFF" stroke="#18181B" strokeWidth="3" />
          <path d="M225 60 Q270 38 315 60 L315 100 L225 100 Z" fill="#94A3B8" stroke="#18181B" strokeWidth="2.5" />
          <text x="270" y="116" textAnchor="middle" fontSize="11" fontWeight="800">CIVA: Kohezyon &gt; Adezyon</text>
        </svg>
      );

    case 'motion_graph':
      return (
        <svg viewBox="0 0 380 125" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="10" y="8" width="360" height="110" rx="10" fill="#162338" stroke="#18181B" strokeWidth="3" />
          <line x1="48" y1="96" x2="210" y2="96" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="48" y1="96" x2="48" y2="24" stroke="#94A3B8" strokeWidth="2.5" />
          <polygon points="48,96 185,34 185,96" fill="rgba(250,204,21,0.35)" />
          <line x1="48" y1="96" x2="185" y2="34" stroke="#FACC15" strokeWidth="3.5" />
          <text x="36" y="34" fill="#FEF08A" fontSize="12" fontWeight="800">v</text>
          <text x="200" y="110" fill="#FEF08A" fontSize="12" fontWeight="800">t</text>
          <text x="132" y="82" fill="#FFFFFF" fontSize="11" fontWeight="800">Alan = Δx</text>
          <text x="285" y="52" textAnchor="middle" fill="#38BDF8" fontSize="12" fontWeight="800">Eğim = İvme (a)</text>
          <text x="285" y="78" textAnchor="middle" fill="#FEF08A" fontSize="12" fontWeight="800">Alan = Yer Değ. (Δx)</text>
        </svg>
      );

    case 'newton_laws':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="135" y="34" width="90" height="52" rx="8" fill="#2563EB" stroke="#18181B" strokeWidth="3" />
          <text x="180" y="65" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">m</text>
          {/* Right Push */}
          <line x1="225" y1="60" x2="325" y2="60" stroke="#059669" strokeWidth="5" />
          <polygon points="325,52 342,60 325,68" fill="#059669" />
          <text x="285" y="48" textAnchor="middle" fill="#065F46" fontSize="13" fontWeight="900">F = 28 N</text>
          {/* Left Friction */}
          <line x1="135" y1="60" x2="58" y2="60" stroke="#E11D48" strokeWidth="5" />
          <polygon points="58,52 40,60 58,68" fill="#E11D48" />
          <text x="86" y="48" textAnchor="middle" fill="#9F1239" fontSize="13" fontWeight="900">f_s = 12 N</text>
          <text x="190" y="106" textAnchor="middle" fill="#18181B" fontSize="13" fontWeight="900" fontFamily="monospace">
            F_net = 28 − 12 = 16 N  ⇒  a = F_net / m
          </text>
        </svg>
      );

    case 'work_zero':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="135" y="48" width="60" height="44" rx="8" fill="#FACC15" stroke="#18181B" strokeWidth="3" />
          <text x="165" y="75" textAnchor="middle" fontSize="12" fontWeight="900">ÇANTA</text>
          {/* Upward force */}
          <line x1="165" y1="48" x2="165" y2="14" stroke="#E11D48" strokeWidth="4" />
          <polygon points="158,18 165,4 172,18" fill="#E11D48" />
          <text x="200" y="24" fill="#E11D48" fontSize="12" fontWeight="900">F (Yukarı)</text>
          {/* Right displacement */}
          <line x1="195" y1="70" x2="295" y2="70" stroke="#2563EB" strokeWidth="4" />
          <polygon points="292,63 308,70 292,77" fill="#2563EB" />
          <text x="260" y="92" fill="#1D4ED8" fontSize="12" fontWeight="900">Δx (Yatay) • 90° ⇒ W = 0!</text>
        </svg>
      );

    case 'energy_bars':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="20" y="12" width="340" height="94" rx="10" fill="#162338" stroke="#18181B" strokeWidth="3" />
          <text x="72" y="34" textAnchor="middle" fill="#FEF08A" fontSize="11" fontWeight="800">TEPE (v=0)</text>
          <rect x="46" y="42" width="52" height="50" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
          <text x="72" y="71" textAnchor="middle" fill="#18181B" fontSize="11" fontWeight="900">E_p %100</text>

          <text x="190" y="34" textAnchor="middle" fill="#FEF08A" fontSize="11" fontWeight="800">ORTA</text>
          <rect x="164" y="42" width="52" height="25" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="164" y="67" width="52" height="25" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
          <text x="190" y="84" textAnchor="middle" fill="#18181B" fontSize="10" fontWeight="900">50 / 50</text>

          <text x="306" y="34" textAnchor="middle" fill="#FEF08A" fontSize="11" fontWeight="800">DİP (h=0)</text>
          <rect x="280" y="42" width="52" height="50" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
          <text x="306" y="71" textAnchor="middle" fill="#18181B" fontSize="11" fontWeight="900">E_k %100</text>
        </svg>
      );

    case 'heat_temp':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="28" y="24" width="110" height="66" rx="10" fill="#FB923C" stroke="#18181B" strokeWidth="3" />
          <text x="83" y="55" textAnchor="middle" fontSize="16" fontWeight="900">80°C</text>
          <text x="83" y="75" textAnchor="middle" fontSize="11" fontWeight="700">SICAK</text>
          <line x1="145" y1="57" x2="228" y2="57" stroke="#E11D48" strokeWidth="6" />
          <polygon points="222,47 242,57 222,67" fill="#E11D48" />
          <text x="190" y="42" textAnchor="middle" fill="#E11D48" fontSize="12" fontWeight="900">ISI AKIŞI (Q)</text>
          <rect x="246" y="24" width="110" height="66" rx="10" fill="#7DD3FC" stroke="#18181B" strokeWidth="3" />
          <text x="301" y="55" textAnchor="middle" fontSize="16" fontWeight="900">20°C</text>
          <text x="301" y="75" textAnchor="middle" fontSize="11" fontWeight="700">SOĞUK</text>
        </svg>
      );

    case 'water_4c':
    case 'thermal_expansion':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="25" y="14" width="330" height="22" fill="#E0F2FE" stroke="#18181B" strokeWidth="2.5" />
          <text x="190" y="30" textAnchor="middle" fontSize="11" fontWeight="800">❄️ BUZ (0°C altında, üstte yüzer!)</text>
          <rect x="25" y="36" width="330" height="32" fill="#38BDF8" stroke="#18181B" strokeWidth="2.5" />
          <text x="190" y="57" textAnchor="middle" fontSize="12" fontWeight="800">0°C → +2°C Su Katmanı</text>
          <rect x="25" y="68" width="330" height="36" fill="#1D4ED8" stroke="#18181B" strokeWidth="2.5" />
          <text x="190" y="91" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="900">🐟 EN YOĞUN SU: +4°C (Gölün Dibi!)</text>
        </svg>
      );

    case 'electroscope_charge':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="22" y="20" width="145" height="75" rx="10" fill="#18181B" stroke="#18181B" strokeWidth="3" />
          <text x="94" y="50" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="900">EBONİT (−) + YÜN (+)</text>
          <text x="94" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">Yünden ebonite e⁻ geçer!</text>
          <rect x="210" y="20" width="148" height="75" rx="10" fill="#38BDF8" stroke="#18181B" strokeWidth="3" />
          <text x="284" y="50" textAnchor="middle" fill="#18181B" fontSize="13" fontWeight="900">CAM (+) + İPEK (−)</text>
          <text x="284" y="74" textAnchor="middle" fill="#18181B" fontSize="11" fontWeight="700">Camdan ipeğe e⁻ geçer!</text>
        </svg>
      );

    case 'faraday_cage':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="105" y="22" width="170" height="76" rx="12" fill="#FEF9C3" stroke="#18181B" strokeWidth="4" strokeDasharray="8 4" />
          <text x="190" y="56" textAnchor="middle" fontSize="16" fontWeight="900" fill="#059669">FARADAY KAFESİ</text>
          <text x="190" y="78" textAnchor="middle" fontSize="13" fontWeight="900" fontFamily="monospace" fill="#18181B">
            E_iç = 0 (TAM GÜVENLİ!)
          </text>
          <text x="52" y="64" textAnchor="middle" fontSize="22">⚡→</text>
          <text x="328" y="64" textAnchor="middle" fontSize="22">→⚡</text>
        </svg>
      );

    default:
      return (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', padding: '0.4rem' }}>
          {['1. KISA MUZ', '2. d=m/V', '3. F=m·a', '4. E_k+E_p', '5. Q=mcΔT', '6. Faraday E=0'].map((s) => (
            <span key={s} className="tag tag-gold" style={{ fontSize: '0.88rem' }}>
              ⚡ {s}
            </span>
          ))}
        </div>
      );
  }
};
