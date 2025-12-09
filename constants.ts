import { Member, Captaincy, Decision, Role } from './types';

// Helper to generate consistent placeholders
const getAvatar = (id: string) => `https://picsum.photos/seed/${id}/200/200`;

export const MEMBERS: Member[] = [
  {
    id: 'm1',
    name: 'Alp Er Tunga',
    role: Role.LEADER,
    title: 'GİS Kurucusu',
    avatarUrl: getAvatar('alp'),
    bio: 'Girişimci Savaşçısı programının kurucusu ve baş mentoru.',
    project: 'GİS Ekosistemi',
    skills: [{name: 'Liderlik', level: 98}, {name: 'Strateji', level: 95}],
    hobbies: ['Tarih', 'Okçuluk'],
    email: 'alp@gis.com'
  },
  {
    id: 'c1',
    name: 'Ayşe Yılmaz',
    role: Role.CAPTAIN,
    captaincyId: 'cap_tech',
    title: 'Teknoloji Kaptanı',
    avatarUrl: getAvatar('ayse'),
    bio: 'Teknoloji ve inovasyon süreçlerini yönetir.',
    project: 'AI Entegrasyonu',
    skills: [{name: 'React', level: 90}, {name: 'Yönetim', level: 85}],
    hobbies: ['Kodlama', 'Satranç'],
    email: 'ayse@gis.com'
  },
  {
    id: 'c2',
    name: 'Mehmet Öz',
    role: Role.CAPTAIN,
    captaincyId: 'cap_ops',
    title: 'Operasyon Kaptanı',
    avatarUrl: getAvatar('mehmet'),
    bio: 'Saha operasyonları ve etkinlik planlama uzmanı.',
    project: 'Büyük Buluşma',
    skills: [{name: 'Lojistik', level: 88}, {name: 'İletişim', level: 92}],
    hobbies: ['Dağcılık', 'Fotoğraf'],
    email: 'mehmet@gis.com'
  },
  {
    id: 'c3',
    name: 'Selin Demir',
    role: Role.CAPTAIN,
    captaincyId: 'cap_edu',
    title: 'Eğitim Kaptanı',
    avatarUrl: getAvatar('selin'),
    bio: 'UGGS müfredat geliştirme sorumlusu.',
    project: 'Geleceğin Liderleri',
    skills: [{name: 'Pedagoji', level: 95}, {name: 'Sunum', level: 90}],
    hobbies: ['Yazarlık', 'Yoga'],
    email: 'selin@gis.com'
  },
  {
    id: 'u1',
    name: 'Can Vural',
    role: Role.MEMBER,
    captaincyId: 'cap_tech',
    title: 'Frontend Geliştirici',
    avatarUrl: getAvatar('can'),
    bio: 'Kullanıcı arayüzleri tasarlayan tutkulu bir geliştirici.',
    project: 'GİS Mobile App',
    skills: [{name: 'UI/UX', level: 80}, {name: 'Flutter', level: 75}],
    hobbies: ['Gaming', 'Gitar'],
    email: 'can@gis.com'
  },
  {
    id: 'u2',
    name: 'Elif Kaya',
    role: Role.MEMBER,
    captaincyId: 'cap_tech',
    title: 'Veri Analisti',
    avatarUrl: getAvatar('elif'),
    bio: 'Verilerden anlamlı sonuçlar çıkaran bir matematikçi.',
    project: 'Veri Madenciliği',
    skills: [{name: 'Python', level: 85}, {name: 'SQL', level: 90}],
    hobbies: ['Puzzle', 'Tenis'],
    email: 'elif@gis.com'
  },
  {
    id: 'u3',
    name: 'Burak Yıl',
    role: Role.MEMBER,
    captaincyId: 'cap_ops',
    title: 'Etkinlik Sorumlusu',
    avatarUrl: getAvatar('burak'),
    bio: 'İnsanları bir araya getirmeyi seven organizatör.',
    project: 'Kış Kampı',
    skills: [{name: 'Planlama', level: 85}, {name: 'Kriz Yönetimi', level: 80}],
    hobbies: ['Kamp', 'Yemek'],
    email: 'burak@gis.com'
  },
  {
    id: 'u4',
    name: 'Zeynep Su',
    role: Role.MEMBER,
    captaincyId: 'cap_edu',
    title: 'İçerik Üretici',
    avatarUrl: getAvatar('zeynep'),
    bio: 'Eğitim materyalleri hazırlayan yaratıcı yazar.',
    project: 'Video Serisi',
    skills: [{name: 'Kurgu', level: 80}, {name: 'Metin Yazarlığı', level: 95}],
    hobbies: ['Sinema', 'Blog'],
    email: 'zeynep@gis.com'
  },
   {
    id: 'u5',
    name: 'Cemre Akın',
    role: Role.MEMBER,
    captaincyId: 'cap_tech',
    title: 'Backend Geliştirici',
    avatarUrl: getAvatar('cemre'),
    bio: 'Sistem mimarisi üzerine çalışan mühendis.',
    project: 'API Gateway',
    skills: [{name: 'Node.js', level: 92}, {name: 'Docker', level: 85}],
    hobbies: ['Drone', 'Robotik'],
    email: 'cemre@gis.com'
  },
];

