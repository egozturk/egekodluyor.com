'use strict';

const CONFIG = {
  name: 'Ege',
  brand: 'egekodluyor',
  email: 'ege.ozturk0202@gmail.com',
  social: {
    github: 'https://github.com/egekodluyor',
    x:      'https://x.com/egekodluyor',
  },
  xHandle: '@egekodluyor',
  defaultLang: 'tr',
};

const I18N = {
  tr: {
    'meta.title': 'egekodluyor — Ege kodluyor',
    'meta.desc': 'Ege — developer. Terminalde yaşar, neonla kodlar. Projeler, tweetler ve iletişim tek sayfada.',

    'nav.about': 'Hakkımda',
    'nav.projects': 'Projeler',
    'nav.cooking': 'Tweetler',
    'nav.skills': 'Yetenekler',
    'nav.contact': 'İletişim',
    'nav.langLabel': 'Dil değiştir',
    'nav.menuLabel': 'Menüyü aç/kapat',

    'hero.tagline': 'Merhaba, ben Ege. Fikirleri geceleri koda, kahveyi de yakıta çeviren bir geliştiriciyim.',
    'hero.ctaProjects': 'Projelere bak',
    'hero.ctaContact': 'İletişim',
    'hero.scroll': 'kaydır',
    'hero.photoAlt': 'Ege profil fotoğrafı',
    'hero.photoNote': 'bu yaştayken bile sizin problemlerinizi eğlencesine çözüyordum',

    'about.title': 'Hakkımda',
    'about.whoami': 'Kısaca ben — kod, kahve ve merak üçgeninde bir yerlerde.',
    'about.bio1': 'Ben Ege. Bir şeyleri parçalarına ayırıp yeniden, ama bu sefer daha güzel biçimde kurmayı seven bir geliştiriciyim.',
    'about.bio2': 'Temiz kod, hızlı arayüz ve "bunu otomatikleştirebilirim" cümlesi zayıf noktam. Boş vaktimde ya bir yan proje pişiriyor ya da neden çalıştığını anlamadığım kodu neden çalıştığını anlamaya çalışıyorum.',
    'about.bio3': 'Sürekli öğreniyorum; çünkü stack her hafta değişiyor ve ben de değişmeyi seviyorum.',
    'about.statCoffee': 'kahve',
    'about.statProjects': 'yan proje',
    'about.statCurious': 'merak',
    'about.statCommits': 'commit ruhu',

    'about.eduTitle': 'Eğitim',
    'about.edu1Name': 'İstanbul Erkek Lisesi',
    'about.edu1Desc': 'Mezun — sarı-siyah ekol',
    'about.edu2Name': 'Ludwig-Maximilians-Universität München',
    'about.edu2Desc': 'Ana dal: Informatik (Bilgisayar Bilimi) · Yan dal: Volkswirtschaftslehre (Ekonomi)',

    'projects.title': 'Projeler',
    'projects.subtitle': 'Boş vakitte pişen, bazen de kaçınılmaz olarak yeniden yazılan işler.',
    'projects.viewCode': 'Kod',
    'projects.viewDemo': 'Demo',

    'cooking.title': 'Tweetler',
    'cooking.subtitle': "X'te paylaştıklarımdan seçmeler — AI ile kod yazarken ne tuttu, ne tutmadı.",
    'cooking.more': "Daha fazlası X'te",
    'cooking.readMore': 'Tweet\'i aç',

    'skills.title': 'Yetenekler',
    'skills.subtitle': 'Ellerimi kirlettiğim araçlar. Liste büyümeye devam ediyor.',
    'skills.langs': 'Diller',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend',
    'skills.tools': 'Araçlar',

    'contact.title': 'İletişim',
    'contact.subtitle': 'Bir fikir, bir soru ya da sadece "selam" — kutuyu açık tutuyorum.',
    'contact.cta': 'Bana yaz',
    'contact.copy': 'E-postayı kopyala',
    'contact.copied': 'Kopyalandı!',
    'contact.orFind': 'ya da beni burada bul:',

    'footer.tagline': '&lt;3 ve bolca kahveyle derlendi',
    'footer.rights': 'Tüm hakları saklıdır.',
    'footer.backTop': 'Yukarı dön',
  },
  en: {
    'meta.title': 'egekodluyor — Ege is coding',
    'meta.desc': 'Ege — developer. Lives in the terminal, codes in neon. Projects, tweets and contact on one page.',

    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.cooking': 'Tweets',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'nav.langLabel': 'Switch language',
    'nav.menuLabel': 'Toggle menu',

    'hero.tagline': "Hi, I'm Ege. A developer who turns ideas into code at night, and coffee into fuel.",
    'hero.ctaProjects': 'See projects',
    'hero.ctaContact': 'Contact',
    'hero.scroll': 'scroll',
    'hero.photoAlt': 'Ege profile photo',
    'hero.photoNote': 'even at this age I was already solving your problems for fun',

    'about.title': 'About',
    'about.whoami': 'Me, in short — somewhere in the triangle of code, coffee and curiosity.',
    'about.bio1': "I'm Ege. A developer who loves taking things apart and rebuilding them — this time, nicer.",
    'about.bio2': 'Clean code, snappy UIs, and the sentence "I could automate this" are my weak spots. In my free time I\'m either cooking a side project or trying to understand why the code I don\'t understand actually works.',
    'about.bio3': "I'm always learning; the stack changes every week and, honestly, so do I.",
    'about.statCoffee': 'coffee',
    'about.statProjects': 'side projects',
    'about.statCurious': 'curiosity',
    'about.statCommits': 'commit spirit',

    'about.eduTitle': 'Education',
    'about.edu1Name': 'İstanbul Erkek Lisesi (Istanbul High School)',
    'about.edu1Desc': 'Graduate — the yellow & black school',
    'about.edu2Name': 'Ludwig-Maximilians-Universität München',
    'about.edu2Desc': 'Major: Computer Science (Informatik) · Minor: Economics (Volkswirtschaftslehre)',

    'projects.title': 'Projects',
    'projects.subtitle': 'Things cooked on free evenings — and, inevitably, rewritten a few times.',
    'projects.viewCode': 'Code',
    'projects.viewDemo': 'Demo',

    'cooking.title': 'Tweets',
    'cooking.subtitle': 'Selected posts from X — what worked and what didn\'t while coding with AI.',
    'cooking.more': 'More on X',
    'cooking.readMore': 'Open tweet',

    'skills.title': 'Skills',
    'skills.subtitle': "Tools I've gotten my hands dirty with. The list keeps growing.",
    'skills.langs': 'Languages',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend',
    'skills.tools': 'Tools',

    'contact.title': 'Contact',
    'contact.subtitle': 'An idea, a question, or just a "hi" — the inbox stays open.',
    'contact.cta': 'Say hello',
    'contact.copy': 'Copy email',
    'contact.copied': 'Copied!',
    'contact.orFind': 'or find me here:',

    'footer.tagline': 'compiled with &lt;3 and plenty of coffee',
    'footer.rights': 'All rights reserved.',
    'footer.backTop': 'Back to top',
  },
  de: {
    'meta.title': 'egekodluyor — Ege codet',
    'meta.desc': 'Ege — Developer. Lebt im Terminal, codet in Neon. Projekte, Tweets und Kontakt auf einer Seite.',

    'nav.about': 'Über mich',
    'nav.projects': 'Projekte',
    'nav.cooking': 'Tweets',
    'nav.skills': 'Skills',
    'nav.contact': 'Kontakt',
    'nav.langLabel': 'Sprache wechseln',
    'nav.menuLabel': 'Menü öffnen/schließen',

    'hero.tagline': 'Hi, ich bin Ege. Ein Developer, der nachts Ideen in Code verwandelt — und Kaffee in Treibstoff.',
    'hero.ctaProjects': 'Projekte ansehen',
    'hero.ctaContact': 'Kontakt',
    'hero.scroll': 'scrollen',
    'hero.photoAlt': 'Profilfoto von Ege',
    'hero.photoNote': 'schon in dem Alter hab ich eure Probleme zum Spaß gelöst',

    'about.title': 'Über mich',
    'about.whoami': 'Kurz gesagt: irgendwo im Dreieck aus Code, Kaffee und Neugier.',
    'about.bio1': 'Ich bin Ege. Ein Developer, der Dinge gern auseinandernimmt und neu zusammenbaut — diesmal schöner.',
    'about.bio2': 'Sauberer Code, schnelle UIs und der Satz "das könnte ich automatisieren" sind meine Schwachstellen. In meiner Freizeit koche ich entweder ein Side-Project oder versuche zu verstehen, warum Code funktioniert, den ich nicht verstehe.',
    'about.bio3': 'Ich lerne ständig; der Stack ändert sich jede Woche — und ehrlich gesagt, ich mich auch.',
    'about.statCoffee': 'Kaffee',
    'about.statProjects': 'Side-Projects',
    'about.statCurious': 'Neugier',
    'about.statCommits': 'Commit-Geist',

    'about.eduTitle': 'Bildung',
    'about.edu1Name': 'İstanbul Erkek Lisesi (Istanbul Lisesi)',
    'about.edu1Desc': 'Absolvent — die gelb-schwarze Schule',
    'about.edu2Name': 'Ludwig-Maximilians-Universität München',
    'about.edu2Desc': 'Hauptfach: Informatik · Nebenfach: Volkswirtschaftslehre',

    'projects.title': 'Projekte',
    'projects.subtitle': 'Dinge, die an freien Abenden entstehen — und unvermeidlich ein paar Mal neu geschrieben werden.',
    'projects.viewCode': 'Code',
    'projects.viewDemo': 'Demo',

    'cooking.title': 'Tweets',
    'cooking.subtitle': 'Ausgewählte Posts von X — was beim Coden mit AI funktioniert hat und was nicht.',
    'cooking.more': 'Mehr auf X',
    'cooking.readMore': 'Tweet öffnen',

    'skills.title': 'Skills',
    'skills.subtitle': 'Werkzeuge, mit denen ich mir die Hände schmutzig gemacht habe. Die Liste wächst.',
    'skills.langs': 'Sprachen',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend',
    'skills.tools': 'Tools',

    'contact.title': 'Kontakt',
    'contact.subtitle': 'Eine Idee, eine Frage oder einfach ein "Hallo" — das Postfach bleibt offen.',
    'contact.cta': 'Schreib mir',
    'contact.copy': 'E-Mail kopieren',
    'contact.copied': 'Kopiert!',
    'contact.orFind': 'oder find mich hier:',

    'footer.tagline': 'kompiliert mit &lt;3 und reichlich Kaffee',
    'footer.rights': 'Alle Rechte vorbehalten.',
    'footer.backTop': 'Nach oben',
  },
};

