// spingirl
const photos = [
    "images/spinmodel.png",
    "images/spinmodel2.png",
    "images/spinmodel3.png",
    "images/spinmodel4.png"
];

const photo_style = [
    ""
];

const themeStorageKey = "dior-couture-theme";
function readThemePreference() {
    try {
        return window.localStorage.getItem(themeStorageKey);
    } catch (error) {
        console.warn("Could not read the saved theme preference.", error);
        return null;
    }
}

function saveThemePreference(theme) {
    try {
        window.localStorage.setItem(themeStorageKey, theme);
    } catch (error) {
        console.warn("Could not save the theme preference.", error);
    }
}

function setThemeImageSources(isDark) {
    document.querySelectorAll("img[data-light-src][data-dark-src]").forEach((image) => {
        const source = isDark ? image.dataset.darkSrc : image.dataset.lightSrc;
        if (source && image.getAttribute("src") !== source) {
            image.setAttribute("src", source);
        }
    });
}

const savedThemePreference = readThemePreference();
if (savedThemePreference === "dark") {
    document.documentElement.dataset.theme = "dark";
}

let currentIndex = 0;
function nextPhoto() {
    const modelImg = document.getElementById("modelImage");
    if (modelImg) {
        modelImg.classList.remove("photo-shape-" + currentIndex)
    }
    currentIndex++;
    if (currentIndex >= photos.length) {
        currentIndex = 0;
    }
    if (modelImg) {
        modelImg.src = photos[currentIndex];
        modelImg.classList.add("photo-shape-" + currentIndex)
    }
}

// animation
function checkScroll() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add("active");
        }
    });
}

// Ініціалізація після завантаження DOM
function init() {
    window.addEventListener("scroll", checkScroll);
    checkScroll();

    const themeToggle = document.querySelector(".theme-toggle");
    if (themeToggle) {
        const themeIcon = themeToggle.querySelector(".theme-toggle-icon");
        const setDarkTheme = (isDark) => {
            if (isDark) {
                document.documentElement.dataset.theme = "dark";
            } else {
                delete document.documentElement.dataset.theme;
            }

            setThemeImageSources(isDark);
            themeToggle.setAttribute("aria-pressed", String(isDark));
            themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
            themeToggle.title = isDark ? "Switch to light theme" : "Switch to dark theme";
            if (themeIcon) {
                themeIcon.textContent = isDark ? "☀" : "☾";
            }
        };

        setDarkTheme(savedThemePreference === "dark");
        themeToggle.addEventListener("click", () => {
            const isDark = document.documentElement.dataset.theme !== "dark";
            setDarkTheme(isDark);
            saveThemePreference(isDark ? "dark" : "light");
        });
    }

    const header = document.querySelector(".header-full-width");
    const updateHeaderState = () => {
        if (header) {
            header.classList.toggle("is-scrolled", window.scrollY > 16);
        }
    };
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    updateHeaderState();

    const navLinks = header ? Array.from(header.querySelectorAll(".main-nav a")) : [];
    const navSections = navLinks.map(link => {
        const href = link.getAttribute("href");
        return href && href.length > 1 ? document.querySelector(href) : null;
    });
    const updateActiveNavItem = () => {
        if (!navLinks.length) return;

        const activationPoint = (header ? header.getBoundingClientRect().height : 0) + 96;
        let activeIndex = 0;
        for (let index = 1; index < navLinks.length; index += 1) {
            const section = navSections[index];
            if (section && section.getBoundingClientRect().top <= activationPoint) {
                activeIndex = index;
            }
        }

        navLinks.forEach((link, index) => {
            const isActive = index === activeIndex;
            link.parentElement.classList.toggle("active", isActive);
            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };
    window.addEventListener("scroll", updateActiveNavItem, { passive: true });
    window.addEventListener("resize", updateActiveNavItem);
    window.addEventListener("hashchange", updateActiveNavItem);
    updateActiveNavItem();

    const menuButton = document.querySelector(".mobile-menu-toggle");
    const mainNav = document.querySelector(".main-nav");
    if (menuButton && mainNav) {
        menuButton.addEventListener("click", () => {
            mainNav.classList.toggle("menu-open");
            menuButton.classList.toggle("active");
            const isOpen = mainNav.classList.contains("menu-open");
            menuButton.setAttribute("aria-expanded", isOpen);
        });
    }
}
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}


document.addEventListener('DOMContentLoaded', () => {
  const parallaxImages = document.querySelectorAll('.parallax');
  window.addEventListener('scroll', () => {
    parallaxImages.forEach(img => {
      const speed = parseFloat(img.getAttribute('data-speed')) || 0.1;
      const rect = img.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const yPos = (rect.top - window.innerHeight / 2) * speed;
        img.style.transform = `translate3d(0, ${yPos}px, 0)`;
      }
    });
  });
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.15 });
  revealElements.forEach(el => revealObserver.observe(el));
});


