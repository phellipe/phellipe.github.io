#!/usr/bin/env node
// =============================================================================
// phellipe.eti.br — gerador das páginas estáticas
//
//   node tools/build.mjs
//
// Lê src/content.mjs (texto PT/EN, dados estruturados, placeholders do vídeo),
// styles.css (CSS, embutido em cada página) e assets/video/*.vtt (a transcrição
// do vídeo é gerada a partir das legendas) e escreve:
//   as homes (/ e /en/), os casos (/projetos/… e /en/work/…), /documentos/ e
//   /en/records/, /servicos/, as páginas do vídeo, 404.html, sitemap.xml,
//   site.webmanifest e <chave-indexnow>.txt
// Sem dependências: só Node.js 18+. O site publicado continua 100% estático.
// =============================================================================
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as C from '../src/content.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = C.SITE.origin;
const LANGS = ['pt', 'en'];
const HTML_LANG = { pt: 'pt-BR', en: 'en' };
const PAGE_PATH = { pt: '/', en: '/en/' };
// páginas de exibição do vídeo (watch pages): o vídeo é o conteúdo principal
const VIDEO_PATH = { pt: '/video/', en: '/en/video/' };
const warnings = [];

// hreflang das duas páginas: a MESMA lista vai para o <head> e para o sitemap.
// Para usar o português como padrão, troque X_DEFAULT para 'pt' (um só lugar).
const X_DEFAULT = 'en';
const ALTERNATES = [['pt-BR', 'pt'], ['pt', 'pt'], ['en', 'en'], ['x-default', X_DEFAULT]];

// ----------------------------------------------------------------- helpers ----
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pageUrl = (lang) => ORIGIN + PAGE_PATH[lang];
const videoPageUrl = (lang) => ORIGIN + VIDEO_PATH[lang];
const abs = (path) => (path.startsWith('http') ? path : ORIGIN + path);

/** Espaço inseparável entre abreviação e número ("nº 94/2022", "p. 915–930", "No. 396"). */
const typo = (html) => String(html).replace(/(^|[\s(>])(nº|No\.|no\.|n\.|v\.|vol\.|pp?\.)[ ](?=\d)/g, '$1$2&nbsp;');

/** Escolhe a língua de um valor { pt, en } (ou devolve a string comum). Falha se faltar tradução. */
function L(value, lang, where = '') {
  if (value == null) throw new Error(`Conteúdo ausente em ${where || '(?)'}`);
  if (typeof value === 'string' || Array.isArray(value)) return value;
  if (typeof value === 'object' && ('pt' in value || 'en' in value)) {
    for (const l of LANGS) {
      if (value[l] == null || value[l] === '') throw new Error(`Falta a versão "${l}" em ${where || JSON.stringify(value).slice(0, 80)}`);
    }
    return value[lang];
  }
  throw new Error(`Valor inesperado em ${where}: ${JSON.stringify(value).slice(0, 80)}`);
}

const stripTags = (html) =>
  String(html)
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

/** As n primeiras frases de um texto (HTML removido). */
const firstSentences = (text, n = 1) => {
  const plain = stripTags(text);
  const m = plain.match(new RegExp(`^(?:.*?[.!?](?=\\s|$)\\s*){1,${n}}`));
  return m ? m[0].trim() : plain;
};

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    // o espaço antes de ":" tem significado em seletor (".tank :focus-visible"): só o de depois sai
    .replace(/\s*([{};,>])\s*/g, '$1')
    .replace(/:\s+/g, ':')
    .replace(/;}/g, '}')
    .trim();
}

// Seta "abre em nova aba" desenhada em SVG (nenhuma das fontes do site tem o
// glifo ↗), com a cor do texto em volta (respeita alto contraste do sistema).
const EXT_ICON = '<svg class="ext" aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="12" height="12"><path d="M7 17 17 7M7 7h10v10"/></svg>';

/**
 * Fim de um link externo: a última palavra, o aviso para leitor de tela e a
 * seta ficam juntos numa caixa que não quebra (o Chrome quebra linha entre um
 * espaço inseparável e um SVG), para a seta nunca ficar sozinha no começo de
 * uma linha. Numa "palavra" longa (DOI), só o último trecho fica preso à seta.
 */
function extTail(label, lang) {
  // typo() antes: "p.&nbsp;4)" vira uma "palavra" só e não separa número e abreviação
  const m = typo(label).match(/^([\s\S]*?)(\S+)$/);
  let head = m ? m[1] : '';
  let last = m ? m[2] : String(label);
  if (last.length > 18) {
    const cut = Math.max(last.lastIndexOf('-'), last.lastIndexOf('/')) + 1;
    if (cut > 0 && cut < last.length) { head += last.slice(0, cut); last = last.slice(cut); }
  }
  return `${head}<span class="ext-tail">${last}<span class="visually-hidden"> ${L(C.UI.external, lang)}</span>&nbsp;${EXT_ICON}</span>`;
}

/** Link externo: nova aba, aviso para leitor de tela e (no EN) "(in Portuguese)" quando o destino é em português. */
function extLink(href, text, lang, { hreflang, cls } = {}) {
  let label = text;
  if (lang === 'en' && hreflang === 'pt-BR' && !/portuguese/i.test(label)) {
    label = /\((PDF[^)]*)\)$/.test(label) ? label.replace(/\)$/, ', in Portuguese)') : `${label} (in Portuguese)`;
  }
  return `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer"${hreflang ? ` hreflang="${hreflang}"` : ''}${cls ? ` class="${cls}"` : ''}>${extTail(label, lang)}</a>`;
}

// ------------------------------------------------------- vídeo / legendas ----
const toSec = (t) => {
  const p = t.split(':').map(Number);
  return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1];
};

// Pausa (em s) entre duas legendas a partir da qual a transcrição abre um novo
// parágrafo. Na narração do vídeo, ~1,5 s ou mais separa os blocos (setores, créditos).
const PARAGRAPH_GAP = 1.5;

