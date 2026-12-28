// =============================================================================
// phellipe.eti.br — ÚNICA FONTE DE CONTEÚDO DO SITE (PT e EN lado a lado)
//
// Edite este arquivo (ou styles.css) e rode:   node tools/build.mjs
// O build gera index.html (pt-BR), en/index.html (en), 404.html, sitemap.xml,
// site.webmanifest e o arquivo de chave do IndexNow. Não edite esses arquivos à
// mão: eles são sobrescritos a cada build.
//
// Regras de conteúdo: todo fato precisa ter fonte verificável; clientes
// não são nomeados (trabalho confidencial). Strings podem conter HTML simples (<a>, <strong>, <cite>).
// Todo item com { pt, en } precisa das duas línguas: o build falha se faltar.
// =============================================================================

export const SITE = {
  origin: 'https://phellipe.eti.br',
  name: 'João Phellipe',
  fullName: 'João Phellipe de Freitas Pinto',
  givenName: 'João Phellipe',
  familyName: 'de Freitas Pinto',
  email: 'sr.phellipe@gmail.com',
  phone: '+5584988012224',
  whatsapp: 'https://wa.me/5584988012224',
  year: 2026,
  // Datas em ISO 8601. `updated` vai para o <lastmod> do sitemap e para o
  // dateModified do JSON-LD: atualize quando o conteúdo principal mudar.
  created: { pt: '2026-05-18', en: '2026-10-09' },
  updated: '2026-12-28',
  // Chave do IndexNow (Bing, Yandex, Seznam, Naver...). O build publica /<chave>.txt.
  indexNowKey: '259bd19e10d2ef81c4bec002e163d031',
  photo: { jpg: '/assets/joao-phellipe-640.jpg', width: 640, height: 640 },
};

// -----------------------------------------------------------------------------
// PERFIS (sameAs do JSON-LD e links de contato). Só entram os que existem.
// >>> ESPAÇO RESERVADO: preencha LinkedIn / Instagram / YouTube (e ORCID) quando
// >>> os perfis existirem e rode o build. Vazio = não aparece em lugar nenhum.
// -----------------------------------------------------------------------------
export const PROFILES = {
  github: 'https://github.com/phellipe',
  lattes: 'http://lattes.cnpq.br/9597994805591709',
  linkedin: '', // ex.: 'https://www.linkedin.com/in/<usuario>/'
  instagram: 'https://www.instagram.com/joaophellipepinto/',
  youtube: '', // ex.: 'https://www.youtube.com/@<canal>'
  orcid: '', // ex.: 'https://orcid.org/0000-0000-0000-0000'
};

// =============================================================================
// >>> PLACEHOLDERS DO VÍDEO — o ÚNICO lugar a preencher depois do render <<<
//   duration:   duração do vídeo PT em ISO 8601, ex.: 'PT1M39S'
//   uploadDate: data/hora de publicação com fuso, ex.: '2026-10-20T09:00:00-03:00'
//   durationEn: duração do vídeo EN, se for outra (null = igual ao PT)
// Enquanto um placeholder estiver aqui OU o MP4 da língua não existir em
// assets/video/, o build NÃO publica o VideoObject nem o link de download
// daquela página (assim nada sai inválido nem aponta para 404). Preencha,
// copie os MP4 e rode `node tools/build.mjs`: os dois voltam sozinhos.
// =============================================================================
export const VIDEO = {
  duration: 'PT1M39S',
  uploadDate: '2026-10-09T16:22:36-03:00',
  durationEn: 'PT1M37S',
  files: {
    pt: { mp4: '/assets/video/joao-phellipe-pt.mp4', vtt: '/assets/video/joao-phellipe-pt.vtt', poster: '/assets/video/poster-pt.jpg' },
    en: { mp4: '/assets/video/joao-phellipe-en.mp4', vtt: '/assets/video/joao-phellipe-en.vtt', poster: '/assets/video/poster-en.jpg' },
  },
  name: {
    pt: 'Conheça João Phellipe, engenheiro de software sênior',
    en: 'Meet João Phellipe, senior software engineer',
  },
  description: {
    pt: 'João Phellipe, engenheiro de software sênior, mostra 13 sistemas que criou, modernizou ou ajudou a construir para saúde, gestão, indústria, educação e setor público, além da carreira na TI da UFERSA, onde foi Superintendente de TIC de 2020 a 2024. O vídeo foi feito em código; vozes, trilha e avatar foram gerados com IA. Narração em português, com legendas e transcrição.',
    en: 'Senior software engineer João Phellipe shows 13 systems he built, modernized or helped build for health, business, industry, education and the public sector, plus his IT career at UFERSA, a Brazilian federal university, where he was Superintendent of ICT from 2020 to 2024. The film was built in code; voices, music and avatar were generated with AI. English narration, with captions and a transcript.',
  },
};

// ------------------------------------------------------------------ <head> ----
export const META = {
  title: {
    pt: 'João Phellipe — Engenheiro de Software Sênior em Mossoró (RN)',
    en: 'João Phellipe — Senior Software Engineer in Brazil (Remote)',
  },
  // até ~155 caracteres, para o snippet não ser cortado
  description: {
    pt: 'Engenheiro de software sênior em Mossoró (RN). Analista de TI da UFERSA desde 2012 e Superintendente de TIC (2020–2024). Cria SaaS e sistemas sob medida.',
    en: 'Remote senior software engineer in Brazil. IT Analyst at UFERSA, a federal university, since 2012; head of IT (2020–2024). Builds SaaS and custom software.',
  },
  ogImage: { pt: '/assets/social/og-pt-1200x630.jpg', en: '/assets/social/og-en-1200x630.jpg' },
  // descreve a imagem gerada por docs/reforma-2026/social/gerar.mjs
  ogImageAlt: {
    pt: 'João Phellipe, engenheiro de software sênior, sobre a foto de satélite das salinas de Macau (RN)',
    en: 'João Phellipe, senior software engineer, over a satellite photo of the salt works in Macau, Brazil',
  },
  ogLocale: { pt: 'pt_BR', en: 'en_US' },
  personDescription: {
    pt: 'Engenheiro de software sênior em Mossoró (RN). É Analista de TI da UFERSA desde 2012 e foi Superintendente de TIC da universidade de 2020 a 2024. Cria produtos SaaS e sistemas para saúde, finanças, educação e direito.',
    en: 'Senior software engineer based in Mossoró, Brazil. IT Analyst at UFERSA, a Brazilian federal university, since 2012 and its Superintendent of ICT (head of IT) from 2020 to 2024. Builds SaaS products and custom software for healthcare, finance, education and law.',
  },
  jobTitle: {
    pt: ['Engenheiro de software sênior', 'Analista de Tecnologia da Informação na UFERSA'],
    en: ['Senior software engineer', 'Information Technology Analyst at UFERSA'],
  },
  knowsAbout: {
    pt: ['Engenharia de software', 'Desenvolvimento full-stack', 'TypeScript', 'React', 'React Native', 'Node.js', 'PostgreSQL', 'Row-Level Security', 'Assinatura digital ICP-Brasil', 'WebRTC', 'Agentes de IA', 'LGPD', 'Governança de TI', 'Desenvolvimento de jogos', 'Java'],
    en: ['Software engineering', 'Full-stack development', 'TypeScript', 'React', 'React Native', 'Node.js', 'PostgreSQL', 'Row-Level Security', 'ICP-Brasil digital signatures', 'WebRTC', 'AI agents', 'LGPD (Brazilian data protection law)', 'IT governance', 'Game development', 'Java'],
  },
  credentials: [
    { pt: 'Bacharelado em Ciência da Computação (UFERSA, 2010)', en: 'B.Sc. in Computer Science (UFERSA, 2010)' },
    { pt: 'Mestrado em Ciência da Computação (PPGCC UERN/UFERSA, 2013)', en: 'M.Sc. in Computer Science (PPGCC UERN/UFERSA, 2013)', url: 'https://ppgcc.ufersa.edu.br/dissertacoes-defendidas/' },
  ],
};

// --------------------------------------------------------------- interface ----
export const UI = {
  skip: { pt: 'Pular para o conteúdo', en: 'Skip to content' },
  navLabel: { pt: 'Principal', en: 'Primary' },
  menu: { pt: 'Menu', en: 'Menu' },
  nav: [
    { href: '#trabalhos', pt: 'Trabalhos', en: 'Work' },
    { href: '#jogos', pt: 'Jogos', en: 'Games' },
    { href: '#servicos', pt: 'Serviços', en: 'Services' },
    { href: '#trajetoria', pt: 'Trajetória', en: 'Career' },
    { page: 'records', pt: 'Documentos', en: 'Records' },
    { href: '#contato', pt: 'Contato', en: 'Contact' },
  ],
  // link para a OUTRA língua
  langSwitch: {
    pt: { href: '/en/', hreflang: 'en', lang: 'en', label: 'EN', aria: 'EN, English version', footer: 'English version' },
    en: { href: '/', hreflang: 'pt-BR', lang: 'pt-BR', label: 'PT', aria: 'PT, versão em português', footer: 'Versão em português' },
  },
  external: { pt: '(abre em nova aba)', en: '(opens in a new tab)' },
  inPortuguese: { pt: '', en: ' (in Portuguese)' },
};

// -------------------------------------------------------------------- hero ----
export const HERO = {
  role: { pt: 'Engenheiro de software sênior', en: 'Senior software engineer' },
  statement: {
    pt: 'Desenvolvo sistemas sob medida para empresas e opero meus próprios produtos, de Mossoró (RN) para todo o Brasil.',
    en: 'I build custom software for businesses and run my own products, working remotely from Mossoró, Brazil.',
  },
  ctaContact: { pt: 'Chamar no WhatsApp', en: 'Message me on WhatsApp' },
  ctaWork: { pt: 'Ver os trabalhos', en: 'See the work' },
  imageAlt: {
    pt: 'Litoral de Macau, no Rio Grande do Norte, visto por satélite: mar azul, faixa de areia branca e os tanques retangulares das salinas',
    en: 'The coast of Macau, in Rio Grande do Norte, Brazil, seen from a satellite: blue sea, a strip of white sand and the rectangular ponds of the salt works',
  },
  credit: {
    pt: 'Salinas de Macau, no litoral do RN. Imagem do satélite CBERS-4, <a href="https://commons.wikimedia.org/wiki/File:Macau,_Brazil,_on_a_CBERS4_MUX_image.jpg">INPE</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.pt-br">CC BY-SA 2.0</a>, recortada.',
    en: 'Salt works in Macau, on the coast of Rio Grande do Norte. CBERS-4 satellite image, <a href="https://commons.wikimedia.org/wiki/File:Macau,_Brazil,_on_a_CBERS4_MUX_image.jpg">INPE</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.en">CC BY-SA 2.0</a>, cropped.',
  },
};

