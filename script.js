/* ============================================================
   Rebellion Dev — interactions, i18n EN/FR, accordéon FAQ,
   copie de l'e-mail et animations légères.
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
      'hero.preview.bottom': '39 Countries · 137 Hubs',
      'hero.card.coach.meta': 'Bus tycoon · Android',
      'hero.card.coach.status': 'On Google Play',
      'hero.chip.countries': 'Countries',
      'hero.chip.hubs': 'Hubs',
      'hero.chip.products': 'Product',
      'stats.countries': 'Countries',
      'stats.hubs': 'Hubs',
      'stats.products': 'Product',
      'stats.independent': 'Independent',
      'projects.eyebrow': 'Portfolio',
      'projects.title': 'Games & Applications',
      'projects.subtitle': 'A closer look at Euro Coach Manager: Bus Tycoon.',
      'coach.type': 'Mobile Game · Android',
      'coach.status': 'Available on Google Play',
      'coach.desc': 'Bus tycoon & company management across 39 countries and 137 hubs.',
      'coach.tag1': 'Tycoon',
      'coach.tag2': 'Company management',
      'coach.tag3': 'Europe',
      'coach.tag4': 'Offline-first',
      'coach.cta.aria': 'Get Euro Coach Manager on Google Play',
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
      'about.faq.caption': 'Studio FAQ',
      'about.faq1.q': 'What makes Rebellion Dev different?',
      'about.faq1.a': 'We stay <span class="accent-text">independent and hands-on</span>: every system is designed in-house, tested on real devices and tuned to stay fast, even offline.',
      'about.faq2.q': 'What is Euro Coach Manager?',
      'about.faq2.a': '<span class="accent-text">Euro Coach Manager: Bus Tycoon</span> is a mobile management game spanning 39 countries and 137 hubs, available now on Google Play.',
      'about.faq3.q': 'Do you build custom mobile apps?',
      'about.faq3.a': 'Yes — from order tracking and catalog management to offline-first PWAs, we build <span class="accent-text">focused tools</span> around real business needs.',
      'about.faq4.q': 'Where is the studio based?',
      'about.faq4.a': 'Rebellion Dev is based in <span class="accent-text">Senegal</span> and works with players and clients worldwide. Reach us at <span class="accent-text">cheikhsariousow23@gmail.com</span>.',
      'contact.eyebrow': 'Contact & Legal',
      'contact.title': "Let's build something great.",
      'contact.subtitle': 'A game idea, a mobile app project or a collaboration? Get in touch.',
      'contact.email.label': 'Email',
      'contact.copy': 'Copy email',
      'contact.copied': 'Email copied!',
      'contact.copy.aria': 'Copy email address',
      'contact.copy.failed': 'Copy failed — select the address manually.',
      'contact.legal.caption': 'Legal',
      'contact.legal.title': 'Privacy policies',
      'contact.legal.desc': 'Privacy policy for Euro Coach Manager.',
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
      'hero.preview.bottom': '39 pays · 137 hubs',
      'hero.card.coach.meta': 'Tycoon de bus · Android',
      'hero.card.coach.status': 'Sur Google Play',
      'hero.chip.countries': 'Pays',
      'hero.chip.hubs': 'Hubs',
      'hero.chip.products': 'Produit',
      'stats.countries': 'Pays',
      'stats.hubs': 'Hubs',
      'stats.products': 'Produit',
      'stats.independent': 'Indépendant',
      'projects.eyebrow': 'Portfolio',
      'projects.title': 'Jeux & Applications',
      'projects.subtitle': 'Focus sur Euro Coach Manager : Bus Tycoon.',
      'coach.type': 'Jeu mobile · Android',
      'coach.status': 'Disponible sur Google Play',
      'coach.desc': 'Tycoon de bus et gestion d’entreprise à travers 39 pays et 137 hubs.',
      'coach.tag1': 'Tycoon',
      'coach.tag2': 'Gestion d’entreprise',
      'coach.tag3': 'Europe',
      'coach.tag4': 'Optimisé hors-ligne',
      'coach.cta.aria': 'Télécharger Euro Coach Manager sur Google Play',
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
      'about.faq.caption': 'FAQ du studio',
      'about.faq1.q': 'Qu’est-ce qui distingue Rebellion Dev ?',
      'about.faq1.a': 'Nous restons <span class="accent-text">indépendants et impliqués</span> : chaque système est conçu en interne, testé sur de vrais appareils et optimisé pour rester rapide, même hors ligne.',
      'about.faq2.q': 'Qu’est-ce qu’Euro Coach Manager ?',
      'about.faq2.a': '<span class="accent-text">Euro Coach Manager: Bus Tycoon</span> est un jeu de gestion mobile qui s’étend sur 39 pays et 137 hubs, disponible sur Google Play.',
      'about.faq3.q': 'Créez-vous des applications mobiles sur mesure ?',
      'about.faq3.a': 'Oui — du suivi des commandes à la gestion de catalogue jusqu’aux PWA hors-ligne, nous concevons des <span class="accent-text">outils ciblés</span> autour de vrais besoins métier.',
      'about.faq4.q': 'Où se trouve le studio ?',
      'about.faq4.a': 'Rebellion Dev est basé au <span class="accent-text">Sénégal</span> et travaille avec des joueurs et des clients partout dans le monde. Écrivez-nous à <span class="accent-text">cheikhsariousow23@gmail.com</span>.',
      'contact.eyebrow': 'Contact & Mentions légales',
      'contact.title': 'Construisons quelque chose de grand.',
      'contact.subtitle': 'Une idée de jeu, un projet d’application mobile ou une collaboration ? Prenons contact.',
      'contact.email.label': 'E-mail',
      'contact.copy': 'Copier l’e-mail',
      'contact.copied': 'E-mail copié !',
      'contact.copy.aria': 'Copier l’adresse e-mail',
      'contact.copy.failed': 'Copie impossible — sélectionnez l’adresse manuellement.',
      'contact.legal.caption': 'Légal',
      'contact.legal.title': 'Politiques de confidentialité',
      'contact.legal.desc': 'Politique de confidentialité d’Euro Coach Manager.',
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

    document.querySelectorAll('[data-i18n-html]').forEach(element => {
      const key = element.dataset.i18nHtml;
      if (Object.prototype.hasOwnProperty.call(messages, key)) {
        element.innerHTML = messages[key];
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

  /* ── Accordéon FAQ ── */
  const accordion = document.getElementById('about-accordion');
  if (accordion) {
    const items = [...accordion.querySelectorAll('.accordion-item')];

    const setItemOpen = (item, open) => {
      const trigger = item.querySelector('.accordion-trigger');
      const panel = item.querySelector('.accordion-panel');
      item.classList.toggle('is-open', open);
      if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (panel) panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    };

    items.forEach(item => {
      const trigger = item.querySelector('.accordion-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const wasOpen = item.classList.contains('is-open');
        items.forEach(other => {
          setItemOpen(other, other === item ? !wasOpen : false);
        });
      });
    });
  }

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
      threshold: 0.1,
      rootMargin: '0px 0px -30px 0px'
    });
    revealItems.forEach(item => revealObserver.observe(item));
  }

  /* ── Cartes projets : halo chaud discret + inclinaison douce ── */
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
            const maxTilt = 2.1;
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
    toast.classList.remove('is-error');
    toast.classList.add('is-visible');
    if (tone === 'error') toast.classList.add('is-error');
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
