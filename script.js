/* ═══════════════════════════════════════════════════════════════
   Auxy — Vanilla JavaScript
   Bölümler:
     1. Yardımcılar         6. GitHub verisi & projeler
     2. Tema                7. İletişim formu
     3. Navigasyon          8. Etkileşimli terminal
     4. Görünme animasyonu  9. Komut paleti (Ctrl+K)
     5. Sayaçlar           10. Küçük sürprizler
   Güvenlik notu: kullanıcıdan ya da API'den gelen hiçbir metin
   innerHTML ile basılmaz; her şey textContent ile eklenir.
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── 1. Yardımcılar ─────────────────────────────────────────────── */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const CFG = window.SITE_CONFIG || { githubUser: 'auxydev', exclude: [], email: '' };
const CATEGORIES = window.CATEGORIES || {};
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Güvenli DOM üretici: el('a', { href, class: 'x' }, ['metin', childNode]) */
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'style') node.style.cssText = v;
    else node.setAttribute(k, v === true ? '' : v);
  }
  (Array.isArray(children) ? children : [children]).forEach(c => {
    if (c == null || c === false) return;
    node.append(c instanceof Node ? c : document.createTextNode(String(c)));
  });
  return node;
}

const storage = {
  get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
  set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* yoksay */ } },
};

const rtf = new Intl.RelativeTimeFormat('tr', { numeric: 'auto' });
function timeAgo(dateStr) {
  if (!dateStr) return '';
  const diff = (new Date(dateStr) - Date.now()) / 1000;
  const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
  for (const [unit, sec] of units) {
    if (Math.abs(diff) >= sec) return rtf.format(Math.round(diff / sec), unit);
  }
  return 'az önce';
}

/** Türkçe karakterleri sadeleştirip küçük harfe çevirir (arama için). */
function normalize(str) {
  return String(str || '')
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u')
    .replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c');
}

let toastTimer = null;
function toast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = el('textarea', { style: 'position:fixed;opacity:0' });
    ta.value = text;
    document.body.append(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    return ok;
  }
}

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 64;
  const top = target.getBoundingClientRect().top + window.scrollY - navH;
  window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
}

const LANG_COLORS = {
  Python: '#3572A5', JavaScript: '#f1e05a', HTML: '#e34c26', CSS: '#663399',
  'C#': '#178600', Dart: '#00B4AB', Java: '#b07219', TypeScript: '#3178c6',
  Shell: '#89e051', 'C++': '#f34b7d', C: '#555555',
};
const langColor = lang => LANG_COLORS[lang] || '#8b8fa8';

const GITHUB_ICON =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>';

/* ── 2. Tema ────────────────────────────────────────────────────── */
const Theme = {
  get() { return document.documentElement.getAttribute('data-theme') || 'dark'; },
  set(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch { /* yoksay */ }
    this.syncMeta();
  },
  syncMeta() {
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', this.get() === 'light' ? '#f6f7f9' : '#0d0e12');
  },
  toggle() { this.set(this.get() === 'dark' ? 'light' : 'dark'); return this.get(); },
};
Theme.syncMeta();
$('#theme-toggle')?.addEventListener('click', () => {
  const t = Theme.toggle();
  toast(t === 'light' ? 'Açık tema' : 'Koyu tema');
});

/* ── 3. Navigasyon ──────────────────────────────────────────────── */
(function initNav() {
  const navbar    = $('#navbar');
  const backTop   = $('#back-top');
  const progress  = $('#scroll-progress');
  const navLinks  = $$('.nav-link');
  const hamburger = $('#nav-hamburger');
  const navMenu   = $('#nav-links');
  const sections  = $$('main section[id]');

  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 20);
    backTop.classList.toggle('visible', y > 400);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;

    let current = sections[0]?.id || '';
    sections.forEach(sec => { if (y >= sec.offsetTop - 120) current = sec.id; });
    // Sayfanın en altındaysak son bölümü aktif yap
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1]?.id || current;
    }
    navLinks.forEach(link => {
      const active = link.dataset.section === current;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  const closeMenu = () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  };
  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', e => {
    if (navMenu.classList.contains('open') && !e.target.closest('#navbar')) closeMenu();
  });

  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));

  // Sayfa içi bağlantılar (sabit menü yüksekliğini hesaba katar)
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    if (!id || !document.getElementById(id)) return;
    e.preventDefault();
    scrollToSection(id);
    if (id === 'main') document.getElementById(id).focus?.();
  });

  // Mac kullanıcılarına ⌘K göster
  if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) {
    $$('kbd').forEach(k => { if (k.textContent.trim() === 'Ctrl K') k.textContent = '⌘K'; });
  }

  const year = $('#footer-year');
  if (year) year.textContent = new Date().getFullYear();
})();

/* ── 4. Görünme animasyonu ──────────────────────────────────────── */
const Reveal = (() => {
  const obs = 'IntersectionObserver' in window && !reducedMotion
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })
    : null;

  const observe = (els) => {
    els.filter(Boolean).forEach((node, i) => {
      if (!obs) return;
      node.classList.add('reveal');
      node.style.transitionDelay = `${(i % 6) * 60}ms`;
      obs.observe(node);
    });
  };

  observe([
    ...$$('.skill-card'), ...$$('.timeline-item'), ...$$('.cert-card'),
    ...$$('.platform-card'), ...$$('.stat-item'), $('.now-card'), $('#gh-summary'),
  ]);
  return { observe };
})();