const HERO_PHRASES = {
  tr: ['Ege kodluyor', 'Ege pişiriyor', 'Ege buildliyor', 'Ege deploy ediyor'],
  en: ['Ege is coding', 'Ege is cooking', 'Ege is building', 'Ege is shipping'],
  de: ['Ege codet', 'Ege kocht was', 'Ege buildet', 'Ege shippt'],
};

const PROJECTS = [
  {
    title: { tr: 'termdash', en: 'termdash' },
    desc: {
      tr: 'Terminalden çıkmadan sistem metriklerini, git durumunu ve to-do\'ları gösteren şık bir TUI dashboard.',
      en: 'A slick TUI dashboard that shows system metrics, git status and todos without ever leaving the terminal.',
      de: 'Ein schickes TUI-Dashboard für Systemmetriken, Git-Status und Todos — ohne das Terminal je zu verlassen.',
    },
    tags: ['Rust', 'ratatui', 'CLI'],
    code: 'https://github.com/egekodluyor',
    demo: null,
    icon: 'terminal',
  },
  {
    title: { tr: 'neonnotes', en: 'neonnotes' },
    desc: {
      tr: 'Markdown seven, offline çalışan, klavye odaklı bir not uygulaması. Neon tema dahil.',
      en: 'A markdown-loving, offline-first, keyboard-driven note app. Neon theme included.',
      de: 'Eine Markdown-liebende, offline-first, tastaturgesteuerte Notiz-App. Neon-Theme inklusive.',
    },
    tags: ['TypeScript', 'React', 'IndexedDB'],
    code: 'https://github.com/egekodluyor',
    demo: 'https://github.com/egekodluyor',
    icon: 'note',
  },
  {
    title: { tr: 'kahvebot', en: 'kahvebot' },
    desc: {
      tr: 'Ekipteki sıradaki kahve nöbetini adilce seçip Discord\'a hatırlatan minik ama vazgeçilmez bir bot.',
      en: 'A tiny but indispensable bot that fairly picks the next coffee shift and nudges the team on Discord.',
      de: 'Ein kleiner, aber unverzichtbarer Bot, der fair den nächsten Kaffeedienst wählt und das Team auf Discord erinnert.',
    },
    tags: ['Python', 'discord.py', 'cron'],
    code: 'https://github.com/egekodluyor',
    demo: null,
    icon: 'bot',
  },
  {
    title: { tr: 'pixel-drift', en: 'pixel-drift' },
    desc: {
      tr: 'Bir gece pişen, sonra bırakamadığım minimalist bir tarayıcı oyunu. Refleks + neon.',
      en: 'A minimalist browser game cooked one night that I couldn\'t put down. Reflexes + neon.',
      de: 'Ein minimalistisches Browserspiel, an einem Abend entstanden — ich konnte es nicht mehr weglegen. Reflexe + Neon.',
    },
    tags: ['JavaScript', 'Canvas', 'Web Audio'],
    code: 'https://github.com/egekodluyor',
    demo: 'https://github.com/egekodluyor',
    icon: 'game',
  },
  {
    title: { tr: 'linkforge API', en: 'linkforge API' },
    desc: {
      tr: 'Kendi kısaltıcını çalıştırman için hafif bir URL kısaltma API\'si — analytics ve rate-limit dahil.',
      en: 'A lightweight URL-shortener API so you can run your own — analytics and rate-limiting included.',
      de: 'Eine leichtgewichtige URL-Shortener-API zum Selbsthosten — Analytics und Rate-Limiting inklusive.',
    },
    tags: ['Go', 'Postgres', 'Docker'],
    code: 'https://github.com/egekodluyor',
    demo: null,
    icon: 'api',
  },
  {
    title: { tr: 'dotfiles', en: 'dotfiles' },
    desc: {
      tr: 'Yeni bir makineyi tek komutla "benimki" yapan, aşırı özenle sürdürülen dotfiles ve kurulum script\'leri.',
      en: 'Obsessively maintained dotfiles and setup scripts that turn a fresh machine into "mine" with one command.',
      de: 'Übertrieben liebevoll gepflegte Dotfiles und Setup-Skripte, die eine frische Maschine mit einem Befehl zu "meiner" machen.',
    },
    tags: ['Bash', 'Neovim', 'zsh'],
    code: 'https://github.com/egekodluyor',
    demo: null,
    icon: 'script',
  },
];

