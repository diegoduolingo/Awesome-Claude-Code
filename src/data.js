// ====== Catálogos ======
export const CIUDADES = [
  'Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena',
  'Bucaramanga', 'Pereira', 'Manizales', 'Santa Marta', 'Cúcuta',
];

export const OFICIOS = [
  { id: 'obra', label: 'Maestro de obra', emoji: '👷' },
  { id: 'plomeria', label: 'Plomería', emoji: '🔧' },
  { id: 'electricidad', label: 'Electricidad', emoji: '⚡' },
  { id: 'pintura', label: 'Pintura', emoji: '🎨' },
  { id: 'carpinteria', label: 'Carpintería', emoji: '🪚' },
  { id: 'cerrajeria', label: 'Cerrajería', emoji: '🔑' },
  { id: 'jardineria', label: 'Jardinería', emoji: '🌿' },
  { id: 'aires', label: 'Aires acondicionados', emoji: '❄️' },
  { id: 'limpieza', label: 'Limpieza profunda', emoji: '🧽' },
  { id: 'mudanzas', label: 'Mudanzas', emoji: '📦' },
];

export const AVATARES_PRO = ['👷🏽', '👷🏽‍♀️', '🧑🏽‍🔧', '👩🏽‍🔧', '🧑🏽‍🎨', '👩🏽‍🎨', '🧑🏾‍🌾', '🧰'];
export const AVATARES_CLIENTE = ['🙂', '😀', '🧑🏽', '👩🏽', '🧔🏽', '👴🏽', '👩🏽‍💼', '🧑🏽‍💼'];

// Aspectos que el cliente califica del profesional
export const ASPECTOS_PRO = ['Calidad', 'Puntualidad', 'Comunicación', 'Limpieza', 'Profesionalismo', 'Calidad-Precio'];
// Aspectos que el profesional califica del cliente (reputación bilateral)
export const ASPECTOS_CLIENTE = ['Pago puntual', 'Claridad del pedido', 'Trato', 'Acceso al sitio'];

// ====== Profesionales ======
export const PROS = {
  p1: {
    id: 'p1', role: 'pro', name: 'Andrés Mejía', specialty: 'Maestro de Obra & Remodelaciones', oficio: 'obra',
    city: 'Bogotá', avatar: '👷🏽', cover: 'linear-gradient(135deg, #0d3b2e 0%, #1a5c47 55%, #2a7d5f 100%)',
    trustScore: 97, level: 'Diamante', levelColor: '#7dd3fc', rating: 4.9, totalReviews: 84,
    works: 156, verified: 142, recurrent: 31, followers: 2340, responseTime: '12 min', years: 14,
    certs: ['SENA Construcción', 'Alturas Nivel Avanzado', 'SISO'],
    identityVerified: true, arrivals: 134,
    bio: 'Remodelaciones integrales con acabados de lujo. 14 años transformando hogares en Bogotá. Cada trabajo, una historia verificada.',
  },
  p2: {
    id: 'p2', role: 'pro', name: 'Luz Marina Torres', specialty: 'Pintura & Acabados Decorativos', oficio: 'pintura',
    city: 'Medellín', avatar: '👩🏽‍🎨', cover: 'linear-gradient(135deg, #4a1d3d 0%, #7c2d5e 60%, #a8447f 100%)',
    trustScore: 91, level: 'Oro', levelColor: '#fbbf24', rating: 4.8, totalReviews: 56,
    works: 98, verified: 87, recurrent: 22, followers: 1120, responseTime: '25 min', years: 9,
    certs: ['Técnico en Acabados SENA'],
    identityVerified: true, arrivals: 81,
    bio: 'Especialista en estuco veneciano, texturas y color. Tu pared cuenta tu historia.',
  },
  p3: {
    id: 'p3', role: 'pro', name: 'Jorge Rentería', specialty: 'Electricista Certificado RETIE', oficio: 'electricidad',
    city: 'Cali', avatar: '🧑🏾‍🔧', cover: 'linear-gradient(135deg, #1e2a5c 0%, #31479c 60%, #4661c4 100%)',
    trustScore: 94, level: 'Diamante', levelColor: '#7dd3fc', rating: 4.9, totalReviews: 61,
    works: 112, verified: 104, recurrent: 27, followers: 1560, responseTime: '18 min', years: 11,
    certs: ['RETIE Vigente', 'CONTE TE-5', 'Trabajo en Alturas'],
    identityVerified: true, arrivals: 96,
    bio: 'Instalaciones eléctricas seguras y certificadas. Cero cortos, cero sustos. Emergencias 24/7 en Cali.',
  },
  p4: {
    id: 'p4', role: 'pro', name: 'Diana Quintero', specialty: 'Plomería & Redes Hidráulicas', oficio: 'plomeria',
    city: 'Bogotá', avatar: '👩🏽‍🔧', cover: 'linear-gradient(135deg, #0c3a4a 0%, #14607c 60%, #1e88ab 100%)',
    trustScore: 88, level: 'Oro', levelColor: '#fbbf24', rating: 4.7, totalReviews: 43,
    works: 76, verified: 64, recurrent: 15, followers: 890, responseTime: '30 min', years: 7,
    certs: ['SENA Instalaciones Hidráulicas'],
    identityVerified: true, arrivals: 58,
    bio: 'Detección de fugas sin romper paredes. Reparaciones garantizadas por escrito.',
  },
  p5: {
    id: 'p5', role: 'pro', name: 'Miguel Ossa', specialty: 'Carpintería & Muebles a Medida', oficio: 'carpinteria',
    city: 'Medellín', avatar: '🧑🏽‍🔧', cover: 'linear-gradient(135deg, #4a2c0d 0%, #7c4a1a 60%, #a86a2e 100%)',
    trustScore: 85, level: 'Plata', levelColor: '#cbd5e1', rating: 4.6, totalReviews: 29,
    works: 51, verified: 40, recurrent: 9, followers: 610, responseTime: '45 min', years: 5,
    certs: ['Ebanistería SENA'],
    identityVerified: true, arrivals: 37,
    bio: 'Closets, cocinas y muebles que duran generaciones. Madera legal certificada.',
  },
};

