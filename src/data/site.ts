export type Lang = 'en' | 'pt';

export interface BiText {
  en: string;
  pt: string;
}

export const SITE = {
  name: 'Gustavo Costa',
  fullName: 'Gustavo Costa',
  handle: '@gusthx',
  email: 'gusthx42@gmail.com',
  github: 'https://github.com/gusthanks',
  linkedin: 'https://linkedin.com/in/gusthx',
  behance: 'https://behance.net/gusthanks',
  instagram: 'https://instagram.com/gusthx',
  x: 'https://x.com/gusthanks',
  siteUrl: 'https://gusthanks.github.io',
  cvPdfPath: '/Gustavo-Costa-CV-Public.pdf',
  cvPdfPathPt: '/Gustavo-Costa-CV-Public-PT.pdf',
  ogImage: '/assets/og-card-v4.png',
  portraitImage: '/assets/gus-portrait.webp',
  analytics: {
    umamiWebsiteId: '05e8227b-c5e6-4a09-b828-93ad35d64ef2',
    umamiScriptUrl: 'https://cloud.umami.is/script.js',
    umamiDomains: 'gusthanks.github.io',
  },
  location: {
    en: 'São Paulo, Brazil (UTC-3)',
    pt: 'São Paulo, SP (UTC-3)',
  },
  roleTitle: {
    en: 'AI Deployment & Creative Technologist',
    pt: 'Design, Direção Criativa & Implantação de IA',
  },
};