const TWEETS = [
  {
    text: {
      tr: 'Herkese selamlar,\n\nBu hesapta yapmak istediğim şey aslında basit: her gün AI ile kod yazıyorum, işe yarayanı da yaramayanı da burada paylaşalım istiyorum.\n\nOrtam baya gürültülü şu sıralar, farkındasınızdır. "Bu model her şeyi değiştirdi", "şu araç 10 kat hızlandırıyor" derken…',
      en: 'Hi everyone,\n\nWhat I want to do with this account is simple: I code with AI every day, and I want to share what works and what doesn\'t — both.\n\nThe scene is pretty noisy these days, as you\'ve noticed. Between "this model changed everything" and "this tool makes you 10x faster"…',
      de: 'Hallo zusammen,\n\nWas ich mit diesem Account vorhabe, ist simpel: Ich code jeden Tag mit AI und will hier teilen, was funktioniert — und was nicht.\n\nDie Szene ist gerade ziemlich laut, ihr kennt das. Zwischen "dieses Modell ändert alles" und "dieses Tool macht dich 10x schneller"…',
    },
    date: '15 Haz 2026',
    url: 'https://x.com/egekodluyor/status/2066488684635906514',
  },
  {
    text: {
      tr: 'sabah canım sıkıldı fable\'a "bana synthwave bir arcade oyunu yaz, bug\'lardan kaçıp commit toplayan bir uzay gemisi olsun" dedim\nçıkan şey bu. tek dosya html, neon grid, parçacık efektleri, skor, hepsi tek prompttan. aşağıdaki kayıtta 8 commit topladım hiç bug yemedim',
      en: 'got bored this morning, told fable "write me a synthwave arcade game — a spaceship dodging bugs and collecting commits"\nthis is what came out. single-file html, neon grid, particle effects, score — all from one prompt. in the clip below I collected 8 commits, zero bugs taken',
      de: 'mir war heute Morgen langweilig, also hab ich fable gesagt: "schreib mir ein Synthwave-Arcade-Game — ein Raumschiff, das Bugs ausweicht und Commits sammelt"\ndas kam dabei raus. Single-File-HTML, Neon-Grid, Partikeleffekte, Score — alles aus einem Prompt. Im Clip unten: 8 Commits gesammelt, null Bugs kassiert',
    },
    date: '5 Tem 2026',
    url: 'https://x.com/egekodluyor/status/2073636283293876349',
  },
  {
    text: {
      tr: 'bu hafta bi deney yaptım aynı feature\'ı iki türlü yazdırdım biri klasik ben yazıyorum model yardım ediyor diğeri tam otonom agent saatlerce kendi başına\n\notonom olan işi 40 dakikada bitirdi ben kahvemi içtim. sonra 2 saatimi diff okumaya harcadım çünkü kod çalışıyordu ama neden…',
      en: 'ran an experiment this week: same feature built two ways — one classic (I write, model assists), one fully autonomous agent working on its own for hours\n\nthe autonomous one finished in 40 minutes while I drank my coffee. then I spent 2 hours reading the diff, because the code worked but why…',
      de: 'diese Woche ein Experiment: dasselbe Feature auf zwei Arten gebaut — einmal klassisch (ich schreibe, das Modell hilft), einmal komplett autonomer Agent, stundenlang allein\n\nder autonome war in 40 Minuten fertig, während ich Kaffee trank. danach hab ich 2 Stunden den Diff gelesen, denn der Code lief, aber warum…',
    },
    date: '5 Tem 2026',
    url: 'https://x.com/egekodluyor/status/2073621387500007665',
  },
  {
    text: {
      tr: 'geçen kendi gerçek saatlik ücretimi merak ettim, claude\'a hesaplattım. maaş kağıt üstünde bir şey söylüyor ama yolu, ödenmemiş mesaiyi, işe hazırlanmayı ve işe giden harcamaları çıkarınca rakam yarı yarıya inebiliyor. bende %33 düştü, açıkçası biraz canım sıkıldı',
      en: 'got curious about my real hourly wage, had claude calculate it. the salary says one thing on paper, but once you subtract commute, unpaid overtime, getting ready and work-related expenses, the number can drop by half. mine fell 33% — honestly a bit of a bummer',
      de: 'war neulich neugierig auf meinen echten Stundenlohn und hab ihn claude ausrechnen lassen. auf dem Papier sagt das Gehalt das eine, aber nach Abzug von Pendeln, unbezahlten Überstunden, Fertigmachen und Arbeitskosten kann die Zahl um die Hälfte fallen. bei mir: −33 % — ehrlich gesagt etwas ernüchternd',
    },
    date: '5 Tem 2026',
    url: 'https://x.com/egekodluyor/status/2073695360157938136',
  },
];

