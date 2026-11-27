document.addEventListener('DOMContentLoaded', () => {
  const stage = document.querySelector('[data-look-stage]');
  if (!stage) return;

  const looks = [
    {
      src: 'images/black_model.png',
      alt: 'Black velvet gown with a sculpted collar',
      naturalSize: [368, 552],
      visibleBounds: [117, 32, 277, 519],
      details: [
        {
          title: 'Sculpted collar',
          image: 'images/sculpted collar.jpg',
          copy: 'The high standing collar is shaped by hand on the mannequin.',
          imageAnchor: [212, 102]
        },
        {
          title: 'Lesage embroidery',
          image: 'images/lesage embroidery.jpg',
          copy: 'Lacquered ribbons, jet beads and glass bugle beads accent the shoulder.',
          imageAnchor: [230, 122]
        },
        {
          title: 'Bias-cut silk velvet',
          image: 'images/Bias-cut silk velvet.jpg',
          copy: 'A 45-degree cut lets the heavy velvet fall fluidly into a soft train.',
          imageAnchor: [185, 380]
        }
      ]
    },
    {
      src: 'images/2modells_removebg.png',
      alt: 'Halter-neck gown with a jeweled collar',
      naturalSize: [405, 616],
      visibleBounds: [0, 47, 374, 599],
      details: [
        {
          title: 'Jeweled collar',
          image: 'images/jewelled collar.jpg',
          copy: 'Crystals and silver sequins turn the collar into both clasp and strap.',
          imageAnchor: [242, 164],
          overHeadRoute: true
        },
        {
          title: 'Crepe-satin & chiffon',
          image: 'images/Bias-cut silk velvet.jpg',
          imageAlt: 'Silk velvet texture detail',
          copy: 'Heavy matte silk crepe-satin, lined in sheer chiffon, forms the long column.',
          imageAnchor: [250, 260]
        },
        {
          title: 'Hidden structure',
          image: 'images/hidden structure.jpg',
          copy: 'Flexible side-seam boning and a concealed waist stay support the bodice.',
          imageAnchor: [242, 325]
        }
      ]
    },
    {
      src: 'images/red_model.png',
      alt: 'Red velvet suit with a sculptural hat',
      naturalSize: [405, 616],
      visibleBounds: [35, 96, 307, 615],
      details: [
        {
          title: 'Stephen Jones hat',
          image: 'images/Johns hat.jpg',
          copy: 'A miniature velvet beret is finished with black veiling and lacquered feathers.',
          imageAnchor: [222, 145]
        },
        {
          title: 'Carmine velvet & beads',
          image: 'images/carmin velvet.jpg',
          copy: 'Embossed red silk velvet is hand-worked with red and black glass beads.',
          imageAnchor: [248, 250]
        },
        {
          title: 'Tailleur construction',
          image: 'images/tailleur construction.jpg',
          copy: 'Quilted horsehair canvas sculpts the peplum; Chantilly plumetis lace falls from the shoulder.',
          imageAnchor: [238, 325]
        }
      ]
    }
  ];

  const mosaic = stage.querySelector('[data-look-mosaic]');
  const lookImage = stage.querySelector('[data-look-image]');
  const nextLookButton = stage.querySelector('[data-look-next]');
  const lookLens = stage.querySelector('[data-look-lens]');
  const particleLayer = stage.querySelector('[data-atelier-particles]');
  const mobilePins = stage.querySelector('[data-mobile-material-pins]');
  const callouts = document.querySelector('[data-material-callouts]');
  const noteLayer = document.querySelector('[data-material-notes]');
  const lineSvg = document.querySelector('[data-material-lines]');
  const choiceButtons = [...document.querySelectorAll('[data-look-choice]')];
  const columns = 12;
  const rows = 14;
  const gap = 1;
  const tileFadeDuration = 340;
  const tileStaggerDuration = 680;
  const tiles = [];
  let activeIndex = 0;
  let isTransitioning = false;

  const createFace = (src, className) => {
    const face = document.createElement('span');
    face.className = `mosaic-face ${className}`;
    const image = document.createElement('img');
    image.className = 'mosaic-image';
    image.src = src;
    image.alt = '';
    image.draggable = false;
    face.append(image);
    return face;
  };

  const layoutMosaic = () => {
    const stageWidth = stage.clientWidth;
    const stageHeight = stage.clientHeight;
    const cellWidth = stageWidth / columns;
    const cellHeight = stageHeight / rows;
    const modelLeft = stageWidth * parseFloat(getComputedStyle(stage).getPropertyValue('--model-left')) / 100;
    const modelWidth = stageWidth * parseFloat(getComputedStyle(stage).getPropertyValue('--model-width')) / 100;

    tiles.forEach((tile, index) => {
      const row = Math.floor(index / columns);
      const column = index % columns;
      tile.style.left = `${column * cellWidth}px`;
      tile.style.top = `${row * cellHeight}px`;
      tile.style.width = `${cellWidth - gap}px`;
      tile.style.height = `${cellHeight - gap}px`;
      tile.style.setProperty('--image-left', `${modelLeft - column * cellWidth}px`);
      tile.style.setProperty('--image-top', `${-row * cellHeight}px`);
      tile.style.setProperty('--image-width', `${modelWidth}px`);
      tile.style.setProperty('--image-height', `${stageHeight}px`);
    });
  };

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const tile = document.createElement('span');
      tile.className = 'mosaic-tile';
      mosaic.append(tile);
      tiles.push(tile);
    }
  }

  layoutMosaic();
  window.addEventListener('resize', layoutMosaic);

  const particlePositions = [
    [12, 21], [25, 43], [33, 71], [41, 17], [48, 84], [58, 29],
    [67, 61], [77, 39], [88, 73], [93, 24], [19, 82], [73, 14],
    [30, 52], [38, 89], [62, 12], [70, 81], [7, 48], [16, 63],
    [22, 12], [28, 91], [36, 31], [44, 58], [52, 10], [56, 70],
    [64, 43], [72, 92], [81, 19], [85, 55], [91, 87], [96, 42],
    [10, 90], [47, 42], [60, 91], [79, 78], [3, 29], [97, 66]
  ];

  particlePositions.forEach(([left, top], index) => {
    const particle = document.createElement('span');
    particle.className = 'atelier-particle';
    particle.style.left = `${left}%`;
    particle.style.top = `${top}%`;
    particle.style.setProperty('--particle-size', `${3 + index % 3}px`);
    particle.style.setProperty('--particle-delay', `${-(index * 0.73)}s`);
    particle.style.setProperty('--particle-duration', `${8 + index % 5}s`);
    particle.style.setProperty('--particle-drift', `${index % 2 ? 18 : -16}px`);
    particle.style.setProperty('--particle-rise', `${-(90 + (index * 37) % 120)}px`);
    particleLayer.append(particle);
  });

  const getImageAnchorInStage = (look, [px, py]) => {
    const stageWidth = stage.clientWidth || 1000;
    const stageHeight = stage.clientHeight || 1136;
    const styles = getComputedStyle(stage);
    const modelLeftPercent = (parseFloat(styles.getPropertyValue('--model-left')) || 15) / 100;
    const modelWidthPercent = (parseFloat(styles.getPropertyValue('--model-width')) || 70) / 100;
    const imageBoxWidth = stageWidth * modelWidthPercent;
    const [natW, natH] = look.naturalSize;
    const imageScale = Math.min(imageBoxWidth / natW, stageHeight / natH);
    const renderedWidth = natW * imageScale;
    const renderedHeight = natH * imageScale;
    const imgLeftPx = stageWidth * modelLeftPercent + (imageBoxWidth - renderedWidth) / 2;
    const imgTopPx = (stageHeight - renderedHeight) / 2;
    const stageX = imgLeftPx + px * imageScale;
    const stageY = imgTopPx + py * imageScale;

    return {
      vx: Math.round((stageX / stageWidth) * 1000),
      vy: Math.round((stageY / stageHeight) * 1136),
      leftPct: (stageX / stageWidth) * 100,
      topPct: (stageY / stageHeight) * 100
    };
  };

  const getSampleOrigin = (note, sample, index) => {
    const layerWidth = noteLayer.clientWidth || 1000;
    const layerHeight = noteLayer.clientHeight || 1136;
    const isRightNote = index === 1;
    const originX = isRightNote ? note.offsetLeft : note.offsetLeft + sample.offsetWidth;
    const originY = note.offsetTop + sample.offsetHeight / 2;
    return [
      Math.round((originX / layerWidth) * 1000),
      Math.round((originY / layerHeight) * 1136)
    ];
  };

  const updateCalloutGeometry = () => {
    const look = looks[activeIndex];
    const notes = [...noteLayer.children];
    const connectors = [...lineSvg.querySelectorAll('.material-connector')];
    const pins = [...lineSvg.querySelectorAll('.material-pin')];
    const mobilePinButtons = [...mobilePins.children];

    look.details.forEach((detail, index) => {
      const note = notes[index];
      const sample = note?.querySelector('.material-sample');
      const connector = connectors[index];
      const pin = pins[index];
      const mobilePin = mobilePinButtons[index];
      if (!note || !sample || !connector || !pin) return;

      const { vx: x2, vy: y2, leftPct, topPct } = getImageAnchorInStage(look, detail.imageAnchor);
      const [x1, y1] = getSampleOrigin(note, sample, index);
      const route = detail.overHeadRoute ? [[340, 145], [720, 145], [720, y2]] : [];
      const points = [[x1, y1], ...route, [x2, y2]];

      connector.setAttribute('points', points.map(([x, y]) => `${x},${y}`).join(' '));
      pin.setAttribute('cx', String(x2));
      pin.setAttribute('cy', String(y2));

      if (mobilePin) {
        mobilePin.style.left = `${leftPct}%`;
        mobilePin.style.top = `${topPct}%`;
      }
    });
  };

  const renderMaterialCallouts = () => {
    noteLayer.replaceChildren();
    lineSvg.replaceChildren();
    mobilePins.replaceChildren();

    looks[activeIndex].details.forEach((detail, index) => {
      const note = document.createElement('article');
      note.className = `material-note material-note--${index + 1}`;

      const mobilePin = document.createElement('button');
      mobilePin.className = 'mobile-material-pin';
      mobilePin.type = 'button';
      mobilePin.textContent = String(index + 1);
      mobilePin.setAttribute('aria-label', `${detail.title}: view material description`);
      mobilePin.style.setProperty('--pin-delay', `${index * 100}ms`);
      mobilePin.addEventListener('click', () => {
        const matchingNote = noteLayer.children[index];
        if (!matchingNote) return;

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        matchingNote.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        matchingNote.classList.add('is-highlighted');
        window.setTimeout(() => matchingNote.classList.remove('is-highlighted'), 1400);
      });
      mobilePins.append(mobilePin);

      const sample = document.createElement('img');
      sample.className = 'material-sample';
      sample.src = detail.image;
      sample.alt = detail.imageAlt || `${detail.title} detail`;

      const title = document.createElement('h3');
      title.className = 'material-title';
      const titleIndex = document.createElement('span');
      titleIndex.className = 'material-title-index';
      titleIndex.textContent = String(index + 1);
      title.append(titleIndex, document.createTextNode(` ${detail.title}`));

      const copy = document.createElement('p');
      copy.className = 'material-copy';
      copy.textContent = detail.copy;

      note.append(sample, title, copy);
      noteLayer.append(note);

      const connector = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      connector.classList.add('material-connector', `material-connector--${index + 1}`);
      lineSvg.append(connector);

      const pin = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      pin.setAttribute('r', '4.5');
      pin.classList.add('material-pin', `material-pin--${index + 1}`);
      lineSvg.append(pin);
    });

    updateCalloutGeometry();
  };

  window.addEventListener('resize', updateCalloutGeometry);

  const showMaterialCallouts = () => {
    renderMaterialCallouts();
    callouts.classList.add('is-visible');
    callouts.setAttribute('aria-hidden', 'false');
    mobilePins.classList.add('is-visible');
    mobilePins.setAttribute('aria-hidden', 'false');
  };

  const hideMaterialCallouts = () => {
    callouts.classList.remove('is-visible');
    callouts.setAttribute('aria-hidden', 'true');
    mobilePins.classList.remove('is-visible');
    mobilePins.setAttribute('aria-hidden', 'true');
  };

  const hideLookLens = () => {
    lookLens.classList.remove('is-visible');
    stage.classList.remove('is-exploring');
  };

  const updateLookLens = (event) => {
    if (event.pointerType !== 'mouse' || isTransitioning || !lookImage.complete || !lookImage.naturalWidth) {
      hideLookLens();
      return;
    }

    const stageRect = stage.getBoundingClientRect();
    const stageWidth = stage.clientWidth;
    const stageHeight = stage.clientHeight;
    const modelLeftPercent = parseFloat(getComputedStyle(stage).getPropertyValue('--model-left')) / 100;
    const modelWidthPercent = parseFloat(getComputedStyle(stage).getPropertyValue('--model-width')) / 100;
    const imageBoxWidth = stageWidth * modelWidthPercent;
    const imageScale = Math.min(imageBoxWidth / lookImage.naturalWidth, stageHeight / lookImage.naturalHeight);
    const renderedWidth = lookImage.naturalWidth * imageScale;
    const renderedHeight = lookImage.naturalHeight * imageScale;
    const imageLeft = stageRect.left + stageWidth * modelLeftPercent + (imageBoxWidth - renderedWidth) / 2;
    const imageTop = stageRect.top + (stageHeight - renderedHeight) / 2;
    const [minX, minY, maxX, maxY] = looks[activeIndex].visibleBounds;
    const visibleLeft = imageLeft + minX * imageScale;
    const visibleTop = imageTop + minY * imageScale;
    const visibleRight = imageLeft + maxX * imageScale;
    const visibleBottom = imageTop + maxY * imageScale;

    if (
      event.clientX < visibleLeft
      || event.clientX > visibleRight
      || event.clientY < visibleTop
      || event.clientY > visibleBottom
    ) {
      hideLookLens();
      return;
    }

    const zoom = 2.2;
    const lensSize = lookLens.offsetWidth;
    const localX = event.clientX - stageRect.left;
    const localY = event.clientY - stageRect.top;
    lookLens.style.left = `${localX - lensSize / 2}px`;
    lookLens.style.top = `${localY - lensSize / 2}px`;
    lookLens.style.backgroundImage = `url("${looks[activeIndex].src}")`;
    lookLens.style.backgroundSize = `${renderedWidth * zoom}px ${renderedHeight * zoom}px`;
    lookLens.style.backgroundPosition = `${lensSize / 2 - (event.clientX - imageLeft) * zoom}px ${lensSize / 2 - (event.clientY - imageTop) * zoom}px`;
    lookLens.classList.add('is-visible');
    stage.classList.add('is-exploring');
  };

  const updateControls = () => {
    const currentLook = looks[activeIndex];
    const nextIndex = (activeIndex + 1) % looks.length;
    nextLookButton.setAttribute(
      'aria-label',
      `Currently showing ${currentLook.alt}. Show ${looks[nextIndex].alt} next`
    );
    choiceButtons.forEach((button, index) => {
      button.setAttribute('aria-pressed', String(index === activeIndex));
    });
  };

  const changeLook = (nextIndex) => {
    if (isTransitioning || nextIndex === activeIndex || !looks[nextIndex]) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fadeDuration = reduceMotion ? 100 : tileFadeDuration;
    const staggerDuration = reduceMotion ? 260 : tileStaggerDuration;
    isTransitioning = true;
    hideLookLens();
    stage.setAttribute('aria-busy', 'true');
    hideMaterialCallouts();
    let longestDelay = 0;

    tiles.forEach((tile, index) => {
      const row = Math.floor(index / columns);
      const column = index % columns;
      const wave = (row / (rows - 1) + column / (columns - 1)) * 0.5;
      const jitter = reduceMotion ? 0 : (Math.random() - 0.5) * 0.22;
      const progress = Math.min(1, Math.max(0, wave + jitter));
      const delay = Math.round(progress * staggerDuration);
      longestDelay = Math.max(longestDelay, delay);
      tile.style.setProperty('--tile-delay', `${delay}ms`);
      tile.style.setProperty('--tile-duration', `${fadeDuration}ms`);
      tile.replaceChildren(
        createFace(looks[activeIndex].src, 'mosaic-face--current'),
        createFace(looks[nextIndex].src, 'mosaic-face--next')
      );
    });

    stage.classList.add('is-transitioning');
    requestAnimationFrame(() => {
      tiles.forEach((tile) => tile.classList.add('is-changing'));
    });

    window.setTimeout(() => {
      tiles.forEach((tile) => {
        tile.replaceChildren();
        tile.classList.remove('is-changing');
        tile.style.removeProperty('--tile-delay');
        tile.style.removeProperty('--tile-duration');
      });

      lookImage.src = looks[nextIndex].src;
      stage.classList.remove('is-transitioning');

      activeIndex = nextIndex;
      isTransitioning = false;
      stage.removeAttribute('aria-busy');
      updateControls();
      showMaterialCallouts();
    }, longestDelay + fadeDuration + 140);
  };

  stage.addEventListener('focusin', () => {
    if (!isTransitioning && !callouts.classList.contains('is-visible')) showMaterialCallouts();
  });

  nextLookButton.addEventListener('pointerenter', updateLookLens);
  nextLookButton.addEventListener('pointermove', updateLookLens);
  nextLookButton.addEventListener('pointerleave', hideLookLens);
  nextLookButton.addEventListener('focus', () => stage.classList.add('is-exploring'));
  nextLookButton.addEventListener('blur', hideLookLens);

  nextLookButton.addEventListener('click', () => {
    changeLook((activeIndex + 1) % looks.length);
  });

  choiceButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedIndex = Number(button.dataset.lookChoice);
      if (selectedIndex === activeIndex) {
        showMaterialCallouts();
      } else {
        changeLook(selectedIndex);
      }
    });
  });

  updateControls();
  showMaterialCallouts();
});
