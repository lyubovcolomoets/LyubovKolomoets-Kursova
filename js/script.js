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

  const pieces = Array.from(stage.querySelectorAll('.sketch-piece'));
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
      title: 'Драпірована вечірня сукня',
      desc: 'Скульптурний образ у лавандово-сірих тонах з асиметричним драпіруванням на одному плечі. Струмливий шовковий шифон підкреслює витончену вертикаль силуету.',
      colors: ['#CFC6D8', '#8F829D', '#5F329B'],
      tag: 'Шовковий шифон'
    },
    'look-pink': {
      badge: 'Christian Dior · Haute Couture SS 1999 · № 19',
      title: 'Контрастний дует: фуксія та графіт',
      desc: 'Приталений корсетний топ пастельно-рожевого відтінку зі складним коміром-стійкою поєднано з витягнутою чорною спідницею-колоною. Етюд пропорцій і графічності.',
      colors: ['#E3A4D0', '#5F329B', '#1E1A24'],
      tag: 'Корсетний крій'
    },
    'look-25': {
      badge: 'Christian Dior · Haute Couture SS 1999 · № 25',
      title: 'Глибокий бордо без бретелей',
      desc: 'Драматична вечірня сукня винного відтінку з відкритою лінією декольте та плавно розкльошеним подолом. Акварельний ореол на фоні підсилює театральність образу.',
      colors: ['#6A1A2D', '#431222', '#B99FD4'],
      tag: 'Вечірній оксамит'
    },
    'atelier-notes': {
      badge: 'Ательє Christian Dior · Робочий аркуш',
      title: 'Технічні начерки та пошук ліній',
      desc: 'Робочий розворот із чорнильними ескізами жакетів, спідниць-тюльпанів і вузьких силуетів. Рукописні примітки фіксують деталі крою та об’єм перед першою приміркою.',
      colors: ['#2C2A2E', '#8E8894', '#D9CFC4'],
      tag: 'Ручна графіка'
    },
    'look-crimson': {
      badge: 'Christian Dior · Haute Couture SS 1999 · № 41',
      title: 'Кармінова сукня з фактурним болеро',
      desc: 'Виразний вечірній силует у багряних тонах, доповнений об’ємним укороченим болеро з текстурованої тканини. Поєднання м’якої фактури та чіткої лінії талії.',
      colors: ['#8E1C36', '#5F162A', '#9A88C9'],
      tag: 'Фактурне болеро'
    },
    'botanical': {
      badge: 'Натхнення колажу · Ботанічна деталь',
      title: 'Засушений тюльпан',
      desc: 'Крихка квітка в прохолодних бузкових відтінках поєднує матеріальність паперу та ручну працю ательє, додаючи композиції настрою поетичної меланхолії.',
      colors: ['#9B8CA8', '#6B5C7B', '#EAE4F5'],
      tag: 'Деталь мудборду'
    }
  };

  let activeIndex = -1;
  let hideTimer = null;

  const threadRoutes = Array.from(stage.querySelectorAll('.thread-route'));
  const petalLayer = stage.querySelector('.petal-layer');

  function updateThreads(highlightKey) {
    threadRoutes.forEach(route => {
      const pair = (route.dataset.connects || '').split(',');
      route.classList.toggle('is-highlighted', Boolean(highlightKey && pair.includes(highlightKey)));
    });
  }

  function spawnPetals(count = 5) {
    if (!petalLayer) return;
    for (let i = 0; i < count; i++) {
      const petal = document.createElement('span');
      petal.className = 'falling-petal';
      const startLeft = 77 + Math.random() * 12;
      const startTop = 18 + Math.random() * 10;
      const drift = (-55 + Math.random() * 45).toFixed(1) + 'px';
      const drop = (160 + Math.random() * 120).toFixed(1) + 'px';
      const spin = (90 + Math.random() * 180).toFixed(0) + 'deg';
      const duration = (2.6 + Math.random() * 1.4).toFixed(2) + 's';

      petal.style.left = `${startLeft}%`;
      petal.style.top = `${startTop}%`;
      petal.style.setProperty('--petal-drift', drift);
      petal.style.setProperty('--petal-drop', drop);
      petal.style.setProperty('--petal-spin', spin);
      petal.style.setProperty('--petal-duration', duration);
      petal.style.animationDelay = `${(i * 0.14).toFixed(2)}s`;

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
    if (key === 'botanical') {
      spawnPetals(5);
    }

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

    card.dataset.side = piece.dataset.side || 'right';
    clearTimeout(hideTimer);
    card.hidden = false;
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