// ----------------------------------------------------------- títulos (H2) ----
export const SECTIONS = {
  work: { id: 'trabalhos', title: { pt: 'Produtos que criei', en: 'Products I created' } },
  clients: { id: 'clientes', title: { pt: 'Sistemas para clientes', en: 'Client projects' } },
  games: { id: 'jogos', title: { pt: 'Jogos', en: 'Games' } },
  ufersa: { id: 'ufersa', title: { pt: 'Na UFERSA desde 2012', en: 'At UFERSA since 2012' } },
  services: { id: 'servicos', title: { pt: 'O que você pode me pedir', en: 'What you can hire me for' } },
  about: { id: 'sobre', title: { pt: 'Sobre mim', en: 'About me' } },
  path: { id: 'trajetoria', title: { pt: 'Trajetória', en: 'Career' } },
  docs: { id: 'documentos', title: { pt: 'Documentos públicos', en: 'Public records' } },
  pubs: { id: 'publicacoes', title: { pt: 'Publicações', en: 'Publications' } },
  faq: { id: 'perguntas', title: { pt: 'Perguntas frequentes', en: 'Frequently asked questions' } },
  contact: { id: 'contato', title: { pt: 'Vamos conversar sobre o seu projeto?', en: 'Let’s talk about your project' } },
};

// ------------------------------------------------------------------- vídeo ----
export const VIDEO_UI = {
  note: {
    pt: 'Uma apresentação curta da minha trajetória na UFERSA e dos sistemas que criei, modernizei ou ajudei a construir. Narração em português, com legendas e transcrição.',
    en: 'A short introduction to my career at UFERSA and to the systems I built, modernized or helped build. English narration, with captions and a transcript.',
  },
  trackLabel: { pt: 'Português', en: 'English' },
  download: { pt: 'Baixar o vídeo de apresentação (MP4)', en: 'Download the introduction video (MP4)' },
  noVideo: { pt: 'Seu navegador não reproduz vídeo.', en: 'Your browser does not play video.' },
  // aviso mostrado se o MP4 não carregar (vale antes e depois da publicação)
  fallback: {
    pt: 'Não foi possível carregar o vídeo. A transcrição completa está logo abaixo.',
    en: 'The video couldn’t be loaded. The full transcript is right below.',
  },
  // legenda sob o player: só aparece quando VIDEO.duration estiver preenchido ({d} = "1 min 39 s")
  caption: { pt: '{d} · legendas em português', en: '{d} · English captions' },
  transcript: { pt: 'Transcrição do vídeo', en: 'Video transcript' },
};

// ------------------------------------------------- páginas do vídeo (watch pages) ----
// /video/ (pt-BR) e /en/video/ (en): o vídeo é o conteúdo principal da página,
// condição para o Google dar recursos de vídeo (miniatura, momentos-chave).
// Capítulos: t = segundo em que começa. O fim de cada um é o início do próximo; o
// do último é a duração do vídeo (VIDEO.duration). Ajuste os tempos ao render final.
export const VIDEO_PAGE = {
  title: {
    pt: 'Vídeo: João Phellipe, engenheiro de software sênior',
    en: 'Video: João Phellipe, senior software engineer',
  },
  description: {
    pt: 'João Phellipe mostra, em menos de 2 minutos, 13 sistemas que construiu ou ajudou a construir para saúde, gestão, indústria, educação e setor público.',
    en: 'In under two minutes, João Phellipe shows 13 systems he built or helped build for health, business, industry, education and the public sector.',
  },
  intro: {
    pt: 'Em menos de dois minutos, os sistemas que construí ou ajudei a construir: produtos próprios, projetos para clientes e sistemas da UFERSA. Todas as telas usam dados fictícios e, nos sistemas de clientes, as marcas foram ocultadas. O vídeo foi feito em código, com React, Remotion e Three.js. Vozes, trilha e avatar foram gerados com IA.',
    en: 'Under two minutes with the systems I built or helped build: my own products, client projects and systems at UFERSA, a Brazilian federal university. All screens use mock data, and client brands are hidden. The film was built in code with React, Remotion and Three.js. Voices, music and avatar were generated with AI.',
  },
  posterAlt: {
    pt: 'Pôster do vídeo: retrato de João Phellipe ao lado do nome e do cargo, engenheiro de software sênior',
    en: 'Video poster: a portrait of João Phellipe next to his name and title, senior software engineer',
  },
  chapters: {
    pt: [
      { t: 0, name: 'Quem é João Phellipe' },
      { t: 20, name: 'Saúde: Maintenance e telemedicina' },
      { t: 35, name: 'Gestão: agente de IA e Quanto Sobra' },
      { t: 46, name: 'Indústria e educação' },
      { t: 58, name: 'Setor público e os 13 sistemas' },
      { t: 73, name: 'Credenciais e mais uma coisa' },
      { t: 88, name: 'Vamos construir o seu?' },
    ],
    en: [
      { t: 0, name: 'Meet João Phellipe' },
      { t: 19, name: 'Health: Maintenance and telemedicine' },
      { t: 35, name: 'Business: AI sales agent and Quanto Sobra' },
      { t: 46, name: 'Industry and education' },
      { t: 58, name: 'Public sector and 13 systems' },
      { t: 70, name: 'Credentials and one more thing' },
      { t: 86, name: 'Let’s build yours' },
    ],
  },
  chaptersLabel: { pt: 'Capítulos', en: 'Chapters' },
  transcriptLabel: { pt: 'Transcrição', en: 'Transcript' },
  download: { pt: 'Baixar o vídeo (MP4)', en: 'Download the video (MP4)' },
  back: { pt: 'Voltar ao portfólio', en: 'Back to the portfolio' },
  breadcrumbHome: { pt: 'Início', en: 'Home' },
  breadcrumbVideo: { pt: 'Vídeo', en: 'Video' },
  // link na seção #video das homes
  homeLink: { pt: 'Abrir a página do vídeo, com capítulos', en: 'Open the video page, with chapters' },
};

// ------------------------------------------------------------------- sobre ----
export const ABOUT = [
  {
    pt: 'Sou João Phellipe de Freitas Pinto. Trabalho com TI desde 2012, moro em Mossoró (RN) e divido meu tempo entre a universidade, clientes e produtos próprios. Fiz graduação e mestrado em Ciência da Computação.',
    en: 'I’m João Phellipe de Freitas Pinto. I have worked in IT since 2012, live in Mossoró, Brazil, and split my time between the university, clients and my own products. I hold a B.Sc. and an M.Sc. in Computer Science.',
  },
  {
    pt: 'Hoje faço doutorado em Educação e pesquiso como a inteligência artificial e as tecnologias digitais entram na sala de aula.',
    en: 'I’m now a doctoral student in Education, researching how artificial intelligence and digital technologies enter the classroom.',
  },
];
export const ABOUT_VIDEO = { pt: 'Ver a apresentação em vídeo ({d})', en: 'Watch the video introduction ({d})' };
export const PORTRAIT_ALT = {
  pt: 'João Phellipe, de óculos e blazer preto, sorrindo em retrato de estúdio',
  en: 'João Phellipe, wearing glasses and a black blazer, smiling in a studio portrait',
};

