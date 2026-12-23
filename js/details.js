document.addEventListener('DOMContentLoaded', () => {
    const detailsSection = document.getElementById('details');
    if (!detailsSection) return;

    const stage = detailsSection.querySelector('[data-look-stage]');
    const photoFrame = detailsSection.querySelector('[data-photo-frame]');
    const img = detailsSection.querySelector('[data-look-image]');
    const header = detailsSection.querySelector('[data-couture-header]');
    const metricsEl = detailsSection.querySelector('[data-couture-metrics]');
    const flanksEl = detailsSection.querySelector('[data-couture-flanks]');
    const calloutsEl = detailsSection.querySelector('[data-couture-callouts]');
    const leaderSvg = detailsSection.querySelector('[data-leader-svg]');
    const pinsContainer = detailsSection.querySelector('[data-couture-pins]');
    const mobileDetailEl = detailsSection.querySelector('[data-mobile-detail]');
    const lens = detailsSection.querySelector('[data-look-lens]');
    const prevBtn = detailsSection.querySelector('[data-look-prev]');
    const nextBtn = detailsSection.querySelector('[data-look-next]');
    const lightingBtn = detailsSection.querySelector('[data-lighting-toggle]');
    const autoplayBtn = detailsSection.querySelector('[data-runway-autoplay]');
    const liveBadge = detailsSection.querySelector('[data-live-badge]');
    const liveCounter = detailsSection.querySelector('[data-live-counter]');
    const progressBar = detailsSection.querySelector('[data-progress-bar]');
    const choices = Array.from(detailsSection.querySelectorAll('[data-look-choice]'));

    const looks = [
        {
            image: 'images/couture-look-1-cutout.png',
            alt: 'Black bias-cut silk velvet evening gown with a sculpted collar',
            metrics: [
                { label: 'Atelier', value: 'Flou · 30 Av. Montaigne' },
                { label: 'Handwork', value: '320 hours' },
                { label: 'Embroidery', value: 'Maison Lesage' }
            ],
            dossier: {
                archiveCode: 'ARCHIVE N° 01',
                silhouette: 'Bias Column',
                salon: 'Salon Flou · Paris',
                quote: '“Draped directly on a wooden Stockman bust before a single seam was basted.”',
                provenance: 'Spring–Summer 1999 · 30 Av. Montaigne',
                materials: [
                    { name: 'Silk Velvet', image: 'images/Bias-cut silk velvet.jpg' },
                    { name: 'Jet Beads', image: 'images/lesage embroidery.jpg' },
                    { name: '45° Bias Cut', image: 'images/Bias-cut silk velvet.jpg' }
                ],
                hours: 320,
                hoursLabel: '320 hrs handwork',
                palette: [
                    { name: 'Obsidian', hex: '#181320' },
                    { name: 'Jet', hex: '#352b44' },
                    { name: 'Plum Dusk', hex: '#6B4FBB' }
                ]
            },
            details: [
                {
                    title: 'Sculpted collar',
                    copy: 'The high standing collar is shaped by hand on the mannequin.',
                    thumb: 'images/sculpted collar.jpg',
                    pin: [49, 13],
                    side: 'left',
                    slot: 0
                },
                {
                    title: 'Lesage embroidery',
                    copy: 'Lacquered ribbons, jet beads and glass bugle beads accent the shoulder.',
                    thumb: 'images/lesage embroidery.jpg',
                    pin: [66, 20],
                    side: 'right',
                    slot: 1
                },
                {
                    title: 'Bias-cut silk velvet',
                    copy: 'A 45-degree cut lets the heavy velvet fall fluidly into a soft train.',
                    thumb: 'images/Bias-cut silk velvet.jpg',
                    pin: [48, 60],
                    side: 'left',
                    slot: 2
                }
            ]
        },
        {
            image: 'images/couture-look-2-cutout.png',
            alt: 'Black crepe-satin halter gown with a crystal-embroidered collar',
            metrics: [
                { label: 'Atelier', value: 'Flou · Evening' },
                { label: 'Handwork', value: '240 hours' },
                { label: 'Structure', value: 'Internal corsetry' }
            ],
            dossier: {
                archiveCode: 'ARCHIVE N° 02',
                silhouette: 'Halter Column',
                salon: 'Salon Flou · Evening',
                quote: '“A razor-clean matte column suspended from a single hand-beaded crystal clasp.”',
                provenance: 'Spring–Summer 1999 · Evening Capsule',
                materials: [
                    { name: 'Crepe-Satin', image: 'images/couture-look-2.jpg' },
                    { name: 'Silk Chiffon', image: 'images/Bias-cut silk velvet.jpg' },
                    { name: 'Crystal Clasp', image: 'images/jewelled collar.jpg' }
                ],
                hours: 240,
                hoursLabel: '240 hrs handwork',
                palette: [
                    { name: 'Noir Matte', hex: '#141218' },
                    { name: 'Silver Pavé', hex: '#d7d2e4' },
                    { name: 'Lilac Mist', hex: '#9b84d6' }
                ]
            },
            details: [
                {
                    title: 'Jeweled collar',
                    copy: 'Crystals and silver sequins turn the collar into both clasp and strap.',
                    thumb: 'images/jewelled collar.jpg',
                    pin: [50, 15],
                    side: 'left',
                    slot: 0
                },
                {
                    title: 'Crepe-satin & chiffon',
                    copy: 'Heavy matte silk crepe-satin, lined in sheer chiffon, forms the long column.',
                    thumb: 'images/Bias-cut silk velvet.jpg',
                    pin: [49, 64],
                    side: 'right',
                    slot: 1
                },
                {
                    title: 'Hidden structure',
                    copy: 'Flexible side-seam boning and a concealed waist stay support the bodice.',
                    thumb: 'images/hidden structure.jpg',
                    pin: [50, 38],
                    side: 'left',
                    slot: 2
                }
            ]
        },
        {
            image: 'images/couture-look-3-cutout.png',
            alt: 'Red beaded silk velvet skirt suit with Stephen Jones beret and veil',
            metrics: [
                { label: 'Atelier', value: 'Tailleur · Salon' },
                { label: 'Handwork', value: '410 hours' },
                { label: 'Millinery', value: 'Stephen Jones' }
            ],
            dossier: {
                archiveCode: 'ARCHIVE N° 03',
                silhouette: 'Peplum Tailleur',
                salon: 'Salon Tailleur · Paris',
                quote: '“Quilted horsehair canvas sculpts the Bar-inspired peplum with theatrical precision.”',
                provenance: 'Spring–Summer 1999 · Millinery by S. Jones',
                materials: [
                    { name: 'Carmine Velvet', image: 'images/carmin velvet.jpg' },
                    { name: 'Chantilly Lace', image: 'images/tailleur construction.jpg' },
                    { name: 'Glass Beads', image: 'images/carmin velvet.jpg' }
                ],
                hours: 410,
                hoursLabel: '410 hrs handwork',
                palette: [
                    { name: 'Carmine', hex: '#8e1b2d' },
                    { name: 'Noir Lace', hex: '#1c1524' },
                    { name: 'Velvet Wine', hex: '#541224' }
                ]
            },
            details: [
                {
                    title: 'Stephen Jones hat',
                    copy: 'A miniature velvet beret is finished with black veiling and lacquered feathers.',
                    thumb: 'images/Johns hat.jpg',
                    pin: [46, 9],
                    side: 'left',
                    slot: 0
                },
                {
                    title: 'Carmine velvet & beads',
                    copy: 'Embossed red silk velvet is hand-worked with red and black glass beads.',
                    thumb: 'images/carmin velvet.jpg',
                    pin: [64, 30],
                    side: 'right',
                    slot: 1
                },
                {
                    title: 'Tailleur construction',
                    copy: 'Quilted horsehair canvas sculpts the peplum; Chantilly plumetis lace falls from the shoulder.',
                    thumb: 'images/tailleur construction.jpg',
                    pin: [48, 43],
                    side: 'left',
                    slot: 2
                }
            ]
        }
    ];

    const lightingModes = [
        { id: 'salon', label: '✦ Salon' },
        { id: 'candlelight', label: '🕯 Candlelight' },
        { id: 'runway', label: '◈ Runway' }
    ];

    const LOUPE_ZOOM = 2.2;
    const AUTOPLAY_STEP_MS = 3800;

    let currentIndex = 0;
    let activeDetailIndex = 0;
    let lightingIndex = 0;
    let isAutoplaying = false;
    let autoplayTimer = null;
    let progressRaf = null;
    let stepStartedAt = 0;
    let switchTimer = null;
    let flashTimer = null;
    let pendingLookIndex = null;
    let touchStartX = null;
    let touchStartY = null;

    function createSvgEl(tag, attrs) {
        const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
        Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
        return el;
    }

    function updateProgressBar() {
        if (!progressBar) return;
        if (!isAutoplaying) {
            progressBar.style.width = '0%';
            return;
        }
        const elapsed = performance.now() - stepStartedAt;
        const pct = Math.min(100, (elapsed / AUTOPLAY_STEP_MS) * 100);
        progressBar.style.width = `${pct}%`;
        progressRaf = requestAnimationFrame(updateProgressBar);
    }

    function stopAutoplay() {
        isAutoplaying = false;
        if (autoplayTimer) {
            clearInterval(autoplayTimer);
            autoplayTimer = null;
        }
        if (progressRaf) {
            cancelAnimationFrame(progressRaf);
            progressRaf = null;
        }
        if (autoplayBtn) {
            autoplayBtn.setAttribute('aria-pressed', 'false');
            autoplayBtn.textContent = '▶ Show';
        }
        if (liveBadge) liveBadge.hidden = true;
        if (progressBar) progressBar.style.width = '0%';
    }

    function startAutoplay() {
        stopAutoplay();
        isAutoplaying = true;
        if (autoplayBtn) {
            autoplayBtn.setAttribute('aria-pressed', 'true');
            autoplayBtn.textContent = '❚❚ Pause';
        }
        if (liveBadge) liveBadge.hidden = false;
        stepStartedAt = performance.now();
        updateProgressBar();

        autoplayTimer = setInterval(() => {
            stepStartedAt = performance.now();
            const look = looks[currentIndex];
            if (activeDetailIndex < look.details.length - 1) {
                setActiveDetail(activeDetailIndex + 1);
            } else {
                const nextLook = (currentIndex + 1) % looks.length;
                selectLook(nextLook, false);
            }
        }, AUTOPLAY_STEP_MS);
    }

    function renderMetrics(look) {
        if (!metricsEl) return;
        metricsEl.innerHTML = look.metrics.map((metric) => `
            <div class="couture-metric">
                <dt>${metric.label}</dt>
                <dd>${metric.value}</dd>
            </div>
        `).join('');
    }

    function renderFlanks(look) {
        if (!flanksEl || !look.dossier) return;
        const d = look.dossier;
        const hoursPct = Math.min(100, Math.round((d.hours / 450) * 100));

        flanksEl.innerHTML = `
            <article class="couture-flank-card" data-flank="left-mid">
                <div class="couture-flank-head">
                    <span class="couture-flank-eyebrow">${d.archiveCode}</span>
                    <span class="couture-flank-tag">${d.silhouette}</span>
                </div>
                <div class="couture-flank-chips" aria-label="Primary materials">
                    ${d.materials.map((item) => `
                        <span class="couture-flank-chip">
                            <img src="${item.image}" alt="">
                            <span>${item.name}</span>
                        </span>
                    `).join('')}
                </div>
            </article>

            <article class="couture-flank-card" data-flank="right-top">
                <span class="couture-flank-eyebrow">${d.salon}</span>
                <blockquote class="couture-flank-quote">${d.quote}</blockquote>
                <span class="couture-flank-meta">${d.provenance}</span>
            </article>

            <article class="couture-flank-card" data-flank="right-bottom">
                <div class="couture-flank-head">
                    <span class="couture-flank-eyebrow">Savoir-Faire</span>
                    <span class="couture-flank-hours">${d.hoursLabel}</span>
                </div>
                <div class="couture-flank-meter" aria-hidden="true">
                    <span style="width: ${hoursPct}%"></span>
                </div>
                <div class="couture-flank-palette" aria-label="Look palette">
                    ${d.palette.map((swatch) => `
                        <span class="couture-swatch-item">
                            <i style="background:${swatch.hex}" aria-hidden="true"></i>
                            <span>${swatch.name}</span>
                        </span>
                    `).join('')}
                </div>
            </article>
        `;
    }

    function renderMobileDetail(detail, index) {
        if (!mobileDetailEl || !detail) return;
        mobileDetailEl.innerHTML = `
            <div class="couture-mobile-thumb-wrap" aria-hidden="true">
                <img class="couture-mobile-thumb" src="${detail.thumb}" alt="${detail.title}">
            </div>
            <div class="couture-mobile-text">
                <div class="couture-mobile-title">
                    <span class="couture-mobile-num">${index + 1}</span>
                    <span>${detail.title}</span>
                </div>
                <p class="couture-mobile-copy">${detail.copy}</p>
            </div>
        `;
    }

    function drawLeaderLines() {
        if (!leaderSvg || !stage || !photoFrame || !calloutsEl) return;
        if (window.innerWidth <= 900) {
            leaderSvg.innerHTML = '';
            return;
        }

        const stageRect = stage.getBoundingClientRect();
        const photoRect = (img || photoFrame).getBoundingClientRect();
        if (!stageRect.width || !photoRect.width) return;

        const look = looks[currentIndex];
        const cards = Array.from(calloutsEl.querySelectorAll('.couture-callout-card'));
        leaderSvg.innerHTML = '';

        look.details.forEach((detail, idx) => {
            const card = cards[idx];
            if (!card) return;
            const cardRect = card.getBoundingClientRect();

            const ax = photoRect.left - stageRect.left + (detail.pin[0] / 100) * photoRect.width;
            const ay = photoRect.top - stageRect.top + (detail.pin[1] / 100) * photoRect.height;

            const isLeft = detail.side === 'left';
            const cx = (isLeft ? cardRect.right : cardRect.left) - stageRect.left;
            const cy = cardRect.top - stageRect.top + cardRect.height * 0.5;
            const elbowX = isLeft ? cx + 18 : cx - 18;

            const activeClass = idx === activeDetailIndex ? ' is-active' : '';

            const line = createSvgEl('polyline', {
                class: `couture-leader-line${activeClass}`,
                'data-detail-index': idx,
                points: `${cx.toFixed(1)},${cy.toFixed(1)} ${elbowX.toFixed(1)},${cy.toFixed(1)} ${ax.toFixed(1)},${ay.toFixed(1)}`
            });

            const halo = createSvgEl('circle', {
                class: `couture-leader-halo${activeClass}`,
                'data-detail-index': idx,
                cx: ax.toFixed(1),
                cy: ay.toFixed(1),
                r: 9
            });

            const dot = createSvgEl('circle', {
                class: `couture-leader-dot${activeClass}`,
                'data-detail-index': idx,
                cx: ax.toFixed(1),
                cy: ay.toFixed(1),
                r: 4
            });

            leaderSvg.appendChild(line);
            leaderSvg.appendChild(halo);
            leaderSvg.appendChild(dot);
        });
    }

    function setActiveDetail(idx) {
        const look = looks[currentIndex];
        const safeIdx = Math.max(0, Math.min(idx, look.details.length - 1));
        activeDetailIndex = safeIdx;

        if (calloutsEl) {
            calloutsEl.querySelectorAll('.couture-callout-card').forEach((card, i) => {
                card.classList.toggle('is-active', i === safeIdx);
            });
        }

        if (pinsContainer) {
            pinsContainer.querySelectorAll('.couture-pin').forEach((pin, i) => {
                pin.setAttribute('aria-pressed', String(i === safeIdx));
            });
        }

        if (leaderSvg) {
            leaderSvg.querySelectorAll('[data-detail-index]').forEach((el) => {
                el.classList.toggle('is-active', Number(el.dataset.detailIndex) === safeIdx);
            });
        }

        renderMobileDetail(look.details[safeIdx], safeIdx);
    }

    function renderCallouts(look) {
        if (!calloutsEl) return;
        calloutsEl.innerHTML = '';

        look.details.forEach((detail, idx) => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = `couture-callout-card${idx === activeDetailIndex ? ' is-active' : ''}`;
            card.dataset.side = detail.side;
            card.dataset.slot = String(detail.slot);
            card.setAttribute('role', 'listitem');
            card.setAttribute('aria-label', `${detail.title}. ${detail.copy}`);
            card.innerHTML = `
                <img class="couture-callout-thumb" src="${detail.thumb}" alt="">
                <span class="couture-callout-badge">${detail.title}</span>
            `;

            card.addEventListener('mouseenter', () => setActiveDetail(idx));
            card.addEventListener('focus', () => setActiveDetail(idx));
            card.addEventListener('click', () => {
                setActiveDetail(idx);
            });

            calloutsEl.appendChild(card);
        });

        requestAnimationFrame(drawLeaderLines);
    }

    function renderPins(look) {
        if (!pinsContainer) return;
        pinsContainer.innerHTML = '';

        look.details.forEach((detail, idx) => {
            const pin = document.createElement('button');
            pin.type = 'button';
            pin.className = 'couture-pin';
            pin.style.left = `${detail.pin[0]}%`;
            pin.style.top = `${detail.pin[1]}%`;
            pin.textContent = String(idx + 1);
            pin.setAttribute('aria-label', `${detail.title}`);
            pin.setAttribute('aria-pressed', String(idx === activeDetailIndex));

            pin.addEventListener('click', (event) => {
                event.stopPropagation();
                setActiveDetail(idx);
            });

            pinsContainer.appendChild(pin);
        });
    }

    function applyLook(index) {
        currentIndex = index;
        activeDetailIndex = 0;
        const look = looks[index];

        img.src = look.image;
        img.alt = look.alt;
        if (liveCounter) {
            liveCounter.textContent = `0${index + 1} / 0${looks.length}`;
        }

        renderMetrics(look);
        renderFlanks(look);
        renderCallouts(look);
        renderPins(look);
        setActiveDetail(0);

        choices.forEach((choice, i) => {
            choice.setAttribute('aria-pressed', String(i === index));
        });
    }

    function selectLook(index, resetAutoplay = true) {
        if (resetAutoplay && isAutoplaying) {
            stopAutoplay();
        }
        if (index === currentIndex && !detailsSection.classList.contains('is-switching')) return;

        pendingLookIndex = index;
        if (detailsSection.classList.contains('is-switching')) return;

        if (switchTimer) clearTimeout(switchTimer);
        if (flashTimer) clearTimeout(flashTimer);
        if (lens) lens.classList.remove('is-visible');

        img.classList.add('is-switching');
        header.classList.add('is-updating');
        detailsSection.classList.add('is-switching', 'is-flashing');

        switchTimer = setTimeout(() => {
            const targetIndex = pendingLookIndex !== null ? pendingLookIndex : index;
            pendingLookIndex = null;
            switchTimer = null;
            applyLook(targetIndex);
            img.classList.remove('is-switching');
            header.classList.remove('is-updating');
            detailsSection.classList.remove('is-switching');
            flashTimer = setTimeout(() => detailsSection.classList.remove('is-flashing'), 540);
        }, 360);
    }

    // Lighting presets
    if (lightingBtn) {
        lightingBtn.addEventListener('click', () => {
            lightingIndex = (lightingIndex + 1) % lightingModes.length;
            const mode = lightingModes[lightingIndex];
            detailsSection.dataset.lighting = mode.id;
            lightingBtn.textContent = mode.label;
        });
    }

    // Guided Show toggle
    if (autoplayBtn) {
        autoplayBtn.addEventListener('click', () => {
            if (isAutoplaying) stopAutoplay();
            else startAutoplay();
        });
    }

    // Prev / Next arrows
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            selectLook((currentIndex - 1 + looks.length) % looks.length);
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            selectLook((currentIndex + 1) % looks.length);
        });
    }

    choices.forEach((choice) => {
        choice.addEventListener('click', () => {
            selectLook(Number(choice.dataset.lookChoice));
        });
    });

    document.addEventListener('keydown', (event) => {
        const rect = detailsSection.getBoundingClientRect();
        const inView = rect.top < window.innerHeight * 0.65 && rect.bottom > window.innerHeight * 0.35;
        if (!inView) return;
        if (event.key === 'ArrowRight') selectLook((currentIndex + 1) % looks.length);
        if (event.key === 'ArrowLeft') selectLook((currentIndex - 1 + looks.length) % looks.length);
    });

    // Touch swipe between looks on stage
    if (stage) {
        stage.addEventListener('touchstart', (event) => {
            if (event.touches.length !== 1) return;
            touchStartX = event.touches[0].clientX;
            touchStartY = event.touches[0].clientY;
        }, { passive: true });

        stage.addEventListener('touchend', (event) => {
            if (touchStartX === null || touchStartY === null) return;
            const dx = event.changedTouches[0].clientX - touchStartX;
            const dy = event.changedTouches[0].clientY - touchStartY;
            touchStartX = null;
            touchStartY = null;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                selectLook(dx < 0 ? (currentIndex + 1) % looks.length : (currentIndex - 1 + looks.length) % looks.length);
            }
        }, { passive: true });
    }

    // Compute actual rendered image box inside <img> with object-fit: contain; object-position: bottom center
    function getRenderedImageRect(imgEl) {
        const rect = imgEl.getBoundingClientRect();
        const nw = imgEl.naturalWidth;
        const nh = imgEl.naturalHeight;
        if (!nw || !nh || !rect.width || !rect.height) {
            return rect;
        }
        const naturalRatio = nw / nh;
        const boxRatio = rect.width / rect.height;

        let width;
        let height;
        if (naturalRatio > boxRatio) {
            width = rect.width;
            height = rect.width / naturalRatio;
        } else {
            height = rect.height;
            width = rect.height * naturalRatio;
        }

        const left = rect.left + (rect.width - width) / 2;
        const top = rect.top + (rect.height - height);
        return { left, top, width, height };
    }

    // Hover loupe on desktop model cutout
    if (photoFrame && lens && img) {
        photoFrame.addEventListener('pointermove', (event) => {
            if (event.pointerType !== 'mouse' || detailsSection.classList.contains('is-switching')) {
                lens.classList.remove('is-visible');
                return;
            }
            const renderRect = getRenderedImageRect(img);
            const frameRect = photoFrame.getBoundingClientRect();
            if (!renderRect.width || !renderRect.height) return;

            const x = event.clientX - renderRect.left;
            const y = event.clientY - renderRect.top;
            if (x < 0 || y < 0 || x > renderRect.width || y > renderRect.height) {
                lens.classList.remove('is-visible');
                return;
            }

            const lensW = lens.offsetWidth;
            const lensH = lens.offsetHeight;
            const bgW = renderRect.width * LOUPE_ZOOM;
            const bgH = renderRect.height * LOUPE_ZOOM;
            const bgX = lensW / 2 - x * LOUPE_ZOOM;
            const bgY = lensH / 2 - y * LOUPE_ZOOM;

            const currentSrc = `url("${looks[currentIndex].image}")`;
            if (lens.style.backgroundImage !== currentSrc) {
                lens.style.backgroundImage = currentSrc;
            }
            lens.style.backgroundSize = `${bgW}px ${bgH}px`;
            lens.style.backgroundPosition = `${bgX}px ${bgY}px`;
            lens.style.left = `${event.clientX - frameRect.left - lensW / 2}px`;
            lens.style.top = `${event.clientY - frameRect.top - lensH / 2}px`;
            lens.classList.add('is-visible');
        });

        photoFrame.addEventListener('pointerleave', () => {
            lens.classList.remove('is-visible');
        });
    }

    // Keep SVG leader lines aligned on resize / layout changes
    if (typeof ResizeObserver === 'function' && stage) {
        const ro = new ResizeObserver(() => requestAnimationFrame(drawLeaderLines));
        ro.observe(stage);
        if (photoFrame) ro.observe(photoFrame);
    }
    window.addEventListener('resize', () => requestAnimationFrame(drawLeaderLines));

    // Reveal couture stage when #details enters viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                detailsSection.classList.add('is-revealed');
                requestAnimationFrame(drawLeaderLines);
                observer.disconnect();
            }
        });
    }, { threshold: 0.25 });

    observer.observe(detailsSection);

    // Initialize first look
    applyLook(0);
});
