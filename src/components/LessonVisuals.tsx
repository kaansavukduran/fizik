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

    case 'ohm_circuits':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="16" y="14" width="160" height="86" rx="10" fill="#FEF9C3" stroke="#18181B" strokeWidth="3" />
          <text x="96" y="42" textAnchor="middle" fontSize="13" fontWeight="900">SERİ BAĞLAMA</text>
          <text x="96" y="68" textAnchor="middle" fontSize="14" fontWeight="900" fontFamily="monospace" fill="#E11D48">R_eş = R₁ + R₂</text>
          <text x="96" y="88" textAnchor="middle" fontSize="11" fontWeight="700">Akım (I) aynı, V bölünür</text>
          <rect x="200" y="14" width="164" height="86" rx="10" fill="#DBEAFE" stroke="#18181B" strokeWidth="3" />
          <text x="282" y="42" textAnchor="middle" fontSize="13" fontWeight="900">PARALEL BAĞLAMA</text>
          <text x="282" y="68" textAnchor="middle" fontSize="13" fontWeight="900" fontFamily="monospace" fill="#1D4ED8">1/R_eş = 1/R₁ + 1/R₂</text>
          <text x="282" y="88" textAnchor="middle" fontSize="11" fontWeight="700">Voltaj (V) aynı, I bölünür</text>
        </svg>
      );

    case 'magnet_field':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="115" y="42" width="75" height="34" fill="#E11D48" stroke="#18181B" strokeWidth="3" />
          <text x="152" y="64" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">N</text>
          <rect x="190" y="42" width="75" height="34" fill="#2563EB" stroke="#18181B" strokeWidth="3" />
          <text x="227" y="64" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">S</text>
          <path d="M135 42 C135 6, 245 6, 245 42" fill="none" stroke="#18181B" strokeWidth="3" strokeDasharray="5 3" />
          <path d="M135 76 C135 110, 245 110, 245 76" fill="none" stroke="#18181B" strokeWidth="3" strokeDasharray="5 3" />
          <text x="190" y="20" textAnchor="middle" fontSize="11" fontWeight="900" fill="#E11D48">Dışarıda: N → S</text>
        </svg>
      );

    case 'pressure_pascal':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="20" y="16" width="160" height="84" rx="10" fill="#E0F2FE" stroke="#18181B" strokeWidth="3" />
          <text x="100" y="44" textAnchor="middle" fontSize="14" fontWeight="900" fontFamily="monospace" fill="#0369A1">P_sıvı = h · d · g</text>
          <text x="100" y="68" textAnchor="middle" fontSize="12" fontWeight="800">Pascal: F₁/S₁ = F₂/S₂</text>
          <text x="100" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700">Kabın şekline BAĞLI DEĞİL!</text>
          <rect x="200" y="16" width="160" height="84" rx="10" fill="#FEF9C3" stroke="#18181B" strokeWidth="3" />
          <text x="280" y="44" textAnchor="middle" fontSize="13" fontWeight="900" fill="#E11D48">BERNOULLİ İLKESİ</text>
          <text x="280" y="68" textAnchor="middle" fontSize="13" fontWeight="900">Hız ↑ ⇒ Basınç ↓</text>
          <text x="280" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700">Uçak kanadı &amp; uçan çatı!</text>
        </svg>
      );

    case 'buoyancy_archimedes':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="24" y="34" width="332" height="70" fill="#7DD3FC" stroke="#18181B" strokeWidth="3" />
          <rect x="55" y="20" width="54" height="32" fill="#FACC15" stroke="#18181B" strokeWidth="3" />
          <text x="82" y="14" textAnchor="middle" fontSize="10.5" fontWeight="900">Yüzen: F_k=G</text>
          <rect x="162" y="54" width="54" height="32" fill="#34D399" stroke="#18181B" strokeWidth="3" />
          <text x="189" y="14" textAnchor="middle" fontSize="10.5" fontWeight="900">Askıda: F_k=G</text>
          <rect x="270" y="72" width="54" height="32" fill="#FB7185" stroke="#18181B" strokeWidth="3" />
          <text x="297" y="14" textAnchor="middle" fontSize="10.5" fontWeight="900">Batan: F_k&lt;G</text>
        </svg>
      );

    case 'waves_properties':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="10" y="10" width="360" height="95" rx="10" fill="#162338" stroke="#18181B" strokeWidth="3" />
          <path d="M25 60 Q65 18 105 60 T185 60 T265 60 T345 60" fill="none" stroke="#FACC15" strokeWidth="4" />
          <line x1="65" y1="36" x2="225" y2="36" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="145" y="30" textAnchor="middle" fill="#38BDF8" fontSize="12" fontWeight="900">λ (Dalga Boyu)</text>
          <text x="190" y="96" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="900" fontFamily="monospace">
            v = λ · f   |   Hız → Ortam • Frekans → Kaynak!
          </text>
        </svg>
      );

    case 'optics_mirrors':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="12" y="10" width="356" height="95" rx="10" fill="#162338" stroke="#18181B" strokeWidth="3" />
          <path d="M295 22 Q325 58 295 94" fill="none" stroke="#38BDF8" strokeWidth="6" />
          <line x1="30" y1="58" x2="310" y2="58" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="40" y1="32" x2="302" y2="32" stroke="#FACC15" strokeWidth="3" />
          <line x1="302" y1="32" x2="180" y2="90" stroke="#F43F5E" strokeWidth="3" />
          <circle cx="242" cy="58" r="5" fill="#10B981" />
          <text x="242" y="49" textAnchor="middle" fill="#10B981" fontSize="12" fontWeight="900">F (Odak)</text>
          <text x="115" y="90" fill="#FEF08A" fontSize="11.5" fontWeight="800">Paralel gelen → Odaktan geçer!</text>
        </svg>
      );

    case 'optics_refraction':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="16" y="14" width="165" height="86" rx="10" fill="#E0F2FE" stroke="#18181B" strokeWidth="3" />
          <text x="98" y="42" textAnchor="middle" fontSize="12.5" fontWeight="900">SNELL &amp; TAM YANSIMA</text>
          <text x="98" y="64" textAnchor="middle" fontSize="13" fontWeight="900" fontFamily="monospace" fill="#1D4ED8">n₁·sinθ₁ = n₂·sinθ₂</text>
          <text x="98" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700">Çok yoğundan → Aza tam yansıma!</text>
          <rect x="198" y="14" width="166" height="86" rx="10" fill="#FEF9C3" stroke="#18181B" strokeWidth="3" />
          <text x="281" y="42" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#E11D48">GÖZ KUSURU ŞİFRESİ</text>
          <text x="281" y="65" textAnchor="middle" fontSize="12" fontWeight="900">MY-KK: Miyop → Kalın</text>
          <text x="281" y="85" textAnchor="middle" fontSize="12" fontWeight="900">Hİ-İK: Hiperm. → İnce</text>
        </svg>
      );

    case 'vectors_river':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="14" y="14" width="352" height="86" rx="10" fill="#E0F2FE" stroke="#18181B" strokeWidth="3" />
          <line x1="65" y1="84" x2="65" y2="26" stroke="#2563EB" strokeWidth="4" />
          <line x1="65" y1="26" x2="155" y2="26" stroke="#EA580C" strokeWidth="4" />
          <line x1="65" y1="84" x2="155" y2="26" stroke="#059669" strokeWidth="4.5" />
          <text x="268" y="46" textAnchor="middle" fontSize="13" fontWeight="900" fontFamily="monospace">v_bağıl = v_gözlenen − v_gözlemci</text>
          <text x="268" y="74" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#E11D48">t_karşı = d / v_y (akıntıdan bağımsız!)</text>
        </svg>
      );

    case 'kinematics_graphs':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="14" y="14" width="352" height="86" rx="10" fill="#162338" stroke="#18181B" strokeWidth="3" />
          <text x="190" y="42" textAnchor="middle" fill="#FEF08A" fontSize="15" fontWeight="900" fontFamily="monospace">
            x–t  ──(Eğim)──▶  v–t  ──(Eğim)──▶  a–t
          </text>
          <text x="190" y="72" textAnchor="middle" fill="#38BDF8" fontSize="15" fontWeight="900" fontFamily="monospace">
            x–t  ◀──(Alan)──  v–t  ◀──(Alan)──  a–t
          </text>
          <text x="190" y="92" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700">
            v² = v₀² + 2aΔx  |  Δx = v₀t + ½at²
          </text>
        </svg>
      );

    case 'projectile_motion':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="14" y="10" width="352" height="94" rx="10" fill="#FEF9C3" stroke="#18181B" strokeWidth="3" />
          <path d="M40 92 Q190 4 340 92" fill="none" stroke="#E11D48" strokeWidth="4" strokeDasharray="6 4" />
          <circle cx="190" cy="48" r="8" fill="#2563EB" stroke="#18181B" strokeWidth="2.5" />
          <line x1="190" y1="48" x2="245" y2="48" stroke="#059669" strokeWidth="4" />
          <text x="250" y="42" fontSize="11" fontWeight="900" fill="#059669">v_x SABİT!</text>
          <text x="190" y="96" textAnchor="middle" fontSize="11.5" fontWeight="900">Tepe: v_y = 0 ama v = v_x ve a = g!</text>
        </svg>
      );

    case 'momentum_collision':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="14" y="14" width="352" height="86" rx="10" fill="#DBEAFE" stroke="#18181B" strokeWidth="3" />
          <circle cx="95" cy="52" r="20" fill="#2563EB" stroke="#18181B" strokeWidth="3" />
          <text x="95" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">m₁v₁</text>
          <text x="155" y="57" textAnchor="middle" fontSize="22" fontWeight="900">💥</text>
          <circle cx="215" cy="52" r="20" fill="#E11D48" stroke="#18181B" strokeWidth="3" />
          <text x="215" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">m₂v₂</text>
          <text x="305" y="50" textAnchor="middle" fontSize="13" fontWeight="900" fontFamily="monospace">I = F·Δt = Δp</text>
          <text x="305" y="72" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065F46">Σp_ilk = Σp_son</text>
        </svg>
      );

    case 'torque_balance':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <line x1="45" y1="54" x2="335" y2="54" stroke="#18181B" strokeWidth="7" strokeLinecap="round" />
          <polygon points="175,88 190,56 205,88" fill="#FACC15" stroke="#18181B" strokeWidth="3" />
          <rect x="65" y="24" width="34" height="28" fill="#E11D48" stroke="#18181B" strokeWidth="2.5" />
          <rect x="275" y="24" width="34" height="28" fill="#2563EB" stroke="#18181B" strokeWidth="2.5" />
          <text x="190" y="106" textAnchor="middle" fontSize="13" fontWeight="900" fontFamily="monospace">
            τ = F · d · sinθ   |   Denge: ΣF = 0 ve Στ = 0
          </text>
        </svg>
      );

    case 'simple_machines':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="14" y="12" width="352" height="90" rx="10" fill="#FEF3C7" stroke="#18181B" strokeWidth="3" />
          <circle cx="95" cy="54" r="24" fill="#94A3B8" stroke="#18181B" strokeWidth="3.5" />
          <circle cx="148" cy="54" r="14" fill="#FACC15" stroke="#18181B" strokeWidth="3.5" />
          <text x="268" y="42" textAnchor="middle" fontSize="13" fontWeight="900" fill="#E11D48">İŞTEN KAZANÇ YOKTUR!</text>
          <text x="268" y="66" textAnchor="middle" fontSize="12" fontWeight="900" fontFamily="monospace">n₁·r₁ = n₂·r₂  |  h = n·a</text>
          <text x="268" y="88" textAnchor="middle" fontSize="11" fontWeight="700">Kuvvet kazancı = Yoldan kayıp</text>
        </svg>
      );

    case 'electric_plates':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="14" y="10" width="352" height="94" rx="10" fill="#162338" stroke="#18181B" strokeWidth="3" />
          <line x1="45" y1="28" x2="210" y2="28" stroke="#E11D48" strokeWidth="6" />
          <line x1="45" y1="86" x2="210" y2="86" stroke="#38BDF8" strokeWidth="6" />
          <text x="30" y="34" fill="#FCA5A5" fontSize="14" fontWeight="900">+</text>
          <text x="30" y="91" fill="#7DD3FC" fontSize="16" fontWeight="900">−</text>
          <path d="M50 58 Q130 58 205 34" fill="none" stroke="#FACC15" strokeWidth="3.5" />
          <text x="292" y="44" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="900" fontFamily="monospace">E = V / d</text>
          <text x="292" y="68" textAnchor="middle" fill="#38BDF8" fontSize="13" fontWeight="900" fontFamily="monospace">W = q · V</text>
          <text x="292" y="90" textAnchor="middle" fill="#34D399" fontSize="12" fontWeight="900" fontFamily="monospace">C = εA/d | Q=CV</text>
        </svg>
      );

    case 'magnetic_right_hand':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="14" y="10" width="352" height="94" rx="10" fill="#FEF9C3" stroke="#18181B" strokeWidth="3" />
          <circle cx="70" cy="54" r="22" fill="#FFFFFF" stroke="#18181B" strokeWidth="3.5" />
          <circle cx="70" cy="54" r="6" fill="#E11D48" />
          <text x="70" y="94" textAnchor="middle" fontSize="11" fontWeight="900">⊙ Sayfa DIŞINA</text>
          <circle cx="155" cy="54" r="22" fill="#FFFFFF" stroke="#18181B" strokeWidth="3.5" />
          <path d="M145 44 L165 64 M165 44 L145 64" stroke="#2563EB" strokeWidth="4" />
          <text x="155" y="94" textAnchor="middle" fontSize="11" fontWeight="900">⊗ Sayfa İÇİNE</text>
          <text x="280" y="46" textAnchor="middle" fontSize="14" fontWeight="900" fontFamily="monospace" fill="#18181B">F = B·I·L</text>
          <text x="280" y="70" textAnchor="middle" fontSize="14" fontWeight="900" fontFamily="monospace" fill="#E11D48">F = q·v·B</text>
          <text x="280" y="92" textAnchor="middle" fontSize="11" fontWeight="800">Aynı yön ÇEKER, Zıt İTER!</text>
        </svg>
      );

    case 'induction_ac':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="14" y="10" width="352" height="94" rx="10" fill="#162338" stroke="#18181B" strokeWidth="3" />
          <text x="190" y="38" textAnchor="middle" fill="#FEF08A" fontSize="13.5" fontWeight="900" fontFamily="monospace">
            Faraday/Lenz: ε = −ΔΦ / Δt   |   ε = B·v·L
          </text>
          <text x="190" y="66" textAnchor="middle" fill="#38BDF8" fontSize="13" fontWeight="900" fontFamily="monospace">
            RLC Rezonans: X_L = X_C   |   Trafo: V_p/V_s = N_p/N_s
          </text>
          <text x="190" y="90" textAnchor="middle" fill="#FCA5A5" fontSize="11.5" fontWeight="800">
            Transformatör SADECE Alternatif Akım (AC) ile çalışır!
          </text>
        </svg>
      );

    case 'circular_motion':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <circle cx="95" cy="58" r="38" fill="none" stroke="#2563EB" strokeWidth="4" />
          <circle cx="95" cy="20" r="8" fill="#E11D48" stroke="#18181B" strokeWidth="2.5" />
          <line x1="95" y1="20" x2="145" y2="20" stroke="#059669" strokeWidth="3.5" />
          <line x1="95" y1="20" x2="95" y2="54" stroke="#E11D48" strokeWidth="3.5" />
          <text x="260" y="42" textAnchor="middle" fontSize="14" fontWeight="900" fontFamily="monospace">v = ω·r  |  F_m = mv²/r</text>
          <text x="260" y="68" textAnchor="middle" fontSize="12" fontWeight="800" fill="#E11D48">Merkezcil = Merkeze NET Kuvvet!</text>
          <text x="260" y="90" textAnchor="middle" fontSize="11" fontWeight="700">Diyagramda merkezkaç ÇİZİLMEZ!</text>
        </svg>
      );

    case 'angular_momentum':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="14" y="12" width="352" height="90" rx="10" fill="#E0F2FE" stroke="#18181B" strokeWidth="3" />
          <text x="190" y="42" textAnchor="middle" fontSize="15" fontWeight="900" fontFamily="monospace" fill="#1E3A8A">
            L = I · ω = m · v · r  (Dış τ = 0 ⇒ L SABİT!)
          </text>
          <text x="190" y="68" textAnchor="middle" fontSize="13" fontWeight="800" fill="#E11D48">
            Kollar kapanırsa I ↓ ⇒ ω ↑ (Buz Patencisi!)
          </text>
          <text x="190" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700">
            Yuvarlanan teker: Alt nokta = 0, Merkez = v, Tepe = 2v
          </text>
        </svg>
      );

    case 'kepler_gravity':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="14" y="10" width="352" height="94" rx="10" fill="#090D16" stroke="#18181B" strokeWidth="3" />
          <ellipse cx="115" cy="58" rx="82" ry="34" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          <circle cx="80" cy="58" r="14" fill="#FACC15" />
          <circle cx="197" cy="58" r="7" fill="#10B981" />
          <text x="288" y="42" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="900" fontFamily="monospace">F = G·m₁m₂ / d²</text>
          <text x="288" y="66" textAnchor="middle" fill="#38BDF8" fontSize="13" fontWeight="900" fontFamily="monospace">R³ / T² = Sabit</text>
          <text x="288" y="88" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="700">Merkezde g=0, Yüzeyde MAX!</text>
        </svg>
      );

    case 'shm_pendulum':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="16" y="14" width="164" height="86" rx="10" fill="#FEF9C3" stroke="#18181B" strokeWidth="3" />
          <text x="98" y="40" textAnchor="middle" fontSize="13" fontWeight="900" fill="#E11D48">YAY SARKACI: TaMeK</text>
          <text x="98" y="66" textAnchor="middle" fontSize="14" fontWeight="900" fontFamily="monospace">T = 2π √(m / k)</text>
          <text x="98" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700">g’ye (yerçekimine) BAĞLI DEĞİL!</text>
          <rect x="200" y="14" width="164" height="86" rx="10" fill="#D1FAE5" stroke="#18181B" strokeWidth="3" />
          <text x="282" y="40" textAnchor="middle" fontSize="13" fontWeight="900" fill="#065F46">BASİT SARKAÇ: ToLGa</text>
          <text x="282" y="66" textAnchor="middle" fontSize="14" fontWeight="900" fontFamily="monospace">T = 2π √(L / g)</text>
          <text x="282" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700">Kütleye (m) BAĞLI DEĞİL!</text>
        </svg>
      );

    case 'wave_interference':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="14" y="10" width="352" height="94" rx="10" fill="#162338" stroke="#18181B" strokeWidth="3" />
          <text x="190" y="40" textAnchor="middle" fill="#FEF08A" fontSize="16" fontWeight="900" fontFamily="monospace">
            Δx = (L · λ) / (d · n)   ["Lamba / Dana"]
          </text>
          <text x="190" y="68" textAnchor="middle" fill="#38BDF8" fontSize="12.5" fontWeight="800">
            Doppler: Yaklaşırsa f ↑ (Tiz / Mavi), Uzaklaşırsa f ↓ (Pes / Kırmızı)
          </text>
          <text x="190" y="90" textAnchor="middle" fill="#34D399" fontSize="11.5" fontWeight="800">
            EM Dalgalar yüksüzdür → E ve B alanında SAPMAZLAR!
          </text>
        </svg>
      );

    case 'bohr_quarks':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="14" y="12" width="166" height="90" rx="10" fill="#DBEAFE" stroke="#18181B" strokeWidth="3" />
          <text x="97" y="38" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1E3A8A">KUARK MUTFAĞI</text>
          <text x="97" y="62" textAnchor="middle" fontSize="13" fontWeight="900" fontFamily="monospace">Proton = u u d (+1)</text>
          <text x="97" y="84" textAnchor="middle" fontSize="13" fontWeight="900" fontFamily="monospace">Nötron = u d d (0)</text>
          <rect x="198" y="12" width="168" height="90" rx="10" fill="#FFE4E6" stroke="#18181B" strokeWidth="3" />
          <text x="282" y="38" textAnchor="middle" fontSize="13" fontWeight="900" fill="#9F1239">BOHR &amp; RADYOAKTİVİTE</text>
          <text x="282" y="62" textAnchor="middle" fontSize="11.5" fontWeight="800">Foton = Ya Hep Ya Hiç!</text>
          <text x="282" y="84" textAnchor="middle" fontSize="11.5" fontWeight="800">γ ışıması: Z ve A DEĞİŞMEZ!</text>
        </svg>
      );

    case 'photoelectric_relativity':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="14" y="10" width="352" height="94" rx="10" fill="#162338" stroke="#18181B" strokeWidth="3" />
          <text x="190" y="38" textAnchor="middle" fill="#FEF08A" fontSize="15" fontWeight="900" fontFamily="monospace">
            E_foton = E_bağlanma + E_k,max   |   λ = h / p
          </text>
          <text x="190" y="66" textAnchor="middle" fill="#38BDF8" fontSize="12.5" fontWeight="800">
            Frekans ↑ ⇒ E_k ↑  |  Işık Şiddeti ↑ ⇒ Elektron Sayısı (i_max) ↑
          </text>
          <text x="190" y="90" textAnchor="middle" fill="#FCA5A5" fontSize="11.5" fontWeight="800">
            Özel Görelilik: Işık hızı c tüm gözlemciler için SABİTTİR!
          </text>
        </svg>
      );

    case 'modern_tech':
      return (
        <svg viewBox="0 0 380 115" style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}>
          <rect x="14" y="12" width="166" height="90" rx="10" fill="#D1FAE5" stroke="#18181B" strokeWidth="3" />
          <text x="97" y="38" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#065F46">ZARARSIZ (İYONLAŞTIRMAZ)</text>
          <text x="97" y="62" textAnchor="middle" fontSize="12" fontWeight="800">MR (Radyo Dalgası)</text>
          <text x="97" y="84" textAnchor="middle" fontSize="12" fontWeight="800">Ultrason &amp; Sonar (SES!)</text>
          <rect x="198" y="12" width="168" height="90" rx="10" fill="#FEF9C3" stroke="#18181B" strokeWidth="3" />
          <text x="282" y="38" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#9A3412">X / GAMA &amp; SÜPER İLETKEN</text>
          <text x="282" y="62" textAnchor="middle" fontSize="12" fontWeight="800">Röntgen, BT (X) | PET (γ)</text>
          <text x="282" y="84" textAnchor="middle" fontSize="12" fontWeight="800">Meissner → Maglev Tren!</text>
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