// --------------------------------------------------------------- trabalhos ----
// Cada item de `tanks` é um "tanque" da página: cor do produto + tela real.
//   shots: nome do arquivo em assets/work (sem largura), larguras geradas,
//          proporção (w/h da maior largura) e texto alternativo.
//   ld.role: 'creator' (produto dele) | 'contributor' (cliente / institucional)
// `rows` são os trabalhos em lista, sem tela.
export const WORK = {
  listName: { pt: 'Trabalhos de João Phellipe', en: 'Work by João Phellipe' },
  note: { pt: 'As telas são dos próprios sistemas, com dados de demonstração. No Noitar, os lugares e os eventos são reais.', en: 'The screens come from the products themselves, which are in Portuguese, and show demo data. In Noitar, the venues and events are real.' },
  tanks: [
    {
      id: 'maintenance',
      title: 'Maintenance',
      status: { pt: 'No ar, em piloto num hospital', en: 'Live, being piloted at a hospital' },
      text: {
        pt: 'Manutenção para hospitais e clínicas: equipamentos médicos e odontológicos, climatização e infraestrutura. Cada aparelho tem uma etiqueta com QR code: quem percebe o defeito aponta a câmera e abre o chamado, sem login e sem instalar nada. O gestor acompanha prazos, preventivas e calibrações no painel.',
        en: 'Maintenance for hospitals and clinics: medical and dental equipment, air conditioning and building systems. Every device carries a QR-code label: whoever notices a fault points a phone at it and opens a ticket, with no login and nothing to install. Managers follow deadlines, preventive maintenance and calibrations on a dashboard.',
      },
      tech: 'React (PWA), Node.js, PostgreSQL, Docker',
      casePage: 'maintenance',
      links: [{ href: 'https://maintenance.app.br/ajuda/index.html', pt: 'Central de ajuda do produto', en: 'Product help center', hreflang: 'pt-BR' }],
      shots: [{ name: 'maintenance-dashboard', widths: [900, 1440], w: 1440, h: 900, alt: { pt: 'Painel do gestor no Maintenance, com os chamados separados por prazo em faixas vermelha, laranja, amarela e verde', en: 'The Maintenance manager dashboard, with tickets sorted by deadline into red, orange, yellow and green bands' } }],
      ld: { role: 'creator', url: 'https://maintenance.app.br/' },
    },
    {
      id: 'maintenance-campo',
      part: true,
      steps: [
        { shot: { name: 'maintenance-chamado', widths: [480, 780], w: 780, h: 1688, alt: { pt: 'Tela de abertura de chamado de uma incubadora neonatal, com botões para o tipo de defeito', en: 'Ticket screen for a neonatal incubator, with buttons for the type of fault' } }, text: { pt: 'Quem vê o defeito abre o chamado pelo QR code.', en: 'Whoever sees the fault opens a ticket from the QR code.' } },
        { shot: { name: 'maintenance-fila', widths: [480, 780], w: 780, h: 1688, alt: { pt: 'Fila do técnico, com os chamados fora do prazo no topo, sobre fundo vermelho', en: 'The technician’s queue, with overdue tickets at the top on a red background' } }, text: { pt: 'Na fila do técnico, o que venceu aparece no topo.', en: 'In the technician’s queue, overdue tickets come first.' } },
        { shot: { name: 'maintenance-salvo', widths: [480, 780], w: 780, h: 992, alt: { pt: 'Aviso “Salvo no aparelho”: o serviço será enviado quando a conexão voltar', en: '“Saved on this device” notice: the work order will be sent when the connection returns' } }, text: { pt: 'Sem internet, o serviço fica salvo no aparelho e é enviado depois.', en: 'With no connection, the work order is saved on the phone and sent later.' } },
      ],
    },
    {
      id: 'maintenance-tv',
      part: true,
      cover: true,
      caption: { pt: 'Na TV da oficina, os chamados vencidos aparecem em vermelho.', en: 'On the workshop TV, overdue tickets show in red.' },
      shots: [{ name: 'maintenance-tv', widths: [800, 1440], w: 1440, h: 810, alt: { pt: 'Painel de TV do Maintenance com faixas grandes: SLA estourado, urgente, normal e em andamento', en: 'The Maintenance TV board with large bands for overdue, urgent, normal and in-progress tickets' } }],
    },
    {
      id: 'quanto-sobra',
      title: 'Quanto Sobra',
      status: { pt: 'No Google Play', en: 'On Google Play' },
      text: {
        pt: 'App de finanças pessoais que mostra quanto sobra no mês e quanto dá para gastar por dia. Lê o QR code da nota fiscal e, depois do primeiro acesso, funciona sem internet. O projeto tem 7.593 testes automatizados.',
        en: 'A personal finance app that shows how much is left this month and how much you can spend per day. It reads the QR code on Brazilian receipts and, after the first sign-in, works offline. The project has 7,593 automated tests.',
      },
      tech: 'React Native, Expo, SQLite, Supabase',
      casePage: 'quanto-sobra',
      links: [
        { href: 'https://play.google.com/store/apps/details?id=com.quantosobra', pt: 'Google Play', en: 'Google Play' },
        { href: 'https://quantosobra.app.br/', pt: 'quantosobra.app.br', en: 'quantosobra.app.br', hreflang: 'pt-BR' },
      ],
      shots: [{ name: 'quanto-sobra-inicio', widths: [480, 780], w: 780, h: 1695, alt: { pt: 'Início do Quanto Sobra: sobram R$ 1.525,30 em dezembro, ou R$ 95,33 por dia', en: 'Quanto Sobra home screen: R$ 1,525.30 left in December, or R$ 95.33 per day' } }],
      ld: { role: 'creator', url: 'https://quantosobra.app.br/', sameAs: 'https://play.google.com/store/apps/details?id=com.quantosobra' },
    },
    {
      id: 'quanto-sobra-simulador',
      part: true,
      caption: { pt: '“Posso comprar isso?” O simulador responde com a sobra do mês, à vista ou em parcelas.', en: '“Can I buy this?” See what paying in full or in installments does to this month’s budget.' },
      shots: [{ name: 'quanto-sobra-simulador', widths: [480, 780], w: 780, h: 1387, alt: { pt: 'Simulador do Quanto Sobra: uma compra de R$ 240 em 3 vezes aperta o mês', en: 'Quanto Sobra simulator: a R$ 240 purchase in three installments makes the month tight' } }],
    },
    {
      id: 'insta-ofertas',
      title: 'Insta Ofertas',
      status: { pt: 'Aberto a todos, sem cadastro', en: 'Open to everyone, no sign-up' },
      text: {
        pt: 'O mercado cola a lista de preços e recebe cartazes para a impressora A4, encartes para as redes e vídeos. A prévia e o arquivo final saem do mesmo motor de desenho, então a loja imprime o que viu na tela. Há também uma versão ligada ao ERP de uma distribuidora.',
        en: 'A grocery store pastes its price list and gets posters for an A4 printer, flyers for social media and videos. The preview and the final file come from the same rendering engine, so the store prints what it saw on screen. There is also a version connected to a distributor’s ERP.',
      },
      tech: 'React, Node.js, SVG, FFmpeg',
      links: [{ href: 'https://insta-ofertas.onrender.com/', pt: 'Testar o Insta Ofertas', en: 'Try Insta Ofertas', hreflang: 'pt-BR' }],
      shots: [{ name: 'insta-ofertas-encarte', widths: [800, 1200, 1920], w: 1920, h: 1200, alt: { pt: 'Insta Ofertas: a lista de preços à esquerda e o encarte pronto à direita', en: 'Insta Ofertas: the price list on the left and the finished flyer on the right' } }],
      ld: { role: 'creator', url: 'https://insta-ofertas.onrender.com/' },
    },
    {
      id: 'autopark',
      title: 'Autopark',
      status: { pt: 'Software pronto, em fase de hardware', en: 'Software complete, now in the hardware phase' },
      text: {
        pt: 'Estacionamento sem caixa: o motorista entra, paga e sai com ticket de QR code, código no app, NFC ou leitura da placa. Se o servidor não responder em 1,5 segundo, o controlador da pista aplica as mesmas regras localmente. A placa acima é de uma demonstração feita sem internet.',
        en: 'Parking without a cashier: drivers enter, pay and leave with a QR-code ticket, a code in the app, NFC or license-plate reading. If the server does not answer within 1.5 seconds, the lane controller applies the same rules locally. The sign above comes from a demo run with no internet connection.',
      },
      tech: 'NestJS, Next.js, Expo, PostgreSQL',
      shots: [{ name: 'autopark-saida', widths: [800, 1440], w: 1440, h: 810, alt: { pt: 'Tela da pista de saída, no estilo de placa de trânsito: “Pagamento confirmado. Pode avançar. Boa viagem!”', en: 'Exit lane screen styled as a green road sign, in Portuguese: “Payment confirmed. Go ahead. Have a good trip!”' } }],
      ld: { role: 'creator' },
    },
    {
      id: 'mobilidade',
      title: 'Mobilidade Frota',
      status: { pt: 'Em demonstração', en: 'At the demo stage' },
      text: {
        pt: 'Frota para empresas e órgãos públicos, com central web e apps de passageiro e motorista. O sistema impede que o mesmo carro seja reservado para duas viagens ao mesmo tempo.',
        en: 'Fleet management for companies and public bodies, with a web dispatch dashboard and apps for passengers and drivers. It prevents the same car from being booked for two trips at once.',
      },
      tech: 'NestJS, PostgreSQL, Redis, Expo',
      shots: [{ name: 'mobilidade-chamada', widths: [480, 780], w: 780, h: 1696, alt: { pt: 'App do motorista com uma nova chamada: mapa, rota de 7,1 km e contagem para aceitar', en: 'Driver app with an incoming request: map, 7.1 km route and a countdown to accept' } }],
      ld: { role: 'creator' },
    },
    {
      id: 'noitar',
      title: 'Noitar',
      status: { pt: 'Ainda não lançado', en: 'Not launched yet' },
      text: {
        pt: 'Guia da noite de Mossoró e região em que tudo depende da hora. Arraste o relógio das 18h às 6h e mudam o mapa, a lista e as sugestões. Lugar sem horário conhecido aparece assim, “sem horário”, em vez de fechado.',
        en: 'A nightlife guide to the Mossoró region where everything depends on the time. Drag the clock from 6 p.m. to 6 a.m. and the map, the list and the suggestions change. Places with unknown hours are labeled that way instead of being shown as closed.',
      },
      tech: 'Next.js, WebGL2, Expo, NestJS, PostgreSQL',
      shots: [{ name: 'noitar-mapa', widths: [800, 1280], w: 1280, h: 800, alt: { pt: 'Noitar às 22h: mapa de Mossoró com os lugares acesos por bairro e a régua de horas da noite embaixo', en: 'Noitar at 10 p.m.: a map of Mossoró with venues lit up by neighborhood and a timeline from 6 p.m. to 6 a.m. below' } }],
      ld: { role: 'creator' },
    },
    {
      id: 'nautra-rh',
      title: 'Nautra RH',
      status: { pt: 'MVP, em piloto local', en: 'MVP, in a local pilot' },
      text: {
        pt: 'Recrutamento, escalas e departamento pessoal para óleo e gás. Quando um currículo traz uma instrução escondida para enganar a IA, o sistema isola a linha, mostra a evidência e deixa a decisão com o RH.',
        en: 'Recruiting, shift schedules and personnel for oil and gas. When a résumé hides an instruction meant to trick the AI, the system isolates that line, shows the evidence and leaves the decision to HR.',
      },
      tech: 'NestJS, Next.js, PostgreSQL, Qwen3 local',
      shots: [{ name: 'nautra-integridade', widths: [560], w: 560, h: 800, alt: { pt: 'Alerta do Nautra RH: possível manipulação da IA, com a linha do currículo que pedia para ignorar as instruções', en: 'Nautra RH alert, in Portuguese: possible AI manipulation, quoting the résumé line that asked to ignore the instructions' } }],
      ld: { role: 'creator' },
    },
  ],
  // tanque de texto, no fim da colcha
  others: {
    title: { pt: 'Outros projetos', en: 'Other projects' },
    items: [
      { id: 'razao', title: 'Razão', text: { pt: 'ERP financeiro para pequenas e médias empresas, com isolamento por Row-Level Security e leitura do extrato de dez bancos.', en: 'A financial ERP for small and mid-sized companies, with Row-Level Security isolation and statement import for ten banks.' }, ld: { role: 'creator' } },
      { id: 'prontvet', title: 'ProntVet', text: { pt: 'Prontuário eletrônico veterinário, com exames, faixas de referência e portal do tutor.', en: 'A veterinary health record, with lab results, reference ranges and a pet-owner portal.' }, ld: { role: 'creator' } },
      { id: 'extrajobs', title: 'Extrajobs', text: { pt: 'Marketplace de serviços com propostas, avaliações nos dois sentidos e chat em tempo real.', en: 'A services marketplace with proposals, two-way reviews and real-time chat.' }, ld: { role: 'creator' } },
    ],
  },
  // seção própria. `strip` é uma sequência de telas com legenda, lado a lado.
  games: {
    note: {
      pt: 'Três projetos pessoais, do C puro ao Unity. As telas do Poker Saloon e do River Assault saíram dos jogos rodando.',
      en: 'Three personal projects, from plain C to Unity. The Poker Saloon and River Assault screens were captured from the running games.',
    },
    tanks: [
      {
        id: 'wing-5',
        title: 'WING-5',
        status: { pt: 'Campanha jogável no Windows, ainda não lançada', en: 'Playable campaign on Windows, not released yet' },
        text: {
          pt: 'Jogo de ação em dez missões: seis voos, três incursões a pé e a luta final no comando de um robô gigante. São cinco pilotos, cada um com o próprio epílogo. A cadência de tiro é a mesma a 30, 60, 120 ou 144 quadros por segundo, e testes automatizados conferem isso.',
          en: 'An action game in ten missions: six flights, three on foot and a final battle at the controls of a giant robot. There are five pilots, each with an epilogue of their own. The rate of fire is the same at 30, 60, 120 or 144 frames per second, and automated tests check it.',
        },
        tech: 'Unity 6, C#',
        credit: { pt: 'Imagem: arte da abertura do jogo, gerada com IA.', en: 'Image: the game’s opening art, generated with AI.' },
        shots: [{ name: 'wing5-abertura', widths: [800, 1200, 1672], w: 1672, h: 941, alt: { pt: 'Arte de abertura do WING-5: um caça azul e dourado voa sobre a mata, com rios, cachoeiras e o sol entre as nuvens', en: 'WING-5 opening art: a blue and gold fighter jet flies over a rainforest with rivers, waterfalls and the sun behind the clouds' } }],
        ld: { role: 'creator', type: 'VideoGame', platform: 'Windows' },
      },
      {
        id: 'poquer',
        title: 'Poker Saloon',
        status: { pt: 'Roda no navegador, até sem internet', en: 'Runs in the browser, even offline' },
        text: {
          pt: 'Texas Hold’em em 3D contra cinco rivais, com campanha, duelos e oito baralhos. No all-in, a chance de vitória é calculada só com as cartas abertas, sem revelar o que ainda está no baralho. As ilustrações foram geradas por IA e as vozes são sintéticas.',
          en: 'Texas Hold’em in 3D against five rivals, with a campaign, duels and eight decks. On an all-in, the odds are computed from the face-up cards only, so nothing left in the deck is given away. The illustrations were AI-generated and the voices are synthetic.',
        },
        tech: 'JavaScript, Three.js, Web Audio',
        shots: [{ name: 'poquer-mesa', widths: [1000, 1600], w: 1600, h: 900, alt: { pt: 'Mesa do Poker Saloon: cinco rivais em 3D num bar de velho oeste, as cinco cartas abertas e um par de dez na mão', en: 'The Poker Saloon table: five 3D rivals in a Wild West bar, all five community cards face up and a pair of tens in hand' } }],
        play: { href: '/jogos/poker-saloon/', pt: 'Jogar agora', en: 'Play now (in Portuguese)' },
        ld: { role: 'creator', type: 'VideoGame', platform: 'Web', url: 'https://phellipe.eti.br/jogos/poker-saloon/' },
      },
      {
        id: 'poquer-filme',
        part: true,
        cover: true,
        caption: { pt: 'A história também pode ser assistida: um filme interativo em dez capítulos, com dois finais.', en: 'You can also watch the story: an interactive film in ten chapters, with two endings.' },
        shots: [{ name: 'poquer-trem', widths: [800, 1440], w: 1440, h: 810, alt: { pt: 'Cena do filme: uma locomotiva a vapor parada à noite na estação Pedra Seca', en: 'A scene from the film: a steam locomotive stopped at night at Pedra Seca station' } }],
      },
      {
        id: 'river-assault',
        title: 'River Assault',
        status: { pt: 'Para Windows e Linux', en: 'For Windows and Linux' },
        text: {
          pt: 'Jogo de nave inspirado no River Raid, com o rio desenhado por código e cinco biomas. Não há nenhum arquivo de áudio: o próprio programa sintetiza a música e os efeitos.',
          en: 'A vertical shooter inspired by River Raid, with a river drawn by code and five biomes. There are no audio files: the program itself synthesizes the music and the effects.',
        },
        tech: 'C99, SDL2',
        strip: [
          { shot: { name: 'river-amazonia', widths: [400, 800], w: 800, h: 780, alt: { pt: 'River Assault: avião atira num rio azul entre margens verdes', en: 'River Assault: a plane fires over a blue river between green banks' } }, label: { pt: 'Amazônia', en: 'Amazon' } },
          { shot: { name: 'river-deserto', widths: [400, 800], w: 800, h: 780, alt: { pt: 'River Assault: um barco e um helicóptero num rio entre dunas', en: 'River Assault: a boat and a helicopter on a river between dunes' } }, label: { pt: 'Deserto', en: 'Desert' } },
          { shot: { name: 'river-artico', widths: [400, 800], w: 800, h: 780, alt: { pt: 'River Assault: rio azul-escuro entre margens de neve', en: 'River Assault: a dark blue river between snowy banks' } }, label: { pt: 'Ártico', en: 'Arctic' } },
          { shot: { name: 'river-vulcao', widths: [400, 800], w: 800, h: 780, alt: { pt: 'River Assault: explosão sobre um rio vermelho entre pedras escuras', en: 'River Assault: an explosion over a red river between dark rocks' } }, label: { pt: 'Vulcão', en: 'Volcano' } },
          { shot: { name: 'river-pantano', widths: [400, 800], w: 800, h: 780, alt: { pt: 'River Assault: explosão sobre um rio verde-escuro no pântano', en: 'River Assault: an explosion over a dark green river in the swamp' } }, label: { pt: 'Pântano', en: 'Swamp' } },
        ],
        ld: { role: 'creator', type: 'VideoGame', platform: ['Windows', 'Linux'] },
      },
    ],
  },
  clients: {
    note: {
      pt: 'Por confidencialidade, apresento estes trabalhos por setor, sem citar marcas nem mostrar telas.',
      en: 'These systems are confidential, so I describe them by industry, with no brand names or screenshots.',
    },
    items: [
      {
        id: 'telemedicina',
        title: { pt: 'Plataforma de telemedicina', en: 'Telehealth platform' },
        text: {
          pt: 'Na modernização de uma plataforma existente, implementei a assinatura digital ICP-Brasil de receitas e atestados, com certificado em arquivo, em token e em nuvem, e reescrevi em Rust o aplicativo de assinatura, que era em Electron. A videoconsulta usa servidores próprios de Jitsi e TURN.',
          en: 'While modernizing an existing platform, I implemented ICP-Brasil digital signatures (Brazil’s national public-key infrastructure) for prescriptions and medical certificates, with file, token and cloud certificates, and rewrote the signing app from Electron to Rust. Video visits run on self-hosted Jitsi and TURN servers.',
        },
        tech: 'React, Node.js, PostgreSQL, Rust, WebRTC',
        ld: { role: 'contributor' },
      },
      {
        id: 'agente-ia',
        title: { pt: 'Agente de IA para vendas no WhatsApp', en: 'AI sales agent on WhatsApp' },
        text: {
          pt: 'Reconstruí em código um SaaS que rodava em ferramentas no-code. A IA atende e qualifica o contato no WhatsApp e transfere a conversa ao vendedor. Vendedor e gerente têm painel, e o custo de IA é controlado por vendedor. Está em produção.',
          en: 'I replaced a SaaS built on no-code tools with one written in code. The AI answers and qualifies leads on WhatsApp, then hands the conversation to a salesperson. Salespeople and managers have dashboards, and AI cost is tracked per salesperson. It is in production.',
        },
        tech: 'NestJS, Next.js, PostgreSQL, OpenAI',
        ld: { role: 'contributor', sentences: 2 },
      },
      {
        id: 'juridico',
        title: { pt: 'Gestão para escritórios de advocacia', en: 'Law firm management' },
        text: {
          pt: 'Processos, audiências, demandas e clientes num sistema hoje em uso. A calculadora de prazos distingue CPC e CPP, conta em dobro para a Fazenda Pública e desconta feriados nacionais e recesso forense.',
          en: 'Cases, hearings, tasks and clients in a system now in use. The deadline calculator applies separate rules for civil and criminal procedure, doubles deadlines for public-sector parties and skips national holidays and the court recess.',
        },
        tech: 'React, tRPC, Drizzle, PostgreSQL',
        ld: { role: 'contributor' },
      },
      {
        id: 'factoring',
        title: { pt: 'Plataforma de factoring', en: 'Factoring platform' },
        text: {
          pt: 'SaaS multiempresa para compra de recebíveis: deságio título a título, juros de mora, análise e limite de crédito dos cedentes e régua de cobrança.',
          en: 'A multi-company SaaS for buying receivables: discount per receivable, late-payment interest, seller onboarding with credit limits and a dunning workflow.',
        },
        tech: 'NestJS, Next.js, Prisma, PostgreSQL',
        ld: { role: 'contributor' },
      },
      {
        id: 'industria',
        title: { pt: 'Pedidos B2B para indústria de alimentos', en: 'B2B orders for a food manufacturer' },
        text: {
          pt: 'Site em três idiomas, portal de pedidos, painel comercial e geração de catálogos em PDF, tudo sobre uma API central.',
          en: 'A website in three languages, an ordering portal, a sales dashboard and PDF catalogs, all on one central API.',
        },
        tech: 'Next.js, Astro, Hono, Redis',
        ld: { role: 'contributor' },
      },
      {
        id: 'educacional',
        title: { pt: 'Plataforma educacional', en: 'Education platform' },
        text: {
          pt: 'Gestão escolar, trilhas de aprendizagem e comunicação com as famílias, na web e no celular, com 16 perfis de usuário e consentimento LGPD por finalidade.',
          en: 'School management, learning tracks and messaging with families, on web and mobile, with 16 user roles and purpose-based data-protection consent.',
        },
        tech: 'React, React Native, Fastify, tRPC',
        ld: { role: 'contributor' },
      },
    ],
  },
  ufersa: {
    text: {
      pt: 'Sou Analista de TI concursado da Universidade Federal Rural do Semi-Árido (UFERSA), em Mossoró. De 2020 a 2024, como Superintendente de TIC, respondi pela infraestrutura, pelos sistemas, pela segurança e pelas equipes dos quatro campi.',
      en: 'I hold a permanent civil-service position as an IT Analyst at UFERSA, a federal university based in Mossoró. From 2020 to 2024, as Superintendent of ICT (head of IT), I was responsible for infrastructure, systems, security and staff across its four campuses.',
    },
    docsLink: { pt: 'Ver portarias, relatórios e registros', en: 'See the official appointments and records' },
    items: [
      {
        id: 'rsc',
        title: { pt: 'RSC-PCCTAE', en: 'RSC-PCCTAE' },
        text: {
          pt: 'Sistema em que os técnicos da universidade pedem o Reconhecimento de Saberes e Competências, com regras por edital e análise por comissão. Desenvolvido pela SUTIC, com minha coautoria, e em produção. Também redigi os dois manuais.',
          en: 'The system university staff use to apply for Recognition of Knowledge and Skills, with rules for each application round and committee review. Developed by SUTIC, the university’s IT department, with me as co-author, and in production. I also wrote both manuals.',
        },
        links: [{ href: 'https://rsc.ufersa.edu.br/', pt: 'Portal do RSC-TAE', en: 'RSC-TAE portal', hreflang: 'pt-BR' }],
        ld: { role: 'contributor', copyrightHolder: 'UFERSA' },
      },
      {
        id: 'edudash',
        title: { pt: 'EduDash', en: 'EduDash' },
        text: {
          pt: 'Painel de indicadores para secretarias municipais de educação. Sou um dos três criadores; o programa tem registro no INPI (<span class="nowrap">BR 51 2025 002189-5</span>), com a UFERSA como titular.',
          en: 'An indicators dashboard for municipal education departments. I am one of its three creators; the software is registered with INPI, Brazil’s industrial property office (<span class="nowrap">BR 51 2025 002189-5</span>), with UFERSA as the rights holder.',
        },
        ld: { role: 'creator', copyrightHolder: 'UFERSA' },
      },
      {
        id: 'telegram',
        title: { pt: 'Avisos por Telegram', en: 'Telegram notifications' },
        text: {
          pt: 'Serviço que desenvolvi e que envia os avisos do RSC-PCCTAE desde julho de 2026. Cada aviso é gravado no banco junto com a operação que o gerou, para não se perder se algo falhar no caminho.',
          en: 'A service I built that has delivered RSC-PCCTAE notifications since July 2026. Each message is stored in the database together with the operation that triggered it, so it is not lost if something fails along the way.',
        },
        ld: { role: 'creator', copyrightHolder: 'UFERSA' },
      },
    ],
  },
};

