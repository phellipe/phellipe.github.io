/* =================================================================
   phellipe.eti.br — interactions
   Header state, mobile menu and the video page (chapters, ?t=).
   Every page works without this file: nothing is hidden waiting for it.
   Each page is static in its own language (/ = pt-BR, /en/ = en):
   nothing here translates or redirects content.
   Vanilla JS, no dependencies, no third-party requests.
   ================================================================= */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasIO = 'IntersectionObserver' in window;

  /* ---------- Header background on scroll ---------- */
  // A 24px sentinel at the top of the page: when it leaves the viewport the
  // header gets its background. No scroll listener and no forced layout at boot.
  function initHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    if (!hasIO) {
      const update = () => header.classList.toggle('scrolled', window.scrollY > 24);
      window.addEventListener('scroll', update, { passive: true });
      requestAnimationFrame(update);
      return;
    }
    const sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:24px;pointer-events:none;';
    document.body.prepend(sentinel);
    new IntersectionObserver(([entry]) => {
      header.classList.toggle('scrolled', !entry.isIntersecting);
    }).observe(sentinel);
  }

  /* ---------- Nav: mobile menu + active link ---------- */
  function initNav() {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('[data-menu-toggle]');
    const menu = document.getElementById('nav-menu');

    if (header && toggle && menu) {
      const close = () => {
        header.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
      };
      toggle.addEventListener('click', () => {
        const open = header.classList.toggle('menu-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
      menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
      // Escape closes the open menu and returns focus to its button
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && header.classList.contains('menu-open')) {
          close();
          toggle.focus();
        }
      });
    }

    const links = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    const sections = new Map();
    links.forEach((link) => {
      const section = document.getElementById(link.getAttribute('href').slice(1));
      if (section) sections.set(section, link);
    });

    if (sections.size && hasIO) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          sections.get(entry.target).classList.toggle('active', entry.isIntersecting);
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      sections.forEach((_, section) => io.observe(section));
    }
  }

  /* ---------- Video: friendly fallback when the MP4 can't be loaded ---------- */
  // If the MP4 can't be loaded, say so in plain text. The message goes into
  // an empty role="status" region, so screen readers announce it.
  function watchFallback(video) {
    const fallback = video.parentElement && video.parentElement.querySelector('.video-fallback');
    const showFallback = () => {
      if (fallback && !fallback.textContent) fallback.textContent = fallback.dataset.msg || '';
    };
    video.querySelectorAll('source').forEach((source) => source.addEventListener('error', showFallback));
    video.addEventListener('error', showFallback);
  }

  /* ---------- Video page: chapters and ?t= ---------- */
  // The player is the main content here: no lazy rendering, the poster is in the
  // HTML. Chapter links are plain "?t=SECONDS" URLs (valid without JS); with JS a
  // click seeks, plays and keeps the address bar in sync (history.replaceState).
  // Opening the page with ?t=N (or #t=N) positions the video at N, without autoplay.
  function initWatch() {
    const video = document.querySelector('video[data-watch]');
    if (!video) return;
    watchFallback(video);

    const parseTime = (value) => {
      if (value == null || value === '') return null;
      const n = Number(value);
      return Number.isFinite(n) && n >= 0 ? n : null;
    };
    const seek = (seconds) => {
      try { video.currentTime = seconds; } catch (e) { /* metadata not ready: handled below */ }
    };

    // Only the last requested time counts: a chapter clicked before the metadata
    // arrives replaces the ?t= from the address.
    let wanted = null;
    const apply = () => {
      if (wanted === null) return;
      seek(Math.min(wanted, Number.isFinite(video.duration) ? video.duration : Infinity));
      wanted = null;
    };
    const goTo = (seconds) => {
      wanted = seconds;
      if (video.readyState >= 1) apply();
      else video.preload = 'metadata'; // preload="none" doesn't load it by itself
    };
    video.addEventListener('loadedmetadata', apply);

    const fromUrl = parseTime(new URLSearchParams(location.search).get('t')) ??
      parseTime((/^#t=(\d+(?:\.\d+)?)$/.exec(location.hash) || [])[1]);
    if (fromUrl) goTo(fromUrl);

    document.querySelectorAll('a[data-t]').forEach((link) => {
      link.addEventListener('click', (event) => {
        // Ctrl/Cmd/Shift+click keeps opening the link in a new tab or window
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const seconds = parseTime(link.dataset.t);
        if (seconds === null) return;
        event.preventDefault();
        goTo(seconds);
        const played = video.play();
        if (played && played.catch) played.catch(() => { /* autoplay blocked or MP4 missing: the controls and the fallback message cover it */ });
        history.replaceState(null, '', '?t=' + seconds);
        // on phones the chapter list is below the fold: bring the player back into view
        const box = video.getBoundingClientRect();
        if (box.top < 0 || box.bottom > window.innerHeight) {
          video.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
        }
      });
    });
  }

  /* ---------- Boot ---------- */
  // Each module runs in its own task, so no single task blocks the main thread
  // for long while the page is still loading.
  function init() {
    const queue = [initHeader, initNav, initWatch];
    const next = () => {
      const fn = queue.shift();
      if (!fn) return;
      fn();
      if (queue.length) setTimeout(next, 0);
    };
    next();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