/* ── 5. Sayaçlar ────────────────────────────────────────────────── */
function animateCounter(node, target) {
  if (reducedMotion) { node.textContent = target; return; }
  const duration = 900;
  const start = performance.now();
  const tick = now => {
    const p = Math.min((now - start) / duration, 1);
    node.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

(function initCounters() {
  // Sertifika sayısını sayfadaki "Tamamlandı" kartlarından hesapla
  const certStat = $('#stat-certs');
  if (certStat) certStat.dataset.target = $$('.cert-card .cert-valid').length;

  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target, parseInt(entry.target.dataset.target, 10) || 0);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.5 });
  $$('[data-target]').forEach(c => obs.observe(c));
})();

/* ── 6. GitHub verisi & projeler ────────────────────────────────── */
const GitHub = {
  CACHE_KEY: 'gh-repos-v1',
  TTL: 60 * 60 * 1000, // 1 saat — API limitine (saatte 60 istek) takılmamak için
  repos: null,
  source: 'none',

  async load() {
    const cached = storage.get(this.CACHE_KEY);
    if (cached && Date.now() - cached.t < this.TTL) {
      this.repos = cached.data; this.source = 'cache';
      return this.repos;
    }
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 8000);
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(CFG.githubUser)}/repos?per_page=100&sort=pushed`,
        { headers: { Accept: 'application/vnd.github+json' }, signal: ctrl.signal }
      );
      clearTimeout(timer);
      if (!res.ok) throw new Error(`GitHub API ${res.status}`);
      const data = await res.json();
      this.repos = data
        .filter(r => !r.fork && !r.archived)
        .map(r => ({
          name: r.name, url: r.html_url, description: r.description, language: r.language,
          stars: r.stargazers_count, pushedAt: r.pushed_at, homepage: r.homepage, topics: r.topics || [],
        }));
      this.source = 'live';
      storage.set(this.CACHE_KEY, { t: Date.now(), data: this.repos });
    } catch (err) {
      if (cached) { this.repos = cached.data; this.source = 'stale'; }
      else { this.repos = null; this.source = 'offline'; }
    }
    return this.repos;
  },
};

const Projects = (() => {
  const grid      = $('#projects-grid');
  const emptyEl   = $('#projects-empty');
  const wrapEl    = $('#show-more-wrap');
  const btnEl     = $('#show-more-btn');
  const btnText   = $('#show-more-text');
  const btnIcon   = $('#show-more-icon');
  const searchEl  = $('#project-search');
  const sortEl    = $('#project-sort');
  const filterBtns = $$('#projects-filter .filter-btn');
  const MAX_VISIBLE = 6;

  const state = { filter: 'all', query: '', sort: 'featured', expanded: false };
  let items = [];

  /** Elle yazılmış proje bilgileriyle GitHub verisini birleştirir. */
  function build(repos) {
    const byName = new Map((repos || []).map(r => [r.name.toLowerCase(), r]));
    const used = new Set();

    const curated = (window.PROJECTS || []).map((p, i) => {
      const repo = p.repo ? byName.get(p.repo.toLowerCase()) : null;
      if (p.repo) used.add(p.repo.toLowerCase());
      return {
        ...p,
        order: i,
        soon: !p.repo,
        url: p.repo ? (repo?.url || `https://github.com/${CFG.githubUser}/${p.repo}`) : null,
        stars: repo?.stars ?? 0,
        language: repo?.language || null,
        pushedAt: repo?.pushedAt || null,
        homepage: repo?.homepage || null,
      };
    });

    const exclude = new Set((CFG.exclude || []).map(s => s.toLowerCase()));
    const extra = (repos || [])
      .filter(r => !used.has(r.name.toLowerCase()) && !exclude.has(r.name.toLowerCase()))
      .map((r, i) => ({
        repo: r.name, title: r.name.replace(/[-_]/g, ' '), category: 'other',
        type: r.language ? `${r.language} Projesi` : 'GitHub Reposu',
        desc: r.description || 'Açıklama yakında eklenecek.',
        tags: [r.language, ...r.topics.slice(0, 3)].filter(Boolean),
        order: 1000 + i, auto: true, url: r.url, stars: r.stars,
        language: r.language, pushedAt: r.pushedAt, homepage: r.homepage,
      }));

    items = [...curated, ...extra];
    return items;
  }

  const sorters = {
    featured: (a, b) => rank(a) - rank(b) || a.order - b.order,
    updated:  (a, b) => (b.pushedAt || '').localeCompare(a.pushedAt || '') || a.order - b.order,
    stars:    (a, b) => b.stars - a.stars || rank(a) - rank(b) || a.order - b.order,
    name:     (a, b) => a.title.localeCompare(b.title, 'tr'),
  };
  function rank(p) {
    if (p.featured) return 0;
    if (p.auto) return 3;
    if (p.soon) return 2;
    return 1;
  }

  function card(p) {
    const meta = el('div', { class: 'project-meta' }, [el('span', { class: 'project-type mono', text: p.type })]);
    if (p.soon) {
      meta.append(el('span', { class: 'soon-badge mono', text: 'Repo yakında', title: 'Bu projenin kodu henüz GitHub\'da yayınlanmadı.' }));
    } else {
      const link = el('a', {
        href: p.url, target: '_blank', rel: 'noopener noreferrer', class: 'github-link',
        'aria-label': `${p.title} — GitHub reposu`,
      });
      link.innerHTML = GITHUB_ICON; // sabit, güvenilir SVG
      meta.append(link);
    }

    const title = el('h3', { class: 'project-title' },
      p.url ? el('a', { href: p.url, target: '_blank', rel: 'noopener noreferrer', class: 'project-title-link', text: p.title }) : p.title);

    const stats = el('div', { class: 'project-stats mono' });
    if (p.language) {
      stats.append(el('span', { class: 'p-lang' }, [
        el('span', { class: 'lang-dot', style: `background:${langColor(p.language)}` }), p.language,
      ]));
    }
    if (p.stars > 0) stats.append(el('span', { class: 'p-stars', title: 'GitHub yıldızı', text: `★ ${p.stars}` }));
    if (p.pushedAt) stats.append(el('span', { class: 'p-updated', title: new Date(p.pushedAt).toLocaleDateString('tr-TR'), text: timeAgo(p.pushedAt) }));
    if (p.homepage) {
      stats.append(el('a', { href: p.homepage, target: '_blank', rel: 'noopener noreferrer', class: 'p-demo', text: 'demo ↗' }));
    }

    return el('article', {
      class: `project-card${p.soon ? ' is-soon' : ''}${p.featured ? ' is-featured' : ''}`,
      'data-category': p.category,
    }, [
      el('div', { class: 'project-card-top' }, [
        meta, title, el('p', { class: 'project-desc', text: p.desc }),
      ]),
      el('div', { class: 'project-foot' }, [
        el('div', { class: 'project-tags' }, (p.tags || []).map(t => el('span', { class: 'proj-tag mono', text: t }))),
        stats.childNodes.length ? stats : null,
      ]),
    ]);
  }

  function render() {
    const q = normalize(state.query.trim());
    const list = items
      .filter(p => state.filter === 'all' || p.category === state.filter)
      .filter(p => !q || normalize([p.title, p.repo, p.desc, p.type, p.language, ...(p.tags || [])].join(' ')).includes(q))
      .sort(sorters[state.sort]);

    const limit = state.expanded || q ? list.length : MAX_VISIBLE;
    grid.replaceChildren(...list.slice(0, limit).map(card));
    Reveal.observe($$('.project-card', grid));

    emptyEl.classList.toggle('hidden', list.length > 0);

    const needsButton = !q && list.length > MAX_VISIBLE;
    wrapEl.hidden = !needsButton;
    if (needsButton) {
      btnText.textContent = state.expanded ? 'Daha Az Göster' : `Tümünü Göster (${list.length - MAX_VISIBLE} daha)`;
      btnIcon.style.transform = state.expanded ? 'rotate(180deg)' : 'none';
      btnEl.setAttribute('aria-expanded', String(state.expanded));
    }

    // Filtre butonlarında adet göster
    filterBtns.forEach(b => {
      const f = b.dataset.filter;
      const n = f === 'all' ? items.length : items.filter(p => p.category === f).length;
      b.dataset.count = n;
      b.hidden = f !== 'all' && n === 0;
    });
  }

  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    state.filter = btn.dataset.filter;
    state.expanded = false;
    render();
  }));

  let searchTimer;
  searchEl.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.query = searchEl.value; render(); }, 120);
  });
  sortEl.addEventListener('change', () => { state.sort = sortEl.value; render(); });
  btnEl.addEventListener('click', () => {
    const wasExpanded = state.expanded;
    state.expanded = !state.expanded;
    render();
    if (wasExpanded) scrollToSection('projects');
  });

  build(null);
  render();

  return {
    update(repos) { build(repos); render(); },
    all: () => items,
    find(term) {
      const n = normalize(term);
      return items.find(p => normalize(p.repo) === n || normalize(p.title) === n)
          || items.find(p => normalize(p.repo).includes(n) || normalize(p.title).includes(n));
    },
  };
})();