// ====== Clientes ======
export const CLIENTES = {
  c1: {
    id: 'c1', role: 'client', name: 'Carlos Gómez', city: 'Bogotá', avatar: '🧔🏽',
    cover: 'linear-gradient(135deg, #172554 0%, #1e3a8a 60%, #2952cc 100%)',
    clientScore: 96, memberSince: '2024', hires: 12, repeatPros: 4, identityVerified: true,
    bio: 'Remodelando mi apartamento en Chicó Norte paso a paso. Valoro la puntualidad y la comunicación clara.',
    reviewsFromPros: [
      { proId: 'p1', rating: 5, comment: 'Cliente excelente: pagos el mismo día, instrucciones claras y muy buen trato con el equipo.', aspects: { 'Pago puntual': 5, 'Claridad del pedido': 5, 'Trato': 5, 'Acceso al sitio': 4.5 }, project: 'Remodelación de cocina' },
      { proId: 'p4', rating: 5, comment: 'Todo coordinado y a tiempo. Repetiría sin dudarlo.', aspects: { 'Pago puntual': 5, 'Claridad del pedido': 4.5, 'Trato': 5, 'Acceso al sitio': 5 }, project: 'Cambio de red hidráulica del baño' },
    ],
  },
  c2: {
    id: 'c2', role: 'client', name: 'Ana Restrepo', city: 'Medellín', avatar: '👩🏽',
    cover: 'linear-gradient(135deg, #3b0764 0%, #6b21a8 60%, #9333ea 100%)',
    clientScore: 92, memberSince: '2025', hires: 5, repeatPros: 2, identityVerified: true,
    bio: 'Diseñadora de interiores. Contrato profesionales para proyectos propios y de mis clientes.',
    reviewsFromPros: [
      { proId: 'p2', rating: 5, comment: 'Sabe exactamente lo que quiere y facilita todo el trabajo. Un placer.', aspects: { 'Pago puntual': 5, 'Claridad del pedido': 5, 'Trato': 5, 'Acceso al sitio': 4.5 }, project: 'Estuco veneciano sala doble altura' },
    ],
  },
};

