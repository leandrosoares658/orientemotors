// Conteúdo editável do site da Oriente Motors.
// Troque WHATSAPP, endereço e e-mail pelos dados reais da loja.

export const WHATSAPP = '5500000000000'
export const whatsappLink = (text = 'Olá! Vim pelo site da Oriente Motors.') =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`

export const CONTACT = {
  email: 'contato@orientemotors.com.br',
  address: 'Endereço da loja · Cidade · UF',
  hours: 'Seg a Sex 9h–19h · Sáb 9h–14h',
}

export const NAV = [
  { label: 'Estoque', href: '#estoque' },
  { label: 'Marcas', href: '#marcas' },
  { label: 'Elétricos', href: '#tecnologia' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

// Vídeo do hero: avança conforme a rolagem, do pátio da loja até o contêiner no porto.
// Para voltar aos carros em SVG, troque por `null`.
export const HERO_VIDEO = {
  src: '/videos/oriente-hero.mp4',
  poster: '/videos/oriente-hero-poster.jpg',
}

// Capítulos do hero, na ordem em que aparecem durante o vídeo.
// Sem vídeo, cada um traz um carro que entra pela direita e sai pela esquerda
// (`image` aceita um PNG recortado com o carro virado para a esquerda).
export const HERO_SCENES = [
  {
    // `intro: true`: capítulo só com o vídeo, sem texto na tela (o título fica oculto, para SEO).
    intro: true,
    eyebrow: '5 anos de mercado · Carros chineses',
    title: ['O futuro do automóvel', 'chegou do Oriente.'],
    word: 'ORIENTE',
    car: { type: 'suv', color: '#2b3a4a' },
    tint: '#21364d',
    image: null,
  },
  {
    eyebrow: 'GWM · Jaecoo · Omoda · CAOA Chery',
    title: ['SUVs feitos', 'para ir além.'],
    word: 'SUV',
    car: { type: 'suv', color: '#2f4a3f' },
    tint: '#2c3b2a',
    image: null,
  },
  {
    eyebrow: 'BYD · Leapmotor · Geely · GAC',
    title: ['Elétrico.', 'Sem concessões.'],
    word: 'ELÉTRICO',
    car: { type: 'sedan', color: '#d8dbdf' },
    tint: '#1f4a4a',
    image: null,
  },
  {
    eyebrow: 'Procedência garantida',
    title: ['Revisado. Documentado.', 'Pronto para você.'],
    word: 'CONFIANÇA',
    car: { type: 'sedan', color: '#8a9097' },
    tint: '#3a3a44',
    image: null,
  },
  {
    eyebrow: 'Oriente Motors',
    title: ['Seu próximo carro', 'começa aqui.'],
    word: 'DRIVE',
    car: { type: 'suv', color: '#7d2418' },
    tint: '#4a1f18',
    image: null,
    // `final: true`: depois do texto, uma última rolagem troca o texto pelos botões.
    final: true,
  },
]

// `logos`: SVGs em /public/brands (exibidos em branco). `size` ajusta a altura de cada um.
export const BRANDS = [
  { name: 'BYD', logos: ['/brands/byd.svg'], size: 0.8, tagline: 'Líder mundial em elétricos e híbridos plug-in.', focus: 'Elétrico · PHEV' },
  { name: 'GWM', logos: ['/brands/gwm.svg'], size: 0.85, tagline: 'Haval, Ora e Tank: híbridos e SUVs robustos.', focus: 'HEV · PHEV · EV' },
  { name: 'CAOA Chery', logos: ['/brands/caoa.svg', '/brands/chery.svg'], size: 1, tagline: 'A linha Tiggo, feita para o dia a dia.', focus: 'Combustão · Híbrido' },
  { name: 'Geely', logos: ['/brands/geely.svg'], size: 1.25, tagline: 'Tecnologia elétrica com padrão global.', focus: 'Elétrico' },
  { name: 'Omoda', logos: ['/brands/omoda.svg'], size: 0.6, tagline: 'Design urbano, conectado e ousado.', focus: 'Combustão · EV' },
  { name: 'Jaecoo', logos: ['/brands/jaecoo.svg'], size: 0.6, tagline: 'SUVs com DNA aventureiro e acabamento premium.', focus: 'PHEV · Combustão' },
  { name: 'GAC', logos: ['/brands/gac.svg'], size: 1, tagline: 'Engenharia sólida e eletrificação de ponta.', focus: 'Elétrico · Híbrido' },
  { name: 'Leapmotor', logos: ['/brands/leapmotor.svg'], size: 0.8, tagline: 'Elétricos e autonomia estendida, com muito espaço.', focus: 'EV · REEV' },
]

// Veículos de exemplo. Substitua pelos dados reais do estoque.
export const INVENTORY = [
  {
    brand: 'BYD', model: 'Dolphin Mini', trim: 'GS · 0 km', year: 2026, body: 'Hatch',
    specs: { Motorização: 'Elétrico', Câmbio: 'Automático', Tração: 'Dianteira', Lugares: '4' },
    car: { type: 'sedan', color: '#6fa3a6' },
  },
  {
    brand: 'GWM', model: 'Haval H6', trim: 'HEV · 0 km', year: 2026, body: 'SUV',
    specs: { Motorização: 'Híbrido', Câmbio: 'Automático', Tração: 'Dianteira', Lugares: '5' },
    car: { type: 'suv', color: '#2b3a4a' },
  },
  {
    brand: 'Jaecoo', model: 'Jaecoo 7', trim: 'PHEV · 0 km', year: 2026, body: 'SUV',
    specs: { Motorização: 'Híbrido plug-in', Câmbio: 'Automático', Tração: 'Dianteira', Lugares: '5' },
    car: { type: 'suv', color: '#2f4a3f' },
  },
  {
    brand: 'Leapmotor', model: 'C10', trim: 'REEV · 0 km', year: 2026, body: 'SUV',
    specs: { Motorização: 'Elétrico autonomia estendida', Câmbio: 'Automático', Tração: 'Traseira', Lugares: '5' },
    car: { type: 'suv', color: '#d8dbdf' },
  },
  {
    brand: 'CAOA Chery', model: 'Tiggo 7', trim: 'Sport · 0 km', year: 2026, body: 'SUV',
    specs: { Motorização: 'Combustão turbo', Câmbio: 'Automático', Tração: 'Dianteira', Lugares: '5' },
    car: { type: 'suv', color: '#7d2418' },
  },
  {
    brand: 'Geely', model: 'EX5', trim: 'Max · 0 km', year: 2026, body: 'SUV',
    specs: { Motorização: 'Elétrico', Câmbio: 'Automático', Tração: 'Dianteira', Lugares: '5' },
    car: { type: 'suv', color: '#8a9097' },
  },
]

export const REASONS = [
  { title: 'Especialistas em marcas chinesas', text: 'Cinco anos focados em um só universo. Conhecemos cada modelo, versão e diferença técnica.' },
  { title: 'Avaliação justa do seu usado', text: 'Seu carro atual entra na negociação com avaliação transparente e na hora.' },
  { title: 'Financiamento facilitado', text: 'Trabalhamos com os principais bancos para encontrar a parcela que cabe no seu bolso.' },
  { title: 'Pós-venda de verdade', text: 'Apoio em revisões, garantia e dúvidas muito depois da entrega da chave.' },
  { title: 'Entrega documentada', text: 'Documentação, emplacamento e transferência resolvidos por uma única equipe.' },
]

export const STEPS = [
  { title: 'Escolha', text: 'Veja o estoque ou conte o que procura.' },
  { title: 'Test-drive', text: 'Agende e sinta o carro na prática.' },
  { title: 'Negociação', text: 'Usado na troca, financiamento e condições claras.' },
  { title: 'Entrega', text: 'Carro revisado, documentado e pronto.' },
]

export const FEATURES = [
  { group: 'Recarga', item: 'Carregamento rápido DC' },
  { group: 'Segurança', item: 'Câmera 360°' },
  { group: 'Assistência', item: 'Piloto adaptativo (ACC)' },
  { group: 'Conectividade', item: 'Apple CarPlay e Android Auto' },
  { group: 'Conforto', item: 'Bancos ventilados' },
  { group: 'Interior', item: 'Teto solar panorâmico' },
  { group: 'Visibilidade', item: 'Monitor de ponto cego' },
  { group: 'Tecnologia', item: 'Carregador por indução' },
]