// ---------------------------------------------------------------- serviços ----
export const SERVICES = {
  items: [
    {
      title: { pt: 'Um sistema do zero', en: 'A system from scratch' },
      text: {
        pt: 'Do levantamento ao sistema no ar, com web, celular e painel de gestão. Fiz assim o <a href="#maintenance">Maintenance</a> e a <a href="#factoring">plataforma de factoring</a>.',
        en: 'From requirements to production, with web, mobile and a management dashboard. That is how I built <a href="#maintenance">Maintenance</a> and the <a href="#factoring">factoring platform</a>.',
      },
    },
    {
      title: { pt: 'Conserto e modernização', en: 'Repair and modernization' },
      text: {
        pt: 'Assumo sistema que já existe: Java legado, ferramenta no-code que chegou ao limite ou aplicativo de desktop. Foi o caso da <a href="#telemedicina">telemedicina</a> e do <a href="#agente-ia">agente de vendas</a>.',
        en: 'I take over systems that already exist: legacy Java, a no-code tool that has hit its limit or a desktop app. That was the case with the <a href="#telemedicina">telehealth platform</a> and the <a href="#agente-ia">sales agent</a>.',
      },
    },
    {
      title: { pt: 'Atendimento com IA no WhatsApp', en: 'AI customer service on WhatsApp' },
      text: {
        pt: 'A IA responde, qualifica e passa a conversa para uma pessoa. Tudo fica registrado, e o gestor acompanha quanto a IA custa por vendedor.',
        en: 'The AI answers, qualifies and hands the conversation to a person. Everything stays on record, and managers can see what the AI costs per salesperson.',
      },
    },
    {
      title: { pt: 'App que funciona sem internet', en: 'Apps that work offline' },
      text: {
        pt: 'Os dados ficam no aparelho e são enviados quando a conexão volta, como no <a href="#maintenance">Maintenance</a>. No <a href="#quanto-sobra">Quanto Sobra</a>, a sincronização é opcional.',
        en: 'Data stays on the device and is sent when the connection returns, as in <a href="#maintenance">Maintenance</a>. In <a href="#quanto-sobra">Quanto Sobra</a>, sync is optional.',
      },
    },
    {
      title: { pt: 'Assinatura digital e LGPD', en: 'Digital signatures and data protection' },
      text: {
        pt: 'Documento assinado com certificado ICP-Brasil, consentimento registrado, trilha de auditoria e dado sensível criptografado.',
        en: 'Documents signed with ICP-Brasil certificates, recorded consent, audit trails and encrypted sensitive data, in line with LGPD, Brazil’s data protection law.',
      },
    },
  ],
};

