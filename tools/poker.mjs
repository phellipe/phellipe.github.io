// Importa o Poker Saloon para /jogos/poker-saloon/.
// Uso: node tools/poker.mjs <pasta do projeto do jogo>
// Copia só o que o jogo publicado precisa (pacote, CSS, arte, vozes e licenças) e ajusta o <head>.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, WORK } from '../src/content.mjs';

const from = process.argv[2];
if (!from) throw new Error('Informe a pasta do jogo: node tools/poker.mjs <pasta>');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'jogos/poker-saloon');
const url = 'https://phellipe.eti.br/jogos/poker-saloon/';

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'src'), { recursive: true });
cpSync(join(from, 'game.bundle.js'), join(out, 'game.bundle.js'));
for (const f of readdirSync(join(from, 'src'))) if (f.endsWith('.css')) cpSync(join(from, 'src', f), join(out, 'src', f));
cpSync(join(from, 'assets'), join(out, 'assets'), { recursive: true, filter: (f) => !/\.(md|DS_Store)$/.test(f) && !f.endsWith('/score') });

const game = WORK.games.tanks.find((t) => t.id === 'poquer');
const title = 'Poker Saloon: Texas Hold’em em 3D no navegador';
const description = 'Jogue Texas Hold’em em 3D no navegador, sem cadastro: cinco rivais, campanha de velho oeste e um filme interativo. As fichas são virtuais. Por João Phellipe.';
const image = 'https://phellipe.eti.br/assets/social/og-poker-saloon-1200x630.jpg';
const ld = {
  '@context': 'https://schema.org', '@type': 'VideoGame', '@id': `${url}#jogo`, name: game.title, url, description, inLanguage: 'pt-BR', image,
  gamePlatform: 'Web', applicationCategory: 'GameApplication', operatingSystem: 'Web', isAccessibleForFree: true,
  creator: { '@type': 'Person', '@id': 'https://phellipe.eti.br/#joao', name: SITE.name, url: 'https://phellipe.eti.br/' },
};
const swap = (html, a, b) => { if (!html.includes(a)) throw new Error(`O index.html do jogo mudou: não achei ${a}`); return html.replace(a, () => b); };

let html = readFileSync(join(from, 'index.html'), 'utf8');
html = swap(html, '<!doctype html>', '<!doctype html>\n<!-- Gerado por tools/poker.mjs. Não edite: mude o projeto do jogo e importe de novo. -->');
html = swap(html, "<title>Texas Hold'em · No Limit</title>", `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:locale" content="pt_BR" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(ld)}</script>`);
html = swap(html, '<script src="game.bundle.js" defer></script>', `<style>
      .portfolio { position: absolute; z-index: 5; top: 14px; left: 18px; padding: 6px 0; color: #f6ead3; font: 600 14px/1.3 Outfit, system-ui, sans-serif; text-underline-offset: 3px; text-shadow: 0 1px 6px #000; }
      .portfolio:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
      .carregando { position: fixed; z-index: 60; left: 50%; bottom: max(16px, env(safe-area-inset-bottom)); translate: -50%; padding: 9px 16px; background: #150d08; color: #f6ead3; font: 600 15px/1.3 Outfit, system-ui, sans-serif; text-align: center; }
    </style>
    <script src="game.bundle.js" defer onload="document.getElementById('carregando').remove()" onerror="document.getElementById('carregando').textContent = 'O jogo não carregou. Recarregue a página.'"></script>`);
html = swap(html, '<body>', `<body>
    <p class="carregando" id="carregando" role="status">Carregando o jogo (13 MB)…</p>`);
html = swap(html, '<div id="dust" aria-hidden="true"></div>', `<div id="dust" aria-hidden="true"></div>
        <a class="portfolio" href="/#poquer">phellipe.eti.br</a>`);
writeFileSync(join(out, 'index.html'), html);

writeFileSync(join(out, 'CREDITOS.txt'), `Poker Saloon, por João Phellipe
${url}

Ilustrações geradas com ImageGen (IA).
Vozes sintéticas: Qwen3-TTS e OmniVoice BR-PT v1.5 (Apache 2.0).
Música original, com notas isoladas de bibliotecas CC0 1.0.

Efeitos da rua, Freesound, CC0 1.0:
- "Crowd in panic", IENBA, https://freesound.org/people/IENBA/sounds/491405/
- "woman scream.wav", starnezio, https://freesound.org/people/starnezio/sounds/609973/
- "wood_18c_trekkingboots_run.wav", sturmankin, https://freesound.org/people/sturmankin/sounds/273409/
- "Footsteps Running On Wooden Floor Fast Pace.wav", ralph.whitehead, https://freesound.org/people/ralph.whitehead/sounds/565713/

Three.js: licença MIT, em assets/three-LICENSE.txt.
Fontes Cinzel, Oswald, Outfit e Rye: SIL Open Font License, em assets/*-OFL.txt.
`);
console.log('Poker Saloon importado em jogos/poker-saloon/');
