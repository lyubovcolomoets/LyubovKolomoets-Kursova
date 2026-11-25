
document.addEventListener('DOMContentLoaded', () => {
  const runwayCards = document.querySelectorAll('.runway-card');
  const runwaySection = document.querySelector('.beyond-runway');
  if (!runwayCards.length || !runwaySection) return;
  let activeIndex = 0;
  let dragStartX = null;


  const setActiveCard = (index) => {
    activeIndex = (index + runwayCards.length) % runwayCards.length;
    runwayCards.forEach((card, cardIndex) => {
      card.classList.remove('is-active', 'is-prev', 'is-next');
      card.classList.remove('is-playing');
      const video = card.querySelector('.runway-card-video');
      if (video) {
        video.pause();
        video.currentTime = 0;
      }

      
      if (cardIndex === activeIndex) {
        card.classList.add('is-active');
      } else if (cardIndex === (activeIndex - 1 + runwayCards.length) % runwayCards.length) {
        card.classList.add('is-prev');
      } else if (cardIndex === (activeIndex + 1) % runwayCards.length) {
        card.classList.add('is-next');
      }
    });
    const currentCount = document.querySelector('.runway-swiper-current');
    if (currentCount) {
      currentCount.textContent = String(activeIndex + 1).padStart(2, '0');
    }
  };


  // --- Кнопки та контейнер свайпера ---
  const prevButton = document.querySelector('.runway-swiper-prev');
  const nextButton = document.querySelector('.runway-swiper-next');
  const swiper = document.querySelector('.runway-cards-container');
  let dragMoved = false;

  // --- Закриття відео на картці ---
  const closeCardVideo = (card) => {
    const video = card.querySelector('.runway-card-video');
    const label = card.querySelector('.runway-card-label');
    card.classList.remove('is-playing');
    if (label) label.textContent = 'TAP TO PLAY';
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  // --- Відкриття відео на картці (завжди з початку) ---
  const openCardVideo = (card) => {
    const video = card.querySelector('.runway-card-video');
    const label = card.querySelector('.runway-card-label');
    if (!video) return;
    card.classList.add('is-playing');
    if (label) label.textContent = 'TAP TO CLOSE';
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  // --- Клік по кнопках "назад" / "вперед" ---
  prevButton?.addEventListener('click', () => setActiveCard(activeIndex - 1));
  nextButton?.addEventListener('click', () => setActiveCard(activeIndex + 1));

  // --- Події для кожної картки ---
  runwayCards.forEach((card, index) => {

    // Клік/тап: перемкнути картку або відкрити/закрити відео
    card.addEventListener('click', () => {
      if (dragMoved) {
        dragMoved = false;
        return;
      }
      if (index !== activeIndex) {
        setActiveCard(index);
        return;
      }
      if (card.dataset.video) {
        if (card.classList.contains('is-playing')) {
          closeCardVideo(card);
        } else {
          openCardVideo(card);
        }
      }
    });

    // Початок перетягування (натиснули/торкнулися)
    card.addEventListener('pointerdown', (event) => {
      dragStartX = event.clientX;
      dragMoved = false;
      card.classList.add('is-dragging');
      card.setPointerCapture(event.pointerId);
    });

    // Кінець перетягування (відпустили) — якщо зсув великий, гортаємо слайд
    card.addEventListener('pointerup', (event) => {
      if (dragStartX === null) return;
      const distance = event.clientX - dragStartX;
      card.classList.remove('is-dragging');
      dragStartX = null;
      dragMoved = Math.abs(distance) > 45;

      if (Math.abs(distance) > 45) {
        setActiveCard(activeIndex + (distance < 0 ? 1 : -1));
      }
    });

    // Скасування перетягування (наприклад, палець пішов за межі)
    card.addEventListener('pointercancel', () => {
      dragStartX = null;
      card.classList.remove('is-dragging');
    });
  });

  // --- Гортання свайпера колесом миші ---
  swiper?.addEventListener('wheel', (event) => {
    if (Math.abs(event.deltaY) < 15) return;
    event.preventDefault();
    setActiveCard(activeIndex + (event.deltaY > 0 ? 1 : -1));
  }, { passive: false });

  // --- Поява карток при прокрутці до секції ---
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
      }
    });
  }, { threshold: 0.2 });

  runwayCards.forEach(card => cardObserver.observe(card));

  // --- Початковий стан: показати першу картку ---
  setActiveCard(0);
});