// -------------------------------------------------------------- trajetória ----
export const PATH = {
  expLabel: { pt: 'Experiência', en: 'Experience' },
  eduLabel: { pt: 'Formação', en: 'Education' },
  timeline: [
    {
      period: { pt: '2019 — hoje', en: '2019 — present' },
      role: { pt: 'Engenheiro de software · produtos próprios e projetos para clientes', en: 'Software engineer · own products and client projects' },
      text: {
        pt: 'Crio e opero produtos próprios, como o Maintenance, no ar com um hospital-piloto, e o Quanto Sobra, publicado no Google Play, e desenvolvo sistemas para clientes de saúde, finanças, direito, vendas, educação e indústria.',
        en: 'I build and run my own products, such as Maintenance, live with a pilot hospital, and Quanto Sobra, published on Google Play, and develop systems for clients in healthcare, finance, law, sales, education and manufacturing.',
      },
    },
    {
      period: { pt: '2020 — 2024', en: '2020 — 2024' },
      role: { pt: 'Superintendente de Tecnologia da Informação e Comunicação · UFERSA', en: 'Superintendent of Information and Communication Technology (<span lang="pt-BR">Superintendente de TIC</span>) · UFERSA' },
      text: {
        pt: 'Função de direção <span class="nowrap">(CD-04)</span> à frente da TI da universidade e de seus quatro campi. Em novembro de 2023, fui designado autoridade máxima de TIC (IN SGD/ME nº 94/2022). Fui membro dos comitês de Governança Digital e de Segurança da Informação e gerente do Plano de Transformação Digital pactuado com a Secretaria de Governo Digital.',
        en: 'Executive position <span class="nowrap">(CD-04)</span> heading IT for the university and its four campuses. In November 2023, I was designated the university’s highest ICT authority under federal rule IN SGD/ME No. 94/2022. I was a member of the Digital Governance and Information Security committees and managed the Digital Transformation Plan agreed with Brazil’s federal Digital Government Secretariat.',
      },
    },
    {
      period: { pt: '2012 — hoje', en: '2012 — present' },
      role: { pt: 'Analista de Tecnologia da Informação · UFERSA (SUTIC)', en: 'Information Technology Analyst · UFERSA (SUTIC)' },
      text: {
        pt: 'Na Divisão de Sistemas Computacionais, mantenho e evoluo com a equipe os sistemas integrados de gestão da universidade, como o SIGAA e o SIPAC (Java legado). De 2015 a 2016, fiquei à disposição da Pró-Reitoria de Graduação para implantar os módulos do SIGAA na UFERSA. Desenvolvi o serviço de notificações via Telegram e atuei no Sistema RSC-PCCTAE.',
        en: 'In the Computer Systems Division, I maintain and extend the university’s integrated management systems, such as SIGAA and SIPAC (legacy Java), together with the team. From 2015 to 2016, I was assigned to the Office of Undergraduate Studies to roll out the SIGAA modules at UFERSA. I built the Telegram notification service and worked on the RSC-PCCTAE system.',
      },
    },
    {
      period: { pt: '2013 e 2017', en: '2013 and 2017' },
      role: { pt: 'Docência', en: 'Teaching' },
      text: {
        pt: 'Em 2013, ministrei cinco disciplinas (280 horas-aula) num curso de Sistemas de Informação em Mossoró. Em 2017, fui professor mediador no curso técnico de TI do IMD/UFRN.',
        en: 'In 2013, I taught five courses (280 class hours) in an Information Systems program in Mossoró. In 2017, I was a course facilitator (<span lang="pt-BR">professor mediador</span>) in IMD/UFRN’s technical IT program.',
      },
    },
  ],
  education: [
    { degree: { pt: 'Doutorado em Educação (em andamento)', en: 'Doctorate in Education (in progress)' }, meta: { pt: 'Pesquisa: inteligência artificial e tecnologias digitais na educação', en: 'Research: artificial intelligence and digital technologies in education' } },
    { degree: { pt: 'Especialização em Compliance e Gestão de Riscos', en: 'Postgraduate specialization in Compliance and Risk Management' }, meta: { pt: 'Faculdade i9 Educação · 2026 · 384 h', en: 'Faculdade i9 Educação · 2026 · 384 h' } },
    { degree: { pt: 'Especialização em Propriedade Intelectual e Inovação', en: 'Postgraduate specialization in Intellectual Property and Innovation' }, meta: { pt: 'Faculdade i9 Educação · 2026 · 384 h', en: 'Faculdade i9 Educação · 2026 · 384 h' } },
    { degree: { pt: 'Mestrado em Ciência da Computação', en: 'M.Sc. in Computer Science' }, meta: { pt: 'PPGCC UERN/UFERSA · 2013', en: 'PPGCC UERN/UFERSA · 2013' } },
    { degree: { pt: 'Bacharelado em Ciência da Computação', en: 'B.Sc. in Computer Science' }, meta: { pt: 'UFERSA · 2010', en: 'UFERSA · 2010' } },
    { degree: { pt: 'Credencial em nível de instrutor nos três cursos do CCNAv7', en: 'Instructor-level credential in the three CCNAv7 courses' }, meta: { pt: 'Cisco Networking Academy · 2020', en: 'Cisco Networking Academy · 2020' } },
    { degree: { pt: 'Bootcamp Full-Stack', en: 'Full-Stack Bootcamp' }, meta: { pt: 'Rocketseat · 2019', en: 'Rocketseat · 2019' } },
  ],
};