// ====== Publicaciones del feed ======
export const FEED_POSTS = [
  {
    id: 1, proId: 'p1', type: 'antes-despues', emoji: '🍳',
    title: 'Remodelación completa de cocina — Chicó Norte',
    before: '🟫', after: '✨', duration: '18 días', budget: '$28M COP',
    materials: 'Cuarzo, MDF RH, grifería Grival', verified: true,
    likes: 342, comments: 28, saved: 89,
    review: {
      clientId: 'c1', client: 'Carlos Gómez', rating: 5,
      aspects: { Calidad: 5, Puntualidad: 5, Comunicación: 5, Limpieza: 4.5, Profesionalismo: 5, 'Calidad-Precio': 5 },
      comment: 'Superó todas las expectativas. El antes y después habla solo. Volveré a contratarlo para el baño.',
    },
  },
  {
    id: 2, proId: 'p2', type: 'antes-despues', emoji: '🎨',
    title: 'Estuco veneciano en sala doble altura — El Poblado',
    before: '⬜', after: '🏛️', duration: '6 días', budget: '$7.5M COP',
    materials: 'Estuco italiano, cera natural', verified: true,
    likes: 218, comments: 14, saved: 56,
    review: {
      clientId: 'c2', client: 'Ana Restrepo', rating: 5,
      aspects: { Calidad: 5, Puntualidad: 4.5, Comunicación: 5, Limpieza: 5, Profesionalismo: 5, 'Calidad-Precio': 4.5 },
      comment: 'Una artista. La pared quedó como un hotel boutique.',
    },
  },
  {
    id: 3, proId: 'p3', type: 'consejo', emoji: '💡',
    title: 'Tip: Antes de remodelar, pide siempre el certificado RETIE de tu instalación eléctrica',
    body: 'Muchos clientes remodelan sobre instalaciones eléctricas obsoletas. Verificar primero les ahorra millones después. Un profesional certificado puede revisarlo en una visita de una hora.',
    verified: false, likes: 156, comments: 31, saved: 112,
  },
  {
    id: 4, proId: 'p4', type: 'antes-despues', emoji: '🚿',
    title: 'Detección y reparación de fuga oculta — Cedritos',
    before: '💧', after: '🛁', duration: '2 días', budget: '$1.8M COP',
    materials: 'Tubería PVC presión, geófono acústico', verified: true,
    likes: 174, comments: 19, saved: 44,
    review: {
      clientId: 'c1', client: 'Carlos Gómez', rating: 5,
      aspects: { Calidad: 5, Puntualidad: 4.5, Comunicación: 5, Limpieza: 5, Profesionalismo: 5, 'Calidad-Precio': 4.5 },
      comment: 'Encontró la fuga sin tumbar media pared como me habían dicho otros. Honesta y rápida.',
    },
  },
  {
    id: 5, proId: 'p5', type: 'antes-despues', emoji: '🚪',
    title: 'Closet vestier de piso a techo — Envigado',
    before: '📦', after: '🗄️', duration: '10 días', budget: '$9.2M COP',
    materials: 'MDF enchapado, herrajes soft-close', verified: true,
    likes: 132, comments: 11, saved: 61,
    review: {
      clientId: 'c2', client: 'Ana Restrepo', rating: 4.5,
      aspects: { Calidad: 5, Puntualidad: 4, Comunicación: 4.5, Limpieza: 4.5, Profesionalismo: 5, 'Calidad-Precio': 4.5 },
      comment: 'El acabado es impecable. Se demoró un par de días más de lo acordado pero avisó con tiempo.',
    },
  },
];

// ====== Solicitudes de trabajo abiertas (publicadas por clientes) ======
export const SOLICITUDES = [
  {
    id: 's1', clientId: 'c1', oficio: 'pintura', title: 'Pintar apartamento de 85 m² (2 habitaciones)',
    description: 'Apartamento en Chicó Norte. Paredes en buen estado, solo resanes menores. Quiero tonos neutros cálidos. Tengo flexibilidad de horario entre semana.',
    budget: '$2.5M – $4M COP', urgency: 'Esta semana', city: 'Bogotá', posted: 'Hace 2 h', quotes: 3,
  },
  {
    id: 's2', clientId: 'c2', oficio: 'electricidad', title: 'Instalar 6 lámparas colgantes y 2 dimmers',
    description: 'Proyecto de interiorismo en El Poblado. Las lámparas ya están compradas. Techo en drywall a 2.6 m. Necesito factura.',
    budget: '$800K – $1.2M COP', urgency: 'Próximos 15 días', city: 'Medellín', posted: 'Hace 5 h', quotes: 5,
  },
  {
    id: 's3', clientId: 'c1', oficio: 'carpinteria', title: 'Mueble flotante para TV de 3 m con iluminación',
    description: 'Sala principal. Quiero madera clara tipo roble, cableado oculto y tira LED cálida. Puedo compartir referencia de Pinterest.',
    budget: '$4M – $6M COP', urgency: 'Sin afán', city: 'Bogotá', posted: 'Ayer', quotes: 2,
  },
];

// ====== Utilidades ======
export const nivelPorScore = (score) =>
  score >= 95 ? { level: 'Diamante', color: '#7dd3fc' }
  : score >= 88 ? { level: 'Oro', color: '#fbbf24' }
  : score >= 75 ? { level: 'Plata', color: '#cbd5e1' }
  : { level: 'Bronce', color: '#d97706' };

export const oficioInfo = (id) => OFICIOS.find(o => o.id === id) ?? { id, label: id, emoji: '🛠️' };
