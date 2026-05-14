'use strict';

// ── DOM Ready ──────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initLeaves();
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initMenuTabs();
  initGallery();
  initLightbox();
  initTestimonials();
  initReservation();
  initParallax();
  initNewsletterForm();
  initSmoothScroll();
  initActiveNav();
  setMinDate();
});

/* ══════════════════════════════════════════
   1. FLOATING LEAVES ANIMATION
══════════════════════════════════════════ */
function initLeaves() {
  const container = document.getElementById('leavesContainer');
  if (!container) return;

  const leafEmojis = ['🍂','🍃','🌿','🍀','🌱','✦','⊹'];
  const count = 22;

  for (let i = 0; i < count; i++) {
    const leaf = document.createElement('span');
    leaf.classList.add('leaf');
    leaf.textContent = leafEmojis[Math.floor(Math.random() * leafEmojis.length)];
    leaf.style.left        = `${Math.random() * 100}%`;
    leaf.style.fontSize    = `${0.8 + Math.random() * 1.2}rem`;
    leaf.style.animationDuration  = `${8 + Math.random() * 14}s`;
    leaf.style.animationDelay     = `${Math.random() * 12}s`;
    leaf.style.opacity     = `${0.3 + Math.random() * 0.5}`;
    container.appendChild(leaf);
  }
}

/* ══════════════════════════════════════════
   2. STICKY NAVBAR
══════════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const handler = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handler, { passive: true });
}

/* ══════════════════════════════════════════
   3. MOBILE MENU
══════════════════════════════════════════ */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks   = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ══════════════════════════════════════════
   4. SCROLL REVEAL
══════════════════════════════════════════ */
function initScrollReveal() {
  const els = document.querySelectorAll('[data-scroll-reveal]');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger sibling cards
        const siblings = entry.target.closest('[data-scroll-reveal]')?.querySelectorAll('[data-scroll-reveal]');
        entry.target.style.transitionDelay = `${i * 0.06}s`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════════
   5. MENU TABS & DATA
══════════════════════════════════════════ */
const menuData = {
  coffee: [
    {
      name: 'Himalayan Pour Over',
      desc: 'Single-origin Nepali highland beans, slow-brewed with precision and patience.',
      price: 'NPR 280',
      tag: 'Signature',
      img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80'
    },
    {
      name: 'Spiced Masala Latte',
      desc: 'Cardamom, ginger, cinnamon — a Himalayan twist on the classic warm latte.',
      price: 'NPR 260',
      tag: 'Popular',
      img: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400&q=80'
    },
    {
      name: 'Cold Brew Garden',
      desc: 'Slow-steeped 18 hours, served over garden-fresh mint and jasmine ice.',
      price: 'NPR 320',
      tag: 'Refreshing',
      img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80'
    },
    {
      name: 'Butterscotch Flat White',
      desc: 'Velvety microfoam, double shot espresso, butterscotch drizzle on top.',
      price: 'NPR 300',
      tag: 'Sweet',
      img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&q=80'
    }
  ],
  tibetan: [
    {
      name: 'Steamed Veg Momo',
      desc: 'Classic Tibetan dumplings filled with garden veggies, served with spiced achar.',
      price: 'NPR 180',
      tag: 'Classic',
      img: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&q=80'
    },
    {
      name: 'Buff Thukpa',
      desc: 'Hearty Tibetan noodle soup with slow-cooked buff, herbs, and mountain spice.',
      price: 'NPR 320',
      tag: 'Comfort',
      img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80'
    },
    {
      name: 'Pan-Fried Jhol Momo',
      desc: 'Crispy-bottomed pan momo bathed in a rich, silky jhol broth.',
      price: 'NPR 250',
      tag: 'Fan Fav',
      img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80'
    },
    {
      name: 'Tsampa Bowl',
      desc: 'Roasted barley porridge with yak butter, wild honey, and seasonal mountain berries.',
      price: 'NPR 220',
      tag: 'Traditional',
      img: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?w=400&q=80'
    }
  ],
  brunch: [
    {
      name: 'Garden Eggs Benedict',
      desc: 'Poached eggs, avocado smash, homemade hollandaise on toasted sourdough.',
      price: 'NPR 460',
      tag: 'Brunch',
      img: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&q=80'
    },
    {
      name: 'Acai Honey Bowl',
      desc: 'Blended acai, dragon fruit, Himalayan honey, granola and garden seeds.',
      price: 'NPR 380',
      tag: 'Healthy',
      img: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&q=80'
    },
    {
      name: 'Malaya Full Brunch',
      desc: 'Two eggs, sourdough toast, grilled veggies, sausage, and hash browns.',
      price: 'NPR 550',
      tag: 'Filling',
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80'
    },
    {
      name: 'Banana Walnut Pancakes',
      desc: 'Thick fluffy stacks with candied walnuts, maple syrup, and warm banana compote.',
      price: 'NPR 340',
      tag: 'Sweet',
      img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80'
    }
  ],
  snacks: [
    {
      name: 'Crispy Samosa Plate',
      desc: 'Freshly fried golden samosas with tamarind chutney and mint-coriander dip.',
      price: 'NPR 180',
      tag: 'Crispy',
      img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80'
    },
    {
      name: 'Garlic Mushroom Toast',
      desc: 'Sautéed wild mushrooms, herbs and garlic cream on thick sourdough slabs.',
      price: 'NPR 280',
      tag: 'Veg',
      img: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=400&q=80'
    },
    {
      name: 'Garden Mezze Board',
      desc: 'Hummus, olives, pickled veggies, flatbread and garden herb oils.',
      price: 'NPR 420',
      tag: 'Sharing',
      img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80'
    },
    {
      name: 'Chilli Cheese Nachos',
      desc: 'Loaded nachos with house chilli, melted cheddar, jalapeños and sour cream.',
      price: 'NPR 320',
      tag: 'Favourite',
      img: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&q=80'
    }
  ],
  desserts: [
    {
      name: 'Honey Drizzle Cheesecake',
      desc: 'Baked cheesecake with Mustang apple compote and Himalayan wildflower honey.',
      price: 'NPR 350',
      tag: 'Signature',
      img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80'
    },
    {
      name: 'Chocolate Lava Pot',
      desc: 'Warm dark chocolate fondant with vanilla bean gelato and caramel dust.',
      price: 'NPR 380',
      tag: 'Indulgent',
      img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80'
    },
    {
      name: 'Masala Chai Crème Brûlée',
      desc: 'Silky custard infused with cardamom and cinnamon, caramelised to perfection.',
      price: 'NPR 320',
      tag: 'Unique',
      img: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&q=80'
    },
    {
      name: 'Garden Berry Tart',
      desc: 'Crisp buttery pastry shell, lemon curd and fresh seasonal garden berries.',
      price: 'NPR 290',
      tag: 'Fresh',
      img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80'
    }
  ]
};

function renderMenuCards(category) {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  const items = menuData[category] || [];
  grid.innerHTML = '';

  items.forEach((item, i) => {
    const card = document.createElement('div');
    card.classList.add('menu-card');
    card.style.animationDelay = `${i * 0.09}s`;
    card.innerHTML = `
      <div class="menu-card-img">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
      </div>
      <div class="menu-card-body">
        <p class="menu-tag">${item.tag}</p>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <span class="menu-price">${item.price}</span>
          <button class="menu-add" title="Add to wishlist" aria-label="Add ${item.name}">+</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function initMenuTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  if (!tabBtns.length) return;

  renderMenuCards('coffee'); // default

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenuCards(btn.dataset.tab);
    });
  });
}

/* ══════════════════════════════════════════
   6. GALLERY DATA
══════════════════════════════════════════ */
const galleryData = [
  { src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=85',  caption: 'The open garden dining area' },
  { src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80',  caption: 'Artisan pour-over coffee' },
  { src: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=600&q=80',  caption: 'Rustic courtyard evenings' },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',  caption: "Chef's special brunch plate" },
  { src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',  caption: 'Friends gathering at Malaya' },
  { src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900&q=85',  caption: 'Warm café ambience at dusk' },
  { src: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=80',  caption: 'Morning light, fresh coffee' },
  { src: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=600&q=80',  caption: 'Candlelit evening tables' },
  { src: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=600&q=80',  caption: 'Aesthetic café corners' },
];

function initGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  galleryData.forEach((item, i) => {
    const el = document.createElement('div');
    el.classList.add('gallery-item');
    el.dataset.index = i;
    el.innerHTML = `
      <img src="${item.src}" alt="${item.caption}" loading="lazy" />
      <div class="gallery-item-overlay">
        <p class="gallery-caption">${item.caption}</p>
      </div>
      <div class="gallery-zoom-icon"><i class="fas fa-expand"></i></div>
    `;
    el.addEventListener('click', () => openLightbox(i));
    grid.appendChild(el);
  });
}

/* ══════════════════════════════════════════
   7. LIGHTBOX
══════════════════════════════════════════ */
let currentLbIndex = 0;

function openLightbox(index) {
  currentLbIndex = index;
  updateLightboxImage();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightboxImage() {
  const item = galleryData[currentLbIndex];
  const img  = document.getElementById('lbImg');
  const cap  = document.getElementById('lbCaption');
  img.style.opacity = '0';
  img.style.transform = 'scale(0.95)';
  setTimeout(() => {
    img.src = item.src;
    img.alt = item.caption;
    cap.textContent = item.caption;
    img.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    img.style.opacity = '1';
    img.style.transform = 'scale(1)';
  }, 150);
}

function initLightbox() {
  document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lbPrev')?.addEventListener('click', () => {
    currentLbIndex = (currentLbIndex - 1 + galleryData.length) % galleryData.length;
    updateLightboxImage();
  });
  document.getElementById('lbNext')?.addEventListener('click', () => {
    currentLbIndex = (currentLbIndex + 1) % galleryData.length;
    updateLightboxImage();
  });
  document.getElementById('lightbox')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    const lb = document.getElementById('lightbox');
    if (!lb?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
      currentLbIndex = (currentLbIndex - 1 + galleryData.length) % galleryData.length;
      updateLightboxImage();
    }
    if (e.key === 'ArrowRight') {
      currentLbIndex = (currentLbIndex + 1) % galleryData.length;
      updateLightboxImage();
    }
  });
}

/* ══════════════════════════════════════════
   8. TESTIMONIALS CAROUSEL
══════════════════════════════════════════ */
const testimonials = [
  {
    text: "Malaya is not just a café, it's a feeling. Sitting under the open sky with their masala latte while the prayer flags flutter — I've never felt more at peace.",
    name: 'Priya Sharma',
    role: 'Travel Blogger, Delhi',
    stars: '★★★★★',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80'
  },
  {
    text: "The best momo I've ever tasted. The garden setup, the warm staff, and that Himalayan pour-over — Malaya has become my weekly ritual in Kathmandu.",
    name: 'Bikash Tamang',
    role: 'Architect, Kathmandu',
    stars: '★★★★★',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80'
  },
  {
    text: "Celebrated my birthday here last month. The team set up the whole garden space beautifully. The food, ambience, service — everything was beyond perfect.",
    name: 'Shraddha Rai',
    role: 'Designer & Artist',
    stars: '★★★★★',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80'
  },
  {
    text: "As a frequent visitor to Boudha, Malaya stands out. It's where rustic Tibetan warmth meets modern artisan cooking. A truly magical place.",
    name: 'James Wellington',
    role: 'Travel Writer, London',
    stars: '★★★★★',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80'
  },
  {
    text: "Friday acoustic nights here are something else entirely. Great music, warm lights, beautiful food and that peaceful Boudha energy. Don't miss it.",
    name: 'Aarohi Joshi',
    role: 'Musician & Poet',
    stars: '★★★★★',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80'
  }
];

let testiIndex = 0;
let testiTimer = null;

function renderTestimonials() {
  const track = document.getElementById('testiTrack');
  const dots  = document.getElementById('testiDots');
  if (!track || !dots) return;

  track.innerHTML = '';
  dots.innerHTML  = '';

  testimonials.forEach((t, i) => {
    const card = document.createElement('div');
    card.classList.add('testi-card');
    card.innerHTML = `
      <div class="testi-stars">${t.stars}</div>
      <p class="testi-text">"${t.text}"</p>
      <div class="testi-avatar"><img src="${t.avatar}" alt="${t.name}" loading="lazy" /></div>
      <p class="testi-name">${t.name}</p>
      <p class="testi-role">${t.role}</p>
    `;
    track.appendChild(card);

    const dot = document.createElement('span');
    dot.classList.add('testi-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToTesti(i));
    dots.appendChild(dot);
  });
}

function goToTesti(index) {
  testiIndex = index;
  const track = document.getElementById('testiTrack');
  if (track) track.style.transform = `translateX(-${index * 100}%)`;

  document.querySelectorAll('.testi-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

function initTestimonials() {
  renderTestimonials();

  document.getElementById('testiPrev')?.addEventListener('click', () => {
    const newIndex = (testiIndex - 1 + testimonials.length) % testimonials.length;
    goToTesti(newIndex);
    resetAutoplay();
  });
  document.getElementById('testiNext')?.addEventListener('click', () => {
    const newIndex = (testiIndex + 1) % testimonials.length;
    goToTesti(newIndex);
    resetAutoplay();
  });

  startAutoplay();
}

function startAutoplay() {
  testiTimer = setInterval(() => {
    const newIndex = (testiIndex + 1) % testimonials.length;
    goToTesti(newIndex);
  }, 5000);
}

function resetAutoplay() {
  clearInterval(testiTimer);
  startAutoplay();
}

/* ══════════════════════════════════════════
   9. RESERVATION FORM
══════════════════════════════════════════ */
function setMinDate() {
  const dateInput = document.getElementById('rDate');
  if (!dateInput) return;
  const today = new Date();
  const yyyy  = today.getFullYear();
  const mm    = String(today.getMonth() + 1).padStart(2, '0');
  const dd    = String(today.getDate()).padStart(2, '0');
  dateInput.min = `${yyyy}-${mm}-${dd}`;
}

function initReservation() {
  // Guest counter
  let guests = 2;
  const countEl = document.getElementById('guestCount');
  const hiddenEl = document.getElementById('rGuests');

  document.getElementById('gMinus')?.addEventListener('click', () => {
    if (guests > 1) {
      guests--;
      countEl.textContent = guests;
      hiddenEl.value = guests;
    }
  });
  document.getElementById('gPlus')?.addEventListener('click', () => {
    if (guests < 20) {
      guests++;
      countEl.textContent = guests;
      hiddenEl.value = guests;
    }
  });

  // Form validation & submission
  const form = document.getElementById('reserveForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const fields = [
      { id: 'rName',  validate: v => v.trim().length >= 2 },
      { id: 'rPhone', validate: v => /^[\d\s\+\-]{7,}$/.test(v.trim()) },
      { id: 'rDate',  validate: v => v.trim().length > 0 },
      { id: 'rTime',  validate: v => v.trim().length > 0 }
    ];

    fields.forEach(({ id, validate }) => {
      const input = document.getElementById(id);
      const group = input?.closest('.form-group');
      if (!input || !group) return;
      if (!validate(input.value)) {
        group.classList.add('error');
        isValid = false;
        // Shake animation
        group.style.animation = 'none';
        setTimeout(() => {
          group.style.animation = 'shake 0.4s ease';
        }, 10);
      } else {
        group.classList.remove('error');
      }
    });

    // Clear errors on input
    fields.forEach(({ id }) => {
      const input = document.getElementById(id);
      input?.addEventListener('input', () => {
        input.closest('.form-group')?.classList.remove('error');
      }, { once: true });
    });

    if (isValid) {
      const successEl = document.getElementById('formSuccess');
      if (successEl) {
        successEl.classList.add('show');
        form.querySelectorAll('input, select, textarea').forEach(el => el.disabled = true);
        // Scroll into view
        successEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  });

  // Add shake keyframe dynamically
  if (!document.getElementById('shakeStyle')) {
    const style = document.createElement('style');
    style.id = 'shakeStyle';
    style.textContent = `
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-6px); }
        40% { transform: translateX(6px); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
      }
    `;
    document.head.appendChild(style);
  }
}

/* ══════════════════════════════════════════
   10. PARALLAX EFFECT
══════════════════════════════════════════ */
function initParallax() {
  const el = document.getElementById('courtyardParallax');
  if (!el) return;

  const handler = () => {
    const section = document.getElementById('courtyard');
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const ratio = rect.top / window.innerHeight;
    el.style.transform = `translateY(${ratio * 60}px)`;
  };

  window.addEventListener('scroll', handler, { passive: true });
}

/* ══════════════════════════════════════════
   11. NEWSLETTER
══════════════════════════════════════════ */
function initNewsletterForm() {
  document.getElementById('nlBtn')?.addEventListener('click', () => {
    const email = document.getElementById('nlEmail');
    const success = document.getElementById('nlSuccess');
    if (!email || !success) return;

    const val = email.value.trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      email.value = '';
      success.classList.add('show');
      setTimeout(() => success.classList.remove('show'), 5000);
    } else {
      email.style.borderColor = '#e07070';
      setTimeout(() => email.style.borderColor = '', 2000);
    }
  });
}

/* ══════════════════════════════════════════
   12. SMOOTH SCROLL
══════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ══════════════════════════════════════════
   13. ACTIVE NAV INDICATOR
══════════════════════════════════════════ */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const handler = () => {
    let current = '';
    sections.forEach(sec => {
      const top    = sec.offsetTop - 120;
      const bottom = top + sec.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        current = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', handler, { passive: true });
}