// ------------------------------------------------------------ páginas de caso ----
// Uma página por projeto. `blocks`: { h, p: [...], shots?: [...] , wide? }.
// Fatos conferidos no código de cada projeto em 28/12/2026.
export const CASES = {
  maintenance: {
    path: { pt: '/projetos/maintenance/', en: '/en/work/maintenance/' },
    color: 'maintenance',
    title: { pt: 'Maintenance: manutenção hospitalar por QR code e offline', en: 'Maintenance: offline-first hospital equipment work orders' },
    description: {
      pt: 'Como criei o SaaS em que a equipe do hospital abre chamado pelo QR code do equipamento e o técnico registra o serviço mesmo sem internet.',
      en: 'How I built a SaaS where hospital staff report faults by scanning a QR code and technicians complete work orders even with no connection.',
    },
    h1: { pt: 'Chamado pelo QR code, serviço registrado sem internet', en: 'Tickets from a QR code, work orders without a connection' },
    lede: {
      pt: 'O Maintenance organiza a manutenção de hospitais e clínicas. Eu desenhei, programei e opero o produto, que está no ar com um hospital-piloto.',
      en: 'Maintenance organizes upkeep for hospitals and clinics. I designed, coded and run the product, which is live with a pilot hospital.',
    },
    hero: 'maintenance-dashboard',
    blocks: [
      {
        h: { pt: 'Quem vê o defeito não precisa de senha', en: 'Reporting a fault without signing in' },
        p: [
          { pt: 'Cada aparelho tem uma etiqueta com QR code. A pessoa aponta a câmera, confere o equipamento, descreve o defeito e recebe um protocolo com o prazo. Não há cadastro nem aplicativo para instalar.', en: 'Every device has a QR-code label. The person points a phone at it, checks the device, describes the fault and gets a reference number with a deadline. There is no sign-up and no app to install.' },
          { pt: 'O chamado urgente tem prazo de 2 horas; o normal, de 24. Na fila do técnico, o que já passou do prazo aparece no topo.', en: 'Urgent tickets are due in 2 hours and normal ones in 24. In the technician’s queue, overdue tickets come first.' },
        ],
        shots: ['maintenance-chamado', 'maintenance-fila'],
      },
      {
        h: { pt: 'Registrar o serviço onde não há sinal', en: 'Recording the work where there is no signal' },
        p: [
          { pt: 'Casa de máquinas e sala blindada costumam não ter sinal. O técnico precisa registrar o serviço ali, e nada pode se perder nem ser gravado duas vezes.', en: 'Plant rooms and shielded rooms often have no signal. Technicians need to record the work right there, and nothing can be lost or saved twice.' },
          { pt: 'Cada ação entra numa fila gravada no aparelho, com um identificador criado ali mesmo, e as ações de cada chamado saem na ordem em que foram feitas. Se o envio falha, o app espera de 30 segundos a 10 minutos e tenta de novo. O servidor reconhece o identificador e ignora a repetição. Se a sessão expira, a fila para sem descartar nada.', en: 'Each action joins a queue stored on the phone, with an ID created on the spot, and the actions on each ticket are sent in the order they were done. If sending fails, the app waits between 30 seconds and 10 minutes and tries again. The server recognizes the ID and ignores repeats. If the session expires, the queue pauses and discards nothing.' },
          { pt: 'O sistema também guarda a hora em que o técnico tocou no botão. Um serviço feito dentro do prazo não aparece como atrasado só porque a internet demorou a voltar.', en: 'The system also keeps the time the technician tapped the button, so a job finished on time does not show up as late just because the connection took a while to return.' },
        ],
        shots: ['maintenance-offline', 'maintenance-salvo'],
      },
      {
        h: { pt: 'O gestor vê primeiro o que está atrasado', en: 'Overdue work comes first' },
        p: [
          { pt: 'O painel separa os chamados em faixas de cor por prazo e mostra tempo médio de reparo, calibrações vencidas e resolução por setor. A mesma leitura vai para uma TV na parede da oficina. Os números destas telas são de demonstração.', en: 'The dashboard sorts tickets into color bands by deadline and shows mean time to repair, expired calibrations and resolution by department. The same view goes on a TV on the workshop wall. The numbers on these screens are demo data.' },
        ],
        shots: ['maintenance-tv'],
        wide: true,
      },
      {
        h: { pt: 'Um hospital não enxerga o outro', en: 'Each hospital sees only its own data' },
        p: [
          { pt: 'Uma mesma instalação pode atender vários hospitais. A separação fica no próprio banco: seis gatilhos recusam ou corrigem qualquer vínculo entre dados de clientes diferentes, mesmo que o código da aplicação erre. O repositório tem 414 casos de teste no servidor.', en: 'One installation can serve several hospitals. PostgreSQL itself enforces the separation: six triggers reject or correct any link between different customers’ data, even if the application code gets it wrong. The repository has 414 server-side test cases.' },
        ],
      },
    ],
    tech: 'React (PWA), IndexedDB, Node.js, Express, PostgreSQL, Docker',
    links: [{ href: 'https://maintenance.app.br/ajuda/index.html', pt: 'Central de ajuda do Maintenance', en: 'Maintenance help center', hreflang: 'pt-BR' }],
    app: { name: 'Maintenance', category: 'BusinessApplication', os: 'Web', url: 'https://maintenance.app.br/' },
  },
  'quanto-sobra': {
    path: { pt: '/projetos/quanto-sobra/', en: '/en/work/quanto-sobra/' },
    color: 'quanto-sobra',
    title: { pt: 'Quanto Sobra: app de finanças offline em React Native', en: 'Quanto Sobra: an offline-first React Native finance app' },
    description: {
      pt: 'Como construí o Quanto Sobra, app Android que mostra quanto sobra no mês: dados no celular, sincronização opcional e 7.593 testes automatizados.',
      en: 'How I built Quanto Sobra, an Android app that shows how much is left this month: on-device data, optional sync and 7,593 automated tests.',
    },
    h1: { pt: 'Quanto sobra até o fim do mês?', en: 'How much is left until the end of the month?' },
    lede: {
      pt: 'O Quanto Sobra responde a essa pergunta assim que abre. É um produto meu, publicado no Google Play para Android.',
      en: 'Quanto Sobra answers that question as soon as it opens. It is my own product, published on Google Play for Android, in Portuguese.',
    },
    hero: 'quanto-sobra-inicio',
    blocks: [
      {
        h: { pt: 'Primeiro a resposta, depois o extrato', en: 'The answer first, the statement later' },
        p: [
          { pt: 'A tela inicial mostra a sobra do mês e quanto dá para gastar por dia. Abaixo vêm as contas a pagar e as categorias. Para lançar uma compra, basta ler o QR code da nota fiscal.', en: 'The home screen shows what is left this month and how much you can spend per day. Bills and categories come below. To log a purchase, you scan the QR code on the receipt.' },
          { pt: 'O simulador responde a “Posso comprar isso?” com a conta do mês, à vista ou em parcelas, e avisa quando a compra aperta.', en: 'The simulator answers “Can I buy this?” using the month’s numbers, in full or in installments, and warns you when the purchase makes things tight.' },
        ],
        shots: ['quanto-sobra-simulador', 'quanto-sobra-relatorios'],
      },
      {
        h: { pt: 'Sincronizar sem apagar o que você acabou de digitar', en: 'Syncing without erasing what you just typed' },
        p: [
          { pt: 'Os dados ficam no celular, em SQLite. O backup e a sincronização são opcionais. Quem edita sem internet não pode perder a edição quando o servidor responde com uma versão mais antiga.', en: 'Data lives on the phone, in SQLite. Backup and sync are optional. People who edit offline must not lose the edit when the server answers with an older version.' },
          { pt: 'Por isso, ao receber dados, o app lê a fila de envios pendentes na mesma transação em que grava a página recebida. O que ainda não subiu não é sobrescrito.', en: 'So when data arrives, the app reads the queue of pending uploads in the same transaction that writes the incoming page. Anything not yet uploaded is not overwritten.' },
          { pt: 'Há uma armadilha no envio: com a sessão vencida, o banco responde “sucesso” sem ter gravado nenhuma linha. O app confere a sessão de novo antes de tirar o item da fila.', en: 'Uploads have a trap: with an expired session, the database reports success without writing a single row. The app checks the session again before removing the item from the queue.' },
        ],
      },
      {
        h: { pt: 'Como eu confiro as contas', en: 'How I check the math' },
        p: [
          { pt: 'A lógica financeira fica separada da interface e é testada sozinha. Na última rodada completa, passaram 7.593 testes, 972 deles da lógica de negócio.', en: 'The financial logic is kept apart from the interface and tested on its own. In the last full run, 7,593 tests passed, 972 of them covering the business logic.' },
        ],
      },
    ],
    tech: 'React Native, Expo, SQLite, Drizzle, Supabase, NestJS',
    links: [
      { href: 'https://play.google.com/store/apps/details?id=com.quantosobra', pt: 'Baixar no Google Play', en: 'Get it on Google Play' },
      { href: 'https://quantosobra.app.br/', pt: 'quantosobra.app.br', en: 'quantosobra.app.br', hreflang: 'pt-BR' },
    ],
    app: { name: 'Quanto Sobra', category: 'FinanceApplication', os: 'Android', url: 'https://quantosobra.app.br/', sameAs: 'https://play.google.com/store/apps/details?id=com.quantosobra' },
  },
};
export const CASE_UI = {
  tech: { pt: 'Feito com', en: 'Built with' },
  back: { pt: 'Todos os trabalhos', en: 'All work' },
  more: { pt: 'Como foi feito', en: 'How it was built' },
  next: { pt: 'Próximo caso', en: 'Next case' },
  crumbHome: { pt: 'Início', en: 'Home' },
};