function renderGitHubSummary(repos) {
  const live = $('#gh-live');
  const liveText = $('#gh-live-text');
  const labels = {
    live: 'Canlı — GitHub API', cache: 'GitHub verisi (önbellek)',
    stale: 'GitHub verisi (eski önbellek)', offline: 'GitHub şu an erişilemiyor',
  };
  liveText.textContent = labels[GitHub.source] || '';
  live.dataset.state = GitHub.source;

  if (!repos || !repos.length) {
    $('#gh-summary').classList.add('is-offline');
    return;
  }

  const stars = repos.reduce((s, r) => s + (r.stars || 0), 0);
  const last = repos.map(r => r.pushedAt).filter(Boolean).sort().pop();
  $('#gh-repos').textContent = repos.length;
  $('#gh-stars').textContent = stars;
  $('#gh-last').textContent = timeAgo(last);

  const statRepos = $('#stat-repos');
  if (statRepos) { statRepos.dataset.target = repos.length; statRepos.textContent = repos.length; }

  // Dil dağılımı (repo sayısına göre)
  const counts = {};
  repos.forEach(r => { const l = r.language || 'Diğer'; counts[l] = (counts[l] || 0) + 1; });
  const total = repos.length;
  const langs = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  $('#lang-bar').replaceChildren(...langs.map(([lang, n]) =>
    el('span', { class: 'lang-seg', title: `${lang}: ${n} repo`, style: `width:${(n / total) * 100}%;background:${langColor(lang)}` })));
  $('#lang-legend').replaceChildren(...langs.map(([lang, n]) =>
    el('li', {}, [
      el('span', { class: 'lang-dot', style: `background:${langColor(lang)}` }),
      el('span', { class: 'lang-name', text: lang }),
      el('span', { class: 'lang-pct mono', text: `${Math.round((n / total) * 100)}%` }),
    ])));

  // Footer: sitenin son güncellenme zamanı
  const site = repos.find(r => r.name === CFG.siteRepo);
  const footer = $('#footer-updated');
  if (site && footer) {
    footer.replaceChildren(`son güncelleme ${timeAgo(site.pushedAt)} — `, el('kbd', { text: $('#palette-kbd')?.textContent || 'Ctrl K' }), ' ile gezin');
  }
}

