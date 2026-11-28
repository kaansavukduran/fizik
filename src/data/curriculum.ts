import type {
  CharacterId,
  CurriculumEpisodeMeta,
  EasterEggDef,
  SeasonMeta,
} from '../types/game';

export const CHARACTERS: Record<
  CharacterId,
  { name: string; role: string; badgeBg: string; badgeText: string }
> = {
  efe: { name: 'Efe', role: '12-F YKS Öğrencisi', badgeBg: '#2563EB', badgeText: '#FFFFFF' },
  sensei: { name: 'Fizik Sensei (Usta Hikmet)', role: 'Eski CERN Stajyeri & Mentor', badgeBg: '#FACC15', badgeText: '#18181B' },
  pisi: { name: 'Pisi-0', role: 'Kuantum Zaman Gözlemcisi Kedi', badgeBg: '#EA580C', badgeText: '#FFFFFF' },
  zeynep: { name: 'Zeynep "Deney Tüpü"', role: 'Bilim & Kodeks Hacker’ı', badgeBg: '#059669', badgeText: '#FFFFFF' },
  nuri: { name: 'Kantinci Nuri Abi', role: 'Tost & Termodinamik Filozofu', badgeBg: '#D97706', badgeText: '#FFFFFF' },
  sabri: { name: 'Sürtünmesiz Sabri', role: 'Yasasızlar Konseyi — Teflon Patenci', badgeBg: '#E11D48', badgeText: '#FFFFFF' },
  termo: { name: 'Termo-Tiran', role: 'Yasasızlar Konseyi — Buz & Alev İkizi', badgeBg: '#0284C7', badgeText: '#FFFFFF' },
  sakir: { name: 'Şimşek Şakir', role: 'Yasasızlar Konseyi — Yün Kazak Trolü', badgeBg: '#CA8A04', badgeText: '#18181B' },
  amper: { name: 'Amper Ajanı', role: 'Kısa Devre & Mıknatıs Mafyası', badgeBg: '#EAB308', badgeText: '#18181B' },
  girdap: { name: 'Girdap Kaptanı', role: 'Basınç & Arşimet Korsanı', badgeBg: '#0369A1', badgeText: '#FFFFFF' },
  desibel: { name: 'DJ Desibel', role: 'Rezonans & Dalga Teröristi', badgeBg: '#DB2777', badgeText: '#FFFFFF' },
  kont: { name: 'Kont Kırılım', role: 'Optik İllüzyonist (TYT Final Boss)', badgeBg: '#0F766E', badgeText: '#FFFFFF' },
  general: { name: 'General Vektör', role: 'Mancınık & Tork Komutanı', badgeBg: '#B91C1C', badgeText: '#FFFFFF' },
  induksiyon: { name: 'Dr. İndüksiyon', role: 'Sol El Devrimi & Tesla Lordu', badgeBg: '#1D4ED8', badgeText: '#FFFFFF' },
  baron_shadow: { name: '??? (Baron Entropi)', role: 'Yasasızlar Konseyi Lideri', badgeBg: '#18181B', badgeText: '#FACC15' },
  baron_true: { name: 'Baron Entropi (2046’daki SEN)', role: 'Alternatif Gelecekteki Halimiz', badgeBg: '#9F1239', badgeText: '#FEF08A' },
  narrator: { name: 'EVREN SİSTEMİ [Universe.ini]', role: 'Kozmik Bildirim', badgeBg: '#162338', badgeText: '#FEF08A' },
};