// --------------------------------------------------- documentos e publicações ----
export const RECORDS = {
  path: { pt: '/documentos/', en: '/en/records/' },
  title: { pt: 'Documentos públicos e publicações | João Phellipe', en: 'Public records and publications | João Phellipe' },
  description: {
    pt: 'Portarias no DOU, relatórios da UFERSA, registro no INPI, dissertação e publicações com DOI de João Phellipe de Freitas Pinto, com links oficiais.',
    en: 'Official appointments, university reports, INPI software registration, master’s dissertation and DOI publications by João Phellipe de Freitas Pinto.',
  },
  h1: { pt: 'Documentos públicos e publicações', en: 'Public records and publications' },
};

// ------------------------------------------------------------ página /servicos/ ----
// Só em português: atende a busca local por desenvolvedor em Mossoró e no RN.
export const SERVICES_PAGE = {
  path: { pt: '/servicos/' },
  title: { pt: 'Desenvolvedor de software em Mossoró (RN) e remoto' },
  description: { pt: 'Sistemas sob medida, modernização e atendimento com IA para empresas. Engenheiro de software sênior em Mossoró (RN), com atendimento remoto no Brasil.' },
  h1: { pt: 'Desenvolvedor de software em Mossoró, para todo o Brasil' },
  lede: { pt: 'Sou engenheiro de software sênior. Você conversa direto comigo, do levantamento à implantação e à manutenção do sistema.' },
  proofTitle: { pt: 'Veja antes de contratar' },
  proof: { pt: 'O <a href="https://insta-ofertas.onrender.com/">Insta Ofertas</a> abre no navegador, sem cadastro. O <a href="/projetos/quanto-sobra/">Quanto Sobra</a> está no Google Play. O <a href="/projetos/maintenance/">Maintenance</a> tem um estudo com telas e as decisões técnicas. Minha passagem pela TI da UFERSA está em <a href="/documentos/">documentos oficiais</a>.' },
};

// ------------------------------------------------------ documentos públicos ----
// Fontes oficiais e públicas. Links conferidos (HTTP 200) em 09/10/2026.
export const DOCS = {
  intro: {
    pt: 'Cargos, registros e trabalhos acadêmicos com fonte oficial. Os links abrem os documentos originais, nos sites de quem os publicou.',
    en: 'Positions, registrations and academic work, each with an official source. The links open the original documents, in Portuguese, on the websites of the bodies that published them.',
  },
  items: [
    {
      period: { pt: '2020–2024', en: '2020–2024' },
      title: { pt: 'Superintendente de TIC da UFERSA <span class="nowrap">(CD-04)</span>', en: 'Superintendent of ICT at UFERSA <span class="nowrap">(CD-04)</span>' },
      text: {
        pt: 'Nomeado pela Portaria nº 396/2020. Deixei a função a pedido em 31/08/2024 (Portaria nº 1.291/2024) e sigo como Analista de TI.',
        en: 'Appointed by Ordinance No. 396/2020. I stepped down from the position at my own request on 31 Aug 2024 (Ordinance No. 1,291/2024) and remain an IT Analyst.',
      },
      links: [
        { href: 'https://www.in.gov.br/web/dou/-/portarias-de-31-de-agosto-de-2020-275172348', pt: 'Portaria nº 396/2020 no Diário Oficial da União', en: 'Ordinance No. 396/2020 in the Federal Official Gazette' },
        { href: 'https://www.in.gov.br/web/dou/-/portarias-de-30-de-agosto-de-2024-581604056', pt: 'Portaria nº 1.291/2024 no Diário Oficial da União', en: 'Ordinance No. 1,291/2024 in the Federal Official Gazette' },
      ],
    },
    {
      period: { pt: '2023', en: '2023' },
      title: { pt: 'Autoridade máxima de TIC da UFERSA (IN SGD/ME nº 94/2022)', en: 'Highest ICT authority at UFERSA (IN SGD/ME No. 94/2022)' },
      text: {
        pt: 'Designação feita enquanto eu era Superintendente, nos termos da norma federal de contratações de TIC.',
        en: 'Designated while I was Superintendent, under the federal regulation on ICT procurement.',
      },
      links: [
        { href: 'https://documentos.ufersa.edu.br/wp-content/uploads/sites/79/2023/11/Portaria-n%C2%B0-2213-de-9-de-Novembro-de-2023.pdf', pt: 'Portaria UFERSA nº 2.213/2023 (PDF)', en: 'UFERSA Ordinance No. 2,213/2023 (PDF)' },
      ],
    },
    {
      period: { pt: '2021 e 2023', en: '2021 and 2023' },
      title: { pt: 'Comitê de Governança Digital e Comitê de Segurança da Informação', en: 'Digital Governance Committee and Information Security Committee' },
      text: { pt: 'Membro dos dois comitês da universidade.', en: 'Member of both university committees.' },
      links: [
        { href: 'https://documentos.ufersa.edu.br/wp-content/uploads/sites/79/2021/08/Portaria-no-469-de-11-de-Agosto-de-2021.pdf', pt: 'Portaria nº 469/2021 (PDF)', en: 'Ordinance No. 469/2021 (PDF)' },
        { href: 'https://documentos.ufersa.edu.br/wp-content/uploads/sites/79/2023/10/Portaria-n%C2%B0-1895-de-05-de-Outubro-de-2023-1.pdf', pt: 'Portaria nº 1.895/2023 (PDF)', en: 'Ordinance No. 1,895/2023 (PDF)' },
      ],
    },
    {
      period: { pt: '2022', en: '2022' },
      title: { pt: 'Relatório Integrado de Gestão da UFERSA', en: 'UFERSA Integrated Management Report' },
      text: { pt: 'Listado como Superintendente de TIC no quadro de dirigentes.', en: 'Listed as Superintendent of ICT among the university’s officers.' },
      links: [
        { href: 'https://documentos.ufersa.edu.br/wp-content/uploads/sites/79/2023/03/Relatorio-de-Gestao-2022-5.pdf', pt: 'Relatório Integrado de Gestão 2022 da UFERSA (PDF, p. 4)', en: 'UFERSA 2022 Integrated Management Report (PDF, p. 4)' },
      ],
    },
    {
      period: { pt: '2021–2025', en: '2021–2025' },
      title: { pt: 'Plano de Desenvolvimento Institucional (PDI)', en: 'Institutional Development Plan (PDI)' },
      text: {
        pt: 'Registrado como titular da SUTIC e como representante da superintendência na comissão que elaborou o plano.',
        en: 'Listed as head of SUTIC and as its representative on the committee that drafted the plan.',
      },
      links: [
        { href: 'https://documentos.ufersa.edu.br/wp-content/uploads/sites/79/2022/01/PDI-UFERSA-21-25-FINAL-20_01_2022_COM-ANEXOS.pdf', pt: 'PDI UFERSA 2021–2025 (PDF, p. 3–4)', en: 'UFERSA PDI 2021–2025 (PDF, pp. 3–4)' },
      ],
    },
    {
      period: { pt: '2015–2016', en: '2015–2016' },
      title: { pt: 'Implantação dos módulos do SIGAA', en: 'SIGAA modules rollout' },
      text: {
        pt: 'À disposição da Pró-Reitoria de Graduação para implantar na UFERSA os módulos do SIGAA, sistema desenvolvido pela UFRN.',
        en: 'Assigned to the Office of Undergraduate Studies to roll out SIGAA modules at UFERSA (SIGAA is a system developed by UFRN).',
      },
      links: [
        { href: 'https://progepe.ufersa.edu.br/wp-content/uploads/sites/62/2016/04/ORDEM-DE-SERVICO-0007.2015.pdf', pt: 'Ordem de Serviço PROGEPE nº 0007/2015 (PDF)', en: 'PROGEPE Service Order No. 0007/2015 (PDF)' },
        { href: 'https://progepe.ufersa.edu.br/wp-content/uploads/sites/62/2016/04/ORDEM-DE-SERVICO-0009.2015.pdf', pt: 'Ordem de Serviço PROGEPE nº 0009/2015 (PDF)', en: 'PROGEPE Service Order No. 0009/2015 (PDF)' },
      ],
    },
    {
      period: { pt: 'Hoje', en: 'Current' },
      title: { pt: 'Analista de TI na Divisão de Sistemas Computacionais', en: 'IT Analyst in the Computer Systems Division' },
      text: { pt: 'A página da SUTIC lista a equipe da divisão.', en: 'The SUTIC website lists the division’s team.' },
      links: [
        { href: 'https://sutic.ufersa.edu.br/dsc/', pt: 'Equipe da Divisão de Sistemas Computacionais no site da SUTIC', en: 'Computer Systems Division team on the SUTIC website' },
      ],
    },
    {
      period: { pt: '2026', en: '2026' },
      title: { pt: 'Sistema RSC-PCCTAE', en: 'RSC-PCCTAE system' },
      text: {
        pt: 'Sistema institucional em produção, desenvolvido pela SUTIC. Redigi o Manual Operacional e o Manual do Administrador (julho de 2026).',
        en: 'Institutional system in production, developed by SUTIC. I wrote its Operations Manual and Administrator Manual (July 2026).',
      },
      links: [{ href: 'https://rsc.ufersa.edu.br/', pt: 'Portal do RSC-TAE da UFERSA', en: 'UFERSA RSC-TAE portal' }],
    },
    {
      period: { pt: '2025', en: '2025' },
      title: { pt: 'Registro do EduDash no INPI (<span class="nowrap">BR 51 2025 002189-5</span>)', en: 'EduDash registration at INPI (<span class="nowrap">BR 51 2025 002189-5</span>)' },
      text: {
        pt: 'Titular: UFERSA; três criadores. O INPI grafou meu nome como “João Phelippe de Freitas Pinto”.',
        en: 'Rights holder: UFERSA; three creators. INPI spelled my name “João Phelippe de Freitas Pinto”.',
      },
      links: [
        { href: 'https://revistas.inpi.gov.br/pdf/Programa_de_computador2838.pdf', pt: 'Revista da Propriedade Industrial nº 2838 (PDF, p. 37)', en: 'Industrial Property Journal (RPI) No. 2838 (PDF, p. 37)' },
      ],
    },
    {
      period: { pt: '2013', en: '2013' },
      title: { pt: 'Dissertação de mestrado (PPGCC UERN/UFERSA)', en: 'Master’s dissertation (PPGCC UERN/UFERSA)' },
      text: {
        pt: '“Uso de Algoritmo Genético para Escalonamento de Tarefas em Grades Computacionais no Simulador GridSim”, aprovada em 31/01/2013.',
        en: '“<span lang="pt-BR">Uso de Algoritmo Genético para Escalonamento de Tarefas em Grades Computacionais no Simulador GridSim</span>” (using a genetic algorithm to schedule tasks on computational grids in the GridSim simulator), approved on 31 Jan 2013.',
      },
      links: [{ href: 'https://ppgcc.ufersa.edu.br/dissertacoes-defendidas/', pt: 'Dissertações defendidas no PPGCC UERN/UFERSA', en: 'Dissertations defended at PPGCC UERN/UFERSA' }],
    },
    {
      period: { pt: '2022', en: '2022' },
      title: { pt: 'Banca de TCC (UFERSA)', en: 'Undergraduate thesis committee (UFERSA)' },
      text: {
        pt: 'Membro examinador de um TCC sobre modelo de negócio de software para gestão de clínicas e unidades de saúde.',
        en: 'Examining committee member for an undergraduate thesis on a business model for clinic and healthcare-facility management software.',
      },
      links: [{ href: 'https://repositorio.ufersa.edu.br/handle/prefix/8748', pt: 'Registro da banca no Repositório Institucional da UFERSA', en: 'Committee record in the UFERSA Institutional Repository' }],
    },
  ],
};