/** Lê um WebVTT e devolve parágrafos de texto (quebra quando há pausa >= PARAGRAPH_GAP entre falas). */
function transcriptFromVtt(lang) {
  const rel = C.VIDEO.files[lang].vtt;
  const file = join(ROOT, rel);
  if (!existsSync(file)) {
    warnings.push(`Legenda ausente: ${rel} (a transcrição ficará vazia).`);
    return { paragraphs: [], provisional: true };
  }
  const raw = readFileSync(file, 'utf8').replace(/^﻿/, '').replace(/\r/g, '');
  const provisional = /^NOTE\s+PROVIS/im.test(raw);
  const cues = [];
  for (const block of raw.split(/\n{2,}/)) {
    const lines = block.split('\n');
    const i = lines.findIndex((l) => l.includes('-->'));
    if (i < 0) continue; // cabeçalho, NOTE, STYLE, REGION
    const [s, e] = lines[i].split('-->').map((x) => toSec(x.trim().split(/\s+/)[0]));
    const body = lines.slice(i + 1).join(' ');
    // <v João Phellipe> marca a fala do próprio João; as demais vozes são narração
    const voice = (body.match(/<v(?:\.[^\s>]*)?\s+([^>]+)>/) || [])[1] || '';
    const joao = /jo[aã]o/i.test(voice);
    // apóstrofo tipográfico (’), como no resto do site
    const text = stripTags(body).replace(/(\S)'/g, '$1’');
    if (text) cues.push({ s, e, text, joao });
  }
  const paragraphs = [];
  let current = [];
  let prev = null;
  const flush = () => {
    if (current.length) paragraphs.push((prev && prev.joao ? 'João: ' : '') + current.join(' '));
    current = [];
  };
  for (const cue of cues) {
    if (prev && cue.text === prev.text) { prev = cue; continue; } // legenda "rolante" repetida
    if (prev && (cue.s - prev.e >= PARAGRAPH_GAP || cue.joao !== prev.joao)) flush();
    current.push(cue.text);
    prev = cue;
  }
  flush();
  if (provisional) warnings.push(`${rel} é PROVISÓRIO (gerado da narração antes do render). Troque pelo VTT do render final e rode o build de novo.`);
  return { paragraphs, provisional };
}

const PLACEHOLDER = /\{\{[A-Z_]+\}\}/;
function videoPlaceholdersPending() {
  return [C.VIDEO.duration, C.VIDEO.uploadDate].some((v) => PLACEHOLDER.test(String(v)));
}

/**
 * O vídeo daquela língua está pronto para ser anunciado? (datas preenchidas E
 * o MP4 existe em disco). Enquanto não estiver, a página não publica o
 * VideoObject nem o link de download, para nada sair inválido ou dar 404.
 */
const videoReady = (lang) => !videoPlaceholdersPending() && existsSync(join(ROOT, C.VIDEO.files[lang].mp4));

const videoDuration = (lang) => (lang === 'en' && C.VIDEO.durationEn ? C.VIDEO.durationEn : C.VIDEO.duration);

/** Duração ISO 8601 ("PT1M39S") em segundos inteiros; null se ainda for placeholder ou inválida. */
function isoSeconds(iso) {
  const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?$/.exec(String(iso));
  if (!m || PLACEHOLDER.test(String(iso)) || !(m[1] || m[2] || m[3])) return null;
  return Math.round(Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0));
}

/** 99 -> "1:39" */
const clock = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;

/** "PT1M39S" -> "1 min 39 s" (pt) / "1 min 39 sec" (en); null se ainda for placeholder ou inválido. */
function durationLabel(lang) {
  const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?$/.exec(String(videoDuration(lang)));
  if (!m || PLACEHOLDER.test(String(videoDuration(lang)))) return null;
  const [, h, min, s] = m;
  const parts = [];
  if (h) parts.push(`${Number(h)} h`);
  if (min) parts.push(`${Number(min)} min`);
  if (s) parts.push(`${Math.round(Number(s))} ${lang === 'en' ? 'sec' : 's'}`);
  return parts.length ? parts.join(' ') : null;
}

// -------------------------------------------------------- mapa das páginas ----
// Caminho de cada página por língua. Quem só tem `pt` não publica hreflang.
const PAGES = {
  home: PAGE_PATH,
  video: VIDEO_PATH,
  records: C.RECORDS.path,
  services: C.SERVICES_PAGE.path,
  ...Object.fromEntries(Object.entries(C.CASES).map(([id, c]) => [id, c.path])),
};
const pathOf = (key, lang) => {
  const p = PAGES[key] && PAGES[key][lang];
  if (!p) throw new Error(`Página "${key}" não existe em "${lang}"`);
  return p;
};
const urlOf = (key, lang) => ORIGIN + pathOf(key, lang);
const bilingual = (key) => LANGS.every((l) => PAGES[key][l]);
const toJson = (graph) => `  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/<\//g, '<\\/')}</script>`;
const JOAO = { '@id': `${ORIGIN}/#joao` };
const joaoShort = { '@type': 'Person', '@id': `${ORIGIN}/#joao`, name: C.SITE.name, url: `${ORIGIN}/` };
const siteShort = { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: C.SITE.name, publisher: JOAO };

// ------------------------------------------------------------------ imagens ----
const TANKS = [...C.WORK.tanks, ...C.WORK.games.tanks];
const SHOTS = Object.fromEntries(TANKS.flatMap((t) => [...(t.shots || []), ...(t.steps || []).map((s) => s.shot)]).map((s) => [s.name, s]));
// telas usadas só nas páginas de caso
Object.assign(SHOTS, {
  'maintenance-offline': { name: 'maintenance-offline', widths: [480, 780], w: 780, h: 1688, alt: { pt: 'Fila do técnico sem internet: selo Offline e dois serviços aguardando envio', en: 'The technician’s queue with no connection: an Offline badge and two work orders waiting to be sent' } },
  'quanto-sobra-relatorios': { name: 'quanto-sobra-relatorios', widths: [480, 780], w: 780, h: 1695, alt: { pt: 'Relatórios do Quanto Sobra: sobra mês a mês e gastos por categoria', en: 'Quanto Sobra reports: what was left each month and spending by category' } },
});

/** <picture> AVIF/WebP com dimensões reservadas. */
function picture(shot, lang, { sizes, eager = false } = {}) {
  const set = (ext) => shot.widths.map((w) => `/assets/work/${shot.name}-${w}.${ext} ${w}w`).join(', ');
  const largest = shot.widths[shot.widths.length - 1];
  return `<picture><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="/assets/work/${shot.name}-${largest}.webp" width="${shot.w}" height="${shot.h}" alt="${esc(L(shot.alt, lang, shot.name))}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}></picture>`;
}

// -------------------------------------------------------------- JSON-LD -------
function person(lang) {
  const sameAs = Object.values(C.PROFILES).filter(Boolean);
  return {
    '@type': 'Person',
    '@id': `${ORIGIN}/#joao`,
    name: C.SITE.name,
    alternateName: [
      C.SITE.fullName,
      'Joao Phellipe',
      'Joao Phellipe de Freitas Pinto',
      'João Phellipe de Freitas',
      'João Phellipe Freitas Pinto',
      'João Phelippe de Freitas Pinto',
    ],
    givenName: C.SITE.givenName,
    familyName: C.SITE.familyName,
    jobTitle: L(C.META.jobTitle, lang),
    description: L(C.META.personDescription, lang),
    url: `${ORIGIN}/`,
    image: {
      '@type': 'ImageObject',
      '@id': `${ORIGIN}/#foto`,
      url: abs(C.SITE.photo.jpg),
      contentUrl: abs(C.SITE.photo.jpg),
      width: C.SITE.photo.width,
      height: C.SITE.photo.height,
      caption: C.SITE.fullName,
    },
    email: `mailto:${C.SITE.email}`,
    telephone: C.SITE.phone,
    address: { '@type': 'PostalAddress', addressLocality: 'Mossoró', addressRegion: 'RN', addressCountry: 'BR' },
    homeLocation: { '@type': 'City', name: 'Mossoró', sameAs: 'https://www.wikidata.org/wiki/Q694845' },
    worksFor: {
      '@type': 'CollegeOrUniversity',
      name: 'Universidade Federal Rural do Semi-Árido',
      alternateName: 'UFERSA',
      url: 'https://ufersa.edu.br/',
      sameAs: 'https://www.wikidata.org/wiki/Q7894369',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Universidade Federal Rural do Semi-Árido',
      alternateName: 'UFERSA',
      sameAs: 'https://www.wikidata.org/wiki/Q7894369',
    },
    hasCredential: C.META.credentials.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: L(c, lang),
      ...(c.url ? { url: c.url } : {}),
    })),
    knowsAbout: L(C.META.knowsAbout, lang),
    knowsLanguage: ['pt-BR', 'en'],
    sameAs,
  };
}