export const SEASONS: SeasonMeta[] = [
  {
    id: 1,
    exam: 'TYT',
    grade: '9. Sınıf',
    title: 'SEZON 1: OKULDA KAOS',
    subtitle: 'Sürtünmesiz koridorlar, tavanda yüzen kediler ve çay krizi!',
    accentColor: '#2563EB',
    bossName: 'Sürtünmesiz Sabri & Termo-Tiran',
    twistNote: 'TWIST 1: Kıyamet sadece okulda değil — Uyduya sıçradı!',
  },
  {
    id: 2,
    exam: 'TYT',
    grade: '10. Sınıf',
    title: 'SEZON 2: ŞEHİRDE DALGA VE IŞIK SAVAŞI',
    subtitle: 'Elektrik şebekesi, basınç fırtınası, rezonans ve ayna labirenti!',
    accentColor: '#059669',
    bossName: 'Kont Kırılım (TYT Finali)',
    twistNote: 'TWIST 2: AYT Gerçek Fizik Motoru Aktif + Pisi-0’nun Sırrı!',
  },
  {
    id: 3,
    exam: 'AYT',
    grade: '11. Sınıf',
    title: 'SEZON 3: GERÇEK FİZİK MOTORU',
    subtitle: 'Vektörler, mancınık atışları, tork kulesi ve Sağ El Dojosu!',
    accentColor: '#EA580C',
    bossName: 'General Vektör & Dr. İndüksiyon',
  },
  {
    id: 4,
    exam: 'AYT',
    grade: '12. Sınıf',
    title: 'SEZON 4: KOZMİK FİNAL & KUANTUM KIYAMETİ',
    subtitle: 'Çembersel yörünge, Kepler, Young girişimi, Kuarklar ve Görelilik!',
    accentColor: '#E11D48',
    bossName: 'BARON ENTROPİ (Büyük Final)',
    twistNote: 'TWIST 3: Baron Entropi’nin maskesi düşer — 2046’daki SEN!',
  },
];

