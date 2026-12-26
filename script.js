/* ============================================================
   Rebellion Dev — interactions, i18n EN/FR et animations
   JavaScript pur, sans dépendance externe.
   ============================================================ */
(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  /* ── Traductions ── */
  const I18N = {
    en: {
      'meta.title': 'Rebellion Dev — Independent Game & App Studio',
      'meta.description': 'Rebellion Dev — independent game and app studio crafting management tycoons and tailored mobile applications.',
      'a11y.skip': 'Skip to content',
      'brand.home': 'Rebellion Dev — home',
      'brand.sub': 'Independent Studio',
      'nav.label': 'Main navigation',
      'nav.projects': 'Projects',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'lang.label': 'Language',
      'nav.menu': 'Open menu',
      'hero.eyebrow': 'Independent Game & App Studio',
      'hero.tagline': 'Independent Game & App Studio — Crafting deep management tycoons and tailored mobile applications.',
      'hero.cta.projects': 'Explore projects',
      'hero.cta.contact': 'Get in touch',
      'hero.based': 'Based in Senegal · Working worldwide',
      'hero.card.title': 'Studio overview',
      'hero.card.coach.meta': 'Bus tycoon · Android',
      'hero.card.coach.status': 'On Google Play',
      'hero.card.capitalism.meta': 'Economic simulation',
      'hero.card.capitalism.status': 'In development',
      'hero.card.yatu.meta': 'Workshop management',
      'hero.card.yatu.status': 'App & PWA',
      'hero.chip.countries': 'Countries',
      'hero.chip.hubs': 'Hubs',
      'hero.chip.products': 'Products',
      'stats.countries': 'Countries',
      'stats.hubs': 'Hubs',
      'stats.products': 'Products',
      'stats.independent': 'Independent',
      'projects.eyebrow': 'Portfolio',
      'projects.title': 'Games & Applications',
      'projects.subtitle': 'A focused lineup of management games and custom-built mobile tools.',
      'coach.type': 'Mobile Game · Android',
      'coach.status': 'Available on Google Play',
      'coach.desc': 'Bus tycoon & company management across 39 countries and 137 hubs.',
      'coach.tag1': 'Tycoon',
      'coach.tag2': 'Company management',
      'coach.tag3': 'Europe',
      'coach.tag4': 'Offline-first',
      'coach.cta.aria': 'Get Euro Coach Manager on Google Play',
      'capitalism.type': 'Simulation · Cross-platform',
      'capitalism.status': 'Coming Soon',
      'capitalism.desc': 'Cross-platform economic simulation and business management game, currently in development.',
      'capitalism.tag1': 'Economy',
      'capitalism.tag2': 'Simulation',
      'capitalism.tag3': 'Multiplatform',
      'capitalism.progress': 'Building the simulation core',
      'capitalism.note': 'In development',
      'yatu.visual.meta': 'Mobile app & PWA',
      'yatu.type': 'Mobile App · PWA',
      'yatu.status': 'Tailored solution',
      'yatu.desc': 'Tailored mobile app and PWA for tailoring workshops: customer orders and catalog management.',
      'yatu.tag1': 'Orders',
      'yatu.tag2': 'Catalog',
      'yatu.tag3': 'PWA',
      'yatu.tag4': 'Offline-ready',
      'yatu.note': 'Custom build for tailoring workshops',
      'about.eyebrow': 'About the studio',
      'about.title': 'Independent by design. Built to last.',
      'about.p1': 'Rebellion Dev is an independent studio based in Senegal, crafting realistic management and tycoon games alongside tailored mobile applications.',
      'about.p2': 'Our focus is simple: deep systems, clean interfaces, offline-first performance and products that stay fast and reliable on every device.',
      'about.location.label': 'Base',
      'about.location.value': 'Senegal · Worldwide',
      'about.focus.label': 'Focus',
      'about.focus.value': 'Tycoon games · Mobile apps',
      'about.studio.label': 'Studio',
      'about.studio.value': '100% independent',
      'about.pillar1.title': 'Management & tycoon games',
      'about.pillar1.desc': 'Realistic systems where every route, hire and investment matters.',
      'about.pillar2.title': 'Offline-first optimization',
      'about.pillar2.desc': 'Fast, resilient experiences designed to work even with a weak connection.',
      'about.pillar3.title': 'Tailored mobile apps',
      'about.pillar3.desc': 'Focused tools and PWAs built around real business needs.',
      'contact.eyebrow': 'Contact & Legal',
      'contact.title': "Let's build something great.",
      'contact.subtitle': 'A game idea, a mobile app project or a collaboration? Get in touch.',
      'contact.email.label': 'Email',
      'contact.copy': 'Copy email',
      'contact.copied': 'Email copied!',
      'contact.copy.aria': 'Copy email address',
      'contact.copy.failed': 'Copy failed — select the address manually.',
      'contact.legal.title': 'Privacy policies',
      'contact.legal.desc': 'Privacy policies for Rebellion Dev applications.',
      'contact.legal.privacy': 'Privacy Policy',
      'contact.legal.note': 'For any privacy request, contact us at the email above.',
      'footer.tagline': 'Independent game & app studio.',
      'footer.top': 'Back to top'
    },
    fr: {
      'meta.title': 'Rebellion Dev — Studio indépendant de jeux & d’applications',
      'meta.description': 'Rebellion Dev — studio indépendant de jeux et d’applications, créateur de tycoons de gestion et d’applications mobiles sur mesure.',
      'a11y.skip': 'Aller au contenu',
      'brand.home': 'Rebellion Dev — accueil',
      'brand.sub': 'Studio indépendant',
      'nav.label': 'Navigation principale',
      'nav.projects': 'Projets',
      'nav.about': 'À propos',
      'nav.contact': 'Contact',
      'lang.label': 'Langue',
      'nav.menu': 'Ouvrir le menu',
      'hero.eyebrow': 'Studio indépendant de jeux & d’applications',
      'hero.tagline': 'Studio indépendant de jeux et d’applications — Création de tycoons de gestion profonds et d’applications mobiles sur mesure.',
      'hero.cta.projects': 'Voir les projets',
      'hero.cta.contact': 'Me contacter',
      'hero.based': 'Basé au Sénégal · Disponible à l’international',
      'hero.card.title': 'Vue du studio',
      'hero.card.coach.meta': 'Tycoon de bus · Android',
      'hero.card.coach.status': 'Sur Google Play',
      'hero.card.capitalism.meta': 'Simulation économique',
      'hero.card.capitalism.status': 'En développement',
      'hero.card.yatu.meta': 'Gestion d’atelier',
      'hero.card.yatu.status': 'App & PWA',
      'hero.chip.countries': 'Pays',
      'hero.chip.hubs': 'Hubs',
      'hero.chip.products': 'Produits',
      'stats.countries': 'Pays',
      'stats.hubs': 'Hubs',
      'stats.products': 'Produits',
      'stats.independent': 'Indépendant',
      'projects.eyebrow': 'Portfolio',
      'projects.title': 'Jeux & Applications',
      'projects.subtitle': 'Une sélection ciblée de jeux de gestion et d’outils mobiles sur mesure.',
      'coach.type': 'Jeu mobile · Android',
      'coach.status': 'Disponible sur Google Play',
      'coach.desc': 'Tycoon de bus et gestion d’entreprise à travers 39 pays et 137 hubs.',
      'coach.tag1': 'Tycoon',
      'coach.tag2': 'Gestion d’entreprise',
      'coach.tag3': 'Europe',
      'coach.tag4': 'Optimisé hors-ligne',
      'coach.cta.aria': 'Télécharger Euro Coach Manager sur Google Play',
      'capitalism.type': 'Simulation · Multiplateforme',
      'capitalism.status': 'Bientôt disponible',
      'capitalism.desc': 'Simulation économique et jeu de gestion d’entreprise multiplateforme, en cours de développement.',
      'capitalism.tag1': 'Économie',
      'capitalism.tag2': 'Simulation',
      'capitalism.tag3': 'Multiplateforme',
      'capitalism.progress': 'Développement du cœur de simulation',
      'capitalism.note': 'En développement',
      'yatu.visual.meta': 'Application mobile & PWA',
      'yatu.type': 'Application mobile · PWA',
      'yatu.status': 'Solution sur mesure',
      'yatu.desc': 'Application mobile et PWA sur mesure pour ateliers de couture : commandes clients et gestion du catalogue.',
      'yatu.tag1': 'Commandes',
      'yatu.tag2': 'Catalogue',
      'yatu.tag3': 'PWA',
      'yatu.tag4': 'Prêt hors-ligne',
      'yatu.note': 'Solution sur mesure pour ateliers de couture',
      'about.eyebrow': 'À propos du studio',
      'about.title': 'Indépendant par choix. Conçu pour durer.',
      'about.p1': 'Rebellion Dev est un studio indépendant basé au Sénégal, qui conçoit des jeux de gestion et de tycoon réalistes ainsi que des applications mobiles sur mesure.',
      'about.p2': 'Notre approche est simple : des systèmes profonds, des interfaces soignées, des performances pensées hors-ligne et des produits rapides et fiables sur chaque appareil.',
      'about.location.label': 'Localisation',
      'about.location.value': 'Sénégal · International',
      'about.focus.label': 'Spécialité',
      'about.focus.value': 'Jeux tycoon · Applications mobiles',
      'about.studio.label': 'Studio',
      'about.studio.value': '100 % indépendant',
      'about.pillar1.title': 'Jeux de gestion & tycoon',
      'about.pillar1.desc': 'Des systèmes réalistes où chaque ligne, recrutement et investissement compte.',
      'about.pillar2.title': 'Optimisation hors-ligne',
      'about.pillar2.desc': 'Des expériences rapides et robustes, pensées pour fonctionner même avec une connexion faible.',
      'about.pillar3.title': 'Applications mobiles sur mesure',
      'about.pillar3.desc': 'Des outils ciblés et des PWA construits autour de vrais besoins métier.',
      'contact.eyebrow': 'Contact & Mentions légales',
      'contact.title': 'Construisons quelque chose de grand.',
      'contact.subtitle': 'Une idée de jeu, un projet d’application mobile ou une collaboration ? Prenons contact.',
      'contact.email.label': 'E-mail',
      'contact.copy': 'Copier l’e-mail',
      'contact.copied': 'E-mail copié !',
      'contact.copy.aria': 'Copier l’adresse e-mail',
      'contact.copy.failed': 'Copie impossible — sélectionnez l’adresse manuellement.',
      'contact.legal.title': 'Politiques de confidentialité',
      'contact.legal.desc': 'Politiques de confidentialité des applications Rebellion Dev.',
      'contact.legal.privacy': 'Politique de confidentialité',
      'contact.legal.note': 'Pour toute demande liée à la confidentialité, écrivez-nous à l’adresse ci-dessus.',
      'footer.tagline': 'Studio indépendant de jeux & d’applications.',
      'footer.top': 'Retour en haut'
    }
  };

  const LANG_KEY = 'rebellion-site-lang';
  let currentLang = 'en';
  let copyResetTimer = 0;

  const safeStorage = {
    get(key) {
      try {
        return window.localStorage.getItem(key);
      } catch (error) {
        return null;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch (error) {
        /* stockage indisponible */
      }
    }
  };

  function dict() {
    return I18N[currentLang] || I18N.en;
  }

  function setMeta(selector, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  }

  function resetCopyButton() {
    const button = document.getElementById('copy-email-btn');
    if (!button) return;
    clearTimeout(copyResetTimer);
    button.classList.remove('is-copied');
  }

  function applyLanguage(lang) {
    currentLang = lang === 'fr' ? 'fr' : 'en';
    const messages = dict();
    root.lang = currentLang;
    root.dataset.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(messages, key)) {
        element.textContent = messages[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
      const key = element.dataset.i18nAriaLabel;
      if (Object.prototype.hasOwnProperty.call(messages, key)) {
        element.setAttribute('aria-label', messages[key]);
      }
    });

    if (messages['meta.title']) document.title = messages['meta.title'];
    if (messages['meta.description']) {
      setMeta('meta[name="description"]', messages['meta.description']);
      setMeta('meta[property="og:description"]', messages['meta.description']);
    }
    if (messages['meta.title']) setMeta('meta[property="og:title"]', messages['meta.title']);

    document.querySelectorAll('.lang-btn').forEach(button => {
      const active = button.dataset.lang === currentLang;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    resetCopyButton();
  }

  /* ── Langue ── */
  const storedLang = safeStorage.get(LANG_KEY);
  applyLanguage(storedLang === 'fr' ? 'fr' : 'en');

  document.querySelectorAll('.lang-btn').forEach(button => {
    button.addEventListener('click', () => {
      const lang = button.dataset.lang === 'fr' ? 'fr' : 'en';
      applyLanguage(lang);
      safeStorage.set(LANG_KEY, lang);
    });
  });

  /* ── Menu mobile ── */
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');

  function closeMenu() {
    if (!header || !menuToggle) return;
    header.classList.remove('nav-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  function openMenu() {
    if (!header || !menuToggle) return;
    header.classList.add('nav-open');
    menuToggle.setAttribute('aria-expanded', 'true');
  }

  if (menuToggle && header && nav) {
    menuToggle.addEventListener('click', event => {
      event.stopPropagation();
      if (header.classList.contains('nav-open')) closeMenu();
      else openMenu();
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', event => {
      if (!header.classList.contains('nav-open')) return;
      if (!header.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  /* ── Header au défilement ── */
  let scrollTicking = false;
  function updateHeaderState() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 18);
    scrollTicking = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateHeaderState);
    }
  }, { passive: true });
  updateHeaderState();

  /* ── Animations au défilement ── */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');

  if (reduceMotion || typeof IntersectionObserver === 'undefined') {
    revealItems.forEach(item => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -36px 0px'
    });
    revealItems.forEach(item => revealObserver.observe(item));
  }

  /* ── Cartes projets : spotlight + inclinaison douce ── */
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.project-card').forEach(card => {
      let frame = 0;

      card.addEventListener('pointermove', event => {
        if (event.pointerType && event.pointerType !== 'mouse') return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        if (!card.classList.contains('is-tilting')) card.classList.add('is-tilting');
        if (!frame) {
          frame = window.requestAnimationFrame(() => {
            frame = 0;
            const maxTilt = 3.2;
            card.style.setProperty('--ry', `${((px - 0.5) * maxTilt * 2).toFixed(2)}deg`);
            card.style.setProperty('--rx', `${((0.5 - py) * maxTilt * 2).toFixed(2)}deg`);
          });
        }
      });

      const resetCard = () => {
        if (frame) {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }
        card.classList.remove('is-tilting');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '20%');
      };

      card.addEventListener('pointerleave', resetCard);
      card.addEventListener('pointercancel', resetCard);
    });
  }

  /* ── Copie de l'e-mail + toast ── */
  const toast = document.getElementById('toast');
  let toastTimer = 0;

  function showToast(message, tone = 'success') {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('is-success', 'is-error');
    toast.classList.add('is-visible', tone === 'error' ? 'is-error' : 'is-success');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        /* on essaie le repli ci-dessous */
      }
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-1000px';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (error) {
        ok = false;
      }
      textarea.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  const copyButton = document.getElementById('copy-email-btn');
  const emailEl = document.getElementById('contact-email');

  if (copyButton && emailEl) {
    copyButton.addEventListener('click', async () => {
      const email = emailEl.textContent.trim();
      const ok = await copyText(email);
      if (!ok) {
        showToast(dict()['contact.copy.failed'], 'error');
        return;
      }
      const label = document.getElementById('copy-email-label');
      copyButton.classList.add('is-copied');
      if (label) label.textContent = dict()['contact.copied'];
      showToast(dict()['contact.copied'], 'success');
      clearTimeout(copyResetTimer);
      copyResetTimer = window.setTimeout(() => {
        copyButton.classList.remove('is-copied');
        if (label) label.textContent = dict()['contact.copy'];
      }, 2200);
    });
  }
})();
