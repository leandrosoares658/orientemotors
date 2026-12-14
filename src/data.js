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

// Página com todos os carros da loja (estoque.html).
export const INVENTORY_PAGE = '/estoque.html'

// Links com "/" na frente funcionam tanto na home quanto na página de estoque.
export const NAV = [
  { label: 'Estoque', href: '/#estoque' },
  { label: 'Inventário', href: INVENTORY_PAGE },
  { label: 'Elétricos', href: '/#tecnologia' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Contato', href: '/#contato' },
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
    // Dados da ficha técnica oficial da BYD (versão GS)
    specs: { Motorização: 'Elétrico · 75 cv', Autonomia: '280 km (PBEV)', Bateria: 'Blade 38,88 kWh', Lugares: '5' },
    car: { type: 'sedan', color: '#6fa3a6' },
    // Fotos da galeria do card (a primeira é a capa). Sem `photos`, o card mostra a silhueta.
    photos: [
      { src: '/estoque/byd-dolphin-mini/01-exterior.webp', alt: 'vista frontal, cor azul', position: '58% 62%' },
      { src: '/estoque/byd-dolphin-mini/02-painel.webp', alt: 'painel e central multimídia de 10,1"' },
      { src: '/estoque/byd-dolphin-mini/03-interior.webp', alt: 'interior em azul e cinza' },
      { src: '/estoque/byd-dolphin-mini/04-recarga.webp', alt: 'entrada de recarga AC/DC' },
      { src: '/estoque/byd-dolphin-mini/05-bateria.webp', alt: 'bateria Blade' },
      { src: '/estoque/byd-dolphin-mini/06-volante.webp', alt: 'volante multifuncional e painel digital de 7"' },
    ],
  },
  {
    brand: 'GWM', model: 'Haval H6', trim: 'HEV2 · 0 km', year: 2026, body: 'SUV',
    // Dados da ficha técnica oficial da GWM (H6 HEV2 flex)
    specs: { Motorização: 'Híbrido flex · 248 cv', Câmbio: 'Automático DHT', 'Porta-malas': '560 L', Tração: 'Dianteira' },
    car: { type: 'suv', color: '#2b3a4a' },
    photos: [
      { src: '/estoque/gwm-haval-h6/01-frente.webp', alt: 'vista frontal, cor cinza', position: '50% 60%' },
      { src: '/estoque/gwm-haval-h6/02-traseira.webp', alt: 'traseira e lateral, cor azul' },
      { src: '/estoque/gwm-haval-h6/03-interior.webp', alt: 'painel digital, central multimídia e console', position: '35% 50%' },
      { src: '/estoque/gwm-haval-h6/04-bancos-dianteiros.webp', alt: 'bancos dianteiros em couro ecológico' },
      { src: '/estoque/gwm-haval-h6/05-bancos-traseiros.webp', alt: 'bancos traseiros com cintos de 3 pontos' },
      { src: '/estoque/gwm-haval-h6/06-porta-malas.webp', alt: 'porta-malas de 560 litros', position: '50% 40%' },
    ],
  },
  {
    brand: 'Jaecoo', model: '7', trim: 'PHEV · 0 km', year: 2026, body: 'SUV',
    // Dados da ficha técnica oficial da Jaecoo (J7 PHEV, versões Luxury e Prestige)
    specs: { Motorização: 'Híbrido plug-in · 339 cv', 'Autonomia elétrica': '79 km (Inmetro)', 'Porta-malas': '500 L', Tração: 'Dianteira' },
    car: { type: 'suv', color: '#2f4a3f' },
    photos: [
      { src: '/estoque/jaecoo-7/01-frente.webp', alt: 'vista frontal, cor azul-claro com teto preto', position: '30% 60%' },
      { src: '/estoque/jaecoo-7/02-traseira.webp', alt: 'traseira vista de cima, com teto panorâmico' },
      { src: '/estoque/jaecoo-7/03-teto-panoramico.webp', alt: 'interior visto pelo teto panorâmico' },
      { src: '/estoque/jaecoo-7/04-painel.webp', alt: 'painel com tela vertical e teto solar', position: '50% 60%' },
      { src: '/estoque/jaecoo-7/05-bancos-dianteiros.webp', alt: 'bancos dianteiros e painel' },
      { src: '/estoque/jaecoo-7/06-bancos-traseiros.webp', alt: 'bancos traseiros' },
    ],
  },
  {
    brand: 'Leapmotor', model: 'C10', trim: 'REEV · 0 km', year: 2026, body: 'SUV',
    specs: { Motorização: 'Elétrico autonomia estendida', Câmbio: 'Automático', Tração: 'Traseira', Lugares: '5' },
    car: { type: 'suv', color: '#d8dbdf' },
    photos: [
      { src: '/estoque/leapmotor-c10/01-estudio.webp', alt: 'vista frontal em estúdio, cor cinza-claro', position: '55% 65%' },
      { src: '/estoque/leapmotor-c10/02-frente.webp', alt: 'frente e lateral na rua, cor bege' },
      { src: '/estoque/leapmotor-c10/03-traseira.webp', alt: 'lanterna traseira contínua em LED' },
      { src: '/estoque/leapmotor-c10/04-painel.webp', alt: 'painel digital e central multimídia' },
      { src: '/estoque/leapmotor-c10/05-console.webp', alt: 'console com carregador por indução' },
      { src: '/estoque/leapmotor-c10/06-porta-malas.webp', alt: 'porta-malas com tapete', position: '50% 55%' },
    ],
  },
  {
    brand: 'CAOA Chery', model: 'Tiggo 7', trim: 'Sport · 0 km', year: 2026, body: 'SUV',
    // Dados da ficha técnica oficial da CAOA Chery (Novo Tiggo 7 1.6 TGDI)
    specs: { Motorização: '1.6 turbo · 180 cv', Câmbio: 'Automático 7DCT', 'Porta-malas': '565 L', Tração: 'Dianteira' },
    car: { type: 'suv', color: '#7d2418' },
    photos: [
      { src: '/estoque/caoa-chery-tiggo-7/01-sport.webp', alt: 'versão Sport em estúdio, cor cinza', position: '50% 55%' },
      { src: '/estoque/caoa-chery-tiggo-7/02-por-do-sol.webp', alt: 'frente e lateral, cor cinza, ao pôr do sol', position: '55% 55%' },
      { src: '/estoque/caoa-chery-tiggo-7/03-painel.webp', alt: 'volante e painel digital' },
      { src: '/estoque/caoa-chery-tiggo-7/04-multimidia.webp', alt: 'multimídia de 12,3" com Apple CarPlay e Android Auto' },
      { src: '/estoque/caoa-chery-tiggo-7/05-console.webp', alt: 'console com câmbio joystick' },
      { src: '/estoque/caoa-chery-tiggo-7/06-bancos.webp', alt: 'bancos dianteiros esportivos e teto solar panorâmico' },
    ],
  },
  {
    brand: 'BYD', model: 'King', trim: 'GS · 0 km', year: 2026, body: 'Sedã',
    // Dados da ficha técnica oficial da BYD (King DM-i, versão GS)
    specs: { Motorização: 'Híbrido plug-in · 235 cv', 'Autonomia total': '1.200 km (NEDC)', 'Autonomia elétrica': '78 km', 'Porta-malas': '450 L' },
    car: { type: 'sedan', color: '#8a9097' },
    photos: [
      { src: '/estoque/byd-king/01-frente.webp', alt: 'frente e lateral em estúdio, cor cinza' },
      { src: '/estoque/byd-king/02-estrada.webp', alt: 'rodando em estrada à beira-mar', position: '45% 60%' },
      { src: '/estoque/byd-king/03-traseira.webp', alt: 'lanterna traseira em LED' },
      { src: '/estoque/byd-king/04-interior.webp', alt: 'painel com multimídia de 12,8" e bancos claros' },
      { src: '/estoque/byd-king/05-console.webp', alt: 'console central com seletor de marchas' },
      { src: '/estoque/byd-king/06-porta-malas.webp', alt: 'porta-malas de 450 litros', position: '70% 50%' },
    ],
  },
]

// Diferenciais da loja (seção de inventário da home).
export const DIFFERENTIALS = [
  { title: 'Últimos modelos', text: 'Os lançamentos das marcas chinesas chegam aqui primeiro, sempre 0 km e na versão mais recente.' },
  { title: 'Preço competitivo', text: 'Compra direta e volume de mercado garantem condições que fazem diferença no seu bolso.' },
  { title: 'Transporte para o mundo todo', text: 'Entregamos o seu carro onde você estiver, no Brasil ou no exterior, com logística acompanhada.' },
  { title: 'Documentação eficiente', text: 'Emplacamento, transferência e papéis resolvidos pela nossa equipe, sem fila e sem dor de cabeça.' },
  { title: 'Modificação e conversão', text: 'Personalizamos e adaptamos o carro ao seu uso: acessórios, acabamentos e conversões sob medida.' },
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