GitHub.load().then(repos => {
  Projects.update(repos);
  renderGitHubSummary(repos);
});

/* ── 7. İletişim formu ──────────────────────────────────────────── */
(function initContactForm() {
  const form = $('#contact-form');
  if (!form) return;

  const fields = {
    name:    { el: $('#form-name'),    err: $('#err-name'),    msg: 'İsim alanı boş bırakılamaz.' },
    email:   { el: $('#form-email'),   err: $('#err-email'),   msg: 'Geçerli bir e-posta adresi girin.' },
    subject: { el: $('#form-subject'), err: $('#err-subject'), msg: 'Konu alanı boş bırakılamaz.' },
    message: { el: $('#form-message'), err: $('#err-message'), msg: 'Mesaj en az 10 karakter olmalı.' },
  };
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const statusEl  = $('#form-status');
  const submitBtn = $('#form-submit');
  const submitTxt = $('#submit-text');
  const charCount = $('#char-count');
  const COOLDOWN  = 30 * 1000;
  let lastSent = 0;

  const check = (key) => {
    const f = fields[key];
    const val = f.el.value.trim();
    let err = '';
    if (!val) err = key === 'message' ? 'Mesaj alanı boş bırakılamaz.' : f.msg;
    else if (key === 'email' && !emailRegex.test(val)) err = f.msg;
    else if (key === 'message' && val.length < 10) err = f.msg;
    f.err.textContent = err;
    f.el.classList.toggle('error', !!err);
    f.el.setAttribute('aria-invalid', err ? 'true' : 'false');
    return !err;
  };

  Object.entries(fields).forEach(([key, f]) => {
    f.el.addEventListener('blur', () => { if (f.el.value) check(key); });
    f.el.addEventListener('input', () => { if (f.el.classList.contains('error')) check(key); });
  });
  fields.message.el.addEventListener('input', () => {
    charCount.textContent = `${fields.message.el.value.length} / 2000`;
  });

  const setStatus = (text, type, extra) => {
    statusEl.replaceChildren(text, extra || '');
    statusEl.dataset.type = type || '';
  };

  const mailtoLink = () => {
    const v = k => fields[k].el.value.trim();
    const href = `mailto:${CFG.email}?subject=${encodeURIComponent(v('subject'))}&body=${encodeURIComponent(`${v('message')}\n\n— ${v('name')} <${v('email')}>`)}`;
    return el('a', { href, class: 'text-link', text: 'e-posta ile göndermeyi dene' });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const valid = Object.keys(fields).map(check).every(Boolean);
    if (!valid) {
      Object.values(fields).find(f => f.el.classList.contains('error'))?.el.focus();
      return;
    }

    // Bot tuzağı doluysa sessizce "gönderildi" de
    if ($('#form-website').value) { form.reset(); setStatus('✓ Mesajın gönderildi.', 'ok'); return; }

    if (Date.now() - lastSent < COOLDOWN) {
      setStatus('Biraz yavaş :) Yeni mesaj için birkaç saniye bekle.', 'warn');
      return;
    }

    submitBtn.disabled = true;
    submitTxt.textContent = 'Gönderiliyor…';
    setStatus('', '');

    try {
      if (!CFG.formEndpoint) throw new Error('Form adresi tanımlı değil');
      const res = await fetch(CFG.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: fields.name.el.value.trim(),
          email: fields.email.el.value.trim(),
          subject: fields.subject.el.value.trim(),
          message: fields.message.el.value.trim(),
          _subject: `Portfolyo: ${fields.subject.el.value.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false || data.success === 'false') throw new Error(data.message || `HTTP ${res.status}`);

      lastSent = Date.now();
      form.reset();
      charCount.textContent = '0 / 2000';
      setStatus('✓ Mesajın ulaştı, en kısa sürede dönüş yapacağım.', 'ok');
      toast('Mesaj gönderildi');
    } catch (err) {
      setStatus('✗ Mesaj gönderilemedi. ', 'error', mailtoLink());
    } finally {
      submitBtn.disabled = false;
      submitTxt.textContent = 'Mesajı Gönder';
    }
  });

  $('#copy-email')?.addEventListener('click', async () => {
    const ok = await copyText(CFG.email);
    toast(ok ? 'E-posta adresi kopyalandı' : 'Kopyalanamadı');
  });
})();

/* ── 8. Etkileşimli terminal ────────────────────────────────────── */
const Terminal = (() => {
  const terminal = $('#hero-terminal');
  const body     = $('#terminal-body');
  const prompt   = $('#terminal-prompt');
  const input    = $('#terminal-input');
  const demoEl   = $('#terminal-demo');
  const hint     = $('#terminal-hint');
  if (!terminal || !input) return null;

  /* Demo modu: kullanıcı dokunana kadar komutları kendi kendine yazar */
  const demo = [
    { cmd: 'nmap -sV 10.10.10.3', out: ['PORT   STATE SERVICE VERSION', '22/tcp open  ssh     OpenSSH 8.9p1', '80/tcp open  http    Apache httpd 2.4.54'] },
    { cmd: 'python3 exploit.py --target 10.10.10.3', out: ['[*] Bağlantı kuruldu...', '[+] Shell alındı — uid=0(root)'] },
    { cmd: 'sqlmap -u "http://target.local/?id=1" --dbs', out: ['[INFO] Parametre savunmasız görünüyor', '[+] Veritabanları: admin_db, users'] },
    { cmd: 'help', out: ['Benimle konuşmak için terminale tıkla 👆'] },
  ];
  let demoIdx = 0;
  let demoTimers = [];
  let interactive = false;
  const later = (fn, ms) => demoTimers.push(setTimeout(fn, ms));

  const clearDynamic = () => $$('.t-dynamic', body).forEach(n => n.remove());

  function runDemo() {
    if (interactive) return;
    clearDynamic();
    const { cmd, out } = demo[demoIdx++ % demo.length];
    demoEl.textContent = '';
    let i = 0;
    const type = () => {
      if (interactive) return;
      if (i < cmd.length) { demoEl.textContent += cmd[i++]; later(type, 70); return; }
      later(() => {
        out.forEach((line, idx) => later(() => {
          print(line, 'demo');
        }, idx * 140));
        later(() => { demoEl.textContent = ''; runDemo(); }, out.length * 140 + 3600);
      }, 450);
    };
    type();
  }
  if (reducedMotion) demoEl.textContent = '';
  else later(runDemo, 2200);

  /* Çıktı yazdırma — her şey textContent ile */
  function print(content, kind = 'out') {
    const line = el('div', { class: `t-line t-dynamic ${kind === 'cmd' ? '' : 't-out'} ${kind === 'err' ? 't-err' : ''} ${kind === 'ok' ? 't-ok' : ''}` });
    const parts = Array.isArray(content) ? content : [content];
    parts.forEach(part => {
      if (part == null) return;
      if (typeof part === 'string') line.append(part);
      else if (part.href) line.append(el('a', { href: part.href, target: part.href.startsWith('#') ? null : '_blank', rel: 'noopener noreferrer', class: 't-link', text: part.text }));
      else if (part.cls) line.append(el('span', { class: part.cls, text: part.text }));
    });
    body.insertBefore(line, prompt);
    body.scrollTop = body.scrollHeight;
  }
  const printLines = (lines, kind) => lines.forEach(l => print(l, kind));
  const echoCmd = (cmd) => print([{ cls: 't-prompt', text: 'kagan@root:~$' }, ' ', { cls: 't-cmd', text: cmd }], 'cmd');

  function enterInteractive() {
    if (interactive) return;
    interactive = true;
    demoTimers.forEach(clearTimeout);
    demoTimers = [];
    demoEl.textContent = '';
    clearDynamic();
    terminal.classList.add('is-interactive');
    hint.classList.add('hidden');
    printLines([
      [{ cls: 't-ok', text: 'Oturum açıldı.' }, ' Hoş geldin, ziyaretçi.'],
      ['Komutları görmek için ', { cls: 't-hl', text: 'help' }, ' yaz. Tab ile tamamla, ↑↓ ile geçmişte gez.'],
    ]);
  }

  /* Mini CTF */
  const FLAG_B64 = 'QVVYWXt0M3JtMW40bF9tNHN0M3JfMGZfa2FnNG59';

  const sectionAliases = {
    hero: 'hero', home: 'hero', anasayfa: 'hero',
    about: 'about', hakkimda: 'about',
    projects: 'projects', projeler: 'projects',
    achievements: 'achievements', basarilar: 'achievements', certs: 'achievements',
    contact: 'contact', iletisim: 'contact',
  };

  const commands = {
    help: {
      desc: 'komut listesi',
      run() {
        print('Kullanılabilir komutlar:');
        Object.entries(commands).forEach(([name, c]) => {
          if (c.hidden) return;
          print([{ cls: 't-hl', text: name.padEnd(10, ' ') }, c.desc]);
        });
        print([{ cls: 't-dim', text: 'İpucu: bu sistemde gizli bir bayrak var. ls -a ile başlayabilirsin.' }]);
      },
    },
    whoami:   { desc: 'ben kimim?', run: () => print('ali_kagan_yildirim  (aka auxy) — SE öğrencisi, siber güvenlik yolcusu') },
    about:    {
      desc: 'kısa tanıtım',
      run: () => printLines([
        'Aksaray Üniversitesi Yazılım Mühendisliği 3. sınıf.',
        'Hedef: siber güvenlik uzmanı (pentest, web güvenliği).',
        'Yan tutku: görüntü işleme ve otonom sistemler.',
        ['Detaylar → ', { href: '#about', text: '#about' }],
      ]),
    },
    skills: {
      desc: 'yetkinlikler',
      run() {
        $$('.skill-card').forEach(c => {
          const tools = $$('.tool-tag', c).map(t => t.textContent).join(', ');
          print([{ cls: 't-hl', text: `▸ ${$('.skill-title', c).textContent}` }, `  ${tools}`]);
        });
      },
    },
    projects: {
      desc: 'projeleri listele  (örn: projects vision)',
      run(args) {
        const cat = args[0] ? normalize(args[0]) : null;
        const list = Projects.all()
          .filter(p => !cat || p.category === cat || normalize(CATEGORIES[p.category]).includes(cat))
          .filter(p => !p.soon)
          .slice(0, 10);
        if (!list.length) { print(`'${args[0]}' kategorisinde proje yok. Kategoriler: ${Object.keys(CATEGORIES).join(', ')}`, 'err'); return; }
        list.forEach(p => print([
          { cls: 't-hl', text: (p.repo || p.title).padEnd(30, ' ').slice(0, 30) },
          ' ', p.language || '', p.stars ? `  ★${p.stars}` : '',
        ]));
        print([{ cls: 't-dim', text: `Bir projeyi açmak için: open <isim>   (toplam ${Projects.all().length} proje)` }]);
      },
    },
    open: {
      desc: 'GitHub reposunu aç  (örn: open serit)',
      run(args) {
        if (!args.length) { print('Kullanım: open <proje-adı>', 'err'); return; }
        const p = Projects.find(args.join(' '));
        if (!p) { print(`Proje bulunamadı: ${args.join(' ')}`, 'err'); return; }
        if (!p.url) { print(`${p.title}: kodu henüz yayınlanmadı.`, 'err'); return; }
        print(['Açılıyor → ', { href: p.url, text: p.url }], 'ok');
        window.open(p.url, '_blank', 'noopener');
      },
    },
    github: {
      desc: 'canlı GitHub istatistikleri',
      run() {
        const r = GitHub.repos;
        if (!r) { print('GitHub verisi alınamadı (bağlantı ya da API limiti).', 'err'); return; }
        const langs = {};
        r.forEach(x => { if (x.language) langs[x.language] = (langs[x.language] || 0) + 1; });
        printLines([
          `repos:   ${r.length}`,
          `stars:   ${r.reduce((s, x) => s + x.stars, 0)}`,
          `top:     ${Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([l, n]) => `${l}(${n})`).join(' ')}`,
          ['profil:  ', { href: `https://github.com/${CFG.githubUser}`, text: `github.com/${CFG.githubUser}` }],
        ]);
      },
    },
    certs: {
      desc: 'sertifikalar',
      run() {
        $$('.cert-card').forEach(c => {
          const done = !!$('.cert-valid', c);
          print([{ cls: done ? 't-ok' : 't-warn', text: done ? '[✓] ' : '[…] ' }, $('.cert-name', c).textContent]);
        });
      },
    },
    contact: {
      desc: 'iletişim bilgileri',
      run: () => printLines([
        ['mail:     ', { href: `mailto:${CFG.email}`, text: CFG.email }],
        ['github:   ', { href: `https://github.com/${CFG.githubUser}`, text: `github.com/${CFG.githubUser}` }],
        ['linkedin: ', { href: $('#link-linkedin')?.href || '#contact', text: 'LinkedIn profili' }],
        ['form:     ', { href: '#contact', text: '#contact' }],
      ]),
    },
    goto: {
      desc: 'bölüme git  (about, projects, achievements, contact)',
      run(args) {
        const id = sectionAliases[normalize(args[0] || '')];
        if (!id) { print('Kullanım: goto <about|projects|achievements|contact>', 'err'); return; }
        print(`→ #${id}`, 'ok');
        setTimeout(() => scrollToSection(id), 250);
      },
    },
    theme: {
      desc: 'tema değiştir  (dark | light)',
      run(args) {
        const want = args[0];
        if (want === 'dark' || want === 'light') Theme.set(want); else Theme.toggle();
        print(`tema: ${Theme.get()}`, 'ok');
      },
    },
    ls: {
      desc: 'dosyaları listele',
      run(args) {
        const all = args.includes('-a') || args.includes('-la') || args.includes('-al');
        print(`${all ? '.  ..  .flag  ' : ''}about.txt  contact.txt  certs.txt  projects/`);
      },
    },
    cat: {
      desc: 'dosya oku',
      run(args) {
        const f = args[0];
        if (f === 'about.txt') return commands.about.run();
        if (f === 'contact.txt') return commands.contact.run();
        if (f === 'certs.txt') return commands.certs.run();
        if (f === '.flag') {
          printLines([FLAG_B64, [{ cls: 't-dim', text: 'Hmm, bu bir şekilde kodlanmış gibi… (ipucu: decode)' }]]);
          return;
        }
        if (f === 'projects' || f === 'projects/') { print('cat: projects/: Bir dizin', 'err'); return; }
        print(`cat: ${f || ''}: Böyle bir dosya yok`, 'err');
      },
    },
    decode: {
      desc: 'base64 çöz', hidden: true,
      run(args) {
        try {
          const txt = decodeURIComponent(escape(atob(args.join(''))));
          print(txt, 'ok');
          if (txt.startsWith('AUXY{')) {
            print('🎉 Tebrikler! Bayrağı yakaladın. İletişim formundan bu bayrakla yazarsan çok sevinirim.', 'ok');
            storage.set('ctf-solved', true);
          }
        } catch { print('decode: geçersiz base64', 'err'); }
      },
    },
    nmap: {
      desc: 'bu siteyi tara :)',
      run() {
        printLines([
          'Starting Nmap 7.94 ( https://nmap.org )',
          'Nmap scan report for kaganyildirim.com.tr',
          'PORT      STATE     SERVICE',
          '22/tcp    open      about',
          '80/tcp    open      projects',
          '443/tcp   open      achievements',
          '587/tcp   open      contact',
          '1337/tcp  filtered  ???',
          [{ cls: 't-dim', text: 'Nmap done: 1 IP address (1 host up)' }],
        ]);
      },
    },
    sudo: {
      desc: 'süper kullanıcı', hidden: true,
      run: () => printLines([
        '[sudo] kagan için parola: ********',
        ['ziyaretçi sudoers dosyasında değil. ', { cls: 't-err', text: 'Bu olay rapor edilecek.' }],
      ]),
    },
    rm: { desc: '', hidden: true, run: () => print('Güzel deneme. Bu sistem salt okunur 🙂', 'err') },
    echo: { desc: 'metni yazdır', hidden: true, run: args => print(args.join(' ')) },
    date: { desc: 'tarih ve saat', run: () => print(new Date().toLocaleString('tr-TR')) },
    history: {
      desc: 'komut geçmişi',
      run: () => (history.length ? history.forEach((h, i) => print(`${String(i + 1).padStart(3, ' ')}  ${h}`)) : print('(boş)')),
    },
    clear: { desc: 'ekranı temizle', run: () => $$('.t-line', body).forEach(n => { if (n !== prompt) n.remove(); }) },
    exit:  { desc: 'çıkış', run: () => { print('logout'); input.blur(); setTimeout(() => scrollToSection('about'), 300); } },
  };
  commands.cls = { ...commands.clear, hidden: true };
  commands.yardim = { ...commands.help, hidden: true };

  const history = [];
  let histIdx = 0;

  function execute(raw) {
    const line = raw.trim();
    echoCmd(raw);
    if (!line) return;
    history.push(line);
    if (history.length > 50) history.shift();
    histIdx = history.length;
    const [name, ...args] = line.split(/\s+/);
    const cmd = commands[name.toLowerCase()];
    if (cmd) cmd.run(args);
    else print([`komut bulunamadı: ${name}. `, { cls: 't-dim', text: "'help' yazmayı dene." }], 'err');
  }

  input.addEventListener('focus', enterInteractive);
  terminal.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    if (window.getSelection()?.toString()) return;
    input.focus({ preventScroll: true });
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      execute(input.value);
      input.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (histIdx > 0) input.value = history[--histIdx];
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      histIdx = Math.min(histIdx + 1, history.length);
      input.value = history[histIdx] || '';
    } else if (e.key === 'Tab') {
      const v = input.value.trim().toLowerCase();
      if (!v || v.includes(' ')) return;
      e.preventDefault();
      const matches = Object.keys(commands).filter(c => c.startsWith(v) && !commands[c].hidden);
      if (matches.length === 1) input.value = `${matches[0]} `;
      else if (matches.length > 1) print(matches.join('  '));
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      commands.clear.run();
    } else if (e.key === 'Escape') {
      input.blur();
    }
  });

  return {
    focus() { scrollToSection('hero'); setTimeout(() => input.focus({ preventScroll: true }), 300); },
    run(cmd) { enterInteractive(); execute(cmd); },
  };
})();