function itemList(lang) {
  const url = pageUrl(lang);
  const works = [
    ...C.WORK.tanks.filter((w) => !w.part),
    ...C.WORK.others.items, ...C.WORK.clients.items, ...C.WORK.games.tanks.filter((w) => !w.part), ...C.WORK.ufersa.items,
  ];
  return {
    '@type': 'ItemList',
    '@id': `${url}#trabalhos`,
    name: L(C.WORK.listName, lang),
    itemListOrder: 'https://schema.org/ItemListUnordered',
    numberOfItems: works.length,
    itemListElement: works.map((w, i) => {
      const page = w.casePage ? urlOf(w.casePage, lang) : null;
      const node = {
        '@type': w.ld.type || 'CreativeWork',
        '@id': `${url}#${w.id}`,
        ...(w.ld.platform ? { gamePlatform: w.ld.platform } : {}),
        name: stripTags(L(w.title, lang)),
        description: firstSentences(L(w.text, lang), w.ld.sentences || 1),
        url: page || w.ld.url || `${url}#${w.id}`,
        [w.ld.role === 'creator' ? 'creator' : 'contributor']: JOAO,
      };
      const same = [w.ld.sameAs, page ? w.ld.url : null].filter(Boolean);
      if (same.length) node.sameAs = same;
      if (w.ld.copyrightHolder === 'UFERSA') {
        node.copyrightHolder = { '@type': 'CollegeOrUniversity', name: 'Universidade Federal Rural do Semi-Árido', alternateName: 'UFERSA' };
      }
      return { '@type': 'ListItem', position: i + 1, item: node };
    }),
  };
}

function homeJsonLd(lang) {
  const url = pageUrl(lang);
  const website = { ...siteShort, alternateName: ['phellipe.eti.br', C.SITE.fullName], inLanguage: ['pt-BR', 'en'] };
  const profile = {
    '@type': 'ProfilePage',
    '@id': `${url}#perfil`,
    url,
    name: L(C.META.title, lang),
    inLanguage: HTML_LANG[lang],
    isPartOf: { '@id': `${ORIGIN}/#website` },
    dateCreated: C.SITE.created[lang],
    dateModified: C.SITE.updated,
    mainEntity: JOAO,
    primaryImageOfPage: { '@id': `${ORIGIN}/#foto` },
  };
  return toJson([website, profile, person(lang), itemList(lang)]);
}

/** WebPage + BreadcrumbList das páginas internas; `extra` entra no mesmo grafo. */
function innerJsonLd({ key, lang, title, description, crumb, mainEntity, extra = [], type = 'WebPage' }) {
  const url = urlOf(key, lang);
  return toJson([
    siteShort,
    {
      '@type': type, '@id': `${url}#webpage`, url, name: title, description, inLanguage: HTML_LANG[lang],
      isPartOf: { '@id': `${ORIGIN}/#website` }, author: JOAO, dateModified: C.SITE.updated,
      breadcrumb: { '@id': `${url}#breadcrumb` }, ...(mainEntity ? { mainEntity } : {}),
    },
    {
      '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: L(C.CASE_UI.crumbHome, lang), item: pageUrl(lang) },
        { '@type': 'ListItem', position: 2, name: crumb, item: url },
      ],
    },
    joaoShort,
    ...extra,
  ]);
}

const chaptersOf = (lang) => L(C.VIDEO_PAGE.chapters, lang, 'VIDEO_PAGE.chapters');

/**
 * Um Clip por capítulo: começa no tempo do capítulo e termina onde o próximo
 * começa; o último termina na duração do vídeo. Se os tempos não forem
 * consistentes com a duração (render mudou), não publica os Clips e avisa.
 */
function clipsOf(lang, total) {
  const ch = chaptersOf(lang);
  const ok = ch.every((c, i) => Number.isInteger(c.t) && c.t >= 0 && (i === 0 || c.t > ch[i - 1].t)) && ch[ch.length - 1].t < total;
  if (!ok) {
    warnings.push(`${VIDEO_PATH[lang]}: os capítulos (VIDEO_PAGE.chapters) não cabem na duração de ${total} s; o VideoObject sai sem hasPart/Clip. Ajuste os tempos.`);
    return null;
  }
  return ch.map((c, i) => ({
    '@type': 'Clip',
    name: c.name,
    startOffset: c.t,
    endOffset: i + 1 < ch.length ? ch[i + 1].t : total,
    url: `${videoPageUrl(lang)}?t=${c.t}`,
  }));
}

function videoObject(lang, transcript) {
  const f = C.VIDEO.files[lang];
  const url = videoPageUrl(lang);
  const clips = clipsOf(lang, isoSeconds(videoDuration(lang)));
  return {
    '@type': 'VideoObject',
    '@id': `${url}#video`,
    name: L(C.VIDEO.name, lang),
    description: L(C.VIDEO.description, lang),
    thumbnailUrl: [abs(f.poster)],
    uploadDate: C.VIDEO.uploadDate,
    duration: videoDuration(lang),
    contentUrl: abs(f.mp4),
    encodingFormat: 'video/mp4',
    inLanguage: HTML_LANG[lang],
    isFamilyFriendly: true,
    author: { '@id': `${ORIGIN}/#joao` },
    about: { '@id': `${ORIGIN}/#joao` },
    caption: { '@type': 'MediaObject', contentUrl: abs(f.vtt), encodingFormat: 'text/vtt', inLanguage: HTML_LANG[lang] },
    ...(transcript.paragraphs.length ? { transcript: transcript.paragraphs.join('\n\n') } : {}),
    ...(clips ? { hasPart: clips } : {}),
  };
}

/** JSON-LD da página do vídeo: tudo que é referenciado por @id está no próprio grafo. */
function videoJsonLd(lang, transcript) {
  const t = (v, w) => L(v, lang, w);
  const url = videoPageUrl(lang);
  const f = C.VIDEO.files[lang];
  const joao = { '@id': `${ORIGIN}/#joao` };
  const poster = {
    '@type': 'ImageObject',
    '@id': `${url}#poster`,
    url: abs(f.poster),
    contentUrl: abs(f.poster),
    width: 1280,
    height: 720,
  };
  const ready = videoReady(lang);
  const webpage = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: t(C.VIDEO_PAGE.title),
    description: t(C.VIDEO_PAGE.description),
    inLanguage: HTML_LANG[lang],
    isPartOf: { '@id': `${ORIGIN}/#website` },
    primaryImageOfPage: poster,
    breadcrumb: { '@id': `${url}#breadcrumb` },
    ...(ready ? { mainEntity: { '@id': `${url}#video` } } : {}),
  };
  const graph = [
    { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: C.SITE.name, publisher: joao },
    webpage,
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t(C.VIDEO_PAGE.breadcrumbHome), item: pageUrl(lang) },
        { '@type': 'ListItem', position: 2, name: t(C.VIDEO_PAGE.breadcrumbVideo), item: url },
      ],
    },
    { '@type': 'Person', '@id': `${ORIGIN}/#joao`, name: C.SITE.name, url: `${ORIGIN}/` },
    ...(ready ? [videoObject(lang, transcript)] : []),
  ];
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/<\//g, '<\\/');
  const note = ready ? '' : '  <!-- VideoObject: ainda não publicado. Depois do render, copie o MP4 para assets/video/, preencha VIDEO (duração e data) em src/content.mjs e rode: node tools/build.mjs -->\n';
  if (!ready) warnings.push(`${VIDEO_PATH[lang]}: sem VideoObject, sem og:video e sem entrada de vídeo no sitemap (falta o MP4 ou VIDEO.duration/uploadDate ainda são placeholders).`);
  return `${note}  <script type="application/ld+json">${json}</script>`;
}