const SKILLS = {
  langs:    ['JavaScript', 'TypeScript', 'Python', 'Go', 'Rust', 'SQL'],
  frontend: ['React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind', 'Canvas API'],
  backend:  ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'REST', 'WebSocket'],
  tools:    ['Git', 'Docker', 'Linux', 'Neovim', 'Figma', 'GitHub Actions'],
};

const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

const prefersReducedMotion =
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = window.matchMedia('(pointer: fine)').matches;

let currentLang = CONFIG.defaultLang;

const MAIL_LINK = 'mailto:' + CONFIG.email;

function t(key, lang = currentLang) {
  return (I18N[lang] && I18N[lang][key]) || (I18N.tr[key]) || key;
}

function applyLang(lang) {
  currentLang = I18N[lang] ? lang : 'tr';
  document.documentElement.lang = currentLang;
  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (el.hasAttribute('data-i18n-html')) {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
    if (el.classList.contains('glitch')) el.setAttribute('data-text', val);
  });
  $$('[data-i18n-attr]').forEach((el) => {
    el.getAttribute('data-i18n-attr').split(',').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });
  document.title = t('meta.title');
  const md = $('meta[name="description"]');
  if (md) md.setAttribute('content', t('meta.desc'));
  renderProjects();
  renderTweets();
  updateLangToggleUI();
  restartTyping();

  try { localStorage.setItem('ege-lang', currentLang); } catch (e) {}
}