// ------------------------------------------------------------- publicações ----
// Conferidas na API da Crossref em 09/10/2026 (posição de autoria incluída).
export const PUBS = [
  {
    year: '2026',
    title: 'Da dataficação à inteligência artificial generativa: tensões epistemológicas e a plataformização do ensino superior',
    titleLang: 'pt-BR',
    meta: {
      pt: 'Capítulo em <cite>Educação em Debate</cite>, v. 5, Even3, p. 915–930 · 1º autor',
      en: 'Book chapter in <cite lang="pt-BR">Educação em Debate</cite>, vol. 5, Even3, pp. 915–930 · first author',
    },
    doi: '10.29327/5881601.1-57',
    book: 'Educação em Debate',
  },
  {
    year: '2015',
    title: 'Providing an Extension of the SCORM Standard to Support the Educational Contents Project for t-Learning',
    titleLang: 'en',
    meta: {
      pt: 'Artigo em <cite>Creative Education</cite>, v. 6, n. 11, p. 1201–1223 · coautor',
      en: 'Journal article, <cite>Creative Education</cite>, vol. 6, no. 11, pp. 1201–1223 · co-author',
    },
    doi: '10.4236/ce.2015.611118',
  },
  {
    year: '2014',
    title: 'T-SCORM',
    titleLang: 'en',
    meta: {
      pt: 'Capítulo (p. 94–119) do livro <cite>Technology Platform Innovations and Forthcoming Trends in Ubiquitous Learning</cite>, IGI Global (EUA) · coautor',
      en: 'Book chapter (pp. 94–119) in <cite>Technology Platform Innovations and Forthcoming Trends in Ubiquitous Learning</cite>, IGI Global (USA) · co-author',
    },
    doi: '10.4018/978-1-4666-4542-4.ch006',
    book: 'Technology Platform Innovations and Forthcoming Trends in Ubiquitous Learning',
  },
  {
    year: '2012',
    title: 'Um aplicativo social para localização de doadores e receptores de sangue utilizando a plataforma OpenSocial',
    titleLang: 'pt-BR',
    meta: {
      pt: 'Artigo na <cite>Revista Brasileira de Computação Aplicada</cite>, v. 4, n. 1 · coautor',
      en: 'Journal article, <cite lang="pt-BR">Revista Brasileira de Computação Aplicada</cite>, vol. 4, no. 1 · co-author',
    },
    doi: '10.5335/rbca.2012.1814',
  },
];

// --------------------------------------------------------------------- FAQ ----
// HTML comum, sem marcação FAQPage (o Google não mostra mais esse resultado).
export const FAQ = [
  {
    q: { pt: 'Você atende empresas fora de Mossoró?', en: 'Do you work with companies outside Mossoró?' },
    a: { pt: 'Sim. Moro em Mossoró (RN) e trabalho de forma remota.', en: 'Yes. I live in Mossoró, Brazil, and work remotely.' },
  },
  {
    q: { pt: 'Você desenvolve sistemas para clínicas e laboratórios?', en: 'Do you build systems for clinics and labs?' },
    a: {
      pt: 'Sim. O <a href="#maintenance">Maintenance</a> cuida da manutenção de hospitais e clínicas, e na <a href="#telemedicina">telemedicina</a> implementei a assinatura digital ICP-Brasil de receitas e atestados.',
      en: 'Yes. <a href="#maintenance">Maintenance</a> handles upkeep for hospitals and clinics, and on a <a href="#telemedicina">telehealth platform</a> I implemented ICP-Brasil digital signatures for prescriptions and medical certificates.',
    },
  },
  {
    q: { pt: 'Posso ver os sistemas funcionando?', en: 'Can I see the systems running?' },
    a: {
      pt: 'Sim. O <a href="#insta-ofertas">Insta Ofertas</a> abre no navegador, sem cadastro, e o <a href="#quanto-sobra">Quanto Sobra</a> está no Google Play. Os sistemas de clientes são confidenciais.',
      en: 'Yes. <a href="#insta-ofertas">Insta Ofertas</a> opens in the browser with no sign-up, and <a href="#quanto-sobra">Quanto Sobra</a> is on Google Play. Client systems are confidential.',
    },
  },
];

// ----------------------------------------------------------------- contato ----
export const CONTACT = {
  note: {
    pt: 'Conte o problema que você quer resolver. Costumo responder no mesmo dia.',
    en: 'Tell me about the problem you want to solve. I usually reply the same day.',
  },
  whatsapp: { pt: 'Chamar no WhatsApp', en: 'Message me on WhatsApp' },
  // número visível no cartão de contato (o JSON-LD declara o mesmo telefone)
  phone: { label: { pt: 'WhatsApp', en: 'WhatsApp' }, display: '+55 84 98801-2224' },
  qr: { pt: '/assets/contact-qr-pt.svg', en: '/assets/contact-qr-en.svg' },
  qrAlt: { pt: 'QR code com os dados de contato de João Phellipe', en: 'QR code with João Phellipe’s contact details' },
  qrCaption: { pt: 'Aponte a câmera para salvar meu contato', en: 'Scan to save my contact details' },
  vcf: { pt: '/contact-pt.vcf', en: '/contact-en.vcf' },
  saveContact: { pt: 'Salvar contato', en: 'Save contact' },
  // rótulos dos perfis (só aparecem os que têm URL em PROFILES)
  profiles: {
    github: { label: 'GitHub', value: { pt: '@phellipe', en: '@phellipe' } },
    lattes: { label: 'Lattes', value: { pt: 'Currículo acadêmico', en: 'Academic CV (in Portuguese)' } },
    linkedin: { label: 'LinkedIn', value: { pt: 'Perfil profissional', en: 'Professional profile' } },
    instagram: { label: 'Instagram', value: { pt: '@joaophellipepinto', en: '@joaophellipepinto' } },
    youtube: { label: 'YouTube', value: { pt: 'Canal', en: 'Channel' } },
    orcid: { label: 'ORCID', value: { pt: 'Registro de pesquisador', en: 'Researcher ID' } },
  },
  location: { pt: 'Mossoró (RN) · Brasil · trabalho remoto', en: 'Mossoró, Brazil · remote work' },
};

export const FOOTER = {
  craft: { pt: 'Feito com HTML, CSS e JavaScript puros, sem frameworks.', en: 'Built with plain HTML, CSS and JavaScript, no frameworks.' },
  top: { pt: 'Voltar ao topo', en: 'Back to top' },
  video: { pt: 'Vídeo de apresentação', en: 'Introduction video' },
};

// ---------------------------------------------------------------------- 404 ----
export const NOT_FOUND = {
  title: 'Página não encontrada — João Phellipe',
  description: 'A página que você procurou não existe. Veja o portfólio de João Phellipe, engenheiro de software sênior em Mossoró (RN).',
  h1: 'Página não encontrada',
  text: 'A página que você procurou não existe ou mudou de endereço.',
  textEn: 'Page not found: the page you are looking for doesn’t exist or has moved.',
  home: 'Ir para o portfólio em português',
  homeEn: 'Go to the English version',
  video: 'Assistir ao vídeo de apresentação',
};