// ------------------------------------------------------------------ <head> ----
const CSS = minifyCss(readFileSync(join(ROOT, 'styles.css'), 'utf8'));
const FONT = '/assets/fonts/archivo-latin-wght-normal.woff2';

function head({ key, lang, title, description, ogType = 'website', image, imageAlt, imageSize = [1200, 630], extra = '', preload = '' }) {
  const url = urlOf(key, lang);
  const other = lang === 'pt' ? 'en' : 'pt';
  const both = bilingual(key);
  return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <script>document.documentElement.classList.add('js')</script>
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">
${both ? `${ALTERNATES.map(([hl, l]) => `  <link rel="alternate" hreflang="${hl}" href="${urlOf(key, l)}">`).join('\n')}\n` : ''}  <meta name="robots" content="max-image-preview:large">
  <meta name="author" content="${esc(C.SITE.fullName)}">
  <meta name="theme-color" content="${key === 'home' ? '#0a1971' : '#f7fcfb'}">

  <meta property="og:type" content="${ogType}">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${abs(image)}">
  <meta property="og:image:width" content="${imageSize[0]}">
  <meta property="og:image:height" content="${imageSize[1]}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:alt" content="${esc(imageAlt)}">
  <meta property="og:locale" content="${C.META.ogLocale[lang]}">${both ? `
  <meta property="og:locale:alternate" content="${C.META.ogLocale[other]}">` : ''}
  <meta property="og:site_name" content="${esc(C.SITE.name)}">${extra}

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${abs(image)}">
  <meta name="twitter:image:alt" content="${esc(imageAlt)}">

  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
${preload}
  <link rel="preload" href="${FONT}" as="font" type="font/woff2" crossorigin>

  <style>${CSS}</style>
</head>`;
}
const defaultOg = (lang) => ({ image: L(C.META.ogImage, lang), imageAlt: L(C.META.ogImageAlt, lang) });

// ------------------------------------------------------------------ blocos ----
function langSwitch(key, lang) {
  const sw = C.UI.langSwitch[lang];
  const other = lang === 'pt' ? 'en' : 'pt';
  return { ...sw, href: PAGES[key][other] || PAGE_PATH[other] };
}

function siteHeader(lang, key) {
  const sw = langSwitch(key, lang);
  const base = key === 'home' ? '' : PAGE_PATH[lang];
  const links = C.UI.nav.map((n) => `          <li><a href="${n.page ? pathOf(n.page, lang) : base + n.href}"${n.page === key ? ' aria-current="page"' : ''}>${L(n, lang, 'nav')}</a></li>`).join('\n');
  return `  <a class="skip-link" href="#conteudo">${L(C.UI.skip, lang)}</a>

  <header class="site-header" id="site-header">
    <nav class="nav" aria-label="${L(C.UI.navLabel, lang)}">
      <a class="brand" href="${key === 'home' ? '#topo' : PAGE_PATH[lang]}">phellipe.eti.br</a>
      <button class="nav-toggle" type="button" data-menu-toggle aria-label="${L(C.UI.menu, lang)}" aria-expanded="false" aria-controls="nav-menu">
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">
${links}
        </ul>
      </div>
      <a class="lang-toggle" href="${sw.href}" hreflang="${sw.hreflang}" lang="${sw.lang}" aria-label="${sw.aria}">${sw.label}</a>
    </nav>
  </header>`;
}

const whatsappBtn = (lang, cls, label) => `<a class="btn ${cls}" href="${C.SITE.whatsapp}" target="_blank" rel="noopener noreferrer">${L(label, lang)}<span class="visually-hidden"> ${L(C.UI.external, lang)}</span></a>`;

const HERO_SETS = {
  wide: (ext) => [960, 1440, 1986].map((w) => `/assets/work/macau-${w}.${ext} ${w}w`).join(', '),
  tall: (ext) => `/assets/work/macau-retrato-640.${ext}`,
};
function hero(lang) {
  const H = C.HERO;
  return `
    <section class="hero" id="topo" aria-labelledby="hero-title">
      <div class="hero-img">
        <picture>
          <source media="(max-width: 560px)" type="image/avif" srcset="${HERO_SETS.tall('avif')}" width="640" height="1116">
          <source media="(max-width: 560px)" type="image/webp" srcset="${HERO_SETS.tall('webp')}" width="640" height="1116">
          <source type="image/avif" srcset="${HERO_SETS.wide('avif')}" sizes="100vw">
          <img src="/assets/work/macau-1440.webp" srcset="${HERO_SETS.wide('webp')}" sizes="100vw" width="1986" height="1116" fetchpriority="high" alt="${esc(L(H.imageAlt, lang))}">
        </picture>
      </div>
      <div class="hero-copy">
        <h1 id="hero-title">
          <span class="hero-name">${C.SITE.name}</span><span class="visually-hidden">, </span>
          <span class="hero-role">${L(H.role, lang)}</span>
        </h1>
        <p class="hero-statement">${L(H.statement, lang)}</p>
        <p class="hero-cta">${whatsappBtn(lang, 'btn-salt', H.ctaContact)} <a class="btn btn-sea" href="#trabalhos">${L(H.ctaWork, lang)}</a></p>
      </div>
    </section>
    <p class="hero-credit">${L(H.credit, lang)}</p>`;
}

const PHONES = new Set(['quanto-sobra', 'quanto-sobra-simulador', 'mobilidade']);
const SPLIT = new Set(['autopark', 'noitar', 'poquer', 'river-assault']);
const FULL_BLEED = new Set(['wing-5']);
const TANK_SIZES = {
  maintenance: '(max-width: 820px) 135vw, 57vw',
  'maintenance-tv': '(max-width: 1080px) 98vw, 60vw',
  'quanto-sobra': '(max-width: 820px) 70vw, 23vw',
  'quanto-sobra-simulador': '(max-width: 1080px) 60vw, 25vw',
  'insta-ofertas': '(max-width: 820px) 140vw, 61vw',
  mobilidade: '(max-width: 1080px) 70vw, 24vw',
  'nautra-rh': '(max-width: 1080px) 80vw, 33vw',
  'wing-5': '(max-width: 820px) 135vw, 99vw',
  'poquer-filme': '(max-width: 1080px) 98vw, 70vw',
};

function tank(w, lang) {
  const t = (v) => L(v, lang, w.id);
  const sizes = TANK_SIZES[w.id] || '(max-width: 1080px) 98vw, 66vw';
  if (w.steps) {
    const steps = w.steps.map((s) => `
          <li class="step"><p>${t(s.text)}</p><div class="shot">${picture(s.shot, lang, { sizes: '(max-width: 820px) 68vw, 20vw' })}</div></li>`).join('');
    return `
        <div class="tank tank-part tank-${w.id}" id="${w.id}">
          <ol class="steps" tabindex="0" aria-label="${esc(lang === 'pt' ? 'Do defeito ao serviço registrado' : 'From fault to finished work order')}">${steps}
          </ol>
        </div>`;
  }
  const shots = (w.shots || []).map((s) => picture(s, lang, { sizes })).join('');
  const shotCls = `tank-shot shot${PHONES.has(w.id) ? ' shot-phone' : ''}`;
  if (w.part) {
    const cap = `<figcaption class="tank-caption">${t(w.caption)}</figcaption>`;
    const img = `<div class="${shotCls}">${shots}</div>`;
    return `
        <figure class="tank tank-part tank-${w.id}${w.cover ? ' tank-cover' : ''}" id="${w.id}">
          ${w.cover ? img + cap : cap + img}
        </figure>`;
  }
  const split = SPLIT.has(w.id);
  const links = [
    w.casePage ? `<a href="${pathOf(w.casePage, lang)}">${t(C.CASE_UI.more)}<span class="visually-hidden">: ${t(w.title)}</span></a>` : '',
    ...(w.links || []).map((l) => extLink(l.href, t(l), lang, { hreflang: l.hreflang })),
    w.play ? `<a class="btn btn-play" href="${w.play.href}" hreflang="pt-BR">${t(w.play)}</a>` : '',
  ].filter(Boolean).join('\n              ');
  const headBlock = `<h3 class="tank-title">${t(w.title)}</h3>
              <p class="tank-status">${t(w.status)}</p>`;
  const body = `<p class="tank-text">${t(w.text)}</p>
              <p class="tank-tech">${w.tech}</p>${w.credit ? `
              <p class="tank-credit">${t(w.credit)}</p>` : ''}${links ? `
              <p class="tank-links">${links}</p>` : ''}`;
  const copy = split
    ? `<div class="tank-copy"><div>${headBlock}</div><div>${body}</div></div>`
    : `<div class="tank-copy">${headBlock}
              ${body}</div>`;
  const shot = w.strip
    ? `<ol class="strip">${w.strip.map((x) => `
            <li>${picture(x.shot, lang, { sizes: '(max-width: 820px) 46vw, 20vw' })}<span>${t(x.label)}</span></li>`).join('')}
          </ol>`
    : `<div class="${shotCls}">${shots}</div>`;
  return `
        <article class="tank tank-${w.id}${split ? ' tank-split' : ''}${FULL_BLEED.has(w.id) ? ' tank-full' : ''}" id="${w.id}">
          ${split ? shot + copy : copy + shot}
        </article>`;
}

function work(lang) {
  const s = C.SECTIONS.work;
  const O = C.WORK.others;
  const others = `
        <section class="tank tank-others" aria-labelledby="outros-title">
          <h3 id="outros-title">${L(O.title, lang)}</h3>
          <ul class="others-list">${O.items.map((o) => `
            <li id="${o.id}"><h4>${o.title}</h4><p>${L(o.text, lang)}</p></li>`).join('')}
          </ul>
        </section>`;
  return `
    <section id="${s.id}" aria-labelledby="${s.id}-title">
      <div class="work-head">
        <h2 class="section-title" id="${s.id}-title">${L(s.title, lang)}</h2>
        <p class="section-note">${L(C.WORK.note, lang)}</p>
      </div>
      <div class="quilt">${C.WORK.tanks.map((w) => tank(w, lang)).join('')}${others}
      </div>
    </section>`;
}

function games(lang) {
  const s = C.SECTIONS.games;
  return `
    <section id="${s.id}" aria-labelledby="${s.id}-title">
      <div class="work-head">
        <h2 class="section-title section-title-big" id="${s.id}-title">${L(s.title, lang)}</h2>
        <p class="section-note">${L(C.WORK.games.note, lang)}</p>
      </div>
      <div class="quilt">${C.WORK.games.tanks.map((w) => tank(w, lang)).join('')}
      </div>
    </section>`;
}

function clients(lang) {
  const s = C.SECTIONS.clients;
  return `
    <section class="section" id="${s.id}" aria-labelledby="${s.id}-title">
      <h2 class="section-title" id="${s.id}-title">${L(s.title, lang)}</h2>
      <p class="section-note">${L(C.WORK.clients.note, lang)}</p>
      <div class="rows">${C.WORK.clients.items.map((w) => `
        <article class="row" id="${w.id}">
          <h3>${L(w.title, lang)}</h3>
          <div><p>${L(w.text, lang, w.id)}</p><p class="row-tech">${w.tech}</p></div>
        </article>`).join('')}
      </div>
    </section>`;
}

function ufersa(lang) {
  const s = C.SECTIONS.ufersa;
  const U = C.WORK.ufersa;
  return `
    <section class="band band-mangrove" id="${s.id}" aria-labelledby="${s.id}-title">
      <h2 class="section-title" id="${s.id}-title">${L(s.title, lang)}</h2>
      <p class="band-lede">${L(U.text, lang)}</p>
      <span id="publicacoes"></span><a class="band-link" id="documentos" href="${pathOf('records', lang)}">${L(U.docsLink, lang)}</a>
      <ul class="ufersa-list">${U.items.map((w) => `
        <li id="${w.id}">
          <h3>${L(w.title, lang)}</h3>
          <p>${L(w.text, lang, w.id)}</p>${(w.links || []).map((l) => `
          <p>${extLink(l.href, L(l, lang), lang, { hreflang: l.hreflang })}</p>`).join('')}
        </li>`).join('')}
      </ul>
    </section>`;
}

/** Âncoras internas dos textos apontam para a home quando o texto sai em outra página. */
const fromHome = (html, lang) => html.replace(/href="#/g, `href="${PAGE_PATH[lang]}#`);

function servicesList(lang, onHome = true) {
  return `<ul class="services-list">${C.SERVICES.items.map((it) => `
          <li><h3>${L(it.title, lang)}</h3><p>${onHome ? L(it.text, lang) : fromHome(L(it.text, lang), lang)}</p></li>`).join('')}
        </ul>`;
}
function services(lang) {
  const s = C.SECTIONS.services;
  return `
    <section class="section" id="${s.id}" aria-labelledby="${s.id}-title">
      <div class="services">
        <h2 class="section-title" id="${s.id}-title">${L(s.title, lang)}</h2>
        ${servicesList(lang)}
      </div>
    </section>`;
}

const PORTRAIT_SIZES = '(max-width: 820px) 320px, 480px';
const PORTRAIT_SRCSET = (ext) => [320, 480, 640].map((w) => `/assets/joao-phellipe-${w}.${ext} ${w}w`).join(', ');
function about(lang) {
  const s = C.SECTIONS.about;
  const p = C.SECTIONS.path;
  const P = C.PATH;
  const dur = durationLabel(lang);
  return `
    <section class="section" id="${s.id}" aria-labelledby="${s.id}-title">
      <div class="about">
        <div class="portrait"><picture>
          <source type="image/avif" srcset="${PORTRAIT_SRCSET('avif')}" sizes="${PORTRAIT_SIZES}">
          <source type="image/webp" srcset="${PORTRAIT_SRCSET('webp')}" sizes="${PORTRAIT_SIZES}">
          <img src="${C.SITE.photo.jpg}" width="${C.SITE.photo.width}" height="${C.SITE.photo.height}" loading="lazy" decoding="async" alt="${esc(L(C.PORTRAIT_ALT, lang))}">
        </picture></div>
        <div class="about-copy">
          <h2 class="section-title" id="${s.id}-title">${L(s.title, lang)}</h2>${C.ABOUT.map((a) => `
          <p>${L(a, lang)}</p>`).join('')}
          <p class="about-video" id="video"><a href="${VIDEO_PATH[lang]}">${L(C.ABOUT_VIDEO, lang).replace('{d}', dur || 'MP4')}</a></p>
        </div>
      </div>
    </section>

    <section class="section" id="${p.id}" aria-labelledby="${p.id}-title">
      <h2 class="section-title" id="${p.id}-title">${L(p.title, lang)}</h2>
      <div class="path">
        <div>
          <h3>${L(P.expLabel, lang)}</h3>
          <ol class="timeline">${P.timeline.map((it) => `
            <li><span class="timeline-period">${L(it.period, lang).replace(' — ', '–')}</span><div><h4>${L(it.role, lang)}</h4><p>${L(it.text, lang)}</p></div></li>`).join('')}
          </ol>
        </div>
        <div>
          <h3>${L(P.eduLabel, lang)}</h3>
          <ul class="edu">${P.education.map((e) => `
            <li><strong>${L(e.degree, lang)}</strong><span>${L(e.meta, lang)}</span></li>`).join('')}
          </ul>
        </div>
      </div>
    </section>`;
}

function faq(lang, onHome = true) {
  const s = C.SECTIONS.faq;
  return `
    <section class="section" id="${s.id}" aria-labelledby="${s.id}-title">
      <h2 class="section-title" id="${s.id}-title">${L(s.title, lang)}</h2>
      <div class="faq">${C.FAQ.map((f) => `
        <div><h3>${L(f.q, lang)}</h3><p>${onHome ? L(f.a, lang) : fromHome(L(f.a, lang), lang)}</p></div>`).join('')}
      </div>
    </section>`;
}

function contact(lang) {
  const s = C.SECTIONS.contact;
  const K = C.CONTACT;
  const t = (v) => L(v, lang, 'CONTACT');
  const profiles = Object.entries(C.PROFILES).filter(([, href]) => href)
    .map(([key, href]) => `<li>${extLink(href, K.profiles[key].label, lang, { hreflang: undefined })}</li>`).join('\n        ');
  return `
    <section class="contact on-sea" id="${s.id}" aria-labelledby="${s.id}-title">
      <div>
        <h2 id="${s.id}-title">${t(s.title)}</h2>
        <p class="contact-note">${t(K.note)}</p>
        <p class="contact-actions">${whatsappBtn(lang, 'btn-salt', K.whatsapp)} <a class="btn btn-line" href="mailto:${C.SITE.email}">${C.SITE.email}</a></p>
      </div>
      <div class="vcard">
        <img src="${t(K.qr)}" width="200" height="200" alt="${esc(t(K.qrAlt))}" loading="lazy" decoding="async">
        <p class="vcard-save">${t(K.qrCaption)}, ${lang === 'pt' ? 'ou' : 'or'} <a href="${t(K.vcf)}" download>${lang === 'pt' ? 'baixe o cartão' : 'download the card'}</a>.</p>
        <p class="vcard-phone">${K.phone.display.replace(/ /g, '&nbsp;')}</p>
      </div>
      <ul class="profiles">
        ${profiles}
      </ul>
    </section>`;
}

function footer(lang, key) {
  const sw = langSwitch(key, lang);
  const items = [
    key === 'home' ? `<a href="#topo">${L(C.FOOTER.top, lang)}</a>` : `<a href="${PAGE_PATH[lang]}">${L(C.VIDEO_PAGE.back, lang)}</a>`,
    lang === 'pt' && key !== 'services' ? `<a href="${pathOf('services', 'pt')}">Serviços em Mossoró</a>` : '',
    `<a href="${VIDEO_PATH[lang]}">${L(C.FOOTER.video, lang)}</a>`,
    `<a href="${sw.href}" hreflang="${sw.hreflang}" lang="${sw.lang}">${sw.footer}</a>`,
  ].filter(Boolean);
  return `  <footer class="site-footer on-sea">
    <p>© ${C.SITE.year} ${C.SITE.fullName}</p>
    <ul class="footer-links">${items.map((i) => `<li>${i}</li>`).join('')}</ul>
  </footer>`;
}

const GENERATED = 'Gerado por tools/build.mjs a partir de src/content.mjs e styles.css. Não edite este arquivo: edite a fonte e rode `node tools/build.mjs`.';

function shell({ lang, key, headHtml, main, ld, bodyCls = '', mainCls = '' }) {
  return `<!doctype html>
<!-- ${GENERATED} -->
<html lang="${HTML_LANG[lang]}">
${headHtml}
<body${bodyCls ? ` class="${bodyCls}"` : ''}>
${siteHeader(lang, key)}

  <main id="conteudo"${mainCls ? ` class="${mainCls}"` : ''}>
${typo(main)}

  </main>

${footer(lang, key)}

${ld}
  <script src="/script.js" defer onerror="document.documentElement.classList.remove('js')"></script>
</body>
</html>
`;
}

// ----------------------------------------------------------------- páginas ----
function homePage(lang) {
  const preload = `  <link rel="preload" as="image" type="image/avif" fetchpriority="high" media="(max-width: 560px)" href="${HERO_SETS.tall('avif')}">
  <link rel="preload" as="image" type="image/avif" fetchpriority="high" media="(min-width: 560.02px)" imagesrcset="${HERO_SETS.wide('avif')}" imagesizes="100vw">`;
  return shell({
    lang, key: 'home', bodyCls: 'has-hero',
    headHtml: head({
      key: 'home', lang, title: L(C.META.title, lang), description: L(C.META.description, lang), ogType: 'profile', ...defaultOg(lang), preload,
      extra: `
  <meta property="profile:first_name" content="${esc(C.SITE.givenName)}">
  <meta property="profile:last_name" content="${esc(C.SITE.familyName)}">`,
    }),
    main: [hero, work, clients, games, services, ufersa, about, faq, contact].map((f) => f(lang)).join('\n'),
    ld: homeJsonLd(lang),
  });
}

function casePage(id, lang) {
  const K = C.CASES[id];
  const t = (v) => L(v, lang, `CASES.${id}`);
  const ids = Object.keys(C.CASES);
  const next = ids[(ids.indexOf(id) + 1) % ids.length];
  const phone = K.color === 'quanto-sobra';
  const block = (b) => {
    const shots = (b.shots || []).map((n) => picture(SHOTS[n], lang, { sizes: b.wide ? '92vw' : '(max-width: 820px) 45vw, 272px' })).join('\n          ');
    return `
      <section class="case-block${b.wide ? ' case-block-wide' : ''}">
        <div><h2>${t(b.h)}</h2>${b.p.map((p) => `
          <p>${t(p)}</p>`).join('')}</div>${shots ? `
        <div class="case-shots">
          ${shots}
        </div>` : ''}
      </section>`;
  };
  const links = K.links.map((l) => extLink(l.href, t(l), lang, { hreflang: l.hreflang })).join('\n        ');
  const main = `
    <article>
      <header class="case-head case-${K.color}">
        <div class="page-head">
          <p class="case-name">${K.app.name}</p>
          <h1 class="page-title">${t(K.h1)}</h1>
          <p class="page-lede">${t(K.lede)}</p>
          <p class="tank-links">${links}</p>
        </div>
        <div class="tank-shot shot${phone ? ' shot-phone' : ''}">${picture(SHOTS[K.hero], lang, { sizes: phone ? '(max-width: 820px) 70vw, 384px' : '(max-width: 820px) 95vw, 49vw', eager: true })}</div>
      </header>${K.blocks.map(block).join('')}
      <div class="case-end">
        <p>${t(C.CASE_UI.tech)} ${K.tech}.</p>
        <a href="${pathOf(next, lang)}">${t(C.CASE_UI.next)}: ${C.CASES[next].app.name}</a>
        <a href="${PAGE_PATH[lang]}#trabalhos">${t(C.CASE_UI.back)}</a>
      </div>
    </article>
${contact(lang)}`;
  const url = urlOf(id, lang);
  const app = {
    '@type': 'SoftwareApplication', '@id': `${url}#app`, name: K.app.name, applicationCategory: K.app.category, operatingSystem: K.app.os,
    url: K.app.url, description: t(K.description), inLanguage: 'pt-BR', creator: JOAO, ...(K.app.sameAs ? { sameAs: K.app.sameAs } : {}),
  };
  return shell({
    lang, key: id, mainCls: 'inner',
    headHtml: head({ key: id, lang, title: t(K.title), description: t(K.description), ogType: 'article', image: `/assets/social/og-${id}-${lang}-1200x630.jpg`, imageAlt: `${K.app.name}: ${t(K.h1)}` }),
    main,
    ld: innerJsonLd({ key: id, lang, title: t(K.title), description: t(K.description), crumb: K.app.name, mainEntity: { '@id': `${url}#app` }, extra: [app] }),
  });
}

function recordsPage(lang) {
  const R = C.RECORDS;
  const t = (v) => L(v, lang, 'RECORDS');
  const docs = C.DOCS.items.map((d) => `
      <li class="doc"><p class="doc-period">${t(d.period)}</p><div class="doc-body">
        <h3>${t(d.title)}</h3>
        <p>${t(d.text)}</p>
        <ul>${d.links.map((l) => `<li>${extLink(l.href, t(l), lang, { hreflang: 'pt-BR' })}</li>`).join('')}</ul>
      </div></li>`).join('');
  const pubs = C.PUBS.map((p) => `
      <li class="doc"><p class="doc-period">${p.year}</p><div class="doc-body">
        <h3${p.titleLang !== HTML_LANG[lang] ? ` lang="${p.titleLang}"` : ''}>${p.title}</h3>
        <p>${t(p.meta)}</p>
        <p>${extLink(`https://doi.org/${p.doi}`, `DOI ${p.doi}`, lang)}</p>
      </div></li>`).join('');
  const main = `
    <header class="page-head">
      <h1 class="page-title">${t(R.h1)}</h1>
      <p class="page-lede">${t(C.DOCS.intro)}</p>
    </header>
    <section aria-labelledby="docs-title">
      <h2 class="doc-group" id="docs-title">${t(C.SECTIONS.docs.title)}</h2>
      <ol class="doc-list">${docs}
      </ol>
    </section>
    <section aria-labelledby="publicacoes-title" id="publicacoes">
      <h2 class="doc-group" id="publicacoes-title">${t(C.SECTIONS.pubs.title)}</h2>
      <ol class="doc-list">${pubs}
      </ol>
    </section>
${contact(lang)}`;
  const articles = C.PUBS.map((p) => ({ '@type': p.book ? 'Chapter' : 'ScholarlyArticle', ...(p.book ? { isPartOf: { '@type': 'Book', name: p.book } } : {}), '@id': `https://doi.org/${p.doi}`, name: p.title, datePublished: p.year, inLanguage: p.titleLang, sameAs: `https://doi.org/${p.doi}`, author: JOAO }));
  return shell({
    lang, key: 'records', mainCls: 'inner',
    headHtml: head({ key: 'records', lang, title: t(R.title), description: t(R.description), ...defaultOg(lang) }),
    main,
    ld: innerJsonLd({ key: 'records', lang, title: t(R.title), description: t(R.description), crumb: t(R.h1), extra: articles, type: 'CollectionPage' }),
  });
}

function servicesPage() {
  const S = C.SERVICES_PAGE;
  const url = urlOf('services', 'pt');
  const main = `
    <header class="page-head">
      <h1 class="page-title">${S.h1.pt}</h1>
      <p class="page-lede">${S.lede.pt}</p>
      <p class="hero-cta">${whatsappBtn('pt', '', C.CONTACT.whatsapp)} <a href="mailto:${C.SITE.email}">${C.SITE.email}</a></p>
    </header>
    <section class="section section-first" aria-labelledby="oferta-title">
      <div class="services">
        <h2 class="section-title" id="oferta-title">${C.SECTIONS.services.title.pt}</h2>
        ${servicesList('pt', false)}
      </div>
    </section>
    <section class="section" aria-labelledby="prova-title">
      <h2 class="section-title" id="prova-title">${S.proofTitle.pt}</h2>
      <p class="page-lede">${S.proof.pt}</p>
    </section>
${faq('pt', false)}
${contact('pt')}`;
  const service = {
    '@type': 'Service', '@id': `${url}#servico`, name: S.title.pt, serviceType: 'Desenvolvimento de software sob medida', description: S.description.pt, url,
    provider: JOAO, areaServed: [{ '@type': 'City', name: 'Mossoró', sameAs: 'https://www.wikidata.org/wiki/Q694845' }, { '@type': 'Country', name: 'Brasil' }],
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: C.SITE.whatsapp, servicePhone: { '@type': 'ContactPoint', telephone: C.SITE.phone, contactType: 'sales' } },
  };
  return shell({
    lang: 'pt', key: 'services', mainCls: 'inner',
    headHtml: head({ key: 'services', lang: 'pt', title: S.title.pt, description: S.description.pt, ...defaultOg('pt') }),
    main,
    ld: innerJsonLd({ key: 'services', lang: 'pt', title: S.title.pt, description: S.description.pt, crumb: 'Serviços', mainEntity: { '@id': `${url}#servico` }, extra: [service] }),
  });
}

/** Página de exibição do vídeo (/video/, /en/video/): o vídeo é o conteúdo principal. */
function videoPage(lang) {
  const t = (v, w) => L(v, lang, w);
  const V = C.VIDEO_UI;
  const P = C.VIDEO_PAGE;
  const f = C.VIDEO.files[lang];
  const transcript = transcriptFromVtt(lang);
  const ready = videoReady(lang);
  const chapters = chaptersOf(lang).map((c) => `
          <li><a href="?t=${c.t}" data-t="${c.t}"><span class="chapter-time">${clock(c.t)}</span><span class="chapter-name">${esc(c.name)}</span></a></li>`).join('');
  const paras = transcript.paragraphs.map((p) => `          <p>${esc(p)}</p>`).join('\n');
  const main = `
    <article class="watch"><div class="watch-wrap">
      <h1 class="watch-title">${esc(t(C.VIDEO.name))}</h1>
      <div class="video-frame">
        <video id="video-apresentacao" controls playsinline preload="none" width="1280" height="720" poster="${f.poster}" data-watch aria-describedby="watch-intro">
          <source src="${f.mp4}" type="video/mp4">
          <track kind="captions" srclang="${HTML_LANG[lang]}" label="${t(V.trackLabel)}" src="${f.vtt}" default>
          <p>${t(V.noVideo)}${ready ? ` <a href="${f.mp4}">${t(P.download)}</a>` : ''}</p>
        </video>
        <div class="video-fallback" role="status" data-msg="${esc(t(V.fallback))}"></div>
      </div>
      <p class="watch-intro" id="watch-intro">${t(P.intro)}</p>
      <section class="watch-section" aria-labelledby="capitulos-title">
        <h2 class="watch-h2" id="capitulos-title">${t(P.chaptersLabel)}</h2>
        <ol class="chapters">${chapters}
        </ol>
      </section>${paras ? `
      <section class="watch-section" aria-labelledby="transcricao-title">
        <h2 class="watch-h2" id="transcricao-title">${t(P.transcriptLabel)}</h2>
        <div class="watch-transcript">
${paras}
        </div>
      </section>` : ''}
      <p class="watch-links">${ready ? `<a class="btn btn-line" href="${f.mp4}" download>${t(P.download)}</a> ` : ''}<a class="btn btn-line" href="${PAGE_PATH[lang]}">${t(P.back)}</a></p>
    </div></article>
${contact(lang)}`;
  const videoMeta = ready ? `
  <meta property="og:video" content="${abs(f.mp4)}">
  <meta property="og:video:type" content="video/mp4">
  <meta property="og:video:width" content="1280">
  <meta property="og:video:height" content="720">` : '';
  return shell({
    lang, key: 'video',
    headHtml: head({
      key: 'video', lang, title: t(P.title), description: t(P.description), ogType: 'video.other', image: f.poster, imageAlt: t(P.posterAlt), imageSize: [1280, 720], extra: videoMeta,
      preload: `  <link rel="preload" as="image" href="${f.poster}" fetchpriority="high">`,
    }),
    main,
    ld: videoJsonLd(lang, transcript),
  });
}

function notFound() {
  const N = C.NOT_FOUND;
  return `<!doctype html>
<!-- ${GENERATED} -->
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <script>document.documentElement.classList.add('js')</script>
  <title>${esc(N.title)}</title>
  <meta name="description" content="${esc(N.description)}">
  <meta name="robots" content="noindex">
  <meta name="theme-color" content="#f7fcfb">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="preload" href="${FONT}" as="font" type="font/woff2" crossorigin>
  <style>${CSS}</style>
</head>
<body>
${siteHeader('pt', 'home').replace(/href="#(?!conteudo)([^"]+)"/g, 'href="/#$1"')}

  <main id="conteudo" class="notfound">
    <h1 class="page-title">${N.h1}</h1>
    <p>${N.text}</p>
    <p lang="en">${N.textEn}</p>
    <div class="notfound-links">
      <a class="btn" href="/">${N.home}</a>
      <a class="btn btn-line" href="/en/" hreflang="en" lang="en">${N.homeEn}</a>
    </div>
  </main>

${footer('pt', 'records').replace(/href="\/en\/records\/"/, 'href="/en/"')}
  <script src="/script.js" defer onerror="document.documentElement.classList.remove('js')"></script>
</body>
</html>
`;
}

function sitemap() {
  const entry = (key, lang) => {
    const alt = bilingual(key) ? ALTERNATES.map(([hl, l]) => `
    <xhtml:link rel="alternate" hreflang="${hl}" href="${urlOf(key, l)}"/>`).join('') : '';
    const images = {
      home: [C.SITE.photo.jpg, '/assets/work/macau-1986.webp', ...TANKS.flatMap((t) => [...(t.shots || []), ...(t.strip || []).map((x) => x.shot)].map((s) => `/assets/work/${s.name}-${s.widths[s.widths.length - 1]}.webp`))],
      ...Object.fromEntries(Object.entries(C.CASES).map(([id, c]) => [id, [c.hero, ...c.blocks.flatMap((b) => b.shots || [])].map((n) => `/assets/work/${n}-${SHOTS[n].widths[SHOTS[n].widths.length - 1]}.webp`)])),
    }[key] || [];
    let video = '';
    if (key === 'video') {
      const f = C.VIDEO.files[lang];
      const seconds = isoSeconds(videoDuration(lang));
      if (videoReady(lang) && seconds) video = `
    <video:video>
      <video:thumbnail_loc>${abs(f.poster)}</video:thumbnail_loc>
      <video:title>${esc(L(C.VIDEO.name, lang))}</video:title>
      <video:description>${esc(L(C.VIDEO.description, lang))}</video:description>
      <video:content_loc>${abs(f.mp4)}</video:content_loc>
      <video:duration>${seconds}</video:duration>
      <video:publication_date>${C.VIDEO.uploadDate}</video:publication_date>
    </video:video>`;
    }
    return `
  <url>
    <loc>${urlOf(key, lang)}</loc>
    <lastmod>${C.SITE.updated}</lastmod>${alt}${images.map((i) => `
    <image:image><image:loc>${abs(i)}</image:loc></image:image>`).join('')}${video}
  </url>`;
  };
  const urls = Object.keys(PAGES).flatMap((key) => LANGS.filter((l) => PAGES[key][l]).map((l) => entry(key, l))).join('');
  const game = existsSync(join(ROOT, 'jogos/poker-saloon/index.html')) ? `
  <url>
    <loc>${ORIGIN}/jogos/poker-saloon/</loc>
    <lastmod>${C.SITE.updated}</lastmod>
    <image:image><image:loc>${ORIGIN}/assets/social/og-poker-saloon-1200x630.jpg</image:loc></image:image>
  </url>` : '';
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">${urls}${game}
</urlset>
`;
}

function manifest() {
  return `${JSON.stringify({
    lang: 'pt-BR',
    dir: 'ltr',
    name: 'João Phellipe — Engenheiro de Software Sênior',
    short_name: 'João Phellipe',
    description: C.META.description.pt,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#f7fcfb',
    theme_color: '#0a1971',
    icons: [
      { src: '/assets/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { src: '/assets/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/assets/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/assets/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }, null, 2)}\n`;
}

// ------------------------------------------------------------------- saída ----
function write(rel, content) {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content, 'utf8');
  console.log(`  ${rel.padEnd(42)} ${(Buffer.byteLength(content) / 1024).toFixed(1)} KB`);
}

/** Confere se todo caminho local referenciado no HTML existe em disco. */
function checkLocalRefs(rel, html) {
  const refs = new Set();
  for (const m of html.matchAll(/\s(?:src|href|poster|data-poster|srcset|imagesrcset)="([^"]+)"/g)) {
    for (const part of m[1].split(',')) {
      const ref = part.trim().split(/\s+/)[0];
      if (ref.startsWith('/') && !ref.startsWith('//')) refs.add(ref.split('#')[0]);
    }
  }
  // URLs absolutas de arquivos do próprio site: og:image, twitter:image e as do JSON-LD
  const own = ORIGIN.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const m of html.matchAll(new RegExp(`${own}(/[^"#?\\s]+\\.(?:jpg|jpeg|png|webp|avif|svg|mp4|vtt|vcf))`, 'g'))) refs.add(m[1]);
  for (const ref of refs) {
    if (ref.endsWith('/')) continue; // páginas (/, /en/, /video/, /en/video/): geradas neste mesmo build
    if (!existsSync(join(ROOT, ref))) warnings.push(`${rel}: ${ref} ainda não existe${ref.endsWith('.mp4') ? ' (vídeo a renderizar: até lá, a página não publica o VideoObject nem o link de download)' : ''}.`);
  }
}

console.log('build phellipe.eti.br');
const RENDER = {
  home: homePage,
  video: videoPage,
  records: recordsPage,
  services: servicesPage,
  ...Object.fromEntries(Object.keys(C.CASES).map((id) => [id, (lang) => casePage(id, lang)])),
};
for (const [key, render] of Object.entries(RENDER)) {
  for (const lang of LANGS) {
    if (!PAGES[key][lang]) continue;
    const rel = `${PAGES[key][lang].slice(1)}index.html`;
    const html = render(lang);
    write(rel, html);
    checkLocalRefs(rel, html);
  }
}
write('404.html', notFound());
write('sitemap.xml', sitemap());
write('site.webmanifest', manifest());
write(`${C.SITE.indexNowKey}.txt`, C.SITE.indexNowKey);

if (videoPlaceholdersPending()) {
  warnings.push('VIDEO.duration / VIDEO.uploadDate ainda são {{VIDEO_DURATION}} / {{VIDEO_UPLOAD_DATE}} (src/content.mjs).');
}
if (warnings.length) {
  console.log('\nPENDÊNCIAS:');
  for (const w of [...new Set(warnings)]) console.log(`  - ${w}`);
}