export const CAPTAINCIES: Captaincy[] = [
  {
    id: 'cap_tech',
    name: 'Teknoloji Kaptanlığı',
    description: 'Dijital dönüşüm, yazılım geliştirme ve teknik altyapıdan sorumlu birim.',
    leaderId: 'c1',
    memberCount: 12,
    stats: [
      { name: 'Tamamlanan Projeler', value: 24 },
      { name: 'Aktif Geliştirme', value: 8 },
      { name: 'AR-GE', value: 5 },
    ]
  },
  {
    id: 'cap_ops',
    name: 'Operasyon Kaptanlığı',
    description: 'Saha etkinlikleri, lojistik ve organizasyonel süreçleri yöneten birim.',
    leaderId: 'c2',
    memberCount: 18,
    stats: [
      { name: 'Etkinlikler', value: 45 },
      { name: 'Katılımcı Memnuniyeti', value: 98 },
      { name: 'Sponsorluklar', value: 12 },
    ]
  },
  {
    id: 'cap_edu',
    name: 'Eğitim Kaptanlığı',
    description: 'Üyelerin gelişimi, müfredat takibi ve eğitim materyallerinden sorumlu birim.',
    leaderId: 'c3',
    memberCount: 9,
    stats: [
      { name: 'Eğitim Saati', value: 1200 },
      { name: 'Mezun Sayısı', value: 150 },
      { name: 'Materyal Sayısı', value: 85 },
    ]
  },
];

export const DECISIONS: Decision[] = [
  {
    id: 'd1',
    title: '2025 Kış Kampı Lokasyonu',
    description: 'Geleneksel kış kampının Uludağ yerine Palandöken\'de yapılmasına karar verilmiştir.',
    date: '2024-10-15',
    status: 'approved',
    tags: ['Etkinlik', 'Operasyon'],
    author: 'Operasyon Kaptanlığı'
  },
  {
    id: 'd2',
    title: 'Yeni LMS Sistemine Geçiş',
    description: 'Mevcut eğitim platformunun yetersizliği sebebiyle özel yazılım geliştirilmesine başlanacak.',
    date: '2024-10-12',
    status: 'pending',
    tags: ['Teknoloji', 'Eğitim'],
    author: 'Teknoloji Kaptanlığı'
  },
  {
    id: 'd3',
    title: 'Mentorluk Programı Revizyonu',
    description: 'Mentorluk süreçlerinin daha verimli hale getirilmesi için haftalık raporlama sistemine geçilecek.',
    date: '2024-09-30',
    status: 'implemented',
    tags: ['İK', 'Eğitim'],
    author: 'Genel Yönetim'
  },
  {
    id: 'd4',
    title: 'UGGS Üyelik Aidatları',
    description: 'Enflasyon düzenlemesi kapsamında aidatların %20 artırılması önerisi.',
    date: '2024-11-01',
    status: 'rejected',
    tags: ['Finans'],
    author: 'Mali İşler'
  },
];