export const CURRICULUM_EPISODES: CurriculumEpisodeMeta[] = [
  // SEZON 1 — TYT 9. SINIF
  {
    id: 1, season: 1, code: 'EP-01', title: 'KISA MUZ ve Kayıp Birimler',
    yksTopic: 'Fizik Bilimine Giriş',
    subtopics: 'Alt dallar (KAMYONET), Temel/Türetilmiş (KISA MUZ), Skaler/Vektörel, SI & Bilim Merkezleri',
    playable: true,
  },
  {
    id: 2, season: 1, code: 'EP-02', title: 'Tavanda Yüzen Kediler & Dev Karınca',
    yksTopic: 'Madde ve Özellikleri',
    subtopics: 'Kütle, Hacim, Özkütle (d=m/V), Dayanıklılık (1/h), Adezyon, Kohezyon, Yüzey Gerilimi, Kılcallık',
    playable: true,
  },
  {
    id: 3, season: 1, code: 'EP-03', title: 'Sürtünmesiz Koridor Faciası',
    yksTopic: 'Hareket ve Kuvvet',
    subtopics: 'Konum, Yer Değiştirme, Sürat/Hız, İvme, x-t & v-t Grafikleri, Newton Yasaları, Sürtünme',
    playable: true,
  },
  {
    id: 4, season: 1, code: 'EP-04', title: 'Okul Çatısından Çanta Kurtarma',
    yksTopic: 'İş, Güç ve Enerji',
    subtopics: 'Fiziksel İş, Güç, Kinetik & Potansiyel Enerji, Mekanik Enerji Korunumu, Verim',
    playable: true,
  },
  {
    id: 5, season: 1, code: 'EP-05', title: 'Termo-Tiran’ın Çay Krizi',
    yksTopic: 'Isı, Sıcaklık ve Genleşme',
    subtopics: 'Isı/Sıcaklık/İç Enerji, Termometreler, Q=mcΔT, Hâl Değişimi, Isıl Denge, Genleşme, +4°C Su',
    playable: true,
  },
  {
    id: 6, season: 1, code: 'EP-06', title: 'Şimşek Şakir’in Yün Kazağı',
    yksTopic: 'Elektrostatik',
    subtopics: 'Sürtünme/Dokunma/Etki ile Elektriklenme, Elektroskop, Faraday Kafesi, Coulomb Giriş',
    playable: true,
  },
  {
    id: 7, season: 1, code: 'BOSS-1', title: 'Sürtünmesiz Sabri & Termo-Tiran İttifakı',
    yksTopic: 'Sezon 1 Final Boss (9. Sınıf Karma)',
    subtopics: '3 Fazlı Boss Savaşı + TWIST 1: Uydu Kıyameti!',
    isBoss: true, playable: true,
  },

  // SEZON 2 — TYT 10. SINIF (ALL PLAYABLE!)
  {
    id: 8, season: 2, code: 'EP-08', title: 'Kısa Devre Çetesi',
    yksTopic: 'Elektrik Akımı ve Devreleri',
    subtopics: 'Ohm Yasası (V=IR), Direnç (ρL/A), Seri/Paralel, Lamba Parlaklığı, Ampermetre/Voltmetre',
    playable: true,
  },
  {
    id: 9, season: 2, code: 'EP-09', title: 'Kuzey Neresiydi Ya?',
    yksTopic: 'Mıknatıslar ve Manyetizma',
    subtopics: 'Mıknatıs Kutupları, Alan Çizgileri, Akım Geçen Tel, Elektromıknatıs, Dünya’nın Manyetik Alanı',
    playable: true,
  },
  {
    id: 10, season: 2, code: 'EP-10', title: 'Uçan Çatılar & Torricelli Barı',
    yksTopic: 'Basınç',
    subtopics: 'Katı (G/S), Sıvı (hdg), Pascal (Su Cenderesi), Gaz/Torricelli, Bernoulli İlkesi',
    playable: true,
  },
  {
    id: 11, season: 2, code: 'EP-11', title: 'Girdap Kaptanı’nın Batmaz Gemisi',
    yksTopic: 'Sıvıların Kaldırma Kuvveti',
    subtopics: 'Arşimet Prensibi (V_batan·d_sıvı·g), Yüzen/Askıda/Batan, Taşırma Kapları, Gaz Kaldırması',
    playable: true,
  },
  {
    id: 12, season: 2, code: 'EP-12', title: 'DJ Desibel’in Rezonans Konseri',
    yksTopic: 'Dalgalar (Yay, Su, Ses, Deprem)',
    subtopics: 'v=λf, Yay Atmaları, Su Dalgaları (Derinlik-Hız), Ses Yüksekliği/Şiddeti/Rezonans, Deprem',
    playable: true,
  },
  {
    id: 13, season: 2, code: 'EP-13', title: 'Klonlanmış Kont',
    yksTopic: 'Optik I: Aydınlanma, Gölge ve Aynalar',
    subtopics: 'Işık Akısı, Aydınlanma (I/d²), Tam/Yarı Gölge, Düzlem/Çukur/Tümsek Aynalar',
    playable: true,
  },
  {
    id: 14, season: 2, code: 'EP-14', title: 'Gökkuşağı Hapishanesi',
    yksTopic: 'Optik II: Kırılma, Mercekler ve Renk',
    subtopics: 'Snell, Sınır Açısı, Tam Yansıma (Fiber), Mercekler, Miyop/Hipermetrop, RGB/CMY Filtre',
    playable: true,
  },
  {
    id: 15, season: 2, code: 'BOSS-2', title: 'Kont Kırılım & TYT Büyük Finali',
    yksTopic: 'TYT Final Boss + TWIST 2',
    subtopics: 'Tüm TYT Kombo + AYT Gerçek Fizik Motoru Açılışı & Pisi-0’nun Sırrı!',
    isBoss: true, playable: true,
  },

  // SEZON 3 — AYT 11. SINIF (ALL PLAYABLE!)
  {
    id: 16, season: 3, code: 'EP-16', title: 'Nehirde Kaybolan Servis',
    yksTopic: 'Vektörler & Bağıl Hareket',
    subtopics: 'Uç Uca/Bileşenler, Özel Açılar (60°/90°/120°), Bağıl Hız ve Nehir Problemleri',
    playable: true,
  },
  {
    id: 17, season: 3, code: 'EP-17', title: 'Eğik Düzlem Asansörü',
    yksTopic: 'Newton Yasaları (İleri) & Sabit İvmeli Hareket',
    subtopics: 'Eğik Düzlem, Atwood, Asansör/Eylemsizlik, Kinematik Denklemler & x–v–a Grafikleri',
    playable: true,
  },
  {
    id: 18, season: 3, code: 'EP-18', title: 'General Vektör’ün Silgi Mancınığı',
    yksTopic: 'İki Boyutta Hareket — Atışlar',
    subtopics: 'Serbest Düşme, Limit Hız, Düşey, Yatay ve Eğik Atış (h_max, menzil, 45°)',
    playable: true,
  },
  {
    id: 19, season: 3, code: 'EP-19', title: 'Süper Çarpışma Arenası',
    yksTopic: 'İş-Güç-Enerji II & İtme-Momentum',
    subtopics: 'Yay Enerjisi (½kx²), F–x Alanı, İtme (I=Δp), Momentum Korunumu, Esnek/Esnek Olmayan Çarpışmalar',
    playable: true,
  },
  {
    id: 20, season: 3, code: 'EP-20', title: 'Yıkılmayan Tost Kulesi',
    yksTopic: 'Kuvvet, Tork, Denge & Kütle Merkezi',
    subtopics: 'Tork (Fd·sinθ), Lami Teoremi, Kütle/Ağırlık Merkezi & Parça Ekleme/Çıkarma',
    playable: true,
  },
  {
    id: 21, season: 3, code: 'EP-21', title: 'Archimedes’in Kaldıraç Fabrikası',
    yksTopic: 'Basit Makineler',
    subtopics: 'Sabit/Hareketli Makara, Palanga, Kaldıraç, Çıkrık, Dişli/Kasnak ve Vida (h=na)',
    playable: true,
  },
  {
    id: 22, season: 3, code: 'EP-22', title: 'Yüklü Parçacık Slalomu',
    yksTopic: 'Elektrik Alan, Potansiyel, Paralel Levhalar & Sığa',
    subtopics: 'Coulomb, E, V, E_p, Paralel Levha (E=V/d, W=qV) ve Kondansatörler (C=εA/d, Q=CV)',
    playable: true,
  },
  {
    id: 23, season: 3, code: 'EP-23', title: 'Sağ El Kuralı Dojosu',
    yksTopic: 'Manyetik Alan ve Manyetik Kuvvet',
    subtopics: 'Düz Tel/Halka/Bobin, F=BIL, Paralel Teller, Lorentz Kuvveti (F=qvB, r=mv/qB)',
    playable: true,
  },
  {
    id: 24, season: 3, code: 'EP-24', title: 'Dr. İndüksiyon’un Kulesi',
    yksTopic: 'İndüksiyon, Alternatif Akım & Transformatörler',
    subtopics: 'Akı (Φ), Faraday/Lenz, ε=BvL, Özindüksiyon, RLC Rezonans (X_L=X_C) ve Transformatörler',
    playable: true,
  },
  {
    id: 25, season: 3, code: 'BOSS-3', title: 'Mega-Mecha Robot Savaşı',
    yksTopic: 'Sezon 3 Final Boss (11. Sınıf Karma)',
    subtopics: 'General Vektör + Dr. İndüksiyon 3 Fazlı AYT Boss!',
    isBoss: true, playable: true,
  },

  // SEZON 4 — AYT 12. SINIF (ALL PLAYABLE!)
  {
    id: 26, season: 4, code: 'EP-26', title: 'Lunapark Virajı & Yapay Yerçekimi',
    yksTopic: 'Düzgün Çembersel Hareket',
    subtopics: 'Açısal/Çizgisel Hız (v=ωr), Merkezcil Kuvvet, Yatay/Eğimli Viraj, Silindir ve Düşey Çember',
    playable: true,
  },
  {
    id: 27, season: 4, code: 'EP-27', title: 'Buz Patencisi Uzay İstasyonu',
    yksTopic: 'Dönme, Yuvarlanma & Açısal Momentum',
    subtopics: 'Yuvarlanma (v_üst=2v, v_alt=0), Eylemsizlik Momenti (I), Dönme E_k, L=Iω Korunumu',
    playable: true,
  },
  {
    id: 28, season: 4, code: 'EP-28', title: 'Ay Nereye Gidiyor?!',
    yksTopic: 'Kütle Çekim ve Kepler Yasaları',
    subtopics: 'Evrensel Kütle Çekim, Gezegen İçi/Dışı g, Uydu Hızı, Kurtulma Enerjisi, Kepler 1-2-3 (R³/T²)',
    playable: true,
  },
  {
    id: 29, season: 4, code: 'EP-29', title: 'Sarkaç Saati & Yay Kapanı',
    yksTopic: 'Basit Harmonik Hareket (BHH)',
    subtopics: 'Geri Çağırıcı Kuvvet, v_max & a_max, Yay Sarkacı (TaMeK) ve Basit Sarkaç (ToLGa)',
    playable: true,
  },
  {
    id: 30, season: 4, code: 'EP-30', title: 'Young Deneyi & Doppler Takibi',
    yksTopic: 'Dalga Mekaniği & Elektromanyetik Dalgalar',
    subtopics: 'Su Kırınımı/Girişimi, Çift/Tek Yarık (Δx=Lλ/dn), Doppler Olayı ve EM Spektrum',
    playable: true,
  },
  {
    id: 31, season: 4, code: 'EP-31', title: 'Kuark Mutfağı',
    yksTopic: 'Atom Modelleri, Parçacık Fiziği & Radyoaktivite',
    subtopics: 'Bohr Atomu, Franck-Hertz, Big Bang, Standart Model (uud/udd, Bozon), α/β/γ, Fisyon/Füzyon',
    playable: true,
  },
  {
    id: 32, season: 4, code: 'EP-32', title: 'Işık Hızında Çay',
    yksTopic: 'Modern Fizik (Görelilik, Fotoelektrik, Compton)',
    subtopics: 'Michelson-Morley, Özel Görelilik, Kara Cisim, Fotoelektrik (E_f=E_0+E_k), Compton, de Broglie',
    playable: true,
  },
  {
    id: 33, season: 4, code: 'EP-33', title: 'Hastane + CERN Süper Üssü',
    yksTopic: 'Modern Fiziğin Teknolojideki Uygulamaları',
    subtopics: 'MR, Röntgen, BT, PET, Ultrason, Radar, Sonar, Diyot/LED/Transistör, Süper İletken/Maglev, LASER',
    playable: true,
  },
  {
    id: 34, season: 4, code: 'FİNAL', title: 'BARON ENTROPİ vs. SEN',
    yksTopic: 'Büyük Final Boss + TWIST 3',
    subtopics: 'Maske Düşer (2046’daki SEN)! 4 Fazlı Büyük TYT+AYT Fizik Senfonisi!',
    isBoss: true, playable: true,
  },
];

