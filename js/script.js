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

  // 1. Коректний 3D Паралакс-ефект
  const parallaxImages = document.querySelectorAll('.parallax');

  window.addEventListener('scroll', () => {
    parallaxImages.forEach(img => {
      const speed = parseFloat(img.getAttribute('data-speed')) || 0.1;
      const rect = img.getBoundingClientRect();

      // Перевіряємо, чи потрапляє елемент у видиму область екрана
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        // Розраховуємо зсув відносно центру екрана, а не всієї сторінки
        const yPos = (rect.top - window.innerHeight / 2) * speed;
        img.style.transform = `translate3d(0, ${yPos}px, 0)`;
      }
    });
  });

  // 2. Анімація для блоків, що випливають при скролі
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
          // Користувач дійшов до елемента (уперед або назад) -> вмикаємо анімацію
          entry.target.classList.add('is-visible');
        } else {
          // Елемент вийшов з екрана -> скидаємо анімацію для повторного запуску
          entry.target.classList.remove('is-visible');
        }
      });
    }, {
      threshold: 0.2 // Спрацьовує, коли 20% елемента з'являється у вікні
    });

    rakursObserver.observe(rakursElement);
  }

});