document.addEventListener('DOMContentLoaded', () => {
  const rakursElement = document.querySelector('.model-rakurs');
  if (rakursElement) {
    const rakursObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    }, {
      threshold: 0.2 
    });
    rakursObserver.observe(rakursElement);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const textElements = document.querySelectorAll('.reveal-text');
  if (textElements.length > 0) {
    const textObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    }, {
      threshold: 0.15 
    });
    textElements.forEach(el => textObserver.observe(el));
  }
});


// === 3D Parallax Depth Effect for Designer Photo ===
document.addEventListener('DOMContentLoaded', () => {
  const containers = document.querySelectorAll('.designer-3d');

  containers.forEach(container => {
    const layers = container.querySelectorAll('.parallax-layer');
    const tags = container.querySelectorAll('.ftag');

    container.addEventListener('mouseenter', () => {
      container.classList.add('is-active');
    });

    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      layers.forEach(layer => {
        const depth = parseFloat(layer.dataset.depth) || 0.1;
        const moveX = x * depth * 20;
        const moveY = y * depth * 20;
        layer.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });

      tags.forEach(tag => {
        const depth = parseFloat(tag.dataset.depth) || 0.3;
        const moveX = x * depth * 20;
        const moveY = y * depth * 20;
        tag.style.marginLeft = `${moveX}px`;
        tag.style.marginTop = `${moveY}px`;
      });
    });

    container.addEventListener('mouseleave', () => {
      container.classList.remove('is-active');
      layers.forEach(layer => {
        layer.style.transform = '';
      });
      tags.forEach(tag => {
        tag.style.marginLeft = '';
        tag.style.marginTop = '';
      });
    });
  });
});

// === Interactive Sketches Collage (.last-page) ===
document.addEventListener('DOMContentLoaded', () => {
  const stage = document.querySelector('.sketches-stage');
  const card = document.getElementById('sketchInfoCard');
  if (!stage || !card) return;

  const flowerPiece = stage.querySelector('.sketch-piece--flower');
  const pieces = Array.from(stage.querySelectorAll('.sketch-piece:not(.sketch-piece--flower)'));
  const badgeEl = document.getElementById('sketchInfoBadge');
  const titleEl = document.getElementById('sketchInfoTitle');
  const descEl = document.getElementById('sketchInfoDesc');
  const swatchesEl = document.getElementById('sketchInfoSwatches');
  const tagEl = document.getElementById('sketchInfoTag');
  const counterEl = document.getElementById('sketchInfoCounter');
  const closeBtn = card.querySelector('.sketch-info-close');
  const navBtns = card.querySelectorAll('.sketch-nav-btn');

  const SKETCH_DATA = {
    'look-37': {
      badge: 'Christian Dior · Haute Couture SS 1999 · № 37',
      title: 'Draped Evening Gown',
      desc: 'A sculptural silhouette in lavender-grey tones with asymmetric one-shoulder draping. Flowing silk chiffon accentuates the elongated vertical line.',
      colors: ['#CFC6D8', '#8F829D', '#5F329B'],
      tag: 'Silk Chiffon'
    },
    'look-pink': {
      badge: 'Christian Dior · Haute Couture SS 1999 · № 21',
      title: 'Fuchsia & Graphite Contrast',
      desc: 'A tailored pastel-rose corset bodice with a folded collar paired with a sleek black column skirt. A study in proportion and graphic contrast.',
      colors: ['#E3A4D0', '#5F329B', '#1E1A24'],
      tag: 'Corset Tailoring'
    },
    'look-25': {
      badge: 'Christian Dior · Haute Couture SS 1999 · № 25',
      title: 'Strapless Deep Bordeaux',
      desc: 'A dramatic wine-toned evening gown with a bare neckline and gently flared hem. The watercolor wash behind it heightens the theatrical mood.',
      colors: ['#6A1A2D', '#431222', '#B99FD4'],
      tag: 'Evening Velvet'
    },
    'atelier-notes': {
      badge: 'Christian Dior Atelier · Working Sheet',
      title: 'Technical Sketches & Line Studies',
      desc: 'A working spread of ink studies featuring jackets, tulip skirts, and narrow silhouettes. Handwritten atelier notes capture cut and volume before the first fitting.',
      colors: ['#2C2A2E', '#8E8894', '#D9CFC4'],
      tag: 'Hand-Drawn Ink'
    },
    'look-crimson': {
      badge: 'Christian Dior · Haute Couture SS 1999 · № 30',
      title: 'Crimson Gown with Textured Bolero',
      desc: 'A striking crimson evening silhouette layered with a cropped, sculpted bolero. Balances rich tactile volume with a sharply defined waist.',
      colors: ['#8E1C36', '#5F162A', '#9A88C9'],
      tag: 'Sculpted Bolero'
    }
  };

  let activeIndex = -1;
  let hideTimer = null;

  const threadRoutes = Array.from(stage.querySelectorAll('.thread-route'));
  const sketchButtons = Array.from(stage.querySelectorAll('.sketch-button'));
  const petalLayer = stage.querySelector('.petal-layer');
  const leftSide = stage.closest('.left-side');

  function updateThreads(highlightKey) {
    threadRoutes.forEach(route => {
      const pair = (route.dataset.connects || '').split(',');
      route.classList.toggle('is-highlighted', Boolean(highlightKey && pair.includes(highlightKey)));
    });
    sketchButtons.forEach(btn => {
      const pair = (btn.dataset.connects || '').split(',');
      btn.classList.toggle('is-highlighted', Boolean(highlightKey && pair.includes(highlightKey)));
    });
  }

  function positionCardNearPiece(piece) {
    if (!leftSide || window.innerWidth <= 900) {
      card.style.left = '';
      card.style.top = '';
      return;
    }

    const containerRect = leftSide.getBoundingClientRect();
    const pieceRect = piece.getBoundingClientRect();
    const cardWidth = Math.min(350, containerRect.width - 32);
    const cardHeight = card.offsetHeight || 270;
    const pad = 16;

    const pieceCenterX = pieceRect.left + pieceRect.width / 2 - containerRect.left;
    let targetLeft;
    if (pieceCenterX > containerRect.width * 0.5) {
      targetLeft = (pieceRect.left - containerRect.left) - cardWidth - 14;
    } else {
      targetLeft = (pieceRect.right - containerRect.left) + 14;
    }
    targetLeft = Math.max(pad, Math.min(targetLeft, containerRect.width - cardWidth - pad));

    let targetTop = (pieceRect.top - containerRect.top) + (pieceRect.height - cardHeight) * 0.35;
    targetTop = Math.max(pad, Math.min(targetTop, containerRect.height - cardHeight - pad));

    card.style.left = `${Math.round(targetLeft)}px`;
    card.style.top = `${Math.round(targetTop)}px`;
  }

  const PETAL_SHAPES = [
    // Curled dried tulip petal with fine veins
    `<svg viewBox="0 0 48 64" aria-hidden="true">
      <defs>
        <linearGradient id="pg1" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stop-color="#ded6ea" stop-opacity="0.92"/>
          <stop offset="55%" stop-color="#a594b8" stop-opacity="0.82"/>
          <stop offset="100%" stop-color="#5d4c6e" stop-opacity="0.88"/>
        </linearGradient>
      </defs>
      <path d="M24 3 C34 11 43 27 38 44 C35 54 28 60 21 61 C15 58 9 48 9 35 C9 21 15 10 24 3 Z" fill="url(#pg1)" stroke="#6c5a7e" stroke-opacity="0.35" stroke-width="0.9"/>
      <path d="M24 6 C25 22 24 41 21 59 M24 14 C29 25 32 37 29 52 M23 18 C17 28 15 39 17 53" fill="none" stroke="#4f3e60" stroke-opacity="0.28" stroke-width="0.7" stroke-linecap="round"/>
    </svg>`,
    // Narrow twisted petal
    `<svg viewBox="0 0 42 66" aria-hidden="true">
      <defs>
        <linearGradient id="pg2" x1="0%" y1="10%" x2="100%" y2="95%">
          <stop offset="0%" stop-color="#e8e1f2" stop-opacity="0.9"/>
          <stop offset="50%" stop-color="#b2a1c4" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="#69567b" stop-opacity="0.86"/>
        </linearGradient>
      </defs>
      <path d="M22 2 C31 14 36 30 30 47 C27 56 22 62 17 64 C13 57 11 45 14 32 C16 20 17 10 22 2 Z" fill="url(#pg2)" stroke="#5f4e70" stroke-opacity="0.32" stroke-width="0.9"/>
      <path d="M22 5 C23 23 21 43 18 61 M22 18 C27 29 27 42 23 54" fill="none" stroke="#4c3c5c" stroke-opacity="0.26" stroke-width="0.65" stroke-linecap="round"/>
    </svg>`,
    // Wide cupped petal with folded edge
    `<svg viewBox="0 0 56 58" aria-hidden="true">
      <defs>
        <linearGradient id="pg3" x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stop-color="#d7cde5" stop-opacity="0.92"/>
          <stop offset="60%" stop-color="#9b89ae" stop-opacity="0.82"/>
          <stop offset="100%" stop-color="#534263" stop-opacity="0.88"/>
        </linearGradient>
      </defs>
      <path d="M27 3 C41 8 51 22 48 37 C45 48 35 55 24 54 C12 52 5 41 7 28 C9 16 17 7 27 3 Z" fill="url(#pg3)" stroke="#5e4d6f" stroke-opacity="0.34" stroke-width="0.9"/>
      <path d="M27 6 C29 21 28 38 24 52 M27 14 C36 22 41 32 37 45 M26 16 C17 24 14 35 16 47" fill="none" stroke="#473756" stroke-opacity="0.26" stroke-width="0.7" stroke-linecap="round"/>
    </svg>`
  ];

  function spawnPetals(count = 6) {
    if (!petalLayer) return;
    for (let i = 0; i < count; i++) {
      const petal = document.createElement('span');
      petal.className = 'falling-petal';
      petal.innerHTML = PETAL_SHAPES[i % PETAL_SHAPES.length];

      const startLeft = 74 + Math.random() * 14;
      const startTop = 18 + Math.random() * 11;
      const size = (24 + Math.random() * 14).toFixed(0) + 'px';
      const drift = (-70 + Math.random() * 65).toFixed(1) + 'px';
      const drop = (180 + Math.random() * 130).toFixed(1) + 'px';
      const spin = (-110 + Math.random() * 240).toFixed(0) + 'deg';
      const duration = (3.1 + Math.random() * 1.5).toFixed(2) + 's';

      petal.style.left = `${startLeft}%`;
      petal.style.top = `${startTop}%`;
      petal.style.setProperty('--petal-size', size);
      petal.style.setProperty('--petal-drift', drift);
      petal.style.setProperty('--petal-drop', drop);
      petal.style.setProperty('--petal-spin', spin);
      petal.style.setProperty('--petal-duration', duration);
      petal.style.animationDelay = `${(i * 0.16).toFixed(2)}s`;

      petalLayer.appendChild(petal);
      petal.addEventListener('animationend', () => petal.remove(), { once: true });
    }
  }

  // Reveal quote smoothly when .last-page enters viewport
  const mainQuote = document.querySelector('.last-page .main-quote');
  if (mainQuote) {
    if ('IntersectionObserver' in window) {
      const quoteObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            mainQuote.classList.add('is-revealed');
            observer.disconnect();
          }
        });
      }, { threshold: 0.25 });
      quoteObserver.observe(mainQuote);
    } else {
      mainQuote.classList.add('is-revealed');
    }
  }

  if (flowerPiece) {
    flowerPiece.addEventListener('mouseenter', () => {
      spawnPetals(6);
    });
  }

  function openSketch(index) {
    const piece = pieces[index];
    if (!piece) return;
    const key = piece.dataset.sketch;
    const data = SKETCH_DATA[key];
    if (!data) return;

    activeIndex = index;
    stage.classList.add('has-active');
    pieces.forEach((p, idx) => p.classList.toggle('is-active', idx === index));
    updateThreads(key);

    badgeEl.textContent = data.badge;
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    tagEl.textContent = data.tag;
    counterEl.textContent = `${index + 1} / ${pieces.length}`;

    swatchesEl.innerHTML = '';
    data.colors.forEach(hex => {
      const dot = document.createElement('span');
      dot.className = 'sketch-swatch';
      dot.style.backgroundColor = hex;
      swatchesEl.appendChild(dot);
    });

    clearTimeout(hideTimer);
    card.hidden = false;
    positionCardNearPiece(piece);
    requestAnimationFrame(() => {
      card.classList.add('is-visible');
    });
  }

  function closeSketch() {
    activeIndex = -1;
    stage.classList.remove('has-active');
    pieces.forEach(p => p.classList.remove('is-active'));
    updateThreads(null);
    card.classList.remove('is-visible');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      if (activeIndex === -1) card.hidden = true;
    }, 360);
  }

  pieces.forEach((piece, index) => {
    piece.addEventListener('mouseenter', () => {
      if (activeIndex === -1) {
        updateThreads(piece.dataset.sketch);
      }
    });
    piece.addEventListener('mouseleave', () => {
      if (activeIndex === -1) {
        updateThreads(null);
      }
    });
    piece.addEventListener('click', (e) => {
      e.stopPropagation();
      if (activeIndex === index) {
        closeSketch();
      } else {
        openSketch(index);
      }
    });
  });

  navBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const dir = parseInt(btn.dataset.dir, 10) || 1;
      const next = (activeIndex + dir + pieces.length) % pieces.length;
      openSketch(next);
    });
  });

  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeSketch();
  });

  document.addEventListener('click', (e) => {
    if (activeIndex !== -1 && !card.contains(e.target) && !stage.contains(e.target)) {
      closeSketch();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (activeIndex === -1) return;
    if (e.key === 'Escape') {
      closeSketch();
    } else if (e.key === 'ArrowRight') {
      openSketch((activeIndex + 1) % pieces.length);
    } else if (e.key === 'ArrowLeft') {
      openSketch((activeIndex - 1 + pieces.length) % pieces.length);
    }
  });
});

document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    duration: 750,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60
  });
});