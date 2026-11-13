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
        const moveX = x * depth * 40;
        const moveY = y * depth * 40;
        layer.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });

      tags.forEach(tag => {
        const depth = parseFloat(tag.dataset.depth) || 0.3;
        const moveX = x * depth * 40;
        const moveY = y * depth * 40;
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