function updateLangToggleUI() {
  $$('.lang-btn').forEach((btn) => {
    const on = btn.dataset.lang === currentLang;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

const ICONS = {
  terminal: '<path d="M4 5h16v14H4z" fill="none"/><path d="M7 9l3 3-3 3M12 15h5"/>',
  note: '<path d="M6 3h9l4 4v14H6z" fill="none"/><path d="M9 11h7M9 15h7M9 7h3"/>',
  bot: '<rect x="5" y="8" width="14" height="11" rx="2" fill="none"/><path d="M12 4v4M9 13h.01M15 13h.01M9 8V6M15 8V6"/>',
  game: '<rect x="3" y="8" width="18" height="9" rx="4" fill="none"/><path d="M8 12h3M9.5 10.5v3M15 11.5h.01M17 13.5h.01"/>',
  api: '<path d="M4 7h16M4 12h16M4 17h16" /><path d="M8 4v16" opacity=".5"/>',
  script: '<path d="M8 4h8l3 3v13H5V4z" fill="none"/><path d="M9 12l2 2-2 2M14 16h2"/>',
};

function svgIcon(name) {
  const body = ICONS[name] || ICONS.terminal;
  return `<svg class="proj-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

const GH_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.08.78 2.18v3.23c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"/></svg>';
const EXT_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-8 8M18 13v6H5V6h6"/></svg>';

function renderProjects() {
  const grid = $('#projects-grid');
  if (!grid) return;
  grid.innerHTML = PROJECTS.map((p, i) => {
    const title = p.title[currentLang] || p.title.tr;
    const desc = p.desc[currentLang] || p.desc.tr;
    const tags = p.tags.map((tg) => `<li class="chip">${escapeHtml(tg)}</li>`).join('');
    const codeBtn = p.code
      ? `<a class="proj-link" href="${p.code}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(title)} — ${t('projects.viewCode')}">${GH_SVG}<span>${t('projects.viewCode')}</span></a>`
      : '';
    const demoBtn = p.demo
      ? `<a class="proj-link" href="${p.demo}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(title)} — ${t('projects.viewDemo')}">${EXT_SVG}<span>${t('projects.viewDemo')}</span></a>`
      : '';
    return `
    <article class="project-card reveal" tabindex="0" style="--i:${i}">
      <div class="proj-glow" aria-hidden="true"></div>
      <div class="proj-inner">
        <div class="proj-head">
          ${svgIcon(p.icon)}
          <h3 class="proj-title">${escapeHtml(title)}</h3>
        </div>
        <p class="proj-desc">${escapeHtml(desc)}</p>
        <ul class="proj-tags">${tags}</ul>
        <div class="proj-links">${codeBtn}${demoBtn}</div>
      </div>
    </article>`;
  }).join('');

  bindProjectTilt();
  observeReveals(grid);
}

const X_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.22-6.82-5.97 6.82H1.66l7.73-8.84L1.24 2.25H8.07l4.71 6.23 5.46-6.23Zm-1.16 17.52h1.83L7.01 4.13H5.05l12.03 15.64Z"/></svg>';

function renderTweets() {
  const grid = $('#cooking-grid');
  if (!grid) return;
  grid.innerHTML = TWEETS.map((tw, i) => {
    const text = tw.text[currentLang] || tw.text.tr;
    return `
    <a class="tweet-card reveal" href="${tw.url}" target="_blank" rel="noopener noreferrer"
       style="--i:${i}" aria-label="${t('cooking.readMore')}">
      <div class="tweet-head">
        <span class="tweet-avatar" aria-hidden="true">
          <img src="assets/profile.jpg" alt="" width="44" height="44"
               onerror="this.replaceWith(egeMonogram(44));" />
        </span>
        <span class="tweet-id">
          <span class="tweet-name">${escapeHtml(CONFIG.name)}</span>
          <span class="tweet-handle">${escapeHtml(CONFIG.xHandle)}</span>
        </span>
        <span class="tweet-x" aria-hidden="true">${X_SVG}</span>
      </div>
      <p class="tweet-text">${escapeHtml(text)}</p>
      <div class="tweet-foot">
        <time class="tweet-date">${escapeHtml(tw.date)}</time>
        <span class="tweet-open">${t('cooking.readMore')} →</span>
      </div>
    </a>`;
  }).join('');
  observeReveals(grid);
}

window.egeMonogram = function egeMonogram(size) {
  const span = document.createElement('span');
  span.className = 'monogram';
  span.style.width = size + 'px';
  span.style.height = size + 'px';
  span.setAttribute('aria-hidden', 'true');
  span.textContent = 'E';
  return span;
};

function renderSkills() {
  ['langs', 'frontend', 'backend', 'tools'].forEach((cat) => {
    const wrap = $('#skills-' + cat);
    if (!wrap) return;
    wrap.innerHTML = (SKILLS[cat] || [])
      .map((s, i) => `<li class="skill-chip reveal" style="--i:${i}">${escapeHtml(s)}</li>`)
      .join('');
    observeReveals(wrap);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function initPreloader() {
  const pre = $('#preloader');
  if (!pre) return;

  let seen = false;
  try { seen = sessionStorage.getItem('ege-seen') === '1'; } catch (e) {}

  if (seen || prefersReducedMotion) {
    pre.remove();
    document.body.classList.remove('preloading');
    return;
  }

  document.body.classList.add('preloading');
  const out = $('#preloader-line');
  const msg = 'ege kodluyor';
  let i = 0;

  const type = () => {
    if (i <= msg.length) {
      if (out) out.textContent = msg.slice(0, i);
      i++;
      setTimeout(type, 55);
    } else {
      setTimeout(() => {
        pre.classList.add('is-done');
        document.body.classList.remove('preloading');
        try { sessionStorage.setItem('ege-seen', '1'); } catch (e) {}
        setTimeout(() => pre.remove(), 700);
      }, 380);
    }
  };
  setTimeout(type, 260);
}

let typingTimer = null;
function restartTyping() {
  const el = $('#type-target');
  if (!el) return;
  if (typingTimer) { clearTimeout(typingTimer); typingTimer = null; }

  const phrases = HERO_PHRASES[currentLang] || HERO_PHRASES.tr;

  if (prefersReducedMotion) {
    el.textContent = phrases[0];
    return;
  }

  let p = 0, c = 0, deleting = false;

  const tick = () => {
    const word = phrases[p];
    if (!deleting) {
      c++;
      el.textContent = word.slice(0, c);
      if (c === word.length) {
        deleting = true;
        typingTimer = setTimeout(tick, 1500);
        return;
      }
      typingTimer = setTimeout(tick, 85);
    } else {
      c--;
      el.textContent = word.slice(0, c);
      if (c === 0) {
        deleting = false;
        p = (p + 1) % phrases.length;
        typingTimer = setTimeout(tick, 260);
        return;
      }
      typingTimer = setTimeout(tick, 42);
    }
  };
  tick();
}

function initCounters() {
  const counters = $$('.stat-num[data-count]');
  if (!counters.length) return;

  const run = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (prefersReducedMotion || isNaN(target)) {
      el.textContent = (el.dataset.text || target) + suffix;
      return;
    }
    const dur = 1400;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { run(e.target); obs.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => io.observe(c));
}

let revealObserver = null;
function initRevealObserver() {
  if (prefersReducedMotion) {
    $$('.reveal').forEach((el) => el.classList.add('is-visible'));
    return;
  }
  revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  $$('.reveal').forEach((el) => revealObserver.observe(el));
}
function observeReveals(ctx) {
  if (prefersReducedMotion) {
    $$('.reveal', ctx).forEach((el) => el.classList.add('is-visible'));
    return;
  }
  if (!revealObserver) return;
  $$('.reveal', ctx).forEach((el) => revealObserver.observe(el));
}

function initNav() {
  const nav = $('#navbar');
  const links = $$('.nav-link');
  const toggle = $('#nav-toggle');
  const menu = $('#nav-menu');
  const onScroll = () => {
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 20);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id && id.startsWith('#')) {
        const target = $(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
          closeMenu();
          history.replaceState(null, '', id);
        }
      }
    });
  });
  function openMenu() {
    if (!menu) return;
    menu.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
  }
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove('is-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }
  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      open ? closeMenu() : openMenu();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
  const sections = links
    .map((l) => $(l.getAttribute('href')))
    .filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const id = '#' + e.target.id;
        links.forEach((l) =>
          l.classList.toggle('is-active', l.getAttribute('href') === id));
      }
    });
  }, { threshold: 0.4, rootMargin: '-45% 0px -45% 0px' });
  sections.forEach((s) => spy.observe(s));
}

function initLangToggle() {
  $$('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });
}

function initCopyEmail() {
  const btn = $('#copy-email');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.email);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = CONFIG.email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      ta.remove();
    }
    btn.classList.add('is-copied');
    btn.setAttribute('aria-label', t('contact.copied'));
    setTimeout(() => {
      btn.classList.remove('is-copied');
      btn.setAttribute('aria-label', t('contact.copy'));
    }, 1800);
  });
}

function bindProjectTilt() {
  if (prefersReducedMotion || !isFinePointer) return;
  $$('.project-card').forEach((card) => {
    let raf = null;
    const onMove = (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 8;
      const ry = (px - 0.5) * 10;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.transform =
          `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      });
    };
    const reset = () => {
      if (raf) cancelAnimationFrame(raf);
      card.style.transform = '';
    };
    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', reset);
  });
}

