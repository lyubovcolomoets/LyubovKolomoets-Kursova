document.addEventListener('DOMContentLoaded', () => {
  const stage = document.querySelector('[data-look-stage]');
  if (!stage) return;

  const looks = [
    {
      src: 'images/couture-look-1.jpg',
      alt: 'Black bias-cut silk velvet evening gown with a sculpted collar',
      title: 'Noir Sculpted Velvet Gown',
      subtitle: 'Architectural collar shaping and Lesage jet-bead embroidery on fluid bias-cut silk velvet.',
      metrics: [
        { label: 'Atelier Hours', value: '180 hrs' },
        { label: 'Embroidery', value: 'Maison Lesage' },
        { label: 'Fabric', value: 'Bias Silk Velvet' }
      ],
      details: [
        {
          title: 'Sculpted collar',
          image: 'images/sculpted collar.jpg',
          copy: 'The high standing collar is shaped by hand on the mannequin.',
          pin: [51, 26]
        },
        {
          title: 'Lesage embroidery',
          image: 'images/lesage embroidery.jpg',
          copy: 'Lacquered ribbons, jet beads and glass bugle beads accent the shoulder.',
          pin: [56, 32]
        },
        {
          title: 'Bias-cut silk velvet',
          image: 'images/Bias-cut silk velvet.jpg',
          copy: 'A 45-degree cut lets the heavy velvet fall fluidly into a soft train.',
          pin: [51, 66]
        }
      ]
    },
    {
      src: 'images/couture-look-2.jpg',
      alt: 'Black matte silk crepe-satin halter-neck evening gown with a jeweled collar',
      title: 'Jeweled Halter Column',
      subtitle: 'A crystal-and-sequin collar clasp anchors a razor-clean matte crepe-satin evening silhouette.',
      metrics: [
        { label: 'Atelier Hours', value: '140 hrs' },
        { label: 'Collar Clasp', value: 'Crystal & Sequin' },
        { label: 'Fabric', value: 'Silk Crepe-Satin' }
      ],
      details: [
        {
          title: 'Jeweled collar',
          image: 'images/jewelled collar.jpg',
          copy: 'Crystals and silver sequins turn the collar into both clasp and strap.',
          pin: [51, 22]
        },
        {
          title: 'Hidden structure',
          image: 'images/hidden structure.jpg',
          copy: 'Flexible side-seam boning and a concealed waist stay support the bodice.',
          pin: [50, 39]
        },
        {
          title: 'Crepe-satin & chiffon',
          image: 'images/Bias-cut silk velvet.jpg',
          imageAlt: 'Silk crepe-satin texture detail',
          copy: 'Heavy matte silk crepe-satin, lined in sheer chiffon, forms the long column.',
          pin: [50, 58]
        }
      ]
    },
    {
      src: 'images/couture-look-3.jpg',
      alt: 'Carmine-red silk velvet tailored suit with a sculpted peplum and feathered beret',
      title: 'Carmine Velvet Tailleur',
      subtitle: 'Reinvented Bar proportions in embossed carmine velvet with Chantilly lace and Stephen Jones millinery.',
      metrics: [
        { label: 'Atelier Hours', value: '220 hrs' },
        { label: 'Millinery', value: 'Stephen Jones' },
        { label: 'Fabric', value: 'Carmine Velvet' }
      ],
      details: [
        {
          title: 'Stephen Jones hat',
          image: 'images/Johns hat.jpg',
          copy: 'A miniature velvet beret is finished with black veiling and lacquered feathers.',
          pin: [51, 17]
        },
        {
          title: 'Carmine velvet & beads',
          image: 'images/carmin velvet.jpg',
          copy: 'Embossed red silk velvet is hand-worked with red and black glass beads.',
          pin: [46, 36]
        },
        {
          title: 'Tailleur construction',
          image: 'images/tailleur construction.jpg',
          copy: 'Quilted horsehair canvas sculpts the peplum; Chantilly plumetis lace falls from the shoulder.',
          pin: [55, 47]
        }
      ]
    }
  ];

  const lightingModes = [
    { id: 'salon', label: '✦ Salon' },
    { id: 'spotlight', label: '✦ Spotlight' },
    { id: 'noir', label: '✦ Noir' }
  ];

  const detailsSection = document.querySelector('#details');
  const lookImage = stage.querySelector('[data-look-image]');
  const stageFlash = stage.querySelector('[data-stage-flash]');
  const pinsContainer = stage.querySelector('[data-couture-pins]');
  const pinTooltip = stage.querySelector('[data-pin-tooltip]');
  const lookLens = stage.querySelector('[data-look-lens]');
  const zoomResetBtn = stage.querySelector('[data-zoom-reset]');
  const liveBadge = stage.querySelector('[data-live-badge]');
  const liveCounter = stage.querySelector('[data-live-counter]');
  const lightingBtn = stage.querySelector('[data-lighting-toggle]');
  const autoplayBtn = stage.querySelector('[data-runway-autoplay]');
  const curtainBtn = stage.querySelector('[data-curtain-toggle]');
  const prevBtn = stage.querySelector('[data-look-prev]');
  const nextBtn = stage.querySelector('[data-look-next]');
  const progressBar = stage.querySelector('[data-progress-bar]');
  const headerEl = document.querySelector('[data-couture-header]');
  const titleEl = document.querySelector('[data-look-title]');
  const subtitleEl = document.querySelector('[data-look-subtitle]');
  const metricsEl = document.querySelector('[data-couture-metrics]');
  const cardsContainer = document.querySelector('[data-savoir-cards]');
  const choiceButtons = [...document.querySelectorAll('[data-look-choice]')];
  const swatchModal = document.querySelector('[data-swatch-modal]');
  const swatchImage = document.querySelector('[data-swatch-image]');
  const swatchTitle = document.querySelector('[data-swatch-title]');
  const swatchCopy = document.querySelector('[data-swatch-copy]');
  const swatchCloseButtons = [...document.querySelectorAll('[data-swatch-close]')];

  let activeIndex = 0;
  let activeDetail = 0;
  let lightingIndex = 0;
  let zoomedDetail = null;
  let isTransitioning = false;
  let autoplayTimer = null;
  let detailStepTimers = [];
  let touchStartX = null;

  const hideLookLens = () => {
    lookLens.classList.remove('is-visible');
  };

  const hidePinTooltip = () => {
    if (pinTooltip) pinTooltip.classList.remove('is-visible');
  };

  const showPinTooltip = (detailIndex) => {
    const detail = looks[activeIndex]?.details[detailIndex];
    if (!pinTooltip || !detail || stage.classList.contains('is-curtains-closed')) return;
    pinTooltip.textContent = `0${detailIndex + 1} · ${detail.title}`;
    pinTooltip.style.left = `${detail.pin[0]}%`;
    pinTooltip.style.top = `${detail.pin[1]}%`;
    pinTooltip.classList.add('is-visible');
  };

  const triggerFlash = () => {
    if (!stageFlash || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stageFlash.classList.remove('is-flashing');
    void stageFlash.offsetWidth;
    stageFlash.classList.add('is-flashing');
  };

  const clearDetailSteps = () => {
    detailStepTimers.forEach((id) => window.clearTimeout(id));
    detailStepTimers = [];
  };

  const scheduleDetailSteps = () => {
    clearDetailSteps();
    setActiveDetail(0);
    showPinTooltip(0);
    detailStepTimers.push(
      window.setTimeout(() => {
        if (!autoplayTimer) return;
        setActiveDetail(1);
        showPinTooltip(1);
      }, 1800),
      window.setTimeout(() => {
        if (!autoplayTimer) return;
        setActiveDetail(2);
        showPinTooltip(2);
      }, 3600)
    );
  };

  const restartProgressBar = () => {
    if (!progressBar) return;
    progressBar.classList.remove('is-running');
    void progressBar.offsetWidth;
    if (autoplayTimer) {
      progressBar.classList.add('is-running');
    }
  };

  const updateLiveCounter = () => {
    if (liveCounter) {
      liveCounter.textContent = `0${activeIndex + 1} / 0${looks.length}`;
    }
  };

  const stopAutoplay = () => {
    clearDetailSteps();
    if (autoplayTimer) {
      window.clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
    if (autoplayBtn) {
      autoplayBtn.setAttribute('aria-pressed', 'false');
      autoplayBtn.textContent = '▶ Show';
    }
    if (liveBadge) liveBadge.hidden = true;
    if (progressBar) progressBar.classList.remove('is-running');
  };

  const resetZoom = () => {
    zoomedDetail = null;
    stage.classList.remove('is-zoomed');
    if (zoomResetBtn) zoomResetBtn.hidden = true;
  };

  const applyZoom = (detailIndex) => {
    const detail = looks[activeIndex].details[detailIndex];
    if (!detail) return;
    zoomedDetail = detailIndex;
    stage.style.setProperty('--zoom-x', `${detail.pin[0]}%`);
    stage.style.setProperty('--zoom-y', `${detail.pin[1]}%`);
    stage.classList.add('is-zoomed');
    if (zoomResetBtn) zoomResetBtn.hidden = false;
    showPinTooltip(detailIndex);
    hideLookLens();
    stopAutoplay();
  };

  const toggleZoom = (detailIndex) => {
    if (stage.classList.contains('is-curtains-closed')) return;
    setActiveDetail(detailIndex);
    if (zoomedDetail === detailIndex) {
      resetZoom();
    } else {
      applyZoom(detailIndex);
    }
  };

  const setActiveDetail = (detailIndex) => {
    activeDetail = detailIndex;
    const pins = [...pinsContainer.children];
    const cards = [...cardsContainer.children];
    pins.forEach((pin, i) => pin.classList.toggle('is-active', i === detailIndex));
    cards.forEach((card, i) => card.classList.toggle('is-active', i === detailIndex));
  };

  const openSwatchModal = (detail) => {
    if (!swatchModal || !swatchImage || !swatchTitle || !swatchCopy) return;
    stopAutoplay();
    swatchImage.src = detail.image;
    swatchImage.alt = detail.imageAlt || `${detail.title} macro detail`;
    swatchTitle.textContent = detail.title;
    swatchCopy.textContent = detail.copy;
    swatchModal.hidden = false;
  };

  const closeSwatchModal = () => {
    if (!swatchModal) return;
    swatchModal.hidden = true;
  };

  const renderLook = (index) => {
    const look = looks[index];
    lookImage.src = look.src;
    lookImage.alt = look.alt;
    if (titleEl) titleEl.textContent = look.title;
    if (subtitleEl) subtitleEl.textContent = look.subtitle;
    updateLiveCounter();

    if (headerEl) {
      headerEl.classList.remove('is-animating');
      void headerEl.offsetWidth;
      headerEl.classList.add('is-animating');
    }

    if (metricsEl) {
      metricsEl.replaceChildren();
      look.metrics.forEach((metric) => {
        const item = document.createElement('div');
        item.className = 'couture-metric';
        const dt = document.createElement('dt');
        dt.textContent = metric.label;
        const dd = document.createElement('dd');
        dd.textContent = metric.value;
        item.append(dt, dd);
        metricsEl.append(item);
      });
    }

    pinsContainer.replaceChildren();
    cardsContainer.replaceChildren();
    hidePinTooltip();

    look.details.forEach((detail, i) => {
      const pin = document.createElement('button');
      pin.className = 'couture-pin';
      pin.type = 'button';
      pin.textContent = String(i + 1);
      pin.style.left = `${detail.pin[0]}%`;
      pin.style.top = `${detail.pin[1]}%`;
      pin.setAttribute('aria-label', `${detail.title}: zoom detail`);
      pin.addEventListener('mouseenter', () => {
        setActiveDetail(i);
        showPinTooltip(i);
      });
      pin.addEventListener('focus', () => {
        setActiveDetail(i);
        showPinTooltip(i);
      });
      pin.addEventListener('mouseleave', () => {
        if (!autoplayTimer && zoomedDetail === null) hidePinTooltip();
      });
      pin.addEventListener('click', () => toggleZoom(i));
      pinsContainer.append(pin);

      const card = document.createElement('article');
      card.className = 'savoir-card';
      card.setAttribute('role', 'listitem');
      card.tabIndex = 0;

      const thumbBtn = document.createElement('button');
      thumbBtn.className = 'savoir-card-thumb-wrap';
      thumbBtn.type = 'button';
      thumbBtn.setAttribute('aria-label', `Inspect ${detail.title} macro swatch`);
      thumbBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        setActiveDetail(i);
        openSwatchModal(detail);
      });

      const thumb = document.createElement('img');
      thumb.className = 'savoir-card-thumb';
      thumb.src = detail.image;
      thumb.alt = detail.imageAlt || `${detail.title} detail`;
      thumbBtn.append(thumb);

      const body = document.createElement('div');
      body.className = 'savoir-card-body';

      const heading = document.createElement('h3');
      heading.className = 'savoir-card-heading';
      const badge = document.createElement('span');
      badge.className = 'savoir-card-index';
      badge.textContent = String(i + 1);
      heading.append(badge, document.createTextNode(detail.title));

      const copy = document.createElement('p');
      copy.className = 'savoir-card-copy';
      copy.textContent = detail.copy;

      body.append(heading, copy);
      card.append(thumbBtn, body);

      card.addEventListener('mouseenter', () => {
        setActiveDetail(i);
        showPinTooltip(i);
      });
      card.addEventListener('focus', () => {
        setActiveDetail(i);
        showPinTooltip(i);
      });
      card.addEventListener('mouseleave', () => {
        if (!autoplayTimer && zoomedDetail === null) hidePinTooltip();
      });
      card.addEventListener('click', () => toggleZoom(i));
      cardsContainer.append(card);
    });

    setActiveDetail(0);
    choiceButtons.forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(i === index));
    });
  };

  const updateStagePointer = (event) => {
    if (event.pointerType !== 'mouse') {
      hideLookLens();
      return;
    }

    const rect = stage.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    const pctX = Math.max(0, Math.min(100, (localX / rect.width) * 100));
    const pctY = Math.max(0, Math.min(100, (localY / rect.height) * 100));

    stage.style.setProperty('--spot-x', `${pctX.toFixed(1)}%`);
    stage.style.setProperty('--spot-y', `${pctY.toFixed(1)}%`);

    if (!stage.classList.contains('is-zoomed') && !stage.classList.contains('is-curtains-closed')) {
      const tiltY = ((pctX - 50) / 50) * 2.2;
      const tiltX = ((50 - pctY) / 50) * 2.2;
      stage.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      stage.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
    }

    if (
      isTransitioning ||
      stage.classList.contains('is-zoomed') ||
      stage.classList.contains('is-curtains-closed') ||
      !lookImage.complete ||
      !lookImage.naturalWidth ||
      event.target.closest('.couture-pin, .couture-stage-controls, .couture-stage-nav, .couture-stage-hint')
    ) {
      hideLookLens();
      return;
    }

    const stageW = rect.width;
    const stageH = rect.height;
    const natW = lookImage.naturalWidth;
    const natH = lookImage.naturalHeight;

    // Match object-fit: cover; object-position: center top;
    const scale = Math.max(stageW / natW, stageH / natH);
    const renderedW = natW * scale;
    const renderedH = natH * scale;
    const offsetX = (stageW - renderedW) / 2;
    const offsetY = 0;

    const zoom = 2.2;
    const lensSize = lookLens.offsetWidth;

    lookLens.style.left = `${localX - lensSize / 2}px`;
    lookLens.style.top = `${localY - lensSize / 2}px`;
    lookLens.style.backgroundImage = `url("${looks[activeIndex].src}")`;
    lookLens.style.backgroundSize = `${renderedW * zoom}px ${renderedH * zoom}px`;
    lookLens.style.backgroundPosition = `${lensSize / 2 - (localX - offsetX) * zoom}px ${lensSize / 2 - (localY - offsetY) * zoom}px`;
    lookLens.classList.add('is-visible');
  };

  const resetStagePointer = () => {
    hideLookLens();
    if (!autoplayTimer && zoomedDetail === null) hidePinTooltip();
    stage.style.setProperty('--tilt-x', '0deg');
    stage.style.setProperty('--tilt-y', '0deg');
  };

  const changeLook = (nextIndex, fromAutoplay = false) => {
    if (isTransitioning || nextIndex === activeIndex || !looks[nextIndex]) return;
    if (!fromAutoplay) stopAutoplay();
    resetZoom();

    if (stage.classList.contains('is-curtains-closed')) {
      stage.classList.remove('is-curtains-closed');
      if (curtainBtn) curtainBtn.setAttribute('aria-pressed', 'false');
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      activeIndex = nextIndex;
      renderLook(activeIndex);
      if (fromAutoplay) scheduleDetailSteps();
      return;
    }

    isTransitioning = true;
    hideLookLens();
    hidePinTooltip();
    stage.classList.add('is-switching');

    window.setTimeout(() => {
      activeIndex = nextIndex;
      renderLook(activeIndex);
      requestAnimationFrame(() => {
        stage.classList.remove('is-switching');
        triggerFlash();
        window.setTimeout(() => {
          isTransitioning = false;
          if (fromAutoplay) scheduleDetailSteps();
        }, 380);
      });
    }, 360);
  };

  const startAutoplay = () => {
    if (autoplayTimer) return;
    if (stage.classList.contains('is-curtains-closed')) {
      stage.classList.remove('is-curtains-closed');
      if (curtainBtn) curtainBtn.setAttribute('aria-pressed', 'false');
    }
    resetZoom();
    if (autoplayBtn) {
      autoplayBtn.setAttribute('aria-pressed', 'true');
      autoplayBtn.textContent = '❚❚ Pause';
    }
    if (liveBadge) liveBadge.hidden = false;
    updateLiveCounter();
    scheduleDetailSteps();

    autoplayTimer = window.setInterval(() => {
      const next = (activeIndex + 1) % looks.length;
      changeLook(next, true);
      restartProgressBar();
    }, 5400);
    restartProgressBar();
  };

  const toggleCurtains = () => {
    const closing = !stage.classList.contains('is-curtains-closed');
    stage.classList.toggle('is-curtains-closed', closing);
    if (curtainBtn) curtainBtn.setAttribute('aria-pressed', String(closing));
    if (closing) {
      stopAutoplay();
      resetZoom();
      hideLookLens();
      hidePinTooltip();
    } else {
      triggerFlash();
    }
  };

  if (detailsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        stage.classList.add('is-revealed');
        triggerFlash();
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(detailsSection);
  } else {
    stage.classList.add('is-revealed');
  }

  stage.addEventListener('pointerenter', updateStagePointer);
  stage.addEventListener('pointermove', updateStagePointer);
  stage.addEventListener('pointerleave', resetStagePointer);

  stage.addEventListener('click', (event) => {
    if (!stage.classList.contains('is-curtains-closed')) return;
    if (event.target.closest('.couture-stage-controls')) return;
    toggleCurtains();
  });

  stage.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0]?.clientX ?? null;
  }, { passive: true });

  stage.addEventListener('touchend', (event) => {
    if (touchStartX === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX;
    const delta = endX - touchStartX;
    touchStartX = null;
    if (Math.abs(delta) < 48) return;
    const next = delta < 0
      ? (activeIndex + 1) % looks.length
      : (activeIndex - 1 + looks.length) % looks.length;
    changeLook(next);
  }, { passive: true });

  if (zoomResetBtn) {
    zoomResetBtn.addEventListener('click', resetZoom);
  }

  if (lightingBtn) {
    lightingBtn.addEventListener('click', () => {
      lightingIndex = (lightingIndex + 1) % lightingModes.length;
      const mode = lightingModes[lightingIndex];
      stage.dataset.lighting = mode.id;
      lightingBtn.textContent = mode.label;
    });
  }

  if (autoplayBtn) {
    autoplayBtn.addEventListener('click', () => {
      if (autoplayTimer) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });
  }

  if (curtainBtn) {
    curtainBtn.addEventListener('click', toggleCurtains);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      changeLook((activeIndex - 1 + looks.length) % looks.length);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      changeLook((activeIndex + 1) % looks.length);
    });
  }

  choiceButtons.forEach((button) => {
    button.addEventListener('click', () => {
      changeLook(Number(button.dataset.lookChoice));
    });
  });

  swatchCloseButtons.forEach((btn) => {
    btn.addEventListener('click', closeSwatchModal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (swatchModal && !swatchModal.hidden) {
        closeSwatchModal();
        return;
      }
      if (stage.classList.contains('is-zoomed')) {
        resetZoom();
      }
      return;
    }

    if (!detailsSection) return;
    const rect = detailsSection.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.75 && rect.bottom > window.innerHeight * 0.25;
    if (!inView || (swatchModal && !swatchModal.hidden)) return;

    if (event.key === 'ArrowRight') {
      changeLook((activeIndex + 1) % looks.length);
    } else if (event.key === 'ArrowLeft') {
      changeLook((activeIndex - 1 + looks.length) % looks.length);
    } else if (event.key === '1' || event.key === '2' || event.key === '3') {
      toggleZoom(Number(event.key) - 1);
    }
  });

  renderLook(0);
});