/* ── 9. Komut paleti (Ctrl+K / ⌘K) ──────────────────────────────── */
(function initPalette() {
  const backdrop = $('#palette');
  const input    = $('#palette-input');
  const list     = $('#palette-list');
  if (!backdrop) return;

  let results = [];
  let active = 0;
  let lastFocus = null;

  const openUrl = url => window.open(url, '_blank', 'noopener');
  const staticItems = () => [
    { group: 'Bölümler', label: 'Ana Sayfa', hint: '#hero', run: () => scrollToSection('hero') },
    { group: 'Bölümler', label: 'Hakkımda & Lablar', hint: '#about', run: () => scrollToSection('about') },
    { group: 'Bölümler', label: 'Araçlar & Projeler', hint: '#projects', run: () => scrollToSection('projects') },
    { group: 'Bölümler', label: 'Başarılar & Sertifikalar', hint: '#achievements', run: () => scrollToSection('achievements') },
    { group: 'Bölümler', label: 'İletişim', hint: '#contact', run: () => scrollToSection('contact') },
    { group: 'Eylemler', label: 'Terminali aç', hint: 'etkileşimli', keywords: 'terminal bash shell', run: () => Terminal?.focus() },
    { group: 'Eylemler', label: 'Temayı değiştir', hint: 'açık / koyu', keywords: 'theme dark light tema', run: () => toast(Theme.toggle() === 'light' ? 'Açık tema' : 'Koyu tema') },
    { group: 'Eylemler', label: 'E-posta adresini kopyala', hint: CFG.email, keywords: 'mail email', run: async () => toast(await copyText(CFG.email) ? 'E-posta adresi kopyalandı' : 'Kopyalanamadı') },
    { group: 'Bağlantılar', label: 'GitHub profili', hint: `github.com/${CFG.githubUser}`, run: () => openUrl(`https://github.com/${CFG.githubUser}`) },
    { group: 'Bağlantılar', label: 'LinkedIn profili', hint: 'linkedin', run: () => openUrl($('#link-linkedin').href) },
  ];
  const projectItems = () => Projects.all()
    .filter(p => p.url)
    .map(p => ({
      group: 'Projeler', label: p.title, hint: p.language || CATEGORIES[p.category] || '',
      keywords: [p.repo, ...(p.tags || [])].join(' '), run: () => openUrl(p.url),
    }));

  function search(q) {
    const n = normalize(q.trim());
    const all = [...staticItems(), ...projectItems()];
    if (!n) return all.filter(i => i.group !== 'Projeler').concat(all.filter(i => i.group === 'Projeler').slice(0, 5));
    const words = n.split(/\s+/);
    return all.filter(i => {
      const hay = normalize(`${i.label} ${i.hint} ${i.keywords || ''} ${i.group}`);
      return words.every(w => hay.includes(w));
    });
  }

  function render() {
    list.replaceChildren();
    if (!results.length) {
      list.append(el('li', { class: 'palette-empty mono', text: 'Sonuç yok' }));
      input.removeAttribute('aria-activedescendant');
      return;
    }
    let lastGroup = '';
    results.forEach((item, i) => {
      if (item.group !== lastGroup) {
        list.append(el('li', { class: 'palette-group mono', role: 'presentation', text: item.group }));
        lastGroup = item.group;
      }
      const li = el('li', {
        id: `pal-${i}`, role: 'option', class: `palette-item${i === active ? ' active' : ''}`,
        'aria-selected': i === active ? 'true' : 'false',
      }, [el('span', { class: 'pi-label', text: item.label }), el('span', { class: 'pi-hint mono', text: item.hint })]);
      li.addEventListener('mousemove', () => { if (active !== i) { active = i; render(); } });
      li.addEventListener('click', () => choose(i));
      list.append(li);
    });
    input.setAttribute('aria-activedescendant', `pal-${active}`);
    $(`#pal-${active}`)?.scrollIntoView({ block: 'nearest' });
  }

  function open() {
    lastFocus = document.activeElement;
    backdrop.hidden = false;
    document.body.classList.add('no-scroll');
    input.value = '';
    results = search('');
    active = 0;
    render();
    requestAnimationFrame(() => input.focus());
  }
  function close() {
    backdrop.hidden = true;
    document.body.classList.remove('no-scroll');
    lastFocus?.focus?.({ preventScroll: true });
  }
  function choose(i) {
    const item = results[i];
    if (!item) return;
    close();
    setTimeout(() => item.run(), 30);
  }

  input.addEventListener('input', () => { results = search(input.value); active = 0; render(); });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % Math.max(results.length, 1); render(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + results.length) % Math.max(results.length, 1); render(); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(active); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'Tab') { e.preventDefault(); }
  });
  backdrop.addEventListener('mousedown', e => { if (e.target === backdrop) close(); });
  $('#palette-open')?.addEventListener('click', open);

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      backdrop.hidden ? open() : close();
    } else if (e.key === '/' && backdrop.hidden && !e.target.closest('input, textarea, select')) {
      e.preventDefault();
      open();
    }
  });
})();

/* ── 10. Küçük sürprizler ───────────────────────────────────────── */
(function initKonami() {
  const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let pos = 0;
  document.addEventListener('keydown', e => {
    if (e.target.closest('input, textarea')) return;
    pos = e.key === code[pos] ? pos + 1 : (e.key === code[0] ? 1 : 0);
    if (pos === code.length) {
      pos = 0;
      const on = document.documentElement.classList.toggle('hacker-mode');
      toast(on ? '> root erişimi verildi. Hacker modu açık.' : '> Hacker modu kapandı.');
    }
  });
})();

console.log(
  '%c[Auxy_]%c Kaynak koda bakıyorsan aynı dili konuşuyoruz demektir. Terminalde "ls -a" yazmayı dene ;)',
  'color:#007acc;font-weight:bold;font-family:monospace', 'color:inherit'
);