function initMagnetic() {
  if (prefersReducedMotion || !isFinePointer) return;
  $$('[data-magnetic]').forEach((el) => {
    const strength = 8;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
      const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

function initCursor() {
  if (!isFinePointer || prefersReducedMotion) return;
  const dot = document.createElement('div');
  const ring = document.createElement('div');
  dot.className = 'cursor-dot';
  ring.className = 'cursor-ring';
  dot.setAttribute('aria-hidden', 'true');
  ring.setAttribute('aria-hidden', 'true');
  document.body.appendChild(dot);
  document.body.appendChild(ring);
  document.body.classList.add('has-custom-cursor');

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px)`;
  });

  const loop = () => {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  const hoverSel = 'a, button, [tabindex], .project-card, input, .skill-chip';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverSel)) ring.classList.add('is-hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverSel)) ring.classList.remove('is-hover');
  });
  document.addEventListener('mousedown', () => ring.classList.add('is-down'));
  document.addEventListener('mouseup', () => ring.classList.remove('is-down'));
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0'; ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = ''; ring.style.opacity = '';
  });
}

function initCanvas() {
  const canvas = $('#bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  let w = 0, h = 0;
  const isMobile = window.matchMedia('(max-width: 720px)').matches;
  const COUNT = isMobile ? 35 : 90;
  const LINK_DIST = isMobile ? 110 : 140;
  const particles = [];
  const mouse = { x: -9999, y: -9999, active: false };

  const COLORS = ['0,255,163', '0,208,255', '124,58,255'];

  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    particles.length = 0;
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6,
        c: COLORS[(Math.random() * COLORS.length) | 0],
      });
    }
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (mouse.active) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        const R = 130;
        if (d2 < R * R && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const force = (R - d) / R * 0.9;
          p.x += (dx / d) * force;
          p.y += (dy / d) * force;
        }
      }
      if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
      if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.c},0.8)`;
      ctx.fill();
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DIST) {
          const a = (1 - dist / LINK_DIST) * 0.22;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${p.c},${a})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
      if (mouse.active) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DIST + 40) {
          const a = (1 - dist / (LINK_DIST + 40)) * 0.35;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0,255,163,${a})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    rafId = requestAnimationFrame(frame);
  }

  let rafId = null;
  function start() {
    if (rafId == null) rafId = requestAnimationFrame(frame);
  }
  function stop() {
    if (rafId != null) { cancelAnimationFrame(rafId); rafId = null; }
  }

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true;
  });
  window.addEventListener('mouseleave', () => { mouse.active = false; });
  window.addEventListener('touchmove', (e) => {
    if (e.touches[0]) {
      mouse.x = e.touches[0].clientX;
      mouse.y = e.touches[0].clientY;
      mouse.active = true;
    }
  }, { passive: true });
  window.addEventListener('touchend', () => { mouse.active = false; });

  let resizeT = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => { resize(); seed(); }, 180);
  });
  document.addEventListener('visibilitychange', () => {
    document.hidden ? stop() : start();
  });

  resize();
  seed();

  if (prefersReducedMotion) {
    frame();
    stop();
  } else {
    start();
  }
}