export const EASTER_EGGS: EasterEggDef[] = [
  {
    id: 'old_calculator', title: 'Eski Dost Hesap Makinesi', icon: '🧮',
    hint: 'Ana menüdeki masada tozlu, çatlak bir şey duruyor...',
    description: 'Önceki efsane oyuna saygı duruşu! Çatlak hesap makinesini bulup kurcaladın.',
  },
  {
    id: 'newton_apple', title: 'Newton’un Elması (Tam İsabet!)', icon: '🍎',
    hint: 'Sensei’nin bodrumundaki portreye dikkatli bak...',
    description: 'Newton’un portresinden elma düşürüp Sensei’nin kafasına indirdin!',
  },
  {
    id: 'pisi_quantum', title: 'Kuantum Miyavlaması', icon: '🐱',
    hint: 'Sahnedeki Pisi-0 kedisini dürtmeyi dene!',
    description: 'Pisi-0’yu gözlemleyerek dalga fonksiyonunu çökerttin!',
  },
  {
    id: 'schrodinger_tea', title: 'Schrödinger’in Çay Bardağı', icon: '☕',
    hint: 'Pisi-0’nun Kodeks defterinde kapalı bir kutu saklı...',
    description: 'Kutu açılmadan önce çay hem dökülmüş hem dökülmemişti!',
  },
  {
    id: 'spherical_cow', title: 'Sürtünmesiz Küresel İnek', icon: '🐄',
    hint: 'Epizot 03’te sürtünmeyi tam 0.00 yapıp bir süre bekle...',
    description: 'Fizikçilerin en sevdiği varsayım: Vakumda sürtünmesiz küresel inek!',
  },
  {
    id: 'super_static', title: 'Süper Statik Saç Modu', icon: '⚡',
    hint: 'Epizot 06’da yün kazağı abartarak 12 kez sürt!',
    description: '10.000 Volt statik yükle saçların tavanı deldi!',
  },
  {
    id: 'air_resistance_real', title: 'Gerçekçilik %100 (Gizli Mod)', icon: '🌪️',
    hint: 'Epizot 18 (Atışlar) deneyinde gizli "Hava Direncini AÇ" düğmesini bul!',
    description: 'Mermiler rüzgardan savruldu, Sensei "Müfredat dışı!" diye düğmeyi kapattı!',
  },
  {
    id: 'rope_snap', title: 'Kütlesi Önemsiz İp Koparsa?', icon: '🪢',
    hint: 'Epizot 20 (Tork) deneyinde kirişin ipine art arda tıkla!',
    description: 'İpi kopardın — Sensei "ÖSYM bunu yasaklamıştı!" diye panikledi!',
  },
  {
    id: 'right_hand_cramp', title: 'Sağ El Krampı Sendromu', icon: '🖐️',
    hint: 'Epizot 23 (Sağ El Dojosu) deneyinde el yönünü defalarca çevir!',
    description: 'AYT Fizik sınav salonu klasiği: Sağ eline elastik bileklik takıldı!',
  },
  {
    id: 'einstein_tongue', title: 'Einstein’ın Dili (v < c!)', icon: '👅',
    hint: 'Epizot 32 (Modern Fizik) deneyinde hızı ışık hızının (c) üstüne zorla!',
    description: 'Einstein çıkıp dil çıkardı ve hızını 0.999c’de kilitledi!',
  },
];