export function typeset(text: string): string {
  // Prevent single-letter words (I, a, o, e, à, é) from hanging alone at line ends
  return text.replace(/(^|[\s(])(I|a|A|o|O|e|E|à|À|é|É) (?=\S)/g, '$1$2\u00A0');
}

export function t(v: BiText, lang: Lang): string {
  return typeset(v[lang]);
}

export function prefixPath(path: string, lang: Lang): string {
  if (path.startsWith('http') || path.startsWith('mailto:') || path.startsWith('#')) {
    return path;
  }
  if (path === '/privacy.html' || path === '/aulas/' || path === SITE.cvPdfPath || path === SITE.cvPdfPathPt) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return normalized;
  return normalized === '/' ? '/pt/' : `/pt${normalized}`;
}

export const NAV_UI = {
  work: { en: 'Work', pt: 'Cases' },
  openSource: { en: 'Open Source', pt: 'Open Source' },
  design: { en: 'Design', pt: 'Design' },
  about: { en: 'About', pt: 'Sobre' },
  cv: { en: 'CV', pt: 'CV' },
  skip: { en: 'Skip to main content', pt: 'Pular para o conteúdo' },
};

export const HOME_COPY = {
  h1: {
    en: 'Hi, I\'m Gus.\nI design brands and deploy AI systems.',
    pt: 'Oi, sou o Gus.\nCrio marcas e implanto sistemas de IA.',
  },
  sub: {
    en: 'I built the brand and website for Will Tintas e Texturas, a paint factory and store in Taboão da Serra, Brazil. Today I lead the team of AI agents that helps maintain its site, ads, and product catalog.',
    pt: 'Na Will Tintas e Texturas, uma fábrica e loja de tintas em Taboão da Serra, criei a marca e o site. Hoje dirijo o time de agentes de IA que ajuda a cuidar do site, dos anúncios e do catálogo.',
  },
  heroRole: {
    en: 'AI Deployment & Creative Technologist · Remote · São Paulo (UTC-3)',
    pt: 'Implantação de IA e Tecnologia Criativa · Remoto · São Paulo (UTC-3)',
  },
  heroAvail: {
    en: 'Open to international remote roles and projects. At Will Tintas e Texturas, a family business, I am the creative director.',
    pt: 'Aberto a vagas e projetos remotos internacionais. Na Will Tintas e Texturas, um negócio de família, sou o diretor criativo.',
  },
  ctaContact: { en: 'Email me', pt: 'Fale comigo' },
  offerLine: {
    en: 'Two-week project, paid in USD or EUR, scope agreed up front.',
    pt: 'Projeto de duas semanas, pago em dólar ou euro, com escopo combinado antes.',
  },
  offerLink: { en: 'See the offer', pt: 'Ver a oferta' },
  noteTitle: { en: 'Me at Will', pt: 'Eu na Will' },
  noteBody: {
    en: 'I designed the mascot and the labels on these buckets.',
    pt: 'Fui eu que desenhei o mascote e os rótulos desses baldes.',
  },
  photoAlt: {
    en: 'Gustavo Costa standing in front of stacked Will Tintas e Texturas paint cans with the brand mascot and labels he designed',
    pt: 'Gustavo Costa diante de baldes empilhados da Will Tintas e Texturas, com o mascote e os rótulos que ele desenhou',
  },
  ctaPrimary: { en: 'Read the Will case study', pt: 'Ler o case da Will' },
  ctaSecondary: { en: 'Browse the archive', pt: 'Ver acervo' },
  offTitle: { en: 'Off the clock', pt: 'Fora do expediente' },
  offItems: [
    {
      label: { en: 'In the classroom', pt: 'Sala de aula' },
      text: {
        en: 'I\'ve taught English since 2016. I like taking a tricky idea and finding a simple way to explain it.',
        pt: 'Dou aula de inglês desde 2016. Gosto de pegar uma ideia difícil e achar um jeito simples de explicar.',
      },
    },
    {
      label: { en: 'Beats as gautr.wav', pt: 'Beats como gautr.wav' },
      text: {
        en: 'I make beats and built Chaosphere to see the music take shape in 3D, right in the browser.',
        pt: 'Faço beats e criei a Chaosphere pra ver a música ganhar forma em 3D, direto no navegador.',
      },
    },
    {
      label: { en: 'Linux tinkerer', pt: 'Fuçador de Linux' },
      text: {
        en: 'I run Omarchy on a two-core laptop. I like getting things to run well with the hardware I have.',
        pt: 'Uso Omarchy num notebook de dois núcleos. Gosto de fazer as coisas rodarem bem com o que tenho.',
      },
    },
    {
      label: { en: 'São Paulo', pt: 'São Paulo' },
      text: {
        en: 'I live and work here. I like photographing the city.',
        pt: 'Moro e trabalho aqui. Gosto de fotografar a cidade.',
      },
    },
  ],
  offPhotoAlt: {
    en: 'Gustavo Costa smiling at a café table in São Paulo',
    pt: 'Gustavo Costa sorrindo numa mesa de café em São Paulo',
  },
  offPhoto2Alt: {
    en: 'Gustavo Costa at a lookout above São Paulo, the city skyline behind him',
    pt: 'Gustavo Costa num mirante, com São Paulo ao fundo',
  },
  cabinetAria: {
    en: 'Selected work folders',
    pt: 'Pastas de projetos',
  },
  breadthTitle: {
    en: 'More projects',
    pt: 'Outras frentes',
  },
  footerTitle: {
    en: 'Let\'s build\nsomething together.',
    pt: 'Bora tirar algo\nbom do papel.',
  },
  footerLead: {
    en: 'I\'m open to remote roles and projects in AI operations and creative direction. Tell me what your team is working on.',
    pt: 'Estou aberto a vagas remotas e projetos de operação com IA e direção criativa. Me conta o que seu time está fazendo.',
  },
  footerColChannels: { en: 'Channels', pt: 'Contato direto' },
  footerColExplore: { en: 'Explore', pt: 'Pelo site' },
  footerRightNote: {
    en: 'Design, specs & photography by Gustavo Costa. Code written by AI coding agents under my direction.',
    pt: 'Design, especificação e fotos de Gustavo Costa. Código escrito por agentes de IA sob minha direção.',
  },
};

export interface FolderItem {
  id: 'signal' | 'depth' | 'edge';
  code: { en: string; pt: string };
  tone: 'tone-signal' | 'tone-depth' | 'tone-edge';
  meta: BiText;
  title: BiText;
  lead: BiText;
  rows: Array<{ label: BiText; text: BiText; note?: BiText }>;
  primaryCta: { label: BiText; href: string; external?: boolean };
  secondaryCta?: { label: BiText; href: string; external?: boolean };
  mediaViews?: Array<{ id: string; label: BiText; src: string; alt: BiText; caption: BiText }>;
}

export const CABINET_FOLDERS: FolderItem[] = [
  {
    id: 'signal',
    code: { en: '02 / SOFTWARE', pt: '02 / SOFTWARE' },
    tone: 'tone-signal',
    meta: {
      en: 'Fork of Riff (MIT), Rust + GTK4, v0.1.5',
      pt: 'Fork do Riff (MIT), Rust + GTK4, v0.1.5',
    },
    title: {
      en: 'Canto &\nOmarchy Plugins',
      pt: 'Canto &\nPlugins do Omarchy',
    },
    lead: {
      en: 'I forked Riff, an open-source Linux music player, and directed AI coding agents through a full redesign: live desktop themes, readable cover tinting, synced lyrics, local audio, plus 6 bar plugins built from scratch.',
      pt: 'Fiz um fork do Riff, um player de música aberto para Linux, e dirigi agentes de código de IA num redesign completo: temas vivos do sistema, contraste legível sobre capas, letras sincronizadas, áudio local e 6 plugins de barra criados do zero.',
    },
    rows: [
      {
        label: { en: 'MIT lineage', pt: 'Base MIT e autoria' },
        text: {
          en: 'Built on Riff (Diego Augusto & contributors) and Spot (Alexandre Trendel) under MIT. I directed the full UX overhaul, 3:1 cover contrast math, responsive lyrics drawer, Last.fm, and Local/Navidrome playback.',
          pt: 'Construído sobre a base aberta do Riff (Diego Augusto e contribuidores) e do Spot (Alexandre Trendel) em licença MIT. Assino o redesign completo, cálculo de contraste 3:1, gaveta responsiva de letras, Last.fm e áudio local/Navidrome.',
        },
      },
      {
        label: { en: 'Bar plugins', pt: '6 Plugins' },
        text: {
          en: 'Six MIT Omarchy bar plugins built from scratch: Canto Widget, Agents Pet (Kian), Weather Plus, Resource Monitor, Drive, and Google Calendar.',
          pt: 'Seis plugins de barra criados do zero (MIT): Widget Canto, Agents Pet (Kian), Weather Plus, Resource Monitor, Drive e Google Calendar.',
        },
      },
      {
        label: { en: 'Delivery', pt: 'Entrega' },
        text: {
          en: 'Flatpak builds (x86_64 & ARM), automated CI, zero GTK warnings, and bilingual docs on GitHub.',
          pt: 'Flatpak para x86_64 e ARM, CI automático, zero avisos no GTK e documentação bilíngue no GitHub.',
        },
      },
    ],
    primaryCta: {
      label: { en: 'Read case study', pt: 'Abrir case completo' },
      href: '/work/canto-omarchy/',
    },
    secondaryCta: {
      label: { en: 'View on GitHub', pt: 'Ver no GitHub' },
      href: 'https://github.com/gusthanks/canto',
      external: true,
    },
    mediaViews: [
      {
        id: 'themes',
        label: { en: '4 Live Themes', pt: '4 Temas Vivos' },
        src: '/assets/canto-themes-grid.webp',
        alt: {
          en: 'Canto music player running across four adaptive system themes',
          pt: 'Tocador Canto rodando em quatro temas adaptativos do sistema',
        },
        caption: {
          en: 'Canto v0.1.5 across four adaptive Linux themes (Tokyo Night, Latte, Gruvbox, Rosé Pine)',
          pt: 'Canto v0.1.5 em quatro temas adaptativos no Linux',
        },
      },
      {
        id: 'now-playing',
        label: { en: 'Now Playing', pt: 'Tocando Agora' },
        src: '/assets/canto-now-playing.webp',
        alt: {
          en: 'Canto desktop interface showing dynamic cover tinting and synced lyrics panel',
          pt: 'Interface do Canto mostrando tinta dinâmica da capa e painel de letras sincronizadas',
        },
        caption: {
          en: 'Dynamic 3:1 cover tinting and synced LRCLIB & Genius lyrics',
          pt: 'Tinta dinâmica com contraste 3:1 e letra sincronizada ao vivo',
        },
      },
      {
        id: 'plugins',
        label: { en: 'Omarchy Plugins', pt: 'Plugins Omarchy' },
        src: '/assets/omarchy-plugins.webp',
        alt: {
          en: 'Omarchy bar plugins including Agents Pet Kian, Weather, Resources, Drive and Calendar',
          pt: 'Plugins de barra do Omarchy incluindo Kian, Clima, Recursos, Drive e Agenda',
        },
        caption: {
          en: 'Six public bar plugins installed via omarchy plugin add',
          pt: 'Seis plugins públicos na barra instalados em um comando',
        },
      },
    ],
  },
  {
    id: 'depth',
    code: { en: '01 / AI AT WORK', pt: '01 / IA NA PRÁTICA' },
    tone: 'tone-depth',
    meta: {
      en: 'Will Tintas e Texturas, Jul 2026 to now',
      pt: 'Will Tintas e Texturas, jul/2026 até hoje',
    },
    title: {
      en: 'An AI team for a paint factory and store',
      pt: 'Um time de IA numa fábrica e loja de tintas',
    },
    lead: {
      en: 'I deployed 12 AI agents at a family business with no tech team in Taboão da Serra, Brazil. They help with the website, ads, and product catalog. The system requires human approval before it publishes anything or spends money.',
      pt: 'Implantei 12 agentes de IA numa empresa familiar sem time de tecnologia, em Taboão da Serra. Eles ajudam com o site, os anúncios e o catálogo. O sistema exige aprovação humana para publicar ou gastar.',
    },
    rows: [
      {
        label: { en: 'What changed', pt: 'O que mudou' },
        text: {
          en: 'Visits from search and AI assistants: 55 → 649 a month (Jul → Nov 2026). Cost per ad-driven WhatsApp click: down 54%.',
          pt: 'Visitas da busca e de assistentes de IA: de 55 para 649 por mês (jul → nov/2026). Custo por clique no WhatsApp vindo do anúncio: 54% menor.',
        },
        note: {
          en: 'Visits are monthly, July to November 2026. The cost per click compares the first and last week of November. WhatsApp clicks from the site went from 8 to 23 in those weeks, and only visitors who accept the cookie notice are counted, so real numbers are higher.',
          pt: 'As visitas são mensais, de julho a novembro de 2026. O custo por clique compara a primeira e a última semana de novembro. Os cliques de WhatsApp pelo site foram de 8 para 23 nessas semanas, e só conta quem aceita o aviso de cookies, então o número real é maior.',
        },
      },
      {
        label: { en: 'What I learned', pt: 'O que eu aprendi' },
        text: {
          en: 'The online cart had zero orders: this customer buys on WhatsApp. So the site became the shop assistant that explains and hands off to WhatsApp. I measured myself too: my own approval was the slowest step.',
          pt: 'O carrinho do site teve zero pedidos: esse cliente compra pelo WhatsApp. Então o site virou o balconista que explica e passa para o WhatsApp. Também medi a mim mesmo: a minha aprovação era a etapa mais lenta.',
        },
      },
      {
        label: { en: 'How it runs', pt: 'Como funciona' },
        text: {
          en: 'I send requests to Prisma, the coordinator. It assigns work to 11 specialists, including a reviewer who runs on a different AI provider. The team completed 1,804 tasks from August to November 2026.',
          pt: 'Mando os pedidos ao Prisma, que distribui o trabalho a 11 especialistas. Entre eles está o revisor, que usa um modelo de outro fornecedor. O time concluiu 1.804 tarefas de agosto a novembro de 2026.',
        },
      },
    ],
    primaryCta: {
      label: { en: 'Read the case', pt: 'Ler o case' },
      href: '/work/ai-operations-team/',
    },
  },
  {
    id: 'edge',
    code: { en: '03 / 3D & SOUND', pt: '03 / 3D & SOM' },
    tone: 'tone-edge',
    meta: {
      en: 'Three.js, Web Audio & MIDI, v4.3',
      pt: 'Three.js, Web Audio & MIDI, v4.3',
    },
    title: {
      en: 'Chaosphere:\nLive 3D Instrument',
      pt: 'Chaosphere:\nVisual 3D ao Vivo',
    },
    lead: {
      en: 'A browser 3D visual instrument reacting in real time to tracks, mic, or MIDI. Drag the lightweight core beside to orbit, or launch the full audio-reactive suite.',
      pt: 'Instrumento visual 3D no navegador que reage ao vivo a músicas, microfone ou MIDI. Arraste a esfera ao lado para girar ou abra a versão completa no ar.',
    },
    rows: [
      {
        label: { en: 'Live engine', pt: 'Motor ao vivo' },
        text: {
          en: 'Real-time FFT splitting drives geometric layers alongside a 12-voice Web MIDI synth and direct MP4/WebM recording.',
          pt: 'Separa graves, médios e agudos em tempo real na geometria da esfera, com sintetizador Web MIDI de 12 vozes e gravação em MP4/WebM.',
        },
      },
      {
        label: { en: 'Constraints', pt: 'Eficiência' },
        text: {
          en: 'Eco / Balanced / Ultra tiers keeping CPU and memory overhead low across modest hardware, 4 languages, 100% local audio, and Safe Mode under 3 Hz.',
          pt: 'Perfis Eco, Balanced e Ultra com baixo consumo de CPU e memória em hardware modesto, 4 idiomas, áudio 100% local e Modo Seguro abaixo de 3 Hz.',
        },
      },
      {
        label: { en: 'Creative link', pt: 'Ponte sonora' },
        text: {
          en: 'Built as the live visual companion for my instrumental beats as gautr.wav, separate from client work.',
          pt: 'Criado para dar rosto visual ao vivo aos meus beats como gautr.wav, separado dos projetos comerciais.',
        },
      },
    ],
    primaryCta: {
      label: { en: 'Launch Chaosphere', pt: 'Abrir Chaosphere' },
      href: 'https://chaosphere.vercel.app',
      external: true,
    },
    secondaryCta: {
      label: { en: 'Read technical case', pt: 'Ler case técnico' },
      href: '/work/chaosphere/',
    },
  },
];

export const WILL_SHOWCASE = {
  title: {
    en: 'Will Tintas e Texturas:\nThe Factory Storefront',
    pt: 'Will Tintas e Texturas:\na loja da fábrica',
  },
  lead: {
    en: 'On the job, customers use their phones to figure out which paint to use, which color to pick, and how many buckets to buy. I redesigned the site around those questions.',
    pt: 'Na obra, o cliente abre o site no celular pra descobrir qual tinta usar, qual cor escolher e quantos baldes comprar. Redesenhei o site a partir dessas perguntas.',
  },
  bullets: [
    {
      en: 'Text contrast above 4.5:1 and no page scrolling sideways, from 360 to 1440 px wide.',
      pt: 'Contraste do texto acima de 4,5:1 e nenhuma página rolando para o lado, de 360 a 1440 px de largura.',
    },
    {
      en: 'Compare colors and finishes side by side. The paint calculator shows its math and generates a PDF quote with a QR code to check current prices and stock.',
      pt: 'Compare cores e acabamentos lado a lado. A calculadora mostra como chegou à quantidade e gera um orçamento em PDF com QR code pra conferir preço e estoque.',
    },
    {
      en: 'Navy text on white reaches a 12.24:1 contrast ratio, a design choice for reading on the job.',
      pt: 'Texto azul-marinho sobre branco com contraste de 12,24:1, pensado pra leitura no celular na obra.',
    },
  ],
  ctaPrimary: {
    label: { en: 'View Full Project', pt: 'Ver Projeto Completo' },
    href: '/design/will-tintas-website/',
  },
  ctaSecondary: {
    label: { en: 'Read technical case', pt: 'Ler case técnico' },
    href: '/work/will-tintas-website/',
  },
  views: [
    {
      id: 'home',
      label: { en: 'Storefront banner', pt: 'Destaque da loja' },
      src: '/assets/will-site-home.webp',
      alt: {
        en: 'Will Tintas e Texturas home page showing header navigation, four texture finishes, and a paint bucket',
        pt: 'Página inicial da Will Tintas e Texturas com menu, quatro texturas e balde de tinta',
      },
      caption: {
        en: 'Texture finishes on the Will Tintas e Texturas storefront',
        pt: 'Texturas em destaque no site da Will Tintas e Texturas',
      },
    },
    {
      id: 'calc',
      label: { en: 'Paint Calculator', pt: 'Calculadora' },
      src: '/assets/will-site-calculator.webp',
      alt: {
        en: 'Will Tintas e Texturas open-math paint coverage calculator showing recommended buckets and PDF quote',
        pt: 'Calculadora de rendimento da Will Tintas e Texturas mostrando latas recomendadas e conta aberta',
      },
      caption: {
        en: 'Paint calculator showing how much paint you need and how it got there',
        pt: 'Calculadora que mostra a quantidade de tinta e como chegou à conta',
      },
    },
    {
      id: 'comparator',
      label: { en: 'Color Comparator', pt: 'Comparador de Cores' },
      src: '/assets/will-site-comparator.webp',
      alt: {
        en: 'Will Tintas e Texturas side-by-side color and finish comparator interface',
        pt: 'Comparador lado a lado de cores e acabamentos da Will Tintas e Texturas',
      },
      caption: {
        en: 'Catalog colors compared side by side across finishes',
        pt: 'Cores de catálogo comparadas lado a lado por acabamento',
      },
    },
  ],
};

export const KINOKIDS_SHOWCASE = {
  title: {
    en: 'KINOKIDS &\nKinoLand',
    pt: 'KINOKIDS &\nKinoLand',
  },
  lead: {
    en: 'The K in KINOKIDS turns into Kino the toucan. The characters first appeared in printable English activities and later became part of the games in KinoLand.',
    pt: 'O K da marca vira o tucano Kino. Os personagens começaram nas atividades de inglês em papel e depois ganharam jogos no KinoLand.',
  },
  bullets: [
    {
      en: 'A Brazilian brand for children learning English, with nine original characters.',
      pt: 'Marca brasileira de inglês para crianças, com nove personagens originais.',
    },
    {
      en: 'Printable workbooks, flashcards, and stickers.',
      pt: 'Apostilas, cartões e adesivos pra imprimir.',
    },
    {
      en: 'In Elton’s Hungry Picnic, kids practice English words for food.',
      pt: 'No Piquenique do Elton, as crianças praticam vocabulário de comida em inglês.',
    },
  ],
  ctaPrimary: {
    label: { en: 'View Brand Manual', pt: 'Ver Manual de Marca' },
    href: '/design/kinokids-marca/',
  },
  ctaSecondary: {
    label: { en: 'Read product case', pt: 'Ler case do produto' },
    href: '/work/kinokids/',
  },
  views: [
    {
      id: 'hub',
      label: { en: 'KinoLand App', pt: 'App KinoLand' },
      src: '/assets/kinokids-games-hub.webp',
      alt: {
        en: 'KinoLand web app Games Hub screen showing 9 character mini-games',
        pt: 'Tela do Hub de Jogos do app KinoLand mostrando 9 jogos dos personagens',
      },
      caption: {
        en: 'KinoLand Web App Games Hub (9 character mini-games)',
        pt: 'Hub de Jogos do app KinoLand (9 mini-jogos dos personagens)',
      },
    },
    {
      id: 'picnic',
      label: { en: 'Elton Picnic', pt: 'Piquenique do Elton' },
      src: '/assets/kinokids-picnic.webp',
      alt: {
        en: 'Elton Hungry Picnic interactive vocabulary game inside KinoLand',
        pt: 'Jogo interativo de vocabulário Piquenique do Elton dentro do KinoLand',
      },
      caption: {
        en: 'Elton Hungry Picnic interactive vocabulary game',
        pt: 'Arte oficial do jogo Piquenique do Elton',
      },
    },
    {
      id: 'site',
      label: { en: '2026 Website', pt: 'Site 2026' },
      src: '/assets/kinokids-site-2026.webp',
      alt: {
        en: 'Rebuilt KINOKIDS 2026 static marketing website',
        pt: 'Novo site institucional da KINOKIDS reconstruído em 2026',
      },
      caption: {
        en: 'Rebuilt kinokids.com.br static website (2026)',
        pt: 'Novo site institucional kinokids.com.br (2026)',
      },
    },
    {
      id: 'brand',
      label: { en: 'Brand System', pt: 'Manual de Marca' },
      src: '/assets/kinokids-brand-archetypes.webp',
      alt: {
        en: 'KINOKIDS brand manual spread showing Kino the toucan character construction',
        pt: 'Prancha do manual de marca da KINOKIDS mostrando o tucano Kino',
      },
      caption: {
        en: 'Brand manual with 9 original Kinos',
        pt: 'Manual de marca com 9 personagens originais',
      },
    },
  ],
};

export const BREADTH_CARDS = [
  {
    title: { en: 'E4Y2 Website &\nConecta Platform', pt: 'Site E4Y2 &\nPlataforma Conecta' },
    body: {
      en: 'I launched the admissions site and ran a pilot for Conecta, a tool for the school’s day-to-day work, using fictional data.',
      pt: 'Coloquei o site de matrículas no ar e testei a Conecta, uma ferramenta pra rotina da escola, num piloto com dados fictícios.',
    },
    img: '/assets/e4y2-site-desktop.webp',
    alt: { en: 'E4Y2 public website desktop view', pt: 'Tela principal do site público da E4Y2' },
    meta: { en: 'Cloudflare Workers, D1, 2026', pt: 'Cloudflare Workers, D1, 2026' },
    linkLabel: { en: 'Read E4Y2 case', pt: 'Ver case E4Y2' },
    href: '/work/e4y2/',
  },
  {
    title: { en: 'Jojo Photobook &\nRepatriados', pt: 'Jojo Photobook &\nRepatriados' },
    body: {
      en: 'A Brazilian collage that wraps around Jojo Photobook, plus the cover and maps for Repatriados.',
      pt: 'Uma colagem brasileira que atravessa a capa, a lombada e a contracapa do Jojo Photobook. Em Repatriados, criei a capa e os mapas.',
    },
    img: '/assets/design-jojo-repatriados-duo.webp',
    alt: {
      en: 'Hardcover book mockups for Jojo Photobook and Repatriados side by side',
      pt: 'Mockups das capas dos livros Jojo Photobook e Repatriados lado a lado',
    },
    meta: { en: 'Editorial print, 2022–2025', pt: 'Editorial impresso, 2022–2025' },
    linkLabel: { en: 'View Jojo & Repatriados', pt: 'Ver Jojo & Repatriados' },
    href: '/design/jojo-photobook/',
  },
  {
    title: { en: 'Personal Art,\nPosters & Photography', pt: 'Arte Pessoal,\nPôsteres & Fotografia' },
    body: {
      en: 'São Paulo architectural photography (Torre 3:1), risograph & collage studies (ETHEREAL, Eyeplant, Vahari), illustrations (CONFUSION), and personal posters.',
      pt: 'Fotografia arquitetônica de São Paulo (Torre 3:1), colagens e retículas (ETHEREAL, Eyeplant, Vahari), ilustrações (CONFUSION) e pôsteres autorais.',
    },
    img: '/assets/design/arte-pessoal-fotografia/thumbs/04.webp',
    alt: { en: 'CONFUSION editorial illustration by Gustavo Costa', pt: 'Ilustração editorial CONFUSION criada por Gustavo Costa' },
    meta: { en: 'Selected works', pt: 'Obras selecionadas' },
    linkLabel: { en: 'View exhibition', pt: 'Abrir exposição' },
    href: '/design/arte-pessoal-fotografia/',
  },
  {
    title: { en: 'Wizard by Pearson &\nTeaching Roots', pt: 'Wizard by Pearson &\nSala de Aula' },
    body: {
      en: 'I taught English and designed school campaigns at three Wizard branches.',
      pt: 'Dei aula de inglês e criei campanhas em três unidades da Wizard.',
    },
    img: '/assets/design-wizard-cover.webp',
    alt: { en: 'Wizard by Pearson educational campaign graphic design cover', pt: 'Capa de campanha gráfica educacional criada para a Wizard by Pearson' },
    meta: { en: 'Teaching and design, 2016–2020', pt: 'Ensino e design, 2016–2020' },
    linkLabel: { en: 'See Wizard boards', pt: 'Ver pranchas' },
    href: '/design/wizard-campanhas/',
  },
];

export type ArchiveCategory =
  | 'all'
  | 'ai'
  | 'opensource'
  | 'product'
  | 'education'
  | 'brand'
  | 'sound';

export const ARCHIVE_CATEGORIES: Array<{ id: ArchiveCategory; label: BiText }> = [
  { id: 'all', label: { en: 'All', pt: 'Tudo' } },
  { id: 'ai', label: { en: 'AI & Ops', pt: 'IA & Operação' } },
  { id: 'opensource', label: { en: 'Open Source', pt: 'Open Source' } },
  { id: 'product', label: { en: 'Product & Web', pt: 'Produto & Web' } },
  { id: 'education', label: { en: 'Education', pt: 'Educação' } },
  { id: 'brand', label: { en: 'Brand & Editorial', pt: 'Marca & Editorial' } },
  { id: 'sound', label: { en: 'Sound', pt: 'Som' } },
];

export interface ArchiveEntry {
  cat: Exclude<ArchiveCategory, 'all'>;
  catLabel: BiText;
  name: BiText;
  desc: BiText;
  icon: string;
  /** still frame shown instead of an animated icon when the visitor asks for reduced motion */
  iconStill?: string;
  date: BiText;
  href: string;
  linkText: BiText;
  external?: boolean;
}

export const ARCHIVE_ITEMS: ArchiveEntry[] = [
  {
    cat: 'opensource',
    catLabel: { en: 'Open Source', pt: 'Open Source' },
    name: { en: 'Canto & Omarchy Widget', pt: 'Canto & Widget Omarchy' },
    desc: {
      en: 'Native Rust + GTK4 Linux player (v0.1.5, built on Riff / Spot under MIT) + live bar widget (v0.3.1).',
      pt: 'Tocador nativo para Linux em Rust + GTK4 (v0.1.5, sobre a base MIT do Riff / Spot) e widget de barra (v0.3.1).',
    },
    icon: '/assets/icons/canto.webp',
    date: { en: 'Nov 2026', pt: 'nov 2026' },
    href: '/work/canto-omarchy/',
    linkText: { en: 'Case', pt: 'Case' },
  },
  {
    cat: 'opensource',
    catLabel: { en: 'Open Source', pt: 'Open Source' },
    name: { en: 'Omarchy Plugins (6)', pt: 'Plugins do Omarchy (6)' },
    desc: {
      en: 'Agents Pet (Kian), Weather Plus, Resource Monitor, Drive for Google, Calendar for Google & Canto.',
      pt: 'Agents Pet (Kian), Weather Plus, Resource Monitor, Drive for Google, Calendar for Google e Canto.',
    },
    icon: '/assets/icons/kian-pet.webp',
    date: { en: 'Nov 2026', pt: 'nov 2026' },
    href: '/open-source/',
    linkText: { en: 'Catalog', pt: 'Ver todos' },
  },
  {
    cat: 'opensource',
    catLabel: { en: 'Open Source', pt: 'Open Source' },
    name: { en: 'Keroo, KindleLab & PTS', pt: 'Keroo, KindleLab & PTS' },
    desc: {
      en: 'Local-first finance app with frog mascot, simplified Kindle toolkit & plain-Portuguese technical writing skill.',
      pt: 'App financeiro local com mascote sapo, utilitários para Kindle e skill aberta de Português Técnico Simplificado.',
    },
    icon: '/assets/icons/keroo.webp',
    date: { en: 'Oct 2026', pt: 'out 2026' },
    href: '/open-source/',
    linkText: { en: 'Catalog', pt: 'Ver todos' },
  },
  {
    cat: 'opensource',
    catLabel: { en: 'Open Source', pt: 'Open Source' },
    name: { en: 'Clawd Pet Statusline', pt: 'Clawd Pet Statusline' },
    desc: {
      en: 'Animated terminal companion mod for Claude Code with live status indicators (v0.4.1).',
      pt: 'Pet animado de terminal para o Claude Code mostrando o status da sessão ao vivo (v0.4.1).',
    },
    icon: '/assets/icons/clawd.svg',
    date: { en: 'Oct 2026', pt: 'out 2026' },
    href: 'https://github.com/gusthanks/clawd-pet-statusline',
    linkText: { en: 'GitHub', pt: 'GitHub' },
    external: true,
  },
  {
    cat: 'product',
    catLabel: { en: 'Product & Web', pt: 'Produto & Web' },
    name: { en: 'Will Tintas e Texturas Website & UX', pt: 'Site & UX da Will Tintas e Texturas' },
    desc: {
      en: 'A store that talks like the factory counter: search, color pages, calculator and a quote that travels.',
      pt: 'Uma loja que fala como o balcão da fábrica: busca, página de cada cor, calculadora e orçamento em PDF.',
    },
    icon: '/assets/icons/will-web.webp',
    date: { en: 'Sep 2026', pt: 'set 2026' },
    href: '/design/will-tintas-website/',
    linkText: { en: 'See boards', pt: 'Ver pranchas' },
  },
  {
    cat: 'ai',
    catLabel: { en: 'AI & Ops', pt: 'IA & Operação' },
    name: { en: 'Prisma & 12-Agent Ops (Will)', pt: 'Prisma & Frota de 12 Agentes (Will)' },
    desc: {
      en: 'Monthly visits from search and AI assistants rose from 55 in July to 649 in November 2026.',
      pt: 'As visitas mensais de buscas e assistentes de IA foram de 55 em julho a 649 em novembro de 2026.',
    },
    icon: '/assets/icons/prisma.webp',
    date: { en: 'Jul 2026', pt: 'jul 2026' },
    href: '/work/ai-operations-team/',
    linkText: { en: 'Case', pt: 'Case' },
  },
  {
    cat: 'opensource',
    catLabel: { en: 'Open Source', pt: 'Open Source' },
    name: { en: 'Athanor', pt: 'Athanor' },
    desc: {
      en: 'Project-context & governance skill system for Claude Code, Codex and Google Antigravity (MIT).',
      pt: 'Sistema aberto de contexto e governança de projetos para Claude Code, Codex e Antigravity (MIT).',
    },
    icon: '/assets/icons/athanor.webp',
    date: { en: 'Jul 2026', pt: 'jul 2026' },
    href: 'https://github.com/gusthanks/athanor',
    linkText: { en: 'GitHub', pt: 'GitHub' },
    external: true,
  },
  {
    cat: 'product',
    catLabel: { en: 'Product & Web', pt: 'Produto & Web' },
    name: { en: 'Chaosphere 3D', pt: 'Chaosphere 3D' },
    desc: {
      en: 'Live Three.js audio-reactive visual instrument with 12-voice Web MIDI synth and Safe Mode (<3 Hz).',
      pt: 'Instrumento visual 3D áudio-reativo em Three.js com sintetizador Web MIDI de 12 vozes e Modo Seguro (<3 Hz).',
    },
    icon: '/assets/icons/chaosphere-anim.webp',
    iconStill: '/assets/icons/chaosphere-still.webp',
    date: { en: 'Jun 2026', pt: 'jun 2026' },
    href: '/work/chaosphere/',
    linkText: { en: 'Case', pt: 'Case' },
  },
  {
    cat: 'product',
    catLabel: { en: 'Product & Web', pt: 'Produto & Web' },
    name: { en: 'E4Y2 Website & E4Y2 Conecta', pt: 'Site E4Y2 & E4Y2 Conecta' },
    desc: {
      en: 'An admissions website that went live and an internal platform tested with fictional data.',
      pt: 'Site de matrículas no ar e plataforma interna testada com dados fictícios.',
    },
    icon: '/assets/icons/e4y2.webp',
    date: { en: 'Apr 2026', pt: 'abr 2026' },
    href: '/work/e4y2/',
    linkText: { en: 'Case', pt: 'Case' },
  },
  {
    cat: 'education',
    catLabel: { en: 'Education', pt: 'Educação' },
    name: { en: 'Academic Coordination & Tool Rollout', pt: 'Coordenação Pedagógica & Implantação' },
    desc: {
      en: 'Two school-wide rollouts (114 students, 9 teachers, 23 classes), bilingual CEFR handbook, and AI-voiced speaking exam.',
      pt: 'Implantação de duas plataformas (114 alunos, 9 professores, 23 turmas), manual bilíngue CEFR e prova oral com IA.',
    },
    icon: '/assets/icons/academic-coordination.webp',
    date: { en: 'Mar 2026', pt: 'mar 2026' },
    href: '/work/school-enablement/',
    linkText: { en: 'Case', pt: 'Case' },
  },
  {
    cat: 'brand',
    catLabel: { en: 'Brand & Editorial', pt: 'Marca & Editorial' },
    name: { en: 'ETP Podcast Thumbnails', pt: 'Thumbnails do ETP Podcast' },
    desc: {
      en: 'Creative direction and AI-assisted Photoshop workflow delivering ~170 YouTube thumbnails in 3 months.',
      pt: 'Direção criativa e fluxo assistido por IA no Photoshop com cerca de 170 capas de YouTube em 3 meses.',
    },
    icon: '/assets/icons/etp.webp',
    date: { en: 'Mar 2026', pt: 'mar 2026' },
    href: '/work/etp-thumbnails/',
    linkText: { en: 'Case', pt: 'Case' },
  },
  {
    cat: 'brand',
    catLabel: { en: 'Brand & Editorial', pt: 'Marca & Editorial' },
    name: { en: 'Taboão da Serra (Civic Identity Study)', pt: 'Taboão da Serra (Estudo de Brasão)' },
    desc: {
      en: 'Independent vector redraw of the 1970 municipal coat of arms, flag, and monochrome institutional identity system.',
      pt: 'Estudo independente de redesenho vetorial do brasão municipal de 1970, bandeira e sistema institucional monocromático.',
    },
    icon: '/assets/icons/taboao-da-serra.webp',
    date: { en: 'Nov 2025', pt: 'nov 2025' },
    href: '/design/taboao-da-serra/',
    linkText: { en: 'See boards', pt: 'Ver pranchas' },
  },
  {
    cat: 'brand',
    catLabel: { en: 'Brand & Editorial', pt: 'Marca & Editorial' },
    name: { en: 'Adri Festas Brand & Packaging', pt: 'Adri Festas: Marca & Embalagens' },
    desc: {
      en: 'Illustrated mascot identity, brand book, custom box packaging, linocut food icons, seals, and menu direction.',
      pt: 'Identidade com mascote ilustrada, manual de marca, embalagens sob medida, gravuras autorais, selos e direção de cardápio.',
    },
    icon: '/assets/icons/adri-festas.webp',
    date: { en: 'Oct 2025', pt: 'out 2025' },
    href: '/design/adri-festas/',
    linkText: { en: 'See boards', pt: 'Ver pranchas' },
  },
  {
    cat: 'brand',
    catLabel: { en: 'Brand & Editorial', pt: 'Marca & Editorial' },
    name: { en: 'Treze (Brand Concept)', pt: 'Treze (Conceito de Marca)' },
    desc: {
      en: 'Brand identity concept for civil construction and works management: bold typographic mark, signage, and color system.',
      pt: 'Conceito de identidade visual para administração de obras: assinatura tipográfica forte, sinalização e paleta contrastada.',
    },
    icon: '/assets/icons/treze.webp',
    date: { en: 'Apr 2025', pt: 'abr 2025' },
    href: '/design/treze/',
    linkText: { en: 'See boards', pt: 'Ver pranchas' },
  },
  {
    cat: 'sound',
    catLabel: { en: 'Sound', pt: 'Som' },
    name: { en: 'gautr.wav', pt: 'gautr.wav' },
    desc: {
      en: 'Audiovisual lab pairing instrumental beats (FL Studio & Ableton Live 12) with live Three.js & Web MIDI geometry.',
      pt: 'Laboratório audiovisual unindo beats instrumentais (FL Studio e Ableton Live 12) e geometria 3D ao vivo.',
    },
    icon: '/assets/icons/sound.webp',
    date: { en: '2024–2026', pt: '2024–2026' },
    href: '/sound/',
    linkText: { en: 'Sound', pt: 'Som' },
  },
  {
    cat: 'brand',
    catLabel: { en: 'Brand & Editorial', pt: 'Marca & Editorial' },
    name: { en: 'Jojo Photobook & Repatriados', pt: 'Jojo Photobook & Repatriados' },
    desc: {
      en: 'Bespoke Brazilian cultural collage hardcover for Jojo Photobook; cover art direction and custom maps for Repatriados.',
      pt: 'Capa dura em colagem brasileira do Jojo Photobook + capa e mapas sob medida do livro Repatriados.',
    },
    icon: '/assets/icons/jojo.webp',
    date: { en: '2024', pt: '2024' },
    href: '/design/jojo-photobook/',
    linkText: { en: 'See boards', pt: 'Ver pranchas' },
  },
  {
    cat: 'brand',
    catLabel: { en: 'Brand & Editorial', pt: 'Marca & Editorial' },
    name: { en: 'Foak: 50 Jaguar Banknote', pt: 'Foak: Nota de 50 da Onça' },
    desc: {
      en: 'Custom streetwear promotional banknote series with jaguar illustration, guilloché pattern, blackletter type, and four colorways.',
      pt: 'Série de notas promocionais de streetwear com ilustração de onça, guilhoche autoral, tipografia gótica e quatro variações de cor.',
    },
    icon: '/assets/icons/foak-50-onca.webp',
    date: { en: 'Apr 2023', pt: 'abr 2023' },
    href: '/design/foak-50-onca/',
    linkText: { en: 'See boards', pt: 'Ver pranchas' },
  },
  {
    cat: 'brand',
    catLabel: { en: 'Brand & Editorial', pt: 'Marca & Editorial' },
    name: { en: 'Will Tintas e Texturas Brand & Packaging', pt: 'Marca & Embalagens Will Tintas e Texturas' },
    desc: {
      en: 'Visual identity, full brand manual, mascot (2D + 3D), bucket/can labels & printed color catalog.',
      pt: 'Identidade visual completa, manual de marca, mascote 2D/3D, rótulos de baldes e leque de cores impresso.',
    },
    icon: '/assets/icons/will-brand.webp',
    date: { en: 'Jan 2023', pt: 'jan 2023' },
    href: '/design/will-tintas-marca/',
    linkText: { en: 'See boards', pt: 'Ver pranchas' },
  },
  {
    cat: 'brand',
    catLabel: { en: 'Brand & Editorial', pt: 'Marca & Editorial' },
    name: { en: 'ALKS, Jovem Burguer & Personal Art', pt: 'ALKS, Jovem Burguer & Arte Pessoal' },
    desc: {
      en: 'Complete client brand systems (ALKS Kung Fu Shaolin, Jovem Burguer) and curated personal art & photography archive.',
      pt: 'Identidades completas de clientes (ALKS Kung Fu Shaolin, Jovem Burguer) e exposição vertical de arte pessoal e fotografia.',
    },
    icon: '/assets/icons/alks.webp',
    date: { en: '2021–2026', pt: '2021–2026' },
    href: '/design/',
    linkText: { en: 'Design', pt: 'Design' },
  },
  {
    cat: 'product',
    catLabel: { en: 'Product & Web', pt: 'Produto & Web' },
    name: { en: 'KINOKIDS & KinoLand', pt: 'KINOKIDS & KinoLand' },
    desc: {
      en: 'Characters first drawn for printable English activities became part of the games in KinoLand.',
      pt: 'Personagens desenhados pras atividades de inglês em papel ganharam jogos no KinoLand.',
    },
    icon: '/assets/icons/kinokids-anim.webp',
    iconStill: '/assets/icons/kinokids-still.webp',
    date: { en: '2020–2026', pt: '2020–2026' },
    href: '/work/kinokids/',
    linkText: { en: 'Case', pt: 'Case' },
  },
  {
    cat: 'education',
    catLabel: { en: 'Education', pt: 'Educação' },
    name: { en: 'Wizard by Pearson (Foundation)', pt: 'Wizard by Pearson (Base)' },
    desc: {
      en: 'English lessons, conversation clubs, and campaigns for three branches.',
      pt: 'Aulas de inglês, clubes de conversação e campanhas em três unidades.',
    },
    icon: '/assets/icons/wizard.webp',
    date: { en: '2016–2020', pt: '2016–2020' },
    href: '/design/wizard-campanhas/',
    linkText: { en: 'See boards', pt: 'Ver pranchas' },
  },
];

export interface CaseStudy {
  slug: string;
  order: number;
  tag: BiText;
  accentHex: string;
  meta: BiText;
  title: BiText;
  outcome: BiText;
  heroImg: string;
  heroAlt: BiText;
  showFleetDiagram?: boolean;
  showChaosphereLight?: boolean;
  isTechnical?: boolean;
  glance: {
    problem: BiText;
    role: BiText;
    built: BiText;
    result: BiText;
  };
  problem: BiText[];
  approach: Array<{ title: BiText; text: BiText }>;
  results: BiText[];
  /** Optional. Rendered only when filled with a real, approved quote. */
  testimonial?: { quote: BiText; who: BiText };
  lessons?: BiText[];
  tradeoffs: BiText[];
  stack: string[];
  gallery: Array<{ src: string; alt: BiText; caption: BiText; layout?: 'wide' | 'contain' }>;
  teamPieces?: {
    title: BiText;
    intro: BiText;
    items: Array<{ src: string; width: number; height: number; alt: BiText; label: BiText; date: BiText; credit: BiText; href?: string }>;
    link: { label: BiText; href: string };
  };
  links: Array<{ label: BiText; href: string; external?: boolean; ptOnly?: boolean }>;
}

const caseStudies: CaseStudy[] = [
  {
    slug: 'canto-omarchy',
    order: 3,
    tag: { en: '02 · Software · Open Source', pt: '02 · Software · Open Source' },
    accentHex: '#ff5714',
    meta: {
      en: 'Fork of Riff (MIT), Rust + GTK4 & QML, Nov 2026',
      pt: 'Fork do Riff (MIT), Rust + GTK4 e QML, nov/2026',
    },
    title: {
      en: 'Canto & the Omarchy Plugin Ecosystem',
      pt: 'Canto & o Ecossistema de Plugins do Omarchy',
    },
    outcome: {
      en: 'I started with Riff, an open-source music player, and directed the redesign of Canto so it follows the Linux desktop theme as it changes.',
      pt: 'Parti do Riff, um tocador de código aberto, e dirigi o redesign do Canto pra ele acompanhar as mudanças de tema do Linux.',
    },
    heroImg: '/assets/canto-themes-grid.webp',
    heroAlt: {
      en: 'Canto desktop player shown across four live Linux themes',
      pt: 'Tocador Canto mostrado em quatro temas vivos no Linux',
    },
    isTechnical: true,
    glance: {
      problem: {
        en: 'Official music apps on Linux feel heavy and ignore desktop themes, while community clients often lack responsive layouts, readable cover contrast, and integrated bar controls.',
        pt: 'Apps oficiais de música no Linux pesam na máquina e ignoram o tema do sistema, enquanto clientes da comunidade costumam pecar em contraste, letras integradas e layout responsivo.',
      },
      role: {
        en: 'Product & UX Director, Maintainer & Spec Lead. Authored the visual overhaul, theming engine, lyrics experience, local/Subsonic playback, and all 6 Omarchy plugins, directing AI coding agents through CI.',
        pt: 'Direção de Produto e UX, Mantenedor e Spec Lead. Especifiquei o redesign completo, o motor de temas, as letras sincronizadas, o áudio local/Subsonic e os 6 plugins do Omarchy, dirigindo agentes de código até o CI.',
      },
      built: {
        en: 'Canto v0.1.5 (Flatpak x86_64 & ARM), live Omarchy/desktop theming, 3:1 readable_tint math, synced LRCLIB + Genius lyrics, Last.fm/ListenBrainz scrobbling, Local/Navidrome playback, and 6 Omarchy bar plugins.',
        pt: 'Canto v0.1.5 (Flatpak x86_64 e ARM), tema vivo do sistema, tinta legível 3:1, letras sincronizadas LRCLIB + Genius, Last.fm/ListenBrainz, pastas locais/Navidrome e 6 plugins de barra do Omarchy.',
      },
      result: {
        en: 'Public MIT releases with green CI, low CPU and memory overhead across modest hardware, and a one-command plugin catalog for Omarchy.',
        pt: 'Releases públicas em MIT com CI verde, baixo consumo de CPU e memória em hardware modesto e catálogo de plugins instalável em um comando.',
      },
    },
    problem: [
      {
        en: 'Moving daily creative work to Omarchy Linux revealed an obvious gap: desktop tools built purely by engineers work well under the hood, yet often miss visual breathing room, contrast math, and cohesive bar widgets.',
        pt: 'Quando troquei minha máquina principal para o Omarchy Linux, bati num problema clássico: ferramentas ótimas por baixo do capô, mas sem cuidado tipográfico, contraste testado nem integração fina com a barra.',
      },
      {
        en: 'Building on the solid MIT Rust/GTK4 Spotify foundation of Riff (by Diego Augusto and contributors) and Spot (by Alexandre Trendel), I focused design direction where desktop music apps usually fall short: visual hierarchy, live system theming, readable album tinting, synced lyrics, local libraries, and top-bar ergonomics.',
        pt: 'Partindo da sólida base MIT em Rust/GTK4 do Riff (de Diego Augusto e contribuidores) e do Spot (de Alexandre Trendel), concentrei a direção de produto onde apps de música no Linux costumam falhar: hierarquia visual, tema dinâmico do sistema, contraste sobre capas, letras sincronizadas, pastas locais e integração com a barra.',
      },
    ],
    approach: [
      {
        title: { en: 'WCAG contrast math on dynamic album art', pt: 'Contraste garantido sobre qualquer capa' },
        text: {
          en: 'Early cover tinting washed out bright orange and yellow albums. I specified a readable_tint floor tuned to 3:1 contrast so album colors stay recognizable while track titles remain sharp in both dark and light themes.',
          pt: 'Os primeiros testes de tinta dinâmica lavavam capas amarelas e laranja. Especifiquei a regra readable_tint com piso de 3:1 para preservar a cor do álbum sem derrubar a leitura em temas claros ou escuros.',
        },
      },
      {
        title: { en: 'Responsive small-screen choreography', pt: 'Layout que respira em janela estreita' },
        text: {
          en: 'Below 1100 sp, the right panel shifts into a floating drawer; when the canvas narrows under 656 sp, the left library auto-collapses into a compact cover rail and restores when closed.',
          pt: 'Abaixo de 1100 sp, o painel lateral vira gaveta flutuante; quando a tela estreita abaixo de 656 sp, a biblioteca recolhe sozinha numa faixa de capas e volta ao normal ao fechar.',
        },
      },
      {
        title: { en: 'Six focused Omarchy bar plugins', pt: 'Seis plugins sob medida para a barra do Omarchy' },
        text: {
          en: 'Each plugin solves one daily friction: omarchy-canto (synced lyric bar + cover opens album), omarchy-agents-pet (Kian pet tracking AI quotas), Weather Plus (rain summary without API keys), Resource Monitor (with live rsync transfer ETA), Drive for Google, and Calendar for Google.',
          pt: 'Cada plugin nasceu de um atrito real da minha rotina: omarchy-canto (letra sincronizada na barra e clique na capa abrindo o álbum), omarchy-agents-pet (o Kian acompanhando cotas de IA), Weather Plus (previsão de chuva sem chave de API), Resource Monitor (com progresso de transferências), Drive for Google e Calendar for Google.',
        },
      },
    ],
    results: [
      {
        en: 'Canto v0.1.5 shipped under MIT with automated GitHub CI and standalone Flatpak packages for x86_64 and aarch64.',
        pt: 'Canto v0.1.5 publicado em licença MIT com CI automatizado no GitHub e pacotes Flatpak para x86_64 e aarch64.',
      },
      {
        en: 'omarchy-canto v0.3.1 published and wired via MPRIS OpenUri + live lyric bridge, alongside 5 other public plugins in gusthanks/omarchy-plugins.',
        pt: 'omarchy-canto v0.3.1 publicado com ponte de letra ao vivo via MPRIS, acompanhado por mais 5 plugins abertos em gusthanks/omarchy-plugins.',
      },
      {
        en: 'Zero GTK layout warnings enforced as an automated test failure rule on every build.',
        pt: 'Zero avisos de layout do GTK travado como regra automática de teste em toda compilação.',
      },
    ],
    tradeoffs: [
      {
        en: 'Direct release pipeline shipping standalone Flatpak bundles (x86_64 and aarch64), GitHub Releases, and AUR packages immediately on tagged builds, gated by zero-warning GTK checks in CI.',
        pt: 'Pipeline direto de distribuição com pacotes Flatpak independentes (x86_64 e aarch64), GitHub Releases e AUR a cada tag, travado por checagem de zero avisos do GTK no CI.',
      },
      {
        en: 'Strict API and privacy boundaries across the player and bar plugins, relying exclusively on official playback, LRCLIB/Genius lyrics APIs, and local system collectors with zero third-party telemetry.',
        pt: 'Fronteiras estritas de API e privacidade no player e nos plugins de barra, usando apenas reprodução oficial, APIs abertas de letras (LRCLIB/Genius) e coletores locais sem telemetria externa.',
      },
    ],
    stack: ['Rust', 'GTK4 / Libadwaita', 'MPRIS / Soloist', 'QML (Omarchy Shell)', 'Flatpak', 'GitHub Actions', 'LRCLIB & Genius APIs'],
    gallery: [
      {
        src: '/assets/canto-now-playing.webp',
        alt: { en: 'Canto Now Playing screen with dynamic cover tint and lyrics', pt: 'Tela Tocando Agora do Canto com tinta dinâmica e letra' },
        caption: { en: 'Now Playing layout with collapsed cover rail and right-hand lyrics drawer.', pt: 'Tela Tocando Agora com barra recolhida em capas e gaveta de letras à direita.' },
      },
      {
        src: '/assets/omarchy-plugins.webp',
        alt: { en: 'Six Omarchy plugins catalog preview', pt: 'Prévia do catálogo de plugins do Omarchy' },
        caption: { en: 'Public Omarchy plugins catalog with consistent dark UI and bilingual docs.', pt: 'Catálogo aberto de plugins do Omarchy com interface coesa e documentação bilíngue.' },
      },
    ],
    links: [
      { label: { en: 'Canto on GitHub', pt: 'Canto no GitHub' }, href: 'https://github.com/gusthanks/canto', external: true },
      { label: { en: 'Upstream: Riff on GitHub', pt: 'Projeto base: Riff no GitHub' }, href: 'https://github.com/Riff-Developers/riff', external: true },
      { label: { en: 'Explore /open-source', pt: 'Ver Open Source' }, href: '/open-source/' },
    ],
  },
  {
    slug: 'ai-operations-team',
    order: 1,
    tag: { en: '01 · AI Deployment · Real Business', pt: '01 · Implantação de IA · Negócio Real' },
    accentHex: '#cbd21e',
    meta: {
      en: 'Will Tintas e Texturas, AI Operations, Jul 2026 to present',
      pt: 'Will Tintas e Texturas, Operações com IA, jul/2026 até hoje',
    },
    title: {
      en: 'An AI team at Will',
      pt: 'Um time de IA na Will',
    },
    outcome: {
      en: 'When I saw that the cart was getting no orders, I redesigned the site to help people choose their paint and continue on WhatsApp. Monthly visits from search and AI assistants rose from 55 in July to 649 in November 2026.',
      pt: 'Quando vi que o carrinho não recebia pedidos, redesenhei o site pra ajudar o cliente a escolher a tinta e seguir pro WhatsApp. As visitas mensais de buscadores e assistentes de IA passaram de 55 em julho para 649 em novembro de 2026.',
    },
    heroImg: '/assets/will-paleta-quadro.webp',
    heroAlt: {
      en: 'Paleta task board showing work in progress, queued tasks, and completed deliveries',
      pt: 'Quadro da Paleta com o trabalho em andamento, as tarefas na fila e as entregas concluídas',
    },
    showFleetDiagram: true,
    isTechnical: true,
    glance: {
      problem: {
        en: 'I was handling the website, brand, ads, and technical data sheets at Will Tintas e Texturas, a family-run paint factory and store in Taboão da Serra with no tech team.',
        pt: 'Eu cuidava do site, da marca, dos anúncios e das fichas técnicas da Will Tintas e Texturas, uma fábrica e loja familiar em Taboão da Serra sem time de tecnologia.',
      },
      role: {
        en: 'Creative director and AI operations lead. I designed the team, wrote the rules for what it can do, and decide which changes go live.',
        pt: 'Diretor criativo e responsável pelas operações com IA. Desenhei o time, defini o que ele pode fazer e aprovo as mudanças antes de irem ao ar.',
      },
      built: {
        en: 'A coordinator agent (Prisma) on Telegram and Paleta (my custom store operations app), 11 specialists across 3 AI vendors running on a 2012 Linux PC with 8 GB RAM, 7 code-level guards, 41 mostly zero-AI automated routines, and an in-store bucket-label printing app.',
        pt: 'Um agente coordenador (Prisma) no Telegram e na Paleta (o aplicativo que construí para a operação da loja), 11 especialistas em 3 provedores de IA rodando num PC Linux de 2012 com 8 GB de RAM, 7 travas no código, 41 rotinas automáticas quase todas sem IA e um app de impressão de rótulos na própria loja.',
      },
      result: {
        en: 'Search and AI-assistant visits 55 → 649/month (Jul → Nov, nearly 12x). Cost per ad-driven WhatsApp click down 54%. 5x daily pace in Phase 2 (10 → 52 tasks/day), 4,687 reversible changes logged.',
        pt: 'Visitas da busca e de assistentes de IA de 55 para 649/mês (jul → nov, quase 12x). Custo por clique no WhatsApp vindo do anúncio 54% menor. Ritmo 5x maior na Fase 2 (10 → 52 tarefas/dia) e 4.687 mudanças gravadas.',
      },
    },
    problem: [
      {
        en: 'When I joined Will Tintas e Texturas in Taboão da Serra, the store ran without a visual identity and used leftover packaging. I designed the entire brand and mascot when almost no one understood the bet, until the character became a local signature. Over time I worked every corner of the operation: production, in-store bucket labeling, inventory, deliveries, the sales counter, and the storefront.',
        pt: 'Quando cheguei à Will Tintas e Texturas, em Taboão da Serra, a loja funcionava sem identidade visual própria e com embalagens antigas. Desenhei a marca inteira e o mascote quando quase ninguém entendia aquela aposta, até o bonequinho virar referência local. Com o tempo, passei por toda a operação: produção, rótulos impressos na loja, estoque, entregas, balcão e site.',
      },
      {
        en: 'I was handling the brand, website, technical data sheets, ads, and customer support by myself. With the agents, some of that work went from weeks to days. Publishing and spending still required human approval.',
        pt: 'Eu cuidava sozinho da marca, do site, das fichas técnicas, dos anúncios e do atendimento. Com os agentes, parte do trabalho que levava semanas passou a sair em dias. Publicação e gasto continuaram passando por aprovação humana.',
      },
      {
        en: 'The software had to enforce the rules even if an agent missed an instruction. I put those checks in the code, permissions, and database.',
        pt: 'O sistema precisava fazer valer as regras mesmo quando um agente deixasse passar uma instrução. Coloquei as travas no código, nas permissões e no banco de dados.',
      },
    ],
    approach: [
      {
        title: { en: 'From a Windows laptop to a 2012 Linux store PC (5x daily throughput)', pt: 'Do notebook Windows para um PC Linux de 2012 na loja (5x mais ritmo)' },
        text: {
          en: 'What started in July 2026 moved onto a dedicated 2012 Linux machine with 8 GB RAM at the store, running 12 agents on open-source Hermes Agent: one coordinator (Prisma) receiving my requests and routing them to 11 specialists across web, design, copy, R&D, legal, sales, store systems, finance, ads, fleet upkeep, and customer-eye review. Across 134 days, the team logged 4,687 reversible changes and jumped from 10 tasks/day in Phase 1 to 52 tasks/day in Phase 2.',
          pt: 'O que começou em julho de 2026 migrou para um computador Linux dedicado de 2012 com 8 GB de memória na própria loja, rodando 12 agentes no Hermes Agent (código aberto): um coordenador (Prisma) recebe meus pedidos e distribui para 11 especialistas de site, design, texto, P&D, jurídico, vendas, sistemas da loja, financeiro, anúncios, manutenção e revisão com olhar de cliente. Em 134 dias, foram 4.687 mudanças gravadas com histórico reversível, saltando de 10 tarefas/dia na Fase 1 para 52 tarefas/dia na Fase 2.',
        },
      },
      {
        title: { en: 'Three AI vendors + independent cross-vendor QA', pt: 'Três fornecedores de IA e revisão cruzada independente' },
        text: {
          en: 'Claude handles most daily execution, an independent OpenAI reviewer audits live work with a customer\'s eye and sends flawed drafts back before they reach me, and Google Antigravity supports coding and research. Splitting roles across three vendors prevents a single quota cap from stalling the operation.',
          pt: 'O Claude executa a maior parte da rotina, um revisor independente em modelo OpenAI confere o trabalho com olhar de cliente antes de chegar a mim, e o Google Antigravity apoia em programação e pesquisa. Dividir papéis entre três fornecedores evita que um limite de assinatura pare a operação inteira.',
        },
      },
      {
        title: { en: 'Paleta & Label App: bringing the fleet to the counter', pt: 'Paleta e App de Rótulos: a frota no balcão da loja' },
        text: {
          en: 'To move beyond chat, I built Paleta (mobile and desktop), a dedicated operations interface with Today, Approval Desk, Task Board, Social Schedule, Store, and System views. From one screen I watch active agents, approve pending posts or edits, track site orders, and send product labels straight to the store\'s own label printer.',
          pt: 'Para sair do pingue-pongue do chat, construí a Paleta (celular e computador), um painel próprio com telas de Hoje, Mesa de aprovação, Quadro de tarefas, Agenda de posts, Loja e Sistema. Numa tela só eu acompanho quem está trabalhando, libero posts e entregas, vejo pedidos do site e mando rótulos direto para a impressora de baldes da loja.',
        },
      },
      {
        title: { en: 'What runs on its own', pt: 'O que roda sozinho' },
        text: {
          en: 'On Linux, 41 routines handle tasks like organizing the queue, watching for new orders, sending daily briefs, and checking backups. Most run without AI. A separate 35-rule check can block a technical data sheet before it reaches publication.',
          pt: 'No Linux, 41 rotinas cuidam de tarefas como organizar a fila, avisar de novos pedidos, enviar resumos e conferir backups. Quase todas rodam sem IA. Uma checagem de 35 regras pode bloquear uma ficha técnica antes da publicação.',
        },
      },
    ],
    results: [
      {
        en: 'Organic reach month by month: visits from Google Search, Google Shopping, and AI assistants such as ChatGPT climbed from 55 (Jul) → 111 (Aug) → 199 (Sep) → 344 (Oct) → 649 (Nov), nearly 12x growth after 870 storefront updates and alt text/SEO rewrites across 1,533 product photos. Instagram went from near zero to 101 visits in November.',
        pt: 'Alcance sem anúncio mês a mês: as visitas da busca e do Shopping do Google e de assistentes de IA como o ChatGPT subiram de 55 (jul) → 111 (ago) → 199 (set) → 344 (out) → 649 (nov), quase 12 vezes mais depois de 870 alterações no site e descrições novas em 1.533 fotos de produtos. O Instagram saiu de quase zero para 101 visitas em novembro.',
      },
      {
        en: 'Paid ads: cost per WhatsApp click coming from Google Ads fell 54% between the first and last week of November 2026.',
        pt: 'Anúncio pago: o custo por clique no WhatsApp vindo do Google Ads caiu 54% entre a primeira e a última semana de novembro de 2026.',
      },
      {
        en: 'WhatsApp from the storefront: people clicking the WhatsApp button on the site went from 8 in the first week of November to 23 in the last one, with the team\'s own test clicks removed. The site only counts visitors who accept the cookie notice, so the real number is higher.',
        pt: 'WhatsApp pelo site: as pessoas que clicaram no botão do WhatsApp no site passaram de 8 na primeira semana de novembro para 23 na última, já sem os cliques de teste do time. O site só conta quem aceita o aviso de cookies, então o número real é maior.',
      },
      {
        en: 'Technical data sheets: Will went from 1 official technical data sheet to 14, available for download on the storefront.',
        pt: 'Fichas técnicas: a Will passou de 1 para 14 fichas técnicas oficiais, disponíveis para baixar no site.',
      },
      {
        en: 'Pace & focus shift (134 days): 5x more daily deliveries in Phase 2 (10 → 52 tasks/day), 4,687 reversible changes logged, and 1,804 completed cards across boards. Time spent building the team itself fell from 39% to 13% of tasks while storefront (49%) and social/ads (27%) grew to 76%: the effort moved to where customers arrive.',
        pt: 'Ritmo e foco (134 dias): 5x mais entregas por dia na Fase 2 (de 10 para 52 tarefas/dia), 4.687 mudanças gravadas com histórico reversível e 1.804 entregas nos quadros. A parte gasta montando o próprio time caiu de 39% para 13%, enquanto site (49%) e Instagram/anúncios (27%) chegaram a 76%: o trabalho foi para onde o cliente chega.',
      },
      {
        en: 'Reliability on modest hardware: 99.7% success over the last 1,000 scheduled routine runs, powered by a 2012 store desktop with 8 GB RAM.',
        pt: 'Estabilidade em hardware modesto: 99,7% de sucesso nas últimas 1.000 rotinas agendadas, rodando num computador da loja de 2012 com 8 GB de memória.',
      },
    ],
    lessons: [
      {
        en: 'When the AI invented extra details, the failure was my context. Early on, while drafting chemical technical data sheets, an agent added details that were not in the source. Instead of blaming the model, I treated it as a direction failure: the context lacked clear boundaries. I rewrote the context base, added a 35-rule blocking verifier, and the error stopped repeating.',
        pt: 'Quando a IA inventava além da conta, o erro era de contexto. No começo, ao montar fichas técnicas de produto, o agente incluiu informações que não estavam lá. Em vez de culpar o modelo, encarei como falha minha de direção: faltava contexto fechado e limite claro. Reescrevi a base de contexto, criei o validador bloqueante de 35 regras e o problema parou de se repetir.',
      },
      {
        en: 'A paid model fired without my approval. On Aug 26, 2026, a background task called a paid AI lane on its own. Within a day I added a spend lock in code: since then, any paid call needs my yes.',
        pt: 'Um modelo pago disparou sem a minha aprovação. Em 26/08/2026, uma tarefa de fundo chamou sozinha um modelo pago. Em menos de um dia coloquei uma trava de gasto no código: desde então, qualquer chamada paga precisa do meu sim.',
      },
      {
        en: 'I was the bottleneck. A snapshot of the workflow showed the longest wait was my own approval (median 5 h 06 min). The fix I am working toward: clearer approval levels, so low-risk work does not wait for me.',
        pt: 'O gargalo era eu. Um retrato do fluxo mostrou que a maior espera era a minha aprovação (mediana de 5h06). O próximo passo: níveis de aprovação mais claros, para o trabalho de baixo risco não ficar esperando por mim.',
      },
      {
        en: 'The "second opinion" was not always a second opinion. An audit found 36% of cross-vendor reviews had actually run on the same vendor. I had a verifier built to catch it, and the reviewer now runs on a different company\'s model by design.',
        pt: 'A "segunda opinião" nem sempre era segunda. Uma auditoria achou 36% das revisões cruzadas rodando no mesmo fornecedor. Mandei construir um verificador para pegar isso, e hoje o revisor roda em modelo de outra empresa por regra.',
      },
      {
        en: 'Measure before switching on. Before turning on a memory feature for the agents, I had five versions built and replayed against 1,464 real messages. The winner cut false triggers from 55% to 14.8%.',
        pt: 'Medir antes de ligar. Antes de ativar uma memória para os agentes, mandei construir cinco versões e testar contra 1.464 mensagens reais. A escolhida derrubou os disparos à toa de 55% para 14,8%.',
      },
      {
        en: 'The cart was the wrong goal. In November the online cart had zero orders: this customer buys on WhatsApp. So the storefront was redesigned as the shop assistant who answers, explains, and hands the customer to WhatsApp, and that click is what gets measured.',
        pt: 'O carrinho era a meta errada. Em novembro, o carrinho do site teve zero pedidos: esse cliente compra pelo WhatsApp. O site passou a ser pensado como o balconista que atende, explica e passa o cliente para o WhatsApp, e é esse clique que se mede.',
      },
      {
        en: 'Audit your own ruler. On Nov 29, 2026, we caught the storefront double-counting WhatsApp clicks. We fixed the tracker the same day so business decisions never rely on inflated numbers.',
        pt: 'Conferir a própria régua. Em 29/11/2026 descobrimos que o site estava contando em dobro os cliques no WhatsApp. Consertamos no mesmo dia para nunca decidir em cima de número inflado.',
      },
      {
        en: 'The store computer is the team\'s limit. Everything runs on a 2012 PC with 8 GB of RAM. On Nov 26, 2026, the disk filled up and we had to free space in three rounds. Since Nov 16, 18 tasks were delayed because the team hit AI usage limits; 17 of them were delivered later.',
        pt: 'O computador da loja é o limite do time. Tudo roda num PC de 2012 com 8 GB de memória. Em 26/11/2026 o disco lotou e foi preciso liberar espaço em três rodadas. Desde 16/11, 18 tarefas atrasaram porque o time bateu no limite de uso da IA; 17 delas foram entregues depois.',
      },
    ],
    tradeoffs: [
      {
        en: 'Seven checks enforce the rules in code. Publishing, spending, and messaging customers stay blocked until a person approves the action.',
        pt: 'Sete travas fazem valer as regras no código. Publicar, gastar e mandar mensagem a cliente depende de aprovação humana.',
      },
      {
        en: 'Four specialists cover the daily work: website, brand, copy, and system maintenance. Prisma calls the other seven when needed, including a reviewer who uses a model from a different provider.',
        pt: 'Quatro especialistas cuidam da rotina de site, marca, texto e manutenção. O Prisma chama os outros sete quando precisa, incluindo um revisor que usa um modelo de outro fornecedor.',
      },
    ],
    stack: ['Hermes Agent (Linux)', 'Claude Opus & Sonnet', 'OpenAI (Cross-Vendor QA)', 'Python', 'SQLite', 'systemd Timers', 'Telegram Bot API', 'Shopify CLI'],
    gallery: [
      {
        src: '/assets/will-paleta-quadro.webp',
        layout: 'wide',
        alt: { en: 'Paleta task board showing live AI agents working, queued, stalled, and completed tasks in one day', pt: 'Tela Quadro da Paleta mostrando os agentes trabalhando, na fila, travados e 20 tarefas entregues no dia' },
        caption: { en: 'Paleta (Task Board): live view of active agents, queued work, and 20 completed deliveries in a single day.', pt: 'Paleta (Quadro): visão ao vivo dos agentes trabalhando, fila priorizada e 20 entregas num único dia.' },
      },
      {
        src: '/assets/prisma-badge-card.webp',
        alt: { en: 'Physical transparent ID badge designed for Prisma Executive Assistant resting on Will Tintas e Texturas mascot stickers', pt: 'Crachá físico transparente desenhado para o Prisma Executive Assistant sobre adesivos do mascote da Will Tintas e Texturas' },
        caption: { en: 'Prisma physical ID badge: designed as a real staff lanyard over Will Tintas e Texturas stickers.', pt: 'Crachá físico do Prisma: tratado como membro real da equipe, sobre adesivos do mascote da Will.' },
      },
      {
        src: '/assets/prisma-card-2k.webp',
        alt: { en: 'Prisma 2,000-card milestone holographic trading card created by the agent itself', pt: 'Card colecionável de 2.000 cards criado pelo próprio Prisma a partir do banco SQLite' },
        caption: { en: 'Prisma 2K milestone card: generated straight from deduplicated Windows + Linux kanban.db counts.', pt: 'Card do marco de 2.000 cards do Prisma: números puxados direto dos bancos SQLite (Windows + Linux).' },
      },
      {
        src: '/assets/will-paleta-agenda.webp',
        layout: 'wide',
        alt: { en: 'Paleta weekly social schedule showing published posts, robot-scheduled posts, and items awaiting human yes', pt: 'Tela Agenda da Paleta mostrando posts publicados, agendados pelo robô e peças esperando aprovação humana' },
        caption: { en: 'Paleta (Social Schedule): clear boundary between automated publishing and posts still waiting for a human yes.', pt: 'Paleta (Agenda): separação clara entre o que o robô agenda e o que ainda espera o sim humano.' },
      },
      {
        src: '/assets/will-brand-card.webp',
        layout: 'contain',
        alt: { en: 'Will Tintas e Texturas single-sheet brand system card with WCAG AAA contrast ratios, typography, components, and brand DNA', pt: 'Cartão do sistema de marca da Will Tintas e Texturas com contrastes WCAG AAA, tipografia, componentes e DNA visual' },
        caption: { en: 'Brand System Card: colors (WCAG AAA ratios), type scale, components, and brand voice in one sheet so every agent stays on-brand.', pt: 'Cartão do Sistema de Marca: paleta com contrastes WCAG AAA, tipografia, componentes e tom de voz numa peça só para todo material do time sair coerente.' },
      },
      {
        src: '/assets/open-source-athanor.webp',
        layout: 'contain',
        alt: { en: 'Athanor open-source agent context and governance skill pack', pt: 'Pacote aberto Athanor de contexto e governança para agentes' },
        caption: { en: 'Athanor: the reusable open-source governance pattern distilled from running this fleet.', pt: 'Athanor: o método aberto e reutilizável de contexto e governança que nasceu dessa operação.' },
      },
    ],
    teamPieces: {
      title: { en: 'Pieces the team published', pt: 'Peças que o time publicou' },
      intro: {
        en: 'The brand, the mascot, and the visual system are mine. The team\'s design specialist built these pieces on top of that system, and they went out on Will\'s Instagram.',
        pt: 'A marca, o mascote e o sistema visual são meus. O especialista de design do time montou estas peças em cima desse sistema, e elas saíram no Instagram da Will.',
      },
      items: [
        {
          src: '/assets/will-team/post-borracha-liquida-chuva.webp',
          width: 800,
          height: 1000,
          alt: {
            en: 'Instagram post: a Will liquid rubber bucket on wet ground in front of a yellow house under a storm, with the headline Borracha Líquida',
            pt: 'Post do Instagram: balde de Borracha Líquida da Will no chão molhado, diante de uma casa amarela sob tempestade, com o título Borracha Líquida',
          },
          label: { en: 'Liquid rubber in the rain', pt: 'Borracha Líquida na chuva' },
          date: { en: 'Nov 27, 2026', pt: '27/11/2026' },
          credit: {
            en: 'Feed post. My idea, artwork by the design specialist.',
            pt: 'Post de feed. Ideia minha, arte do especialista de design.',
          },
          href: 'https://www.instagram.com/p/DgP87jUFgMz/',
        },
        {
          src: '/assets/will-team/post-quintal-terroso.webp',
          width: 800,
          height: 1000,
          alt: {
            en: 'Instagram carousel cover: a backyard with terracotta and olive walls, titled Quintal Terroso, with three named colors',
            pt: 'Capa de carrossel do Instagram: quintal com paredes terracota e verde-oliva, título Quintal Terroso e três cores nomeadas',
          },
          label: { en: 'Earthy backyard', pt: 'Quintal terroso' },
          date: { en: 'Nov 30, 2026', pt: '30/11/2026' },
          credit: {
            en: 'Color carousel. Artwork by the design specialist.',
            pt: 'Carrossel de cores. Arte do especialista de design.',
          },
          href: 'https://www.instagram.com/p/DgXrVspFlR2/',
        },
        {
          src: '/assets/will-team/post-qual-paleta.webp',
          width: 800,
          height: 1000,
          alt: {
            en: 'Instagram carousel cover: a light blue house with an orange door and four numbered color palettes, titled Qual paleta é a sua cara?',
            pt: 'Capa de carrossel do Instagram: casa azul-clara com porta laranja e quatro paletas numeradas, título Qual paleta é a sua cara?',
          },
          label: { en: 'Which palette is you?', pt: 'Qual paleta é a sua cara?' },
          date: { en: 'Dec 4, 2026', pt: '04/12/2026' },
          credit: {
            en: 'Palette carousel. Artwork by the design specialist.',
            pt: 'Carrossel de paletas. Arte do especialista de design.',
          },
          href: 'https://www.instagram.com/p/Dgh-qePFs8K/',
        },
        {
          src: '/assets/will-team/story-bom-dia.webp',
          width: 720,
          height: 1280,
          alt: {
            en: 'Instagram story: the Will mascot behind the store counter saying good morning, with the day and opening hours',
            pt: 'Story do Instagram: o mascote da Will atrás do balcão da loja dando bom dia, com o dia da semana e o horário',
          },
          label: { en: 'Good-morning story', pt: 'Story de bom dia' },
          date: { en: 'Dec 8, 2026', pt: '08/12/2026' },
          credit: {
            en: 'Story. I approved the artworks; a routine posts them.',
            pt: 'Story. Aprovei as artes; uma rotina publica sozinha.',
          },
        },
      ],
      link: {
        label: { en: 'See Will\'s Instagram', pt: 'Ver o Instagram da Will' },
        href: 'https://www.instagram.com/willtintasetexturas/',
      },
    },
    links: [
      { label: { en: 'Explore Athanor (public pattern)', pt: 'Ver Athanor no GitHub' }, href: 'https://github.com/gusthanks/athanor', external: true },
      { label: { en: 'See the Will storefront boards', pt: 'Ver as pranchas do site da Will' }, href: '/design/will-tintas-website/' },
    ],
  },
  {
    slug: 'chaosphere',
    order: 4,
    tag: { en: '03 · Edge · Creative Tech', pt: '03 · 3D & Som · Instrumento Autoral' },
    accentHex: '#df2f84',
    meta: {
      en: 'Three.js, Web Audio & MIDI, v4.3',
      pt: 'Three.js, Web Audio & MIDI, v4.3',
    },
    title: {
      en: 'Chaosphere: Live Audio-Reactive 3D Instrument',
      pt: 'Chaosphere: Instrumento Visual 3D Áudio-Reativo',
    },
    outcome: {
      en: 'I wanted to play visuals alongside my beats as gautr.wav, so I designed a 3D instrument that reacts to sound in the browser.',
      pt: 'Queria tocar os visuais junto com meus beats como gautr.wav. Criei um instrumento 3D que reage ao som direto no navegador.',
    },
    heroImg: '/assets/chaosphere-orb.webp',
    heroAlt: {
      en: 'Chaosphere geometric 3D sphere visual instrument',
      pt: 'Esfera geométrica 3D do instrumento visual Chaosphere',
    },
    showChaosphereLight: true,
    isTechnical: true,
    glance: {
      problem: {
        en: 'Making reactive visuals for instrumental beats usually meant heavy desktop VJ suites or repetitive timeline editing that stalled on modest hardware.',
        pt: 'Fazer visuais que reagem à música costumava exigir programas pesados de VJ ou edição repetitiva que travava em notebooks simples.',
      },
      role: {
        en: 'Creator, Art Director & Spec Lead. Defined geometry, shader reactivity, UI ergonomics, Safe Mode limits, and recording flow; directed Claude Code, Codex, and Antigravity.',
        pt: 'Criador, Diretor de Arte e Spec Lead. Defini toda a geometria, o comportamento dos shaders, o Modo Seguro e a gravação; dirigi Claude Code, Codex e Antigravity.',
      },
      built: {
        en: 'Browser 3D instrument (v4.3) with real-time FFT band splitting, 12-voice polyphonic Web MIDI synth, Eco/Balanced/Ultra quality tiers, 4 languages, and in-browser MP4/WebM recording.',
        pt: 'Instrumento 3D no navegador (v4.3) com leitura de frequências ao vivo, sintetizador Web MIDI de 12 vozes, 3 perfis de desempenho, 4 idiomas e gravação direta em MP4/WebM.',
      },
      result: {
        en: 'Live web app at chaosphere.vercel.app with low CPU and memory overhead across modest hardware, 100% local audio privacy, and Safe Mode (<3 Hz).',
        pt: 'No ar em chaosphere.vercel.app com baixo uso de CPU e memória em hardware modesto, áudio 100% local e Modo Seguro abaixo de 3 Hz.',
      },
    },
    problem: [
      {
        en: 'As a beatmaker (gautr.wav) and visual designer, I wanted an instrument you can actually play alongside sound rather than a passive screensaver.',
        pt: 'Como produtor de beats (gautr.wav) e designer, eu queria um instrumento visual que desse vontade de tocar junto com a música, não um papel de parede animado.',
      },
    ],
    approach: [
      {
        title: { en: 'Real-time audio + MIDI without installs', pt: 'Áudio e MIDI ao vivo sem instalar nada' },
        text: {
          en: 'Web Audio API splits sub-bass, mids, and treble to drive distinct layers of the geometric sphere, while Web MIDI lets a hardware controller trigger visuals and a 12-voice synth live.',
          pt: 'A Web Audio API separa subgraves, médios e agudos para movimentar camadas diferentes da esfera, enquanto o Web MIDI deixa um teclado físico controlar o visual e um sintetizador de 12 vozes na hora.',
        },
      },
      {
        title: { en: 'Accessibility & hardware efficiency built in', pt: 'Acessibilidade e eficiência desde a base' },
        text: {
          en: 'Safe Mode caps visual flash frequency strictly below 3 Hz, adaptive tiers (Eco / Balanced / Ultra) maintain low CPU and memory overhead across modest hardware, and audio never leaves the local browser.',
          pt: 'O Modo Seguro trava qualquer pulso abaixo de 3 Hz, os perfis Eco/Balanced/Ultra mantêm baixo consumo de CPU e memória em hardware modesto e o som nunca sai do aparelho.',
        },
      },
    ],
    results: [
      { en: 'Live public web app at chaosphere.vercel.app across 4 languages (EN, PT, FR, DE).', pt: 'Aplicação aberta no ar em chaosphere.vercel.app em 4 idiomas (PT, EN, FR, DE).' },
      { en: 'Built-in browser recording exports clean MP4/WebM loops directly for beat releases.', pt: 'Gravação nativa no navegador exporta loops em MP4/WebM prontos para os lançamentos de beats.' },
    ],
    tradeoffs: [
      {
        en: 'Zero-backend client architecture processing all microphone, track, and Web MIDI streams locally in memory so audio never leaves the user device.',
        pt: 'Arquitetura 100% local no navegador processando microfone, faixas e Web MIDI direto em memória, sem enviar áudio para servidores externos.',
      },
      {
        en: 'Hardcoded photosensitivity governance via Safe Mode (<3 Hz flash ceiling) and adaptive GPU quality tiers, deployed publicly at chaosphere.vercel.app while keeping core shader IP in a private studio repository.',
        pt: 'Governança visual embarcada com teto fotossensível abaixo de 3 Hz (Modo Seguro) e perfis adaptativos de GPU, publicada em chaosphere.vercel.app com shaders mantidos em repositório autoral privado.',
      },
    ],
    stack: ['Three.js / WebGL', 'Custom Shaders', 'Web Audio API', 'Web MIDI API', 'Vercel'],
    gallery: [],
    links: [
      { label: { en: 'Open chaosphere.vercel.app', pt: 'Abrir chaosphere.vercel.app' }, href: 'https://chaosphere.vercel.app', external: true },
      { label: { en: 'Visit /sound', pt: 'Ver página de Som' }, href: '/sound/' },
    ],
  },
  {
    slug: 'will-tintas-website',
    order: 5,
    tag: { en: 'Featured · Creative Direction & UX', pt: 'Destaque · Direção Criativa & UX' },
    accentHex: '#cbd21e',
    meta: {
      en: 'Will Tintas e Texturas, Shopify UX, 2026',
      pt: 'Will Tintas e Texturas, Loja Shopify, 2026',
    },
    title: {
      en: 'Will Tintas e Texturas: Choosing Paint on Your Phone',
      pt: 'Will Tintas e Texturas: Como Escolher Tinta pelo Celular',
    },
    outcome: {
      en: 'On a job site, customers open the website on their phones, often in bright sunlight. They need to know which paint to use, which color to pick, and how many buckets to buy.',
      pt: 'Na obra, o cliente abre o site no celular, muitas vezes sob sol forte. Ele precisa descobrir qual tinta usar, qual cor escolher e quantos baldes comprar.',
    },
    heroImg: '/assets/will-site-home.webp',
    heroAlt: {
      en: 'Four texture finishes in the Will Tintas e Texturas storefront banner',
      pt: 'Quatro texturas no destaque da página inicial da Will Tintas e Texturas',
    },
    isTechnical: true,
    glance: {
      problem: {
        en: 'Buying paint online without a store counter intimidates first-timers and slows pros. The old stock theme gave no answers on the page and had low-contrast text.',
        pt: 'Comprar tinta online sem balcão assusta quem nunca pintou e trava o pintor profissional. O tema antigo não respondia essas dúvidas na página e tinha texto apagado.',
      },
      role: {
        en: 'Creative Director & Storefront Lead. Designed the visual system, UX flows, and QA checklist; directed AI coding agents on isolated Shopify review themes with manual publishing.',
        pt: 'Diretor Criativo e Líder da Frente Digital. Desenhei o sistema visual, os fluxos de compra e a auditoria; dirigi agentes em temas de revisão isolados, publicando sempre manualmente.',
      },
      built: {
        en: 'A custom Shopify theme with a color and finish comparison tool, a paint calculator that shows its math, and a PDF quote with a QR code to check current prices and stock.',
        pt: 'Um tema próprio na Shopify com comparador de cores e acabamentos, calculadora que mostra a conta e orçamento em PDF com QR code pra conferir preço e estoque.',
      },
      result: {
        en: 'Body text contrast always above 4.5:1 (navy on white reaches 12.24:1), with zero horizontal overflow from 360px to 1440px.',
        pt: 'Contraste do texto sempre acima de 4,5:1 (azul marinho sobre branco chega a 12,24:1) e nada vazando para o lado de 360px a 1440px.',
      },
    },
    problem: [
      {
        en: 'At the store counter, these are questions we can answer in a conversation. On the website, the customer needed to find the same information before opening WhatsApp.',
        pt: 'No balcão, dá pra responder a essas perguntas numa conversa. No site, o cliente precisava encontrar as mesmas informações antes de abrir o WhatsApp.',
      },
    ],
    approach: [
      {
        title: { en: 'A calculator that shows its math', pt: 'Uma calculadora que mostra a conta' },
        text: {
          en: 'Accepts everyday terms like "roller texture", shows exact wall area, coats, and 10% safety margin, recommends buckets with discounted prices, and exports a printable A4 PDF quote whose QR code re-checks live price and stock.',
          pt: 'Entende termos do balcão como "textura de rolo", mostra área, demãos e 10% de folga, sugere a combinação certa de latas e gera um PDF A4 cujo QR confere preço e estoque na hora.',
        },
      },
      {
        title: { en: 'Catalog colors + side-by-side finish comparator', pt: 'Cores de catálogo + comparador lado a lado' },
        text: {
          en: 'Buyers browse by color family, preview finishes, compare two tones side by side, and even request custom factory tints from the same page.',
          pt: 'Quem compra navega por família de cor, compara dois tons lado a lado nos acabamentos certos e pode pedir uma cor exclusiva feita na fábrica direto da mesma página.',
        },
      },
      {
        title: { en: 'One-handed use & dual-ring focus', pt: 'Uso com uma mão e foco duplo' },
        text: {
          en: 'Enforced 44px touch targets for one-handed phone use, and added dual-ring keyboard focus visible on both light and dark surfaces.',
          pt: 'Garanti botões de 44 px para uso com uma mão na obra e adotei anel de foco duplo visível no claro e no escuro.',
        },
      },
    ],
    results: [
      { en: 'Body contrast above 4.5:1 across the brand colors, reaching 12.24:1 on navy/white, with zero horizontal scroll from 360px to 1440px.', pt: 'Contraste acima de 4,5:1 em todos os pares da marca, chegando a 12,24:1 no azul marinho sobre branco, sem rolagem lateral de 360px a 1440px.' },
    ],
    tradeoffs: [
      {
        en: 'The agents work on preview themes. I check the changes there and publish them myself in Shopify.',
        pt: 'Os agentes trabalham nos temas de prévia. Confiro as mudanças ali e publico pelo painel da Shopify.',
      },
      {
        en: 'Zero-app-bloat Liquid architecture using native CSS design tokens and Storefront/Admin API scripts instead of heavy third-party plugins to protect mobile load speed on job sites.',
        pt: 'Arquitetura enxuta em Shopify Liquid nativo e tokens CSS próprios no lugar de apps terceiros pesados, preservando velocidade de abertura no 4G de obra.',
      },
    ],
    stack: ['Shopify Liquid', 'Shopify Admin & Storefront APIs', 'JavaScript', 'CSS Design Tokens', 'Custom Pixel Analytics', 'Automated Layout Checks'],
    gallery: [
      {
        src: '/assets/will-site-calculator.webp',
        alt: { en: 'Will Tintas e Texturas paint coverage calculator result screen', pt: 'Tela de resultado da calculadora de rendimento da Will Tintas e Texturas' },
        caption: { en: 'The paint calculator compares two quantities and shows how much area each covers.', pt: 'A calculadora compara duas quantidades de tinta e mostra a área que cada uma cobre.' },
      },
      {
        src: '/assets/will-site-comparator.webp',
        alt: { en: 'Will Tintas e Texturas side-by-side color comparator', pt: 'Comparador lado a lado de cores da Will Tintas e Texturas' },
        caption: { en: 'Side-by-side color and finish comparison of factory shades.', pt: 'Comparador lado a lado entre tons da fábrica.' },
      },
      {
        src: '/assets/will-bucket-pack.webp',
        alt: { en: 'Will Tintas e Texturas brand manual and paint bucket packaging system', pt: 'Manual de marca e sistema de embalagem de baldes da Will Tintas e Texturas' },
        caption: { en: 'Cohesive physical packaging and brand identity carried straight into the web storefront.', pt: 'Identidade física e embalagens traduzidas direto para a experiência digital.' },
      },
    ],
    links: [
      { label: { en: 'View all presentation boards', pt: 'Ver todas as pranchas' }, href: '/design/will-tintas-website/' },
      { label: { en: 'Visit willtintas.com.br', pt: 'Visitar willtintas.com.br' }, href: 'https://willtintas.com.br', external: true },
      { label: { en: 'See the 12-Agent AI Ops behind it', pt: 'Ver a frota de 12 agentes por trás' }, href: '/work/ai-operations-team/' },
    ],
  },
  {
    slug: 'kinokids',
    order: 2,
    tag: { en: 'Featured · Brand, Web & Product', pt: 'Destaque · Marca, Site & App' },
    accentHex: '#df2f84',
    meta: {
      en: 'KINOKIDS, Co-founder & Art Direction, 2020–2026',
      pt: 'KINOKIDS, cofundador e diretor de arte, 2020–2026',
    },
    title: {
      en: 'KINOKIDS & KinoLand: from print to play',
      pt: 'KINOKIDS & KinoLand: do papel aos jogos',
    },
    outcome: {
      en: 'I co-founded KINOKIDS and led its art direction. The characters I designed for printable English activities later became part of the games in KinoLand.',
      pt: 'Cofundei a KINOKIDS e fiz a direção de arte. Os personagens que desenhei pras atividades de inglês em papel depois ganharam jogos no KinoLand.',
    },
    heroImg: '/assets/kinokids-games-hub.webp',
    heroAlt: {
      en: 'KinoLand interactive web app Games Hub',
      pt: 'Hub de Jogos do aplicativo web KinoLand',
    },
    isTechnical: true,
    glance: {
      problem: {
        en: 'Kids aged 4 to 10 need playful, large-target, emotionally warm English materials instead of cold drill worksheets or clone apps.',
        pt: 'Crianças de 4 a 10 anos precisam de material caloroso, legível e divertido, longe de apostilas frias ou clones sem personalidade.',
      },
      role: {
        en: 'Co-founder and art director. I wrote the product specifications and directed AI coding agents on the website and the KinoLand app.',
        pt: 'Cofundador e diretor de arte. Escrevi as especificações e dirigi agentes de código no site e no app KinoLand.',
      },
      built: {
        en: 'Registered trademark, 9 original Kinos characters, brand book, 22 printable PDFs, rebuilt 2026 static website, and KinoLand app (30 learning modules, 9 character mini-games).',
        pt: 'Marca registrada no INPI, 9 personagens Kinos, manual de marca, 22 PDFs didáticos, site 2026 e app KinoLand (30 módulos e 9 mini-jogos).',
      },
      result: {
        en: '1,400+ brand assets across print and interactive web, turning a static PDF catalog into a playable digital product.',
        pt: 'Mais de 1.400 assets coesos do papel ao app interativo, tirando a marca da prateleira de PDFs estáticos.',
      },
    },
    problem: [
      {
        en: 'Started in 2020 with three co-founders selling printable English activity packs for kids. By 2026, I wanted to prove the brand could leap from static PDFs into a tactile, kid-friendly web app without losing its illustrated soul.',
        pt: 'Começamos em 2020 entre três sócios criando PDFs de inglês infantil. Em 2026, quis mostrar que o universo ilustrado podia saltar do papel para um app web gostoso de brincar sem perder sua alma.',
      },
    ],
    approach: [
      {
        title: { en: 'Character-first design system', pt: 'Sistema nascido dos personagens' },
        text: {
          en: 'The K in KINOKIDS turns into Kino the toucan. In the app, each character has a game. At Elton’s picnic, kids learn words for food. In Jackie’s hide-and-seek game, they practice describing where things are.',
          pt: 'O K da marca vira o tucano Kino. No app, cada personagem tem um jogo. No Piquenique do Elton, as crianças aprendem palavras de comida. No Esconde-Esconde da Jackie, praticam como dizer onde as coisas estão.',
        },
      },
      {
        title: { en: 'Child ergonomics over adult UI habits', pt: 'Ergonomia de criança, não de adulto' },
        text: {
          en: 'Large touch targets, joyful tactile feedback, zero dark patterns, and rejecting generic Duolingo-clone layouts so the app feels unmistakably KINOKIDS.',
          pt: 'Botões amplos para mãos pequenas, resposta visual alegre, zero truques manipulativos e recusa a copiar layouts genéricos para manter a identidade única da marca.',
        },
      },
    ],
    results: [
      { en: 'Official Brazilian trademark registered (INPI, 2025).', pt: 'Marca registrada oficialmente no INPI (2025).' },
      { en: '22 published printable PDF workbooks and activity sets plus a full brand manual.', pt: '22 apostilas e kits em PDF publicados + manual de marca completo.' },
      { en: 'Rebuilt kinokids.com.br static site + 30-module KinoLand app prototype delivered cleanly with original character art.', pt: 'Site kinokids.com.br reconstruído + protótipo de 30 módulos do KinoLand com arte original dos personagens.' },
    ],
    tradeoffs: [
      {
        en: 'Decoupled static marketing site (kinokids.com.br) and self-contained 30-module React learning app architecture, keeping load times instant and co-founder product IP cleanly separated.',
        pt: 'Arquitetura desacoplada entre o site institucional estático (kinokids.com.br) e a aplicação React de 30 módulos do KinoLand, garantindo carregamento imediato e governança clara entre os sócios.',
      },
      {
        en: 'Child-first interface governance with oversized touch targets, zero external ad trackers, and zero manipulative streak mechanics across all 9 character mini-games.',
        pt: 'Governança de interface infantil com áreas de toque ampliadas, zero rastreadores publicitários externos e zero mecânicas manipulativas nos 9 mini-jogos.',
      },
    ],
    stack: ['Adobe Illustrator & InDesign', 'HTML / CSS / JS', 'React Web App Architecture', 'Custom Illustration Pipeline', 'AI-Directed Implementation'],
    gallery: [
      {
        src: '/assets/kinokids-picnic.webp',
        alt: { en: 'Elton Hungry Picnic game screen', pt: 'Tela do jogo Piquenique do Elton' },
        caption: { en: 'Elton Hungry Picnic: tactile food-vocabulary game with official character art.', pt: 'Piquenique do Elton: jogo tátil de vocabulário alimentar com arte oficial.' },
      },
      {
        src: '/assets/kinokids-hide-seek.webp',
        alt: { en: 'Jackie Hide and Seek game screen', pt: 'Tela do jogo Esconde-Esconde da Jackie' },
        caption: { en: 'Jackie Hide & Seek: spatial-arrangement English game for kids.', pt: 'Esconde-Esconde da Jackie: jogo de organização espacial e preposições.' },
      },
      {
        src: '/assets/kinokids-site-2026.webp',
        alt: { en: 'KINOKIDS 2026 rebuilt website', pt: 'Site reconstruído da KINOKIDS em 2026' },
        caption: { en: 'Rebuilt kinokids.com.br static storefront (2026).', pt: 'Novo site institucional kinokids.com.br (2026).' },
      },
    ],
    links: [
      { label: { en: 'View the full brand manual', pt: 'Ver o manual completo' }, href: '/design/kinokids-marca/' },
      { label: { en: 'Visit kinokids.com.br', pt: 'Visitar kinokids.com.br' }, href: 'https://kinokids.com.br', external: true },
    ],
  },
  {
    slug: 'e4y2',
    order: 6,
    tag: { en: 'Product & Web · Education Platform', pt: 'Produto & Web · Escola Online' },
    accentHex: '#ff5714',
    meta: {
      en: 'English 4 You 2, Brand & Platform, 2026',
      pt: 'English 4 You 2, Marca & Plataforma, 2026',
    },
    title: {
      en: 'E4Y2: Brand, Live Website & E4Y2 Conecta Platform',
      pt: 'E4Y2: Marca, Site no Ar & Plataforma Conecta',
    },
    outcome: {
      en: 'I designed the brand and launched the admissions website. For the school’s day-to-day work, I designed Conecta and tested it in a pilot with fictional data.',
      pt: 'Criei a marca e coloquei o site de matrículas no ar. Pra rotina da escola, desenhei a Conecta e testei a plataforma num piloto com dados fictícios.',
    },
    heroImg: '/assets/e4y2-site-desktop.webp',
    heroAlt: {
      en: 'E4Y2 live admissions website desktop view',
      pt: 'Tela inicial do site de matrículas da E4Y2',
    },
    isTechnical: true,
    glance: {
      problem: {
        en: 'A new live online English school needed both a credible public admissions site and a unified internal workspace replacing scattered spreadsheets and static PDFs.',
        pt: 'Uma escola nova de inglês ao vivo precisava de um site que passasse confiança na matrícula e de um sistema interno que substituísse planilhas soltas e PDFs estáticos.',
      },
      role: {
        en: 'Co-founder, Brand Designer & Product Spec Lead, directing AI coding agents across the admissions site and Conecta platform.',
        pt: 'Cofundador, Designer de Marca e Líder de Especificação Técnica (dirigindo agentes de código no site e na plataforma Conecta).',
      },
      built: {
        en: 'Visual identity, public website (english4you2school.com.br), student intake anamnesis flow, and E4Y2 Conecta on Next.js + Cloudflare Workers/D1.',
        pt: 'Identidade visual, site público, fluxo de anamnese de novos alunos e a plataforma E4Y2 Conecta em Next.js + Cloudflare Workers/D1.',
      },
      result: {
        en: 'The admissions site went live. In the Conecta pilot, automated tests covered access permissions, data integrity, and lesson playback.',
        pt: 'O site de matrículas foi ao ar. No piloto da Conecta, os testes automatizados cobriram permissões, integridade dos dados e reprodução das aulas.',
      },
    },
    problem: [
      {
        en: 'Running live online classes smoothly requires coordinating admissions, student diagnostic intake (anamnesis), attendance, and interactive lesson decks without burying teachers in admin.',
        pt: 'Rodar aulas online ao vivo sem bagunça pede unir matrícula, anamnese inicial do aluno, frequência e decks interativos no mesmo lugar sem afogar o professor em planilha.',
      },
    ],
    approach: [
      {
        title: { en: 'Brand + public admissions website', pt: 'Marca + site direto ao ponto' },
        text: {
          en: 'Created the logo, color palette, typography, and fast static site communicating live human teaching clearly without generic stock-school clichés.',
          pt: 'Criei logotipo, paleta, tipografia e um site leve que explica a proposta de ensino humano ao vivo sem cair em clichês de escola tradicional.',
        },
      },
      {
        title: { en: 'E4Y2 Conecta: full-stack platform to spec', pt: 'E4Y2 Conecta: sistema desenhado do zero' },
        text: {
          en: 'Specified an 18-table Cloudflare D1 schema, 4 role-based access levels, audit logging, and an integrated 60-minute HTML lesson-deck player with synthetic pilot data and 44 automated tests.',
          pt: 'Especifiquei o banco Cloudflare D1 com 18 tabelas, 4 níveis de permissão, histórico de auditoria e um reprodutor de aulas HTML de 60 minutos, validado com dados fictícios e 44 testes automatizados.',
        },
      },
    ],
    results: [
      { en: 'Live public website at english4you2school.com.br.', pt: 'Site público no ar em english4you2school.com.br.' },
      { en: '30 merged pull requests and 44 automated tests covering role permissions, data integrity, and lesson playback.', pt: '30 pull requests integrados e 44 testes cobrindo permissões, integridade de dados e reprodução de aulas.' },
    ],
    tradeoffs: [
      {
        en: 'Edge-native relational architecture on Cloudflare Workers and D1 enforcing 4 role-based access tiers (admin, coordinator, teacher, student) and immutable audit logging across 18 tables.',
        pt: 'Arquitetura relacional na borda com Cloudflare Workers e D1 aplicando 4 níveis de permissão (admin, coordenação, professor e aluno) e trilha de auditoria nas 18 tabelas.',
      },
      {
        en: 'Synthetic-first QA and staging governance backed by 44 automated permission and integrity tests, ensuring zero real student PII enters development or portfolio environments.',
        pt: 'Governança de testes e homologação baseada em dados sintéticos e 44 verificações automatizadas de permissão, mantendo zero dados pessoais de alunos em ambientes de teste ou portfólio.',
      },
    ],
    stack: ['Next.js / React', 'Cloudflare Workers & D1', 'SQLite / SQL', 'Brand Identity', 'HTML Lesson Decks'],
    gallery: [
      {
        src: '/assets/e4y2-conecta-aulas.webp',
        layout: 'wide',
        alt: {
          en: 'E4Y2 Conecta live classes screen showing class sessions, preparation progress, and fictional teacher roster',
          pt: 'Tela de Aulas da E4Y2 Conecta mostrando sessões, barra de preparo e dados fictícios de professores',
        },
        caption: {
          en: 'E4Y2 Conecta (Classes): session preparation tracking, attendance, and virtual classroom entry using strictly synthetic demo data.',
          pt: 'E4Y2 Conecta (Aulas): acompanhamento de preparo, chamada e entrada nas salas virtuais com dados estritamente fictícios.',
        },
      },
      {
        src: '/assets/e4y2-conecta-gestao.webp',
        alt: {
          en: 'E4Y2 Conecta management screen showing synthetic student directory, cohorts, attendance rates, and LGPD notice',
          pt: 'Tela de Gestão da E4Y2 Conecta com lista de alunos fictícios, turmas, presença e aviso LGPD',
        },
        caption: {
          en: 'E4Y2 Conecta (Management): student cohorts, attendance tracking, and intake triage with fictional records.',
          pt: 'E4Y2 Conecta (Gestão): turmas, frequência e triagem de anamneses com cadastros fictícios.',
        },
      },
      {
        src: '/assets/e4y2-conecta-agenda.webp',
        alt: {
          en: 'E4Y2 Conecta weekly calendar schedule showing virtual rooms across Teens, Kids, Adults, and Conversation cohorts',
          pt: 'Agenda semanal da E4Y2 Conecta com salas virtuais das turmas Teens, Kids, Adults e Conversation',
        },
        caption: {
          en: 'E4Y2 Conecta (Schedule): weekly virtual room grid synchronized with cohort rosters.',
          pt: 'E4Y2 Conecta (Agenda): grade semanal de salas virtuais sincronizada com as turmas.',
        },
      },
      {
        src: '/assets/e4y2-logo.webp',
        layout: 'contain',
        alt: { en: 'E4Y2 full brand logo mark', pt: 'Logotipo completo da marca E4Y2' },
        caption: { en: 'Brand identity developed for English 4 You 2.', pt: 'Identidade visual criada para a English 4 You 2.' },
      },
    ],
    links: [
      { label: { en: 'Visit english4you2school.com.br', pt: 'Visitar english4you2school.com.br' }, href: 'https://english4you2school.com.br', external: true },
      { label: { en: 'See School Enablement Case', pt: 'Ver Case de Educação & Didática' }, href: '/work/school-enablement/' },
    ],
  },
  {
    slug: 'school-enablement',
    order: 7,
    tag: { en: 'Education · Academic Coordination', pt: 'Educação · Coordenação Pedagógica' },
    accentHex: '#cbd21e',
    meta: {
      en: 'Academic Coordination, English School, 2026',
      pt: 'Coordenação Pedagógica, Escola de Idiomas, 2026',
    },
    title: {
      en: 'Academic Coordination & School-Wide Tool Rollout',
      pt: 'Coordenação Pedagógica & Adoção de Ferramentas',
    },
    outcome: {
      en: 'In academic coordination, I helped nine teachers adopt two new platforms by running hands-on sessions and writing short guides.',
      pt: 'Na coordenação pedagógica, ajudei nove professores a adotar duas plataformas novas com encontros práticos e guias rápidos.',
    },
    heroImg: '/assets/school-enablement-hero.webp',
    heroAlt: {
      en: 'Semester 1 bilingual curriculum matrix (Gamefik and Agenda Edu) next to the 4-station oral roleplay exam blueprint with ElevenLabs audio',
      pt: 'Matriz bilíngue do Semestre 1 (Gamefik e Agenda Edu) ao lado do roteiro da prova oral em 4 estações com áudio gerado no ElevenLabs',
    },
    glance: {
      problem: {
        en: 'Non-technical teaching teams often abandon new software when rollouts dump manuals instead of clear visual job aids and training.',
        pt: 'Equipes pedagógicas costumam largar software novo quando a escola joga um manual enorme em vez de guias visuais simples e acompanhamento próximo.',
      },
      role: {
        en: 'Assistant Academic Coordinator & Enablement Lead.',
        pt: 'Assistente de Coordenação Pedagógica e Líder de Adoção.',
      },
      built: {
        en: 'Two live rollouts (114 students, 9 teachers, 23 classes), bilingual CEFR methodology handbook, and an immersive roleplay oral exam with AI-voiced announcements.',
        pt: 'Duas implantações ao vivo (114 alunos, 9 professores, 23 turmas), manual bilíngue com mapa CEFR e prova oral imersiva com anúncios narrados por IA.',
      },
      result: {
        en: 'Smooth adoption across all 9 teachers without disrupting live classes, proving the exact enablement skill I now bring to AI adoption.',
        pt: 'Os 9 professores adotaram as plataformas sem travar a rotina das aulas, a mesma habilidade de tradução prática que hoje levo para times que adotam IA.',
      },
    },
    problem: [
      {
        en: 'Introducing new digital tools to a live language school fails when training talks in engineering jargon. Teachers need calm workflows, short checklists, and real classroom examples.',
        pt: 'Implantar ferramenta digital em escola de idiomas trava quando o treinamento fala em jargão de TI. Quem está em sala precisa de passo a passo curto, visual limpo e exemplo real.',
      },
    ],
    approach: [
      {
        title: { en: 'Human-first rollouts across 23 classes', pt: 'Implantação pensada para gente de verdade' },
        text: {
          en: 'Built concise job aids for Gamefik and AgendaEdu, ran live walkthroughs with 9 teachers, and designed a 4-station oral performance exam backed by AI-voiced announcements.',
          pt: 'Montei guias rápidos de uma página para Gamefik e AgendaEdu, conduzi encontros práticos com os 9 professores e criei uma avaliação oral imersiva em 4 estações com anúncios narrados por IA.',
        },
      },
      {
        title: { en: 'Bilingual CEFR handbook & classroom alignment', pt: 'Manual bilíngue e mapa CEFR na prática' },
        text: {
          en: 'Wrote a bilingual EN/PT methodology handbook, mapped CEFR A1 to C2 progression across cohorts, and structured clear assessment rubrics so teachers stayed aligned without extra bureaucracy.',
          pt: 'Estruturei um manual de metodologia bilíngue (EN/PT), mapeei a progressão CEFR do A1 ao C2 entre as turmas e criei critérios claros de avaliação para alinhar a equipe sem burocracia.',
        },
      },
    ],
    results: [
      { en: '114 students, 9 teachers, and 23 classes transitioned across two platforms cleanly.', pt: '114 alunos, 9 professores e 23 turmas integrados em duas novas plataformas sem ruído.' },
      { en: 'Direct lineage from Wizard by Pearson (2016 to 2020, 420+ lesson decks) to modern AI Enablement and bilingual technical training.', pt: 'Linha direta da Wizard by Pearson (2016 a 2020, 420+ decks de aula) até o trabalho atual de capacitação em IA e as aulas particulares (/aulas).' },
    ],
    tradeoffs: [
      {
        en: 'Role-scoped documentation architecture separating concise English classroom job aids for teachers from Portuguese operational playbooks for school administration.',
        pt: 'Arquitetura de documentação separada por papel, entregando guias visuais curtos em inglês para professores e roteiros operacionais em português para a secretaria.',
      },
      {
        en: 'Strict student-privacy governance across AI-assisted assessments and parent portals, keeping minor records confined to approved school systems with zero external PII exposure.',
        pt: 'Governança rigorosa de proteção de dados escolares nas avaliações com IA e nos portais da família, mantendo registros de menores restritos aos sistemas homologados da escola.',
      },
    ],
    stack: ['CEFR Curriculum Design', 'Bilingual Enablement Docs', 'AI-Assisted HTML Lesson Decks', 'InDesign'],
    gallery: [
      {
        src: '/assets/school-enablement-syllabus.webp',
        alt: {
          en: 'Semester 1 lesson matrix pairing Cambridge Global English units with Gamefik classroom activities and Agenda Edu parent deliverables',
          pt: 'Matriz de aulas do Semestre 1 conectando unidades do Cambridge Global English a atividades na Gamefik e entregas na Agenda Edu',
        },
        caption: {
          en: 'Semester 1 rollout matrix mapping each lesson to Gamefik activities and Agenda Edu parent deliverables.',
          pt: 'Matriz de implantação do Semestre 1 conectando cada aula a atividades na Gamefik e entregas para famílias na Agenda Edu.',
        },
      },
      {
        src: '/assets/school-enablement-oral-exam.webp',
        alt: {
          en: 'Four-station airport roleplay oral exam flow with ElevenLabs AI-voiced gate announcements',
          pt: 'Roteiro operacional da prova oral imersiva em 4 estações com anúncios de portão narrados no ElevenLabs',
        },
        caption: {
          en: 'Operational blueprint for the 4-station oral performance exam with ElevenLabs AI-voiced gate announcements.',
          pt: 'Roteiro operacional da prova oral em 4 estações físicas com anúncios de embarque narrados por IA no ElevenLabs.',
        },
      },
    ],
    links: [
      { label: { en: 'See the Wizard design boards', pt: 'Ver as pranchas da Wizard' }, href: '/design/wizard-campanhas/' },
      { label: { en: 'Aulas Particulares (/aulas)', pt: 'Aulas Particulares (/aulas)' }, href: '/aulas/', ptOnly: true },
    ],
  },
  {
    slug: 'etp-thumbnails',
    order: 8,
    tag: { en: 'Creative Direction · AI Design Pipeline', pt: 'Direção Criativa · Fluxo com IA' },
    accentHex: '#df2f84',
    meta: {
      en: 'ETP Podcast, Mar–May 2026',
      pt: 'ETP Podcast, mar–mai/2026',
    },
    title: {
      en: 'ETP Podcast: ~170 Thumbnails with an AI-Assisted Editorial Pipeline',
      pt: 'ETP Podcast: ~170 Capas em Fluxo Assistido por IA',
    },
    outcome: {
      en: 'Designed ~170 YouTube thumbnails in three months for ETP Podcast, pairing a modular Photoshop layout with AI-assisted lighting and scenes to keep visual punch and consistency at high volume.',
      pt: 'Criei cerca de 170 thumbnails de YouTube em três meses para o ETP Podcast, combinando um sistema modular no Photoshop com IA para luz e cenários, mantendo impacto e consistência em alto volume.',
    },
    heroImg: '/assets/etp-capas.webp',
    heroAlt: {
      en: 'Four YouTube thumbnails designed for ETP Podcast using the Photoshop and AI editorial workflow',
      pt: 'Quatro thumbnails de YouTube criadas para o ETP Podcast no fluxo editorial de Photoshop com IA',
    },
    glance: {
      problem: {
        en: 'High-volume podcast publishing burns out designers when every episode starts from a blank canvas, yet raw AI images look cheap and inconsistent.',
        pt: 'Publicar em alto volume esgota o designer quando cada episódio começa do zero, mas gerar capa crua em IA deixa o canal genérico e sem cara própria.',
      },
      role: {
        en: 'Creative Director & Visual Packaging Designer.',
        pt: 'Diretor Criativo e Designer das Capas.',
      },
      built: {
        en: 'Modular Photoshop grid system, strict contrast & expression hierarchy, and AI-assisted retouching/background workflow.',
        pt: 'Sistema modular no Photoshop, hierarquia firme de texto e expressão, e fluxo com IA para iluminação, recorte e fundo.',
      },
      result: {
        en: '~170 consistent thumbnails shipped between March and May 2026 at sustainable creative pace.',
        pt: 'Cerca de 170 capas consistentes entregues entre março e maio de 2026 sem estourar o ritmo.',
      },
    },
    problem: [
      {
        en: 'YouTube packaging is judged in under half a second on a tiny phone screen. The challenge was sustaining high editorial punch across ~170 deliveries without repeating the same visual cliché.',
        pt: 'No YouTube a pessoa decide em meio segundo numa telinha de celular. O desafio foi manter impacto editorial em quase 170 entregas sem cair na repetição cansativa.',
      },
    ],
    approach: [
      {
        title: { en: 'System first, AI second', pt: 'Grid primeiro, IA depois' },
        text: {
          en: 'Locked type weights, safe mobile margins, and color-contrast pairs before touching AI tools, using AI only where it accelerates lighting, cleanup, or background composition.',
          pt: 'Travei pesos de fonte, margens seguras de celular e combinações de contraste antes de abrir qualquer IA, usando geração só onde ela acelera luz, limpeza e cenário.',
        },
      },
    ],
    results: [
      { en: '~170 thumbnails delivered cleanly across 3 months with coherent channel branding.', pt: 'Cerca de 170 capas entregues em 3 meses mantendo identidade firme no canal.' },
    ],
    tradeoffs: [
      {
        en: 'Locked Photoshop token grid governing typography scale, mobile-safe margins, and WCAG contrast thresholds before any generative lighting or background pass.',
        pt: 'Grid modular travado no Photoshop governando escala tipográfica, margens seguras de celular e piso de contraste antes de qualquer etapa generativa de luz ou fundo.',
      },
      {
        en: 'Human-in-the-loop likeness governance restricting AI tools to lighting, cleanup, and environment synthesis while keeping guest facial expression and editorial framing untouched.',
        pt: 'Governança de imagem com controle humano restringindo a IA a recorte, luz e cenário, preservando intactos o rosto das convidadas e o enquadramento editorial.',
      },
    ],
    stack: ['Adobe Photoshop', 'Editorial Packaging Grids', 'AI-Assisted Retouching', 'Mobile Contrast Testing'],
    gallery: [],
    links: [
      { label: { en: 'Visit @elastempoderpodcast on YouTube', pt: 'Abrir canal @elastempoderpodcast no YouTube' }, href: 'https://www.youtube.com/@elastempoderpodcast', external: true },
      { label: { en: 'Browse full Design portfolio', pt: 'Abrir portfólio completo de Design' }, href: '/design/' },
    ],
  },
];

export const CASE_STUDIES = caseStudies.sort((first, second) => first.order - second.order);

export interface OpenSourceItem {
  name: string;
  version: string;
  repo: string;
  category: BiText;
  desc: BiText;
  installCmd?: string;
  img?: string;
  isKianInteractive?: boolean;
}

export const OPEN_SOURCE_ITEMS: OpenSourceItem[] = [
  {
    name: 'Canto',
    version: 'v0.1.5',
    repo: 'https://github.com/gusthanks/canto',
    category: { en: 'Native Linux App (Rust + GTK4, MIT)', pt: 'App Nativo Linux (Rust + GTK4, MIT)' },
    desc: {
      en: 'Native Rust + GTK4 music player built on Riff (by Diego Augusto & contributors) and Spot (by Alexandre Trendel) under MIT. Adds full UX redesign, live desktop theming, 3:1 cover tinting, synced LRCLIB + Genius lyrics, Local/Navidrome playback, Last.fm, and Flatpak builds (x86_64 & ARM).',
      pt: 'Player nativo em Rust + GTK4 construído sobre a base MIT do Riff (de Diego Augusto e contribuidores) e do Spot (de Alexandre Trendel). Traz redesign completo, tema vivo do sistema, tinta de capa com contraste 3:1, letras sincronizadas (LRCLIB + Genius), pastas locais/Navidrome, Last.fm e Flatpak.',
    },
    img: '/assets/canto-now-playing.webp',
  },
  {
    name: 'omarchy-agents-pet',
    version: 'v2.2.1',
    repo: 'https://github.com/gusthanks/omarchy-agents-pet',
    category: { en: 'Omarchy Bar Plugin', pt: 'Plugin da Barra Omarchy' },
    desc: {
      en: 'Kian: a flat parametric pet living in the Omarchy bar that tracks your cursor, watches your AI coding agent quotas, and reacts when you pet it.',
      pt: 'Kian: pet interativo na barra do Omarchy que acompanha o cursor, monitora as cotas dos seus agentes de IA e reage quando você faz carinho.',
    },
    installCmd: 'omarchy plugin add https://github.com/gusthanks/omarchy-agents-pet.git --enable',
    isKianInteractive: true,
  },
  {
    name: 'omarchy-canto',
    version: 'v0.3.1',
    repo: 'https://github.com/gusthanks/omarchy-canto',
    category: { en: 'Omarchy Bar Plugin', pt: 'Plugin da Barra Omarchy' },
    desc: {
      en: 'Interactive top-bar widget for Canto: playback controls, live synced lyric ticker, and cover click opening the album directly via MPRIS OpenUri.',
      pt: 'Widget interativo na barra para o Canto: controles de música, letra sincronizada ao vivo e clique na capa abrindo o álbum direto via MPRIS.',
    },
    installCmd: 'omarchy plugin add https://github.com/gusthanks/omarchy-canto.git --enable',
    img: '/assets/open-source-omarchy-canto.webp',
  },
  {
    name: 'omarchy-weather',
    version: 'v1.2.0',
    repo: 'https://github.com/gusthanks/omarchy-weather',
    category: { en: 'Omarchy Bar Plugin', pt: 'Plugin da Barra Omarchy' },
    desc: {
      en: 'Weather Plus: answers the question you open it for (will it rain, when, how much) with hourly rain strip and UV index, zero API keys.',
      pt: 'Weather Plus: vai direto ao que importa (vai chover, quando e quanto), com faixa horária de chuva e índice UV sem precisar de chave de API.',
    },
    installCmd: 'omarchy plugin add https://github.com/gusthanks/omarchy-weather.git --enable',
    img: '/assets/open-source-weather.webp',
  },
  {
    name: 'omarchy-resources',
    version: 'v1.3.2',
    repo: 'https://github.com/gusthanks/omarchy-resources',
    category: { en: 'Omarchy Bar Plugin', pt: 'Plugin da Barra Omarchy' },
    desc: {
      en: 'System monitor for the bar: CPU, memory, disks (including iOS devices), sensors, processes, and live background file transfers with speed and ETA.',
      pt: 'Monitor do sistema na barra: CPU, memória, discos, sensores, processos e transferências em segundo plano com velocidade e tempo restante.',
    },
    installCmd: 'omarchy plugin add https://github.com/gusthanks/omarchy-resources.git --enable',
    img: '/assets/open-source-resources.webp',
  },
  {
    name: 'omarchy-gdrive',
    version: 'v0.4.0',
    repo: 'https://github.com/gusthanks/omarchy-gdrive',
    category: { en: 'Omarchy Bar Plugin', pt: 'Plugin da Barra Omarchy' },
    desc: {
      en: 'Google Drive mounted via rclone with your own OAuth client: guided setup, systemd user unit, health doctor, and live bar status.',
      pt: 'Google Drive montado com rclone usando seu próprio OAuth: configuração guiada, serviço systemd, diagnóstico automático e status na barra.',
    },
    installCmd: 'omarchy plugin add https://github.com/gusthanks/omarchy-gdrive.git --enable',
    img: '/assets/open-source-gdrive.webp',
  },
  {
    name: 'omarchy-google-calendar',
    version: 'v1.3.0',
    repo: 'https://github.com/gusthanks/omarchy-google-calendar',
    category: { en: 'Omarchy Bar Plugin', pt: 'Plugin da Barra Omarchy' },
    desc: {
      en: 'Replaces the stock bar clock with a full Google Calendar agenda popup while keeping stock Omarchy shortcuts working.',
      pt: 'Troca o relógio padrão da barra por uma agenda completa do Google Calendar mantendo os atalhos nativos do Omarchy.',
    },
    installCmd: 'omarchy plugin add https://github.com/gusthanks/omarchy-google-calendar.git --enable',
    img: '/assets/open-source-gcal.webp',
  },
  {
    name: 'Athanor',
    version: 'v0.3.0',
    repo: 'https://github.com/gusthanks/athanor',
    category: { en: 'Agent Skills (Claude, Codex & Antigravity)', pt: 'Skills para Agentes (Claude, Codex e Antigravity)' },
    desc: {
      en: 'Audits any project folder and builds durable plain-Markdown context (brief, tasks, decisions, risks, roster) so new agent sessions stop guessing.',
      pt: 'Audita qualquer pasta de projeto e organiza o contexto em Markdown simples (resumo, tarefas, decisões, riscos e time) para cada nova sessão de IA não começar no escuro.',
    },
    installCmd: 'git clone https://github.com/gusthanks/athanor.git && cd athanor && ./install.sh all',
    img: '/assets/open-source-athanor.webp',
  },
  {
    name: 'clawd-pet-statusline',
    version: 'v0.4.1',
    repo: 'https://github.com/gusthanks/clawd-pet-statusline',
    category: { en: 'Claude Code UI Mod', pt: 'Mod Visual para Claude Code' },
    desc: {
      en: 'Animated Clawd companion living above your Claude Code prompt with live status expressions and bilingual setup.',
      pt: 'Companheiro Clawd animado acima do prompt do Claude Code com expressões de status ao vivo e instalação bilíngue.',
    },
    img: '/assets/open-source-clawd.webp',
  },
  {
    name: 'Keroo, KindleLab & PTS',
    version: 'Open Catalog',
    repo: 'https://github.com/gusthanks',
    category: { en: 'Apps & Writing Skills', pt: 'Apps & Skills de Escrita' },
    desc: {
      en: 'Keroo (local-first personal finance with frog mascot), KindleLab (simplified Kindle workflow), and Português Técnico Simplificado (ASD-STE100 plain-language skill for AI).',
      pt: 'Keroo (finanças pessoais offline com mascote sapo), KindleLab (fluxo simples para Kindle) e Português Técnico Simplificado (skill de texto claro para IA).',
    },
    img: '/assets/open-source-catalog.webp',
  },
];

export interface BrandSwatch {
  hex: string;
  name: string;
}

export interface DesignProjectMeta {
  slug: string;
  cat: 'brand' | 'digital' | 'editorial' | 'art';
  catLabel: BiText;
  year: string;
  title: BiText;
  summary: BiText;
  role: BiText;
  tools: string[];
  accentHex: string;
  palette?: BrandSwatch[];
  typography?: string[];
  seamlessBoards?: boolean;
  sequentialBoards?: boolean;
  caseStudyHref?: string;
  companionSlug?: string;
}

export const DESIGN_PROJECTS: DesignProjectMeta[] = [
  {
    slug: 'will-tintas-website',
    cat: 'digital',
    catLabel: { en: 'Digital & UX', pt: 'Digital & UX' },
    year: '2026',
    title: {
      en: 'Will Tintas e Texturas: Factory Storefront & UX System',
      pt: 'Will Tintas e Texturas: Site & UX da Fábrica',
    },
    summary: {
      en: 'Design and UX for a paint store that teaches you how to buy without the counter. I took on brand, site and design direction so the store answers color, quantity and delivery on the page itself: search, color pages, finish comparison, calculator and a quote that travels.',
      pt: 'Design e UX de uma loja que ensina a comprar tinta sem o balcão. Assumi marca, site e direção de design para a loja responder cor, quantidade e prazo na própria página: busca, página de cada cor, comparador de acabamentos, calculadora e orçamento em PDF.',
    },
    role: {
      en: 'Creative Director & UX Lead (AI-directed Shopify build)',
      pt: 'Direção Criativa & UX (Shopify dirigida com IA)',
    },
    tools: ['Shopify Liquid', 'Design Tokens', 'Figma / CSS', 'WCAG 2.1 AA/AAA'],
    accentHex: '#cbd21e',
    typography: ['Bowlby One SC', 'Archivo'],
    palette: [
      { hex: '#2493D1', name: 'Crayola Blue' },
      { hex: '#1E3460', name: 'Space Cadet' },
      { hex: '#F6C336', name: 'Saffron' },
      { hex: '#97C252', name: 'Android Green' },
      { hex: '#682061', name: 'Palatine' },
      { hex: '#FFFFFF', name: 'Pure White' },
    ],
    seamlessBoards: true,
    sequentialBoards: true,
    caseStudyHref: '/work/will-tintas-website/',
  },
  {
    slug: 'will-tintas-marca',
    cat: 'brand',
    catLabel: { en: 'Brand & Packaging', pt: 'Marca & Embalagem' },
    year: '2023–2026',
    title: {
      en: 'Will Tintas e Texturas: Brand Identity & Packaging Manual',
      pt: 'Will Tintas e Texturas: Identidade Visual & Embalagens',
    },
    summary: {
      en: 'Brand system built from launch and evolved through 2026: logo, mascot, color system, the redesigned line of 18L cans and buckets, modular technical pictograms, retail applications, and custom apparel.',
      pt: 'Identidade criada desde o lançamento e evoluída até 2026: logotipo, mascote, paleta, nova linha de latas e baldes de 18L, sistema modular de pictogramas técnicos, aplicações reais na loja e uniformes.',
    },
    role: {
      en: 'Creative Director & Sole Brand Designer',
      pt: 'Diretor Criativo & Designer da Marca',
    },
    tools: ['Adobe Illustrator', 'Photoshop', 'Packaging', 'Print Production'],
    accentHex: '#ff5714',
    typography: ['Third Rail', 'Bowlby One SC', 'Comfortaa'],
    palette: [
      { hex: '#2493D1', name: 'Crayola Blue' },
      { hex: '#1E3460', name: 'Space Cadet' },
      { hex: '#F6C336', name: 'Saffron' },
      { hex: '#97C252', name: 'Android Green' },
      { hex: '#682061', name: 'Palatine' },
      { hex: '#1D1E2C', name: 'Raisin Black' },
    ],
    seamlessBoards: true,
    sequentialBoards: true,
    caseStudyHref: '/work/will-tintas-website/',
  },
  {
    slug: 'kinokids-marca',
    cat: 'brand',
    catLabel: { en: 'Brand & Packaging', pt: 'Marca & Embalagem' },
    year: '2020–2026',
    title: {
      en: 'KINOKIDS: Brand Book, Mascot & 9 Characters',
      pt: 'KINOKIDS: Manual de Marca & Universo Visual',
    },
    summary: {
      en: 'The K in KINOKIDS turns into Kino the toucan. That shape is the starting point for the brand book, which covers the characters, colors, type, and print materials.',
      pt: 'O K da marca vira o tucano Kino. É dessa forma que parte o manual, com os personagens, as cores, a tipografia e as aplicações no papel.',
    },
    role: {
      en: 'Co-founder, Art Director & Illustrator',
      pt: 'Cofundador, Diretor de Arte & Ilustrador',
    },
    tools: ['Adobe Illustrator', 'InDesign', 'Character Design', 'Editorial'],
    accentHex: '#df2f84',
    typography: ['Nexa Bold'],
    palette: [
      { hex: '#E30B17', name: 'Maximum Red' },
      { hex: '#FFD22C', name: 'Cyber Yellow' },
      { hex: '#95C11F', name: 'Android Green' },
      { hex: '#36A9E1', name: 'Carolina Blue' },
      { hex: '#783089', name: 'Maximum Purple' },
      { hex: '#111111', name: 'Smoky Black' },
    ],
    seamlessBoards: true,
    sequentialBoards: true,
    caseStudyHref: '/work/kinokids/',
  },
  {
    slug: 'arte-pessoal-fotografia',
    cat: 'art',
    catLabel: { en: 'Art, Illustration & Photo', pt: 'Arte, Ilustração & Foto' },
    year: '2019–2026',
    title: {
      en: 'Personal Art, Illustration & São Paulo Photography',
      pt: 'Arte Pessoal, Ilustração & Fotografia em SP',
    },
    summary: {
      en: 'Photographs of São Paulo, illustrations, collages, and posters. Torre brings three views of the city together in a single panoramic image.',
      pt: 'Fotos de São Paulo, ilustrações, colagens e pôsteres. Em Torre, juntei três imagens da cidade numa foto panorâmica.',
    },
    role: {
      en: 'Visual Artist, Illustrator & Photographer',
      pt: 'Artista Visual, Ilustrador & Fotógrafo',
    },
    tools: ['Photography', 'Photoshop', 'Illustrator', 'Mixed Media'],
    accentHex: '#df2f84',
    seamlessBoards: false,
  },
  {
    slug: 'taboao-da-serra',
    cat: 'brand',
    catLabel: { en: 'Civic Identity Study', pt: 'Estudo de Identidade Cívica' },
    year: '2025',
    title: {
      en: 'Taboão da Serra: Coat of Arms & Civic Identity Redesign (Study)',
      pt: 'Taboão da Serra: Redesenho do Brasão & Identidade (Estudo)',
    },
    summary: {
      en: 'Independent civic design study reconstructing the 1970 municipal coat of arms of Taboão da Serra from scratch in vector geometry: symmetrical Portuguese shield, refined mural crown, pine tree, gear, Mercury, coffee branches, municipal flag, and a 6-color institutional system built for legibility in print and digital.',
      pt: 'Estudo independente de design cívico reconstruindo do zero em vetor o brasão municipal de 1970 de Taboão da Serra: escudo português simétrico, coroa mural refinada, pinheiro, engrenagem, Mercúrio, ramos de café, bandeira e um sistema institucional em 6 versões pensado para legibilidade em impressão e digital.',
    },
    role: {
      en: 'Brand Designer & Vector Illustrator (Independent Study)',
      pt: 'Designer de Marca & Vetorização (Estudo independente)',
    },
    tools: ['Adobe Illustrator', 'InDesign', 'Heraldic Research', 'Identity Systems'],
    accentHex: '#2e7d32',
    seamlessBoards: true,
    sequentialBoards: true,
  },
  {
    slug: 'adri-festas',
    cat: 'brand',
    catLabel: { en: 'Brand & Packaging', pt: 'Marca & Embalagem' },
    year: '2025',
    title: {
      en: 'Adri Festas: Brand Identity, Packaging & Menu System',
      pt: 'Adri Festas: Identidade Visual, Embalagens & Cardápio',
    },
    summary: {
      en: 'Complete identity for a homemade party sweets and savory snacks kitchen: illustrated mascot portrait, warm terracotta and spring green palette, custom box dielines, textured seals, linocut food illustrations, and menu art direction.',
      pt: 'Identidade completa para uma cozinha artesanal de doces e salgados para festas: mascote ilustrada, paleta em laranja queimado e verde, faca e caixas sob medida, selos texturizados, gravuras autorais e direção visual do cardápio.',
    },
    role: {
      en: 'Brand Designer, Illustrator & Packaging Designer',
      pt: 'Designer de Marca, Ilustrador & Embalagens',
    },
    tools: ['Adobe Illustrator', 'InDesign', 'Photoshop', 'Packaging Dielines'],
    accentHex: '#ff5714',
    seamlessBoards: true,
    sequentialBoards: true,
  },
  {
    slug: 'treze',
    cat: 'brand',
    catLabel: { en: 'Brand Identity Concept', pt: 'Conceito de Identidade' },
    year: '2025',
    title: {
      en: 'Treze: Brand Identity Concept (Soluções Inteligentes)',
      pt: 'Treze: Conceito de Identidade (Soluções Inteligentes)',
    },
    summary: {
      en: 'Brand identity concept created for a civil construction and works management venture: custom display wordmark turning 3 into the centerpiece, industrial safety orange paired with deep forest green, and architectural site signage studies.',
      pt: 'Conceito de identidade visual criado para administração de obras e soluções em construção: assinatura tipográfica marcada pelo número 3, laranja de canteiro combinado com verde profundo e estudos de sinalização arquitetônica.',
    },
    role: {
      en: 'Brand Designer (Identity Concept)',
      pt: 'Designer de Marca (Conceito de identidade)',
    },
    tools: ['Adobe Illustrator', 'InDesign', 'Signage Mockups'],
    accentHex: '#ff5714',
    seamlessBoards: true,
    sequentialBoards: true,
  },
  {
    slug: 'jojo-photobook',
    cat: 'editorial',
    catLabel: { en: 'Editorial & Campaigns', pt: 'Editorial & Campanhas' },
    year: '2024',
    title: {
      en: 'Jojo Photobook: Hardcover Editorial Collage',
      pt: 'Jojo Photobook: Capa Dura & Colagem Editorial',
    },
    summary: {
      en: 'I made a Brazilian collage that wraps around the hardcover, across the front, spine, and back.',
      pt: 'Fiz uma colagem brasileira que atravessa a capa, a lombada e a contracapa do fotolivro.',
    },
    role: {
      en: 'Editorial Art Director & Collage Designer',
      pt: 'Diretor de Arte Editorial & Colagem',
    },
    tools: ['Adobe Photoshop', 'InDesign', 'Print Mockups'],
    accentHex: '#df2f84',
    palette: [
      { hex: '#2A2B24', name: 'Dark Moss' },
      { hex: '#5F934E', name: 'Tropical Leaf' },
      { hex: '#B7AF48', name: 'Sun Ochre' },
      { hex: '#56A3B4', name: 'Sky Teal' },
      { hex: '#BAC6B0', name: 'Sage Mist' },
    ],
    seamlessBoards: true,
    sequentialBoards: true,
    companionSlug: 'repatriados',
  },
  {
    slug: 'repatriados',
    cat: 'editorial',
    catLabel: { en: 'Editorial & Campaigns', pt: 'Editorial & Campanhas' },
    year: '2024',
    title: {
      en: 'Repatriados: Book Cover & Editorial Cartography',
      pt: 'Repatriados: Capa de Livro & Cartografia Editorial',
    },
    summary: {
      en: 'Book cover art direction and geopolitical print maps detailing the repatriation mission from the Gaza Strip, presented in a clean edition.',
      pt: 'Direção de capa e mapas geopolíticos impressos sobre a missão de repatriação da Faixa de Gaza, apresentados em edição limpa.',
    },
    role: {
      en: 'Editorial Book Cover & Cartography Designer',
      pt: 'Designer de Capa Editorial & Cartografia',
    },
    tools: ['Adobe Illustrator', 'Photoshop', 'Editorial Cartography'],
    accentHex: '#df2f84',
    typography: ['Archivo Black', 'Plus Jakarta Sans'],
    palette: [
      { hex: '#E23338', name: 'Signal Red' },
      { hex: '#171717', name: 'Editorial Ink' },
      { hex: '#ECECEB', name: 'Paper White' },
      { hex: '#6E6E6E', name: 'Map Slate' },
    ],
    seamlessBoards: true,
    sequentialBoards: true,
    companionSlug: 'jojo-photobook',
  },
  {
    slug: 'foak-50-onca',
    cat: 'brand',
    catLabel: { en: 'Streetwear & Illustration', pt: 'Streetwear & Ilustração' },
    year: '2023',
    title: {
      en: 'Foak: 50 Jaguar Banknote Series',
      pt: 'Foak: Série Nota de 50 da Onça',
    },
    summary: {
      en: 'Promotional banknote artwork created for streetwear label Foak, reimagining the Brazilian 50 reais jaguar bill across four colorways with custom guilloché waves, blackletter borders, bold 50 numerals, and front-and-back print geometry.',
      pt: 'Arte de nota promocional criada para a marca de streetwear Foak, reinterpretando a cédula brasileira de 50 reais em quatro variações de cor com padrão guilhoche autoral, moldura gótica, numeral 50 em destaque e composição completa de frente e verso.',
    },
    role: {
      en: 'Brand Designer & Illustrator',
      pt: 'Designer de Marca & Ilustrador',
    },
    tools: ['Adobe Illustrator', 'InDesign', 'Print Art Direction'],
    accentHex: '#cbd21e',
    seamlessBoards: true,
    sequentialBoards: true,
  },
  {
    slug: 'alks-kung-fu',
    cat: 'brand',
    catLabel: { en: 'Brand & Packaging', pt: 'Marca & Embalagem' },
    year: '2022',
    title: {
      en: 'ALKS: Associação LoFu de Kung Fu Shaolin',
      pt: 'ALKS: Associação LoFu de Kung Fu Shaolin',
    },
    summary: {
      en: 'Visual identity built around an illustrated Shaolin tiger emblem, uniform patches, typography, and print/digital materials.',
      pt: 'Identidade visual centrada no brasão ilustrado do tigre Shaolin, uniformes, tipografia e materiais da associação.',
    },
    role: {
      en: 'Brand Designer & Illustrator',
      pt: 'Designer de Marca & Ilustrador',
    },
    tools: ['Adobe Illustrator', 'Vector Illustration', 'Identity Systems'],
    accentHex: '#df2f84',
    palette: [
      { hex: '#010101', name: 'Void Black' },
      { hex: '#E83C06', name: 'Shaolin Flame' },
      { hex: '#EDB50C', name: 'Imperial Gold' },
      { hex: '#DBD9D5', name: 'Bone White' },
    ],
    seamlessBoards: true,
    sequentialBoards: true,
  },
  {
    slug: 'jovem-burguer',
    cat: 'brand',
    catLabel: { en: 'Brand & Packaging', pt: 'Marca & Embalagem' },
    year: '2021',
    title: {
      en: 'Jovem Burguer: First Full Brand Identity',
      pt: 'Jovem Burguer: Primeira Identidade Visual Completa',
    },
    summary: {
      en: 'My first end-to-end brand identity project: illustrated mascot, stacked wordmark, custom icon system, chalk-illustrated menu, packaging mockups, and merch.',
      pt: 'Meu primeiro projeto completo de identidade visual: mascote ilustrado, assinatura tipográfica, família própria de ícones, cardápio ilustrado, embalagens e boné oficial.',
    },
    role: {
      en: 'Brand Designer & Illustrator',
      pt: 'Designer de Marca & Ilustrador',
    },
    tools: ['Adobe Illustrator', 'Photoshop', 'Packaging & Menu Design'],
    accentHex: '#cbd21e',
    typography: ['Oswald', 'Hahmlet'],
    palette: [
      { hex: '#191919', name: 'Charcoal' },
      { hex: '#D11B03', name: 'Ketchup Red' },
      { hex: '#E9B43B', name: 'Cheddar Gold' },
      { hex: '#4B4B4B', name: 'Graphite' },
      { hex: '#FFFFFF', name: 'Paper White' },
    ],
    seamlessBoards: false,
  },
  {
    slug: 'wizard-campanhas',
    cat: 'editorial',
    catLabel: { en: 'Editorial & Campaigns', pt: 'Editorial & Campanhas' },
    year: '2016–2020',
    title: {
      en: 'Wizard by Pearson: School Campaigns & Visuals',
      pt: 'Wizard by Pearson: Campanhas & Design Escolar',
    },
    summary: {
      en: 'Campaigns, study programs (Monitoria, Time 4 Learning), trophies, and school graphics made across three Wizard branches.',
      pt: 'Campanhas, programas de apoio (Monitoria, Time 4 Learning), troféus e comunicação visual criados para três unidades da Wizard.',
    },
    role: {
      en: 'In-House Graphic Designer & English Teacher',
      pt: 'Designer Gráfico & Professor de Inglês',
    },
    tools: ['Adobe Illustrator', 'Photoshop', 'Print & Social Campaigns'],
    accentHex: '#cbd21e',
    palette: [
      { hex: '#253A53', name: 'School Navy' },
      { hex: '#315941', name: 'Board Green' },
      { hex: '#F65C4D', name: 'Coral Red' },
      { hex: '#D68B33', name: 'Amber' },
      { hex: '#ECE1E1', name: 'Paper' },
    ],
    seamlessBoards: false,
    caseStudyHref: '/work/school-enablement/',
  },
];

export const TIMELINE = [
  {
    year: { en: '2016 – 2020', pt: '2016 a 2020' },
    title: { en: 'Wizard by Pearson: Teaching & First Steps in Design', pt: 'Wizard by Pearson: sala de aula e primeiros passos no design' },
    body: {
      en: 'Started my career teaching English across 3 branches while designing local school campaigns. Built 420+ custom lesson decks, led 80+ conversation club sessions, and moved classes online with video lessons within three weeks of lockdown. Learning to explain hard ideas simply in words and visuals shapes everything I build today.',
      pt: 'Foi aqui que minha carreira ganhou chão: quatro anos dando aula de inglês em 3 unidades enquanto criava as peças e campanhas das escolas. Montei mais de 420 decks de aula, puxei mais de 80 sessões de clube de conversação e levei as turmas pro online com videoaulas em 3 semanas na pandemia. Aprender a traduzir coisa difícil em explicação clara e visual limpo molda tudo que faço hoje.',
    },
    img: '/assets/design-wizard-cover.webp',
    imgAlt: { en: 'Wizard by Pearson school campaign posters designed between 2016 and 2020', pt: 'Peças e campanhas escolares criadas para a Wizard by Pearson entre 2016 e 2020' },
    imgCaption: { en: 'Campaign posters, Wizard by Pearson (2016–2020)', pt: 'Campanhas internas, Wizard by Pearson (2016–2020)' },
  },
  {
    year: { en: '2019 – 2022', pt: '2019 a 2022' },
    title: { en: 'UNINOVE (Letras), Illustration Courses & 1:1 Teaching', pt: 'Faculdade de Letras (UNINOVE), cursos de ilustração e aulas 1:1' },
    body: {
      en: 'Studied Letras (English teaching degree) at UNINOVE (2019–2021) while deepening illustration, character design, and art direction through hands-on courses (including Domestika Flat Illustration with Photoshop). In 2021 I opened my private 1:1 online English practice, and in 2022 ran my first generative AI animation experiments with Stable Diffusion.',
      pt: 'Cursei Licenciatura em Letras (Inglês) na UNINOVE (2019–2021) enquanto aprofundava ilustração, design de personagens e direção de arte em cursos práticos (incluindo Domestika, Flat Illustration with Photoshop). Em 2021 abri minhas aulas particulares online 1:1 e em 2022 fiz as primeiras experiências de animação com IA generativa (Stable Diffusion).',
    },
    img: '/assets/design/arte-pessoal-fotografia/05.webp',
    imgAlt: { en: 'Flat digital self-portrait illustration by Gustavo Costa', pt: 'Autorretrato em ilustração digital flat criado por Gustavo Costa' },
    imgCaption: { en: 'Illustrated self-portrait & personal studies (2019–2022)', pt: 'Autorretrato ilustrado e estudos visuais (2019–2022)' },
  },
  {
    year: { en: '2020 – Present', pt: 'Desde 2020' },
    title: { en: 'KINOKIDS, Client Brands & Editorial Books', pt: 'KINOKIDS, marcas de clientes e livros editoriais' },
    body: {
      en: 'Co-founded KINOKIDS as creative director (registered Brazilian trademark in 2025, 9 original characters, brand book, and teaching materials). Designed visual identities for 20+ small businesses (Adri Festas, Jovem Burguer, ALKS, Treze) and art-directed print books such as Repatriados and Jojo Photobook.',
      pt: 'Cofundei a KINOKIDS como diretor de arte (marca registrada no INPI em 2025, 9 personagens autorais, manual de marca e materiais didáticos). Criei identidades para mais de 20 pequenos negócios (Adri Festas, Jovem Burguer, ALKS, Treze) e assinei projetos editoriais impressos como Repatriados e Jojo Photobook.',
    },
    img: '/assets/kinokids-brand-archetypes.webp',
    imgAlt: { en: 'KINOKIDS original characters and brand system', pt: 'Personagens autorais e sistema de marca da KINOKIDS' },
    imgCaption: { en: 'KINOKIDS brand & characters (since 2020)', pt: 'Marca e personagens da KINOKIDS (desde 2020)' },
  },
  {
    year: { en: '2023 – Present', pt: 'Desde 2023' },
    title: { en: 'Will Tintas e Texturas: From Mascot Sketch to Store Floor', pt: 'Will Tintas e Texturas: do esboço do mascote ao balcão da loja' },
    body: {
      en: 'Joined Will Tintas e Texturas in Taboão da Serra to build the brand from scratch: pen sketches of the mascot, bucket and drum labels, printed color catalog, brand manual, and the first Shopify store. Worked across the real operation too (counter sales, inventory, production, and deliveries), while producing instrumental beats at night.',
      pt: 'Entrei na Will Tintas e Texturas, em Taboão da Serra, pra construir a marca do zero: dos esboços a caneta do mascote aos rótulos de baldes e barricas, catálogo de cores, manual de marca e o primeiro site na Shopify. Também vivi a operação inteira (balcão, estoque, produção e entregas), enquanto produzia beats instrumentais à noite.',
    },
    img: '/assets/will-borracha-laje-2027.webp',
    imgAlt: { en: 'Will Tintas e Texturas Borracha Líquida 18L bucket mockup on a waterproofed rooftop slab', pt: 'Novo mockup do balde de Borracha Líquida da Will Tintas e Texturas sobre laje impermeabilizada' },
    imgCaption: { en: 'Will Tintas e Texturas packaging & brand system (since 2023)', pt: 'Embalagens e identidade visual da Will (desde 2023)' },
  },
  {
    year: { en: '2026 (H1)', pt: '2026 (1º sem.)' },
    title: { en: 'Academic Coordination, E4Y2 & ETP Podcast', pt: 'Coordenação Pedagógica, E4Y2 e ETP Podcast' },
    body: {
      en: 'Worked as English teacher and assistant academic coordinator (114 students, 9 teachers, 23 classes), leading Gamefik and AgendaEdu rollouts with bilingual guides and CEFR mapping. Co-founded E4Y2 (brand, live website, and Cloudflare Workers internal platform) and delivered about 170 YouTube covers for ETP Podcast.',
      pt: 'Atuei como professor e assistente de coordenação pedagógica (114 alunos, 9 professores, 23 turmas), liderando a implantação de Gamefik e AgendaEdu com guias bilíngues e mapa CEFR. Cofundei a E4Y2 (marca, site no ar e plataforma Conecta em Cloudflare Workers) e entreguei cerca de 170 capas pro podcast ETP.',
    },
    img: '/assets/e4y2-site-desktop.webp',
    imgAlt: { en: 'E4Y2 online English school website desktop design', pt: 'Página inicial do site da escola online E4Y2 no computador' },
    imgCaption: { en: 'E4Y2 brand, website & internal platform (2026 H1)', pt: 'Marca, site e plataforma interna da E4Y2 (1º sem. 2026)' },
  },
  {
    year: { en: 'Jul 2026 – Present', pt: 'Desde jul 2026' },
    title: { en: 'AI Operations Fleet, Storefront Redesign & CS50P', pt: 'Time de IA na Will, site sob medida e CS50P (HarvardX)' },
    body: {
      en: 'Returned to Will focused on digital and AI operations: redesigned the Shopify storefront, launched the 12-agent Hermes fleet led by Prisma with code-level guardrails and cross-vendor QA, built Chaosphere 3D in the browser, rebuilt KINOKIDS + KinoLand, published Athanor on GitHub, and started HarvardX CS50P (Python).',
      pt: 'Voltei à Will com foco digital e de IA: redesenhei o site na Shopify, montei o time de 12 agentes no Hermes liderado pelo Prisma com travas no código e revisão cruzada, lancei a Chaosphere 3D no navegador, reconstruí KINOKIDS + KinoLand, publiquei o Athanor no GitHub e comecei o CS50P (Python, HarvardX).',
    },
    img: '/assets/prisma-badge-card.webp',
    imgAlt: { en: 'Physical ID badge designed for Prisma over Will Tintas e Texturas mascot stickers', pt: 'Crachá físico desenhado para o Prisma sobre adesivos do mascote da Will' },
    imgCaption: { en: 'Prisma & 12-agent operations at Will (since Jul 2026)', pt: 'Prisma e time de 12 agentes na Will (desde jul 2026)' },
  },
  {
    year: { en: 'Nov 2026 – Present', pt: 'Desde nov 2026' },
    title: { en: 'Omarchy Linux, Paleta & Open-Source Software', pt: 'Omarchy Linux, Paleta e software aberto' },
    body: {
      en: 'Moved my daily machine to Omarchy Linux on a modest 2-core laptop, migrated the Will fleet onto a dedicated store Linux PC with Paleta (my custom ops app), and shipped open-source MIT software: Canto (Rust + GTK4 fork of Riff), 6 Omarchy bar plugins (including an agents pet), and Clawd Pet Statusline.',
      pt: 'Migrei minha máquina do dia a dia pro Omarchy Linux num notebook de 2 núcleos, levei o time da Will pra um PC Linux dedicado na loja junto da Paleta (meu app de operação) e publiquei em licença MIT o tocador Canto (fork do Riff em Rust + GTK4), 6 plugins de barra do Omarchy (incluindo um pet de agentes) e o Clawd Pet Statusline.',
    },
    img: '/assets/canto-now-playing.webp',
    imgAlt: { en: 'Canto open-source Linux music player interface with synced lyrics and album art', pt: 'Interface do tocador aberto Canto no Linux com letras sincronizadas e capa do álbum' },
    imgCaption: { en: 'Canto & Omarchy open-source suite (since Nov 2026)', pt: 'Canto e plugins abertos no Linux (desde nov 2026)' },
  },
];