function initKonami() {
  const seq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown',
               'ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let idx = 0;
  window.addEventListener('keydown', (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === seq[idx]) {
      idx++;
      if (idx === seq.length) { idx = 0; matrixRain(); }
    } else {
      idx = (key === seq[0]) ? 1 : 0;
    }
  });
}

function matrixRain() {
  if ($('#matrix-egg')) return;
  const canvas = document.createElement('canvas');
  canvas.id = 'matrix-egg';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  requestAnimationFrame(() => canvas.classList.add('is-on'));

  const glyphs = 'アイウエオカキクケコ01<>{}[]#$%&*ABCDEFegekodluyor';
  const size = 16;
  const cols = Math.floor(window.innerWidth / size);
  const drops = new Array(cols).fill(0).map(() => Math.random() * -50);

  let running = true;
  const tick = () => {
    if (!running) return;
    ctx.fillStyle = 'rgba(6,8,16,0.10)';
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.font = size + 'px "JetBrains Mono", monospace';
    for (let i = 0; i < cols; i++) {
      const ch = glyphs[(Math.random() * glyphs.length) | 0];
      const x = i * size;
      const y = drops[i] * size;
      ctx.fillStyle = Math.random() > 0.94 ? '#e8ecf5' : '#00ffa3';
      ctx.fillText(ch, x, y);
      if (y > window.innerHeight && Math.random() > 0.975) drops[i] = 0;
      drops[i] += 1;
    }
    requestAnimationFrame(tick);
  };
  tick();
  window.addEventListener('resize', resize);

  setTimeout(() => {
    canvas.classList.remove('is-on');
    setTimeout(() => { running = false; canvas.remove(); }, 700);
  }, 4200);
}

function initYear() {
  const y = $('#year');
  if (y) y.textContent = new Date().getFullYear();
}

function init() {
  let saved = null;
  try { saved = localStorage.getItem('ege-lang'); } catch (e) {}
  currentLang = (saved && I18N[saved]) ? saved : CONFIG.defaultLang;
  $$('[data-mail]').forEach((a) => a.setAttribute('href', MAIL_LINK));
  $$('[data-social="github"]').forEach((a) => a.setAttribute('href', CONFIG.social.github));
  $$('[data-social="x"]').forEach((a) => a.setAttribute('href', CONFIG.social.x));

  renderSkills();
  initRevealObserver();
  applyLang(currentLang);

  initPreloader();
  initNav();
  initLangToggle();
  initCopyEmail();
  initMagnetic();
  initCounters();
  initCursor();
  initCanvas();
  initKonami();
  initYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
