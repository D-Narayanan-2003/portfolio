/**
 * Narayanan D | Design Portfolio
 * Vanilla ES Module + GSAP 3.12.5 / ScrollTrigger controller:
 *   1. Accessible mobile navigation toggle & Hero video reduced-motion sync
 *   2. Renders all chapters dynamically from ./projects.js
 *   3. ONE continuous Red Thread at left: 50% (z-index 2, behind all content):
 *      - Hero has no thread
 *      - Starts at the top of Chapter 01's title card, draws downward on scroll,
 *        acts as the live centre cut line for every chapter's Shoji split, sits
 *        behind Episode media / Details / Lab / About content, and stops at the
 *        top edge of the centred "Get in touch" button
 *   4. Title Card entrance: fades the intact 4-sided 1.5px box border in whole
 *      BEFORE the vertical Kanji characters brush in top-to-bottom
 */

import { PROJECTS } from './projects.js';

(() => {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* =========================================================================
     1. ACCESSIBLE MOBILE NAVIGATION (KEPT AS IS)
     ========================================================================= */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLabel = navToggle ? navToggle.querySelector('.site-nav__toggle-label') : null;
  const mobileNavMedia = window.matchMedia('(max-width: 719px)');

  function setMenuOpen(isOpen, restoreFocus = false) {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navMenu.dataset.open = String(isOpen);
    if (navLabel) {
      navLabel.textContent = isOpen ? 'Close' : 'Menu';
    }
    if (!isOpen && restoreFocus) {
      navToggle.focus();
    }
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isExpanded);
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (mobileNavMedia.matches) {
          setMenuOpen(false);
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false, true);
      }
    });

    document.addEventListener('click', (event) => {
      if (
        mobileNavMedia.matches &&
        navToggle.getAttribute('aria-expanded') === 'true' &&
        !event.target.closest('.site-nav')
      ) {
        setMenuOpen(false);
      }
    });

    mobileNavMedia.addEventListener('change', (event) => {
      if (!event.matches) {
        setMenuOpen(false);
      }
    });
  }

  // Smooth-scroll in-page hash links without setting global CSS scroll-behavior: smooth
  // (which would otherwise break GSAP ScrollTrigger.refresh() synchronous scroll measurement)
  document.addEventListener('click', (event) => {
    const hashLink = event.target.closest('a[href^="#"]');
    if (!hashLink) return;
    const href = hashLink.getAttribute('href');
    if (!href || href === '#') return;
    const targetEl = document.querySelector(href);
    if (!targetEl) return;
    event.preventDefault();
    targetEl.scrollIntoView({
      behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
      block: 'start',
    });
    if (window.history && typeof window.history.pushState === 'function') {
      window.history.pushState(null, '', href);
    }
  });

  /* =========================================================================
     2. HERO VIDEO MOTION SYNC
     ========================================================================= */
  const heroVideo = document.getElementById('hero-video');

  function syncHeroVideoMotion() {
    if (!heroVideo) return;

    if (reducedMotionQuery.matches) {
      heroVideo.pause();
      heroVideo.removeAttribute('autoplay');
      try {
        heroVideo.currentTime = 0;
      } catch {
        /* Static poster background on .hero__media is already visible */
      }
    } else {
      heroVideo.preload = 'auto';
      const playPromise = heroVideo.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
  }

  /* =========================================================================
     3. RENDER CHAPTERS FROM /js/projects.js
     ========================================================================= */
  const chaptersRoot = document.getElementById('chapters-root');
  const chapterControllers = [];
  let galleryRefreshTimer = 0;

  function scheduleGalleryLayoutRefresh() {
    if (galleryRefreshTimer) window.clearTimeout(galleryRefreshTimer);
    galleryRefreshTimer = window.setTimeout(() => {
      galleryRefreshTimer = 0;
      if (window.ScrollTrigger && !reducedMotionQuery.matches) {
        window.ScrollTrigger.refresh();
      } else {
        scheduleThreadRebuild();
      }
    }, 200);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderKanjiChars(text) {
    // Strip spaces so "EP 1" renders as three stacked glyph cells: E / P / 1
    const compact = String(text || '').replace(/\s+/g, '');
    return Array.from(compact)
      .map((ch) => `<span class="kanji-char"><span class="glyph-ink">${escapeHtml(ch)}</span></span>`)
      .join('');
  }

  function resolveEpisodeAriaLabel(project, index) {
    if (project.ariaLabel) return project.ariaLabel;
    const raw = String(project.number || '').trim();
    const match = /^EP\s*(\d+)$/i.exec(raw);
    return match ? `Episode ${match[1]}` : `Episode ${index + 1}`;
  }

  function buildShojiDoorMarkup(project, side, headingId, index) {
    const isLeft = side === 'left';
    const ariaAttr = isLeft ? '' : ' aria-hidden="true"';
    const boxAria = isLeft
      ? `role="img" aria-label="${escapeHtml(resolveEpisodeAriaLabel(project, index))}"`
      : 'aria-hidden="true"';
    const titleTag = isLeft
      ? `<h2 class="shoji-card__title" id="${headingId}">${escapeHtml(project.title)}</h2>`
      : `<p class="shoji-card__title">${escapeHtml(project.title)}</p>`;

    return `
      <div class="shoji-door shoji-door--${side}"${ariaAttr}>
        <div class="shoji-door__backing"></div>
        <div class="shoji-door__edge"></div>
        <div class="shoji-door__canvas">
          <div class="shoji-card__inner">
            <div class="shoji-card__lockup">
              <div class="shoji-card__left-col">
                <div class="shoji-card__box" ${boxAria}>
                  <span class="shoji-card__kanji" aria-hidden="true">${renderKanjiChars(project.number)}</span>
                </div>
              </div>
              <div class="shoji-card__copy">
                <p class="shoji-card__eyebrow">${escapeHtml(project.label)}</p>
                ${titleTag}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function setupProjectMedia(filmInner, project) {
    const mediaCfg = project.media || {};
    const mode = mediaCfg.type === 'slides' ? 'slides' : 'video';
    const placeholderText =
      mode === 'slides'
        ? `[Slides · ${project.title}]`
        : `[Film · ${project.title}]`;

    const placeholder = document.createElement('div');
    placeholder.className = 'film-placeholder';
    placeholder.innerHTML = `<span class="film-placeholder__label">${escapeHtml(placeholderText)}</span>`;
    filmInner.appendChild(placeholder);

    const state = {
      mode,
      videoEl: null,
      videoReady: false,
      slides: [],
      loadedSlideIndices: [],
      activeSlidePos: 0,
      slideTimer: 0,
      isPlaying: false,
      inViewport: false,
      doorsOpened: false,
    };

    if (mode === 'video') {
      if (mediaCfg.poster) {
        const posterImg = document.createElement('img');
        posterImg.className = 'film-stage__poster';
        posterImg.alt = '';
        posterImg.width = Number(mediaCfg.posterWidth) || 1920;
        posterImg.height = Number(mediaCfg.posterHeight) || 1080;
        posterImg.draggable = false;
        posterImg.setAttribute('draggable', 'false');
        posterImg.decoding = 'async';
        posterImg.addEventListener('load', () => {
          posterImg.classList.add('is-loaded');
        });
        posterImg.addEventListener('error', () => {
          posterImg.remove();
        });
        posterImg.src = mediaCfg.poster;
        filmInner.appendChild(posterImg);
      }

      if (mediaCfg.src || mediaCfg.webm) {
        const video = document.createElement('video');
        video.className = 'film-stage__video';
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = 'metadata';
        video.disablePictureInPicture = true;
        video.draggable = false;
        video.setAttribute('muted', '');
        video.setAttribute('playsinline', '');
        video.setAttribute('controlsList', 'nodownload noremoteplayback');
        video.setAttribute('disablePictureInPicture', '');
        video.setAttribute('draggable', 'false');
        video.setAttribute('aria-hidden', 'true');
        video.tabIndex = -1;

        if (mediaCfg.poster) {
          video.poster = mediaCfg.poster;
        }

        const sources = [];
        if (mediaCfg.webm) sources.push({ src: mediaCfg.webm, type: 'video/webm' });
        if (mediaCfg.src) sources.push({ src: mediaCfg.src, type: 'video/mp4' });

        let failedSources = 0;
        sources.forEach((item) => {
          const sourceEl = document.createElement('source');
          sourceEl.src = item.src;
          sourceEl.type = item.type;
          sourceEl.addEventListener('error', () => {
            failedSources += 1;
            if (failedSources >= sources.length) {
              state.videoReady = false;
              video.remove();
            }
          });
          video.appendChild(sourceEl);
        });

        video.addEventListener('loadeddata', () => {
          state.videoReady = true;
          video.classList.add('is-loaded');
          syncPlayback();
        });

        filmInner.appendChild(video);
        state.videoEl = video;
      }
    } else if (mode === 'slides' && Array.isArray(mediaCfg.images) && mediaCfg.images.length > 0) {
      const slidesWrap = document.createElement('div');
      slidesWrap.className = 'film-slides';

      mediaCfg.images.forEach((imgSrc, idx) => {
        if (!imgSrc) return;
        const slide = document.createElement('div');
        slide.className = 'film-slide';

        const img = document.createElement('img');
        img.className = 'film-slide__img';
        img.alt = `${project.title} frame ${idx + 1}`;
        img.draggable = false;
        img.setAttribute('draggable', 'false');
        img.decoding = 'async';

        img.addEventListener('load', () => {
          state.loadedSlideIndices.push(idx);
          state.loadedSlideIndices.sort((a, b) => a - b);
          if (state.loadedSlideIndices.length === 1) {
            slide.classList.add('is-active');
          }
          syncPlayback();
        });

        img.addEventListener('error', () => {
          slide.remove();
        });

        img.src = imgSrc;
        slide.appendChild(img);
        slidesWrap.appendChild(slide);
        state.slides[idx] = slide;
      });

      filmInner.appendChild(slidesWrap);
    }

    function advanceSlide() {
      if (state.loadedSlideIndices.length < 2) return;
      const prevIdx = state.loadedSlideIndices[state.activeSlidePos];
      state.activeSlidePos = (state.activeSlidePos + 1) % state.loadedSlideIndices.length;
      const nextIdx = state.loadedSlideIndices[state.activeSlidePos];

      const prevSlide = state.slides[prevIdx];
      const nextSlide = state.slides[nextIdx];

      if (prevSlide) {
        prevSlide.classList.remove('is-active');
        prevSlide.classList.add('was-active');
        window.setTimeout(() => prevSlide.classList.remove('was-active'), 1200);
      }
      if (nextSlide) {
        nextSlide.classList.remove('was-active');
        void nextSlide.offsetWidth;
        nextSlide.classList.add('is-active');
      }
    }

    function syncPlayback() {
      const shouldPlay =
        !reducedMotionQuery.matches && state.inViewport && state.doorsOpened;

      if (mode === 'video') {
        if (!state.videoEl || !state.videoReady) return;
        if (shouldPlay && !state.isPlaying) {
          state.isPlaying = true;
          const p = state.videoEl.play();
          if (p && typeof p.catch === 'function') {
            p.catch(() => {
              state.isPlaying = false;
            });
          }
        } else if (!shouldPlay && state.isPlaying) {
          state.isPlaying = false;
          state.videoEl.pause();
        }
      } else if (mode === 'slides') {
        if (shouldPlay && state.loadedSlideIndices.length >= 2 && !state.slideTimer) {
          state.slideTimer = window.setInterval(advanceSlide, 4000);
        } else if (!shouldPlay && state.slideTimer) {
          window.clearInterval(state.slideTimer);
          state.slideTimer = 0;
        }
      }
    }

    return {
      setDoorsOpened(opened) {
        if (state.doorsOpened === opened) return;
        state.doorsOpened = opened;
        syncPlayback();
      },
      setInViewport(visible) {
        if (state.inViewport === visible) return;
        state.inViewport = visible;
        syncPlayback();
      },
      pauseAll() {
        state.doorsOpened = false;
        state.inViewport = false;
        syncPlayback();
      },
    };
  }

  function renderChapters() {
    if (!chaptersRoot || !Array.isArray(PROJECTS)) return;
    chaptersRoot.innerHTML = '';
    chapterControllers.length = 0;

    PROJECTS.forEach((project, index) => {
      const chapterNum = String(index + 1).padStart(2, '0');
      const legacyId = `chapter-${chapterNum}`;
      const sectionId = index === 0 ? 'chapter-01' : project.id || legacyId;
      const headingId = `title-${escapeHtml(project.id || legacyId)}`;

      const isHiddenValue = (val) => {
        if (typeof val !== 'string') return false;
        const trimmed = val.trim();
        return trimmed === '#' || trimmed.toUpperCase() === 'TBC';
      };

      const roleVal = project.role || '[Role]';
      const toolsVal = project.tools || '[Tools]';
      const yearVal = project.year || '[Year]';
      const summaryVal = project.summary || '[Project summary]';
      const caseUrl = project.caseStudyUrl || '';
      const fullVideoSrc =
        project.media?.full && !isHiddenValue(project.media.full) ? project.media.full : '';
      const showCaseLink = Boolean(caseUrl && !isHiddenValue(caseUrl));

      const subtitleHtml =
        project.subtitle && !isHiddenValue(project.subtitle)
          ? `<p class="case-header__subtitle">${escapeHtml(project.subtitle)}</p>`
          : '';

      const taglineHtml =
        project.tagline && !isHiddenValue(project.tagline)
          ? `<p class="case-summary__tagline">${escapeHtml(project.tagline)}</p>`
          : '';

      const summaryHtml = !isHiddenValue(project.summary)
        ? `<p class="case-summary__text">${escapeHtml(summaryVal)}</p>`
        : '';

      const aiNoteHtml =
        project.aiNote && !isHiddenValue(project.aiNote)
          ? `<p class="case-summary__ai-note">${escapeHtml(project.aiNote)}</p>`
          : '';

      const watchFullHtml = fullVideoSrc
        ? `<button type="button" class="case-summary__link case-summary__watch" data-watch-full="${escapeHtml(fullVideoSrc)}" data-project-title="${escapeHtml(project.title)}">Watch the full sequence (sound on)</button>`
        : '';

      const caseLinkHtml = showCaseLink
        ? `
          <a class="case-summary__link" href="${escapeHtml(caseUrl)}">
            <span>View case study</span>
            <span class="case-summary__arrow" aria-hidden="true">→</span>
          </a>
        `
        : '';

      const metaRowsHtml = [
        !isHiddenValue(project.role)
          ? `<div class="case-meta__row"><dt class="case-meta__label">Role</dt><dd class="case-meta__value">${escapeHtml(roleVal)}</dd></div>`
          : '',
        !isHiddenValue(project.tools)
          ? `<div class="case-meta__row"><dt class="case-meta__label">Tools</dt><dd class="case-meta__value">${escapeHtml(toolsVal)}</dd></div>`
          : '',
        !isHiddenValue(project.year)
          ? `<div class="case-meta__row"><dt class="case-meta__label">Year</dt><dd class="case-meta__value">${escapeHtml(yearVal)}</dd></div>`
          : '',
      ]
        .filter(Boolean)
        .join('');

      const section = document.createElement('article');
      section.className = 'chapter-seq';
      section.id = sectionId;
      section.dataset.projectId = project.id || legacyId;
      section.setAttribute('aria-labelledby', headingId);

      const aliasAnchor =
        index === 0 && project.id && project.id !== 'chapter-01'
          ? `<span id="${escapeHtml(project.id)}" aria-hidden="true"></span>`
          : index > 0
            ? `<span id="${legacyId}" aria-hidden="true"></span>`
            : '';

      const hasGallery = Array.isArray(project.gallery) && project.gallery.length > 0;
      const galleryHtml = hasGallery
        ? `
          <div class="chapter-gallery">
            <div class="chapter-gallery__grid">
              ${project.gallery
                .map((item, gIdx) => {
                  const itemSrc = typeof item === 'string' ? item : item?.src || '';
                  const itemAlt =
                    typeof item === 'object' && item !== null && 'alt' in item
                      ? item.alt
                      : '';
                  const itemW =
                    typeof item === 'object' && item !== null ? Number(item.width) || 0 : 0;
                  const itemH =
                    typeof item === 'object' && item !== null ? Number(item.height) || 0 : 0;
                  const isWide = itemW > 0 && itemH > 0 && itemW / itemH > 2.5;
                  const sizeAttrs =
                    itemW > 0 && itemH > 0 ? ` width="${itemW}" height="${itemH}"` : '';
                  const btnLabel = itemAlt || `${project.title} image ${gIdx + 1}`;
                  return `
                    <button
                      type="button"
                      class="chapter-gallery__item${isWide ? ' chapter-gallery__item--wide' : ''}"
                      data-lightbox-project="${index}"
                      data-lightbox-index="${gIdx}"
                      draggable="false"
                      aria-label="${escapeHtml(btnLabel)}"
                    >
                      <img class="chapter-gallery__img" src="${escapeHtml(itemSrc)}"${sizeAttrs} alt="${escapeHtml(itemAlt)}" draggable="false" loading="lazy" decoding="async">
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
        : '';

      section.innerHTML = `
        ${aliasAnchor}
        <div class="chapter-seq__pin">
          <!-- Layer 1: Beat 4 Settled Centred 1100px 16:9 Media Slot -->
          <div class="chapter-details-stage">
            <div class="chapter-details__track">
              <div class="details-media-slot"></div>
            </div>
          </div>

          <!-- Layer 2: Beat 3 Full-Bleed Film -> Beat 4 Counter-Scaled FLIP -->
          <div class="film-stage">
            <div class="film-stage__inner"></div>
            <div class="film-stage__frame" aria-hidden="true"></div>
          </div>

          <!-- Layer 3: Beat 3 Minimal Episode Overlay -->
          <div class="episode-hud" aria-hidden="true">
            <span class="episode-hud__label">${escapeHtml(project.number)} · ${escapeHtml(project.title)}</span>
            <div class="episode-hud__progress"></div>
          </div>

          <!-- Layer 4: Beat 1 Title Card & Beat 2 Centred Shoji Doors -->
          <div class="shoji-stage">
            ${buildShojiDoorMarkup(project, 'left', headingId, index)}
            ${buildShojiDoorMarkup(project, 'right', headingId, index)}
          </div>
        </div>

        <div class="chapter-details${hasGallery ? ' chapter-details--has-gallery' : ''}">
          <div class="chapter-details__track">
            <div class="chapter-details__info">
              <div class="case-details-left">
                <div class="case-header">
                  <h3 class="case-header__title">${escapeHtml(project.title)}</h3>
                  ${subtitleHtml}
                </div>

                ${metaRowsHtml ? `<dl class="case-meta">${metaRowsHtml}</dl>` : ''}
              </div>

              <div class="case-summary">
                ${taglineHtml}
                ${summaryHtml}
                ${aiNoteHtml}
                ${watchFullHtml}
                ${caseLinkHtml}
              </div>
            </div>
          </div>
        </div>
        ${galleryHtml}
      `;

      chaptersRoot.appendChild(section);

      const pinEl = section.querySelector('.chapter-seq__pin');
      const slotEl = section.querySelector('.details-media-slot');
      const detailsStage = section.querySelector('.chapter-details-stage');
      const detailsEl = section.querySelector('.chapter-details');
      const galleryEl = section.querySelector('.chapter-gallery');
      const filmStage = section.querySelector('.film-stage');
      const filmInner = section.querySelector('.film-stage__inner');
      const filmFrame = section.querySelector('.film-stage__frame');
      const shojiStage = section.querySelector('.shoji-stage');
      const mediaPlayer = setupProjectMedia(filmInner, project);

      section.querySelectorAll('.chapter-gallery__img').forEach((imgEl) => {
        const src = imgEl.getAttribute('src');
        if (!src) {
          imgEl.closest('.chapter-gallery__item')?.remove();
          return;
        }
        const syncGalleryItemAspect = () => {
          if (imgEl.naturalWidth > 0 && imgEl.naturalHeight > 0) {
            const isWide = imgEl.naturalWidth / imgEl.naturalHeight > 2.5;
            imgEl
              .closest('.chapter-gallery__item')
              ?.classList.toggle('chapter-gallery__item--wide', isWide);
          }
        };
        imgEl.addEventListener('load', () => {
          syncGalleryItemAspect();
          imgEl.classList.add('is-loaded');
          scheduleGalleryLayoutRefresh();
        });
        imgEl.addEventListener('error', () => {
          imgEl.closest('.chapter-gallery__item')?.remove();
          scheduleGalleryLayoutRefresh();
        });
        if (imgEl.complete && imgEl.naturalWidth > 0) {
          syncGalleryItemAspect();
          imgEl.classList.add('is-loaded');
        }
      });

      chapterControllers.push({
        index,
        section,
        pinEl,
        slotEl,
        detailsStage,
        detailsEl,
        galleryEl,
        filmStage,
        filmInner,
        filmFrame,
        shojiStage,
        mediaPlayer,
        stageW: 0,
        flip: { tx: 0, ty: 0, scaleX: 1, scaleY: 1 },
      });
    });

    if ('IntersectionObserver' in window) {
      const vpObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const ctrl = chapterControllers.find((c) => c.section === entry.target);
            if (ctrl) {
              ctrl.mediaPlayer.setInViewport(entry.isIntersecting);
            }
          });
        },
        { threshold: 0.01 }
      );
      chapterControllers.forEach((ctrl) => vpObserver.observe(ctrl.section));
    }
  }

  /* =========================================================================
     4. ONE CONTINUOUS RED THREAD (Fixed horizontally at left: 50%, z-index 2)
     - No thread in the Hero
     - Starts at the top of Chapter 01's title card
     - Draws downward with scroll, acting as the Shoji cut line in each chapter,
       running behind Episode media & all Details / Lab / About content, and
       stopping cleanly at the top edge of the centred "Get in touch" button
     ========================================================================= */
  const svg = document.getElementById('red-thread-svg');
  const maskEl = document.getElementById('thread-reveal-mask');
  const glowFilterEl = document.getElementById('thread-glow');
  const maskPath = document.getElementById('thread-mask-path');
  const corePath = document.getElementById('thread-core-path');
  const glowPath = document.getElementById('thread-glow-path');
  const tipGroup = document.getElementById('thread-tip');
  const contactEyebrow = document.getElementById('contact-eyebrow');
  const contactTitle = document.getElementById('title-contact');
  const contactCta = document.querySelector('[data-thread-anchor="end"]');

  const SCROLL_TRIGGER_RATIO = 0.62;
  const CONTACT_GAP_PADDING = 24;

  let docWidth = 0;
  let docHeight = 0;
  let centerX = 0;
  let threadStartY = 0;
  let gapTopY = 0;
  let gapBottomY = 0;
  let threadEndY = 0;
  let seg1Length = 0;
  let seg2Length = 0;
  let totalPathLength = 0;

  let scrollRafPending = false;
  let rebuildRafPending = false;

  function fmt(n) {
    return Number(n).toFixed(2);
  }

  function getDocRect(el) {
    const rect = el.getBoundingClientRect();
    const sx = window.scrollX || window.pageXOffset || 0;
    const sy = window.scrollY || window.pageYOffset || 0;
    return {
      left: rect.left + sx,
      right: rect.right + sx,
      top: rect.top + sy,
      bottom: rect.bottom + sy,
      width: rect.width,
      height: rect.height,
      cx: rect.left + sx + rect.width / 2,
      cy: rect.top + sy + rect.height / 2,
    };
  }

  function buildThread() {
    if (!svg || !maskPath || !corePath || !glowPath || !tipGroup) return;

    docWidth = document.documentElement.clientWidth;
    docHeight = document.body.offsetHeight;
    if (docWidth <= 0 || docHeight <= 0) return;

    svg.setAttribute('width', String(docWidth));
    svg.setAttribute('height', String(docHeight));
    svg.setAttribute('viewBox', `0 0 ${docWidth} ${docHeight}`);

    if (maskEl) {
      maskEl.setAttribute('width', String(docWidth));
      maskEl.setAttribute('height', String(docHeight));
    }
    if (glowFilterEl) {
      glowFilterEl.setAttribute('width', String(docWidth));
      glowFilterEl.setAttribute('height', String(docHeight));
    }

    centerX = docWidth * 0.5;

    const firstChapter = chapterControllers[0]?.section || document.getElementById('chapter-01');
    threadStartY = firstChapter ? getDocRect(firstChapter).top : window.innerHeight;
    threadEndY = contactCta ? getDocRect(contactCta).top : docHeight - 160;

    // Leave a clean 24px gap above "Epilogue" and 24px below the Contact headline
    if (contactEyebrow && contactTitle) {
      const eyebrowRect = getDocRect(contactEyebrow);
      const titleRect = getDocRect(contactTitle);
      gapTopY = Math.max(threadStartY, eyebrowRect.top - CONTACT_GAP_PADDING);
      gapBottomY = Math.min(threadEndY, titleRect.bottom + CONTACT_GAP_PADDING);
    } else {
      gapTopY = threadEndY;
      gapBottomY = threadEndY;
    }

    seg1Length = Math.max(0, gapTopY - threadStartY);
    seg2Length = Math.max(0, threadEndY - gapBottomY);
    totalPathLength = seg1Length + seg2Length;

    const d =
      seg2Length > 0.5
        ? `M ${fmt(centerX)} ${fmt(threadStartY)} L ${fmt(centerX)} ${fmt(gapTopY)} ` +
          `M ${fmt(centerX)} ${fmt(gapBottomY)} L ${fmt(centerX)} ${fmt(threadEndY)}`
        : `M ${fmt(centerX)} ${fmt(threadStartY)} L ${fmt(centerX)} ${fmt(gapTopY)}`;

    maskPath.setAttribute('d', d);
    corePath.setAttribute('d', d);
    glowPath.setAttribute('d', d);

    const dashValue = `${fmt(totalPathLength)} ${fmt(totalPathLength)}`;
    maskPath.style.strokeDasharray = dashValue;
    corePath.style.strokeDasharray = dashValue;
    glowPath.style.strokeDasharray = dashValue;

    renderThreadFrame();
  }

  function computeScrollTargetY() {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    let targetY = scrollY + vh * SCROLL_TRIGGER_RATIO;

    // Ensure the thread reaches the top edge of "Get in touch" by bottom of page
    const maxScroll = Math.max(0, docHeight - vh);
    if (maxScroll > 0 && threadEndY > maxScroll + vh * SCROLL_TRIGGER_RATIO) {
      const tailZone = Math.min(maxScroll, vh * 0.35);
      const tailStart = maxScroll - tailZone;
      if (scrollY > tailStart && tailZone > 1) {
        const tailT = Math.min(1, (scrollY - tailStart) / tailZone);
        const naturalAtEnd = tailStart + vh * SCROLL_TRIGGER_RATIO;
        targetY = Math.max(targetY, naturalAtEnd + tailT * (threadEndY - naturalAtEnd));
      }
    }

    return targetY;
  }

  function applyDrawnLength(drawnLength, inContactGap = false) {
    const clampedLen = Math.min(Math.max(drawnLength, 0), totalPathLength);
    const dashOffset = totalPathLength - clampedLen;
    const offsetStr = fmt(dashOffset);

    maskPath.style.strokeDashoffset = offsetStr;
    corePath.style.strokeDashoffset = offsetStr;
    glowPath.style.strokeDashoffset = offsetStr;

    if (clampedLen <= 0.5 || inContactGap) {
      tipGroup.setAttribute('opacity', '0');
      return;
    }

    const tipY =
      clampedLen <= seg1Length
        ? threadStartY + clampedLen
        : gapBottomY + (clampedLen - seg1Length);
    tipGroup.setAttribute('transform', `translate(${fmt(centerX)}, ${fmt(tipY)})`);
    tipGroup.setAttribute('opacity', '1');
  }

  function renderThreadFrame() {
    if (totalPathLength <= 0) return;

    if (reducedMotionQuery.matches) {
      applyDrawnLength(totalPathLength, false);
      return;
    }

    const targetY = computeScrollTargetY();
    if (targetY <= gapTopY) {
      const len = Math.max(0, targetY - threadStartY);
      applyDrawnLength(len, false);
    } else if (targetY < gapBottomY) {
      // Hide tip while scroll crosses the Contact headline gap
      applyDrawnLength(seg1Length, true);
    } else {
      const len = seg1Length + Math.min(seg2Length, targetY - gapBottomY);
      applyDrawnLength(len, false);
    }
  }

  /* =========================================================================
     5. GSAP + SCROLLTRIGGER 4-BEAT SEQUENCES (~220vh)
     ========================================================================= */
  function disableSmoothScrollForRefresh() {
    document.documentElement.style.scrollBehavior = 'auto';
  }

  function onScrollTriggerRefresh() {
    document.documentElement.style.scrollBehavior = '';
    buildThread();
  }
  let activeTimelines = [];
  let activeStageTriggers = [];

  function measureChapterGeometry(ctrl) {
    const { pinEl, slotEl, detailsEl, galleryEl, shojiStage } = ctrl;
    if (!pinEl || !slotEl || !shojiStage) return;

    const pinW = pinEl.clientWidth || window.innerWidth;
    const pinH = pinEl.clientHeight || window.innerHeight;

    ctrl.stageW = pinW;
    shojiStage.style.setProperty('--stage-w', `${fmt(pinW)}px`);

    const pinRect = pinEl.getBoundingClientRect();
    const slotRect = slotEl.getBoundingClientRect();

    const slotLeft = slotRect.left - pinRect.left;
    const slotTop = slotRect.top - pinRect.top;
    const slotW = Math.max(1, slotRect.width);
    const slotH = Math.max(1, slotRect.height);

    const scaleX = slotW / pinW;
    const scaleY = slotH / pinH;
    const tx = slotLeft + slotW / 2 - pinW / 2;
    const ty = slotTop + slotH / 2 - pinH / 2;

    ctrl.flip = { tx, ty, scaleX, scaleY };

    if (detailsEl && !reducedMotionQuery.matches) {
      const detailsGap = window.innerWidth < 720 ? 24 : 32;
      const overlapPx = Math.max(0, pinH - (slotTop + slotH) - detailsGap);
      const bottomClearance = Math.max(128, Math.round(pinH * 0.14));

      detailsEl.style.marginTop = `${fmt(-overlapPx)}px`;
      detailsEl.style.minHeight = '';

      if (galleryEl) {
        galleryEl.style.paddingBottom = '';
        const postPinH = detailsEl.offsetHeight + galleryEl.offsetHeight;
        if (postPinH < overlapPx + bottomClearance) {
          const basePad = parseFloat(window.getComputedStyle(galleryEl).paddingBottom) || 0;
          galleryEl.style.paddingBottom = `${fmt(basePad + (overlapPx + bottomClearance - postPinH))}px`;
        }
      } else {
        detailsEl.style.minHeight = `${fmt(overlapPx + bottomClearance)}px`;
      }
    }
  }

  /**
   * Synchronize Shoji door horizontal slide AND .film-stage opening clip-path
   * across Beat 2 (s in [0, 1]) so the opaque film emerges strictly between
   * the parting doors (covering the Red Thread behind it as the doors open).
   */
  function applyShojiSplitProgress(ctrl, leftDoor, rightDoor, s) {
    const halfW = (ctrl.stageW || window.innerWidth) * 0.5;
    const maxShift = halfW + 40;
    const shift = maxShift * s;

    leftDoor.style.transform = `translate3d(${fmt(-shift)}px, 0, 0)`;
    rightDoor.style.transform = `translate3d(${fmt(shift)}px, 0, 0)`;

    const sideInset = s <= 0.001 ? halfW : Math.max(0, halfW - shift);
    ctrl.filmStage.style.clipPath =
      `inset(0px ${fmt(sideInset)}px 0px ${fmt(sideInset)}px)`;
  }

  /**
   * Counter-scaled FLIP during Beat 4 (u in [0, 1]) into the centred 1100px 16:9 slot.
   */
  function applyFlipProgress(ctrl, u) {
    const { tx, ty, scaleX, scaleY } = ctrl.flip;
    const curX = tx * u;
    const curY = ty * u;
    const curSX = 1 + (scaleX - 1) * u;
    const curSY = 1 + (scaleY - 1) * u;
    const uniformS = Math.max(curSX, curSY);
    const innerSX = uniformS / Math.max(0.001, curSX);
    const innerSY = uniformS / Math.max(0.001, curSY);

    ctrl.filmStage.style.transform =
      `translate3d(${fmt(curX)}px, ${fmt(curY)}px, 0) scale(${curSX.toFixed(4)}, ${curSY.toFixed(4)})`;

    if (ctrl.filmInner) {
      ctrl.filmInner.style.transform =
        `scale(${innerSX.toFixed(4)}, ${innerSY.toFixed(4)})`;
    }
  }

  function destroyChapterTimelines() {
    activeTimelines.forEach((tl) => {
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
      tl.kill();
    });
    activeTimelines = [];

    activeStageTriggers.forEach((st) => st.kill());
    activeStageTriggers = [];
  }

  function applyReducedMotionChapterDOM(isReduced) {
    chapterControllers.forEach((ctrl) => {
      if (isReduced) {
        if (ctrl.filmStage.parentElement !== ctrl.slotEl) {
          ctrl.slotEl.appendChild(ctrl.filmStage);
        }
        ctrl.pinEl.classList.remove('is-stage-inactive');
        ctrl.pinEl.style.visibility = '';
        if (ctrl.detailsStage) ctrl.detailsStage.style.visibility = '';
        ctrl.shojiStage.style.visibility = '';
        ctrl.filmStage.style.visibility = '';
        ctrl.filmStage.style.opacity = '1';
        ctrl.filmStage.style.transform = '';
        ctrl.filmStage.style.clipPath = '';
        if (ctrl.filmInner) ctrl.filmInner.style.transform = '';
        if (ctrl.detailsEl) {
          ctrl.detailsEl.style.marginTop = '';
          ctrl.detailsEl.style.minHeight = '';
        }
        if (ctrl.galleryEl) {
          ctrl.galleryEl.style.paddingBottom = '';
        }
        ctrl.mediaPlayer.pauseAll();
      } else {
        const hud = ctrl.pinEl.querySelector('.episode-hud');
        if (ctrl.filmStage.parentElement !== ctrl.pinEl) {
          ctrl.pinEl.insertBefore(ctrl.filmStage, hud);
        }
      }
    });
  }

  function initChapterSequences() {
    destroyChapterTimelines();

    if (
      reducedMotionQuery.matches ||
      typeof window.gsap === 'undefined' ||
      typeof window.ScrollTrigger === 'undefined'
    ) {
      applyReducedMotionChapterDOM(true);
      buildThread();
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    applyReducedMotionChapterDOM(false);
    chapterControllers.forEach(measureChapterGeometry);

    chapterControllers.forEach((ctrl) => {
      const { section, pinEl, slotEl, detailsStage, shojiStage, filmStage, filmFrame } = ctrl;
      const leftDoor = pinEl.querySelector('.shoji-door--left');
      const rightDoor = pinEl.querySelector('.shoji-door--right');
      const doorBackings = pinEl.querySelectorAll('.shoji-door__backing');
      const doorEdges = pinEl.querySelectorAll('.shoji-door__edge');
      const kanjiBoxes = pinEl.querySelectorAll('.shoji-card__box');
      const leftChars = Array.from(leftDoor.querySelectorAll('.kanji-char'));
      const rightChars = Array.from(rightDoor.querySelectorAll('.kanji-char'));
      const cardCopies = pinEl.querySelectorAll('.shoji-card__copy');
      const hud = pinEl.querySelector('.episode-hud');
      const hudProgress = pinEl.querySelector('.episode-hud__progress');
      const detailsInfo = section.querySelector('.chapter-details__info');

      // Initial states: inactive stages start with visibility: hidden
      gsap.set(pinEl, { visibility: 'hidden' });
      if (detailsStage) gsap.set(detailsStage, { visibility: 'hidden' });
      gsap.set(kanjiBoxes, { opacity: 0 });
      gsap.set([...leftChars, ...rightChars], {
        clipPath: 'inset(0% 0% 100% 0%)',
      });
      gsap.set(cardCopies, { opacity: 0, y: 24 });
      gsap.set(shojiStage, { autoAlpha: 1, visibility: 'hidden' });
      gsap.set(doorBackings, { opacity: 0 });
      gsap.set(doorEdges, { opacity: 0 });
      gsap.set(filmStage, { autoAlpha: 0 });
      gsap.set(slotEl, { autoAlpha: 0 });
      gsap.set(hud, { autoAlpha: 0 });
      gsap.set(hudProgress, { scaleX: 0 });
      gsap.set(filmFrame, { autoAlpha: 0 });
      gsap.set(detailsInfo, { autoAlpha: 0, y: 22 });
      applyShojiSplitProgress(ctrl, leftDoor, rightDoor, 0);
      applyFlipProgress(ctrl, 0);

      /* ---------------------------------------------------------------------
         TITLE CARD VIEWPORT ENTRANCE (Timed trigger on viewport entry)
         Fades the intact 4-sided 1.5px box border in FULLY (0.00 -> 0.24s)
         BEFORE the characters reveal top-to-bottom, never partly drawn.
         --------------------------------------------------------------------- */
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 66%',
          toggleActions: 'play none none reverse',
        },
      });

      // 1. Whole 4-sided box border fades in intact first
      entranceTl.to(
        kanjiBoxes,
        {
          opacity: 1,
          duration: 0.24,
          ease: 'power2.out',
        },
        0
      );

      // 2. Vertical characters wipe top-to-bottom after the border is intact
      const charCount = Math.max(leftChars.length, 1);
      for (let c = 0; c < charCount; c++) {
        const pair = [leftChars[c], rightChars[c]].filter(Boolean);
        entranceTl.to(
          pair,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.24,
            ease: 'power2.out',
          },
          0.22 + c * 0.13
        );
      }

      // 3. CHAPTER label + title fade up 24px
      entranceTl.to(
        cardCopies,
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
        },
        0.18
      );

      activeTimelines.push(entranceTl);

      /* ---------------------------------------------------------------------
         MAIN PINNED 4-BEAT SEQUENCE (~220vh desktop, ~165vh mobile)
           Beat 1 (0.00 – 0.17): Title card holds while the ONE centred Red Thread
                                 finishes drawing straight down to the bottom edge
           Beat 2 (0.17 – 0.40): Doors split deliberately along the thread line
                                 (power2.inOut) and exit 100% off-screen
           Beat 3 (0.40 – 0.80): Full-bleed episode covers the thread behind it;
                                 2px bottom red progress bar fills
           Beat 4 (0.80 – 1.00): Visible counter-scaled FLIP into centred 1100px
                                 16:9 media block + details fade-up
         --------------------------------------------------------------------- */
      const splitState = { s: 0 };
      const flipState = { u: 0 };

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: () => (window.innerWidth < 720 ? '+=165%' : '+=220%'),
          pin: true,
          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            measureChapterGeometry(ctrl);
          },
          onRefresh: () => {
            applyShojiSplitProgress(ctrl, leftDoor, rightDoor, splitState.s);
            applyFlipProgress(ctrl, flipState.u);
          },
          onToggle: (self) => {
            if (self.isActive) {
              pinEl.style.visibility = 'visible';
              if (detailsStage) detailsStage.style.visibility = 'visible';
            } else if (self.progress <= 0.01) {
              ctrl.mediaPlayer.setDoorsOpened(false);
              if (detailsStage) detailsStage.style.visibility = 'hidden';
              filmStage.style.visibility = 'hidden';
              hud.style.visibility = 'hidden';
            } else if (self.progress >= 0.99) {
              shojiStage.style.visibility = 'hidden';
              hud.style.visibility = 'hidden';
            }
          },
          onUpdate: (self) => {
            ctrl.mediaPlayer.setDoorsOpened(self.progress >= 0.17);
          },
          onLeaveBack: () => {
            ctrl.mediaPlayer.setDoorsOpened(false);
          },
        },
      });

      tl.set({}, {}, 1);

      // BEAT 2 (0.15 – 0.40): Opaque paper-grain door backing & 1px bone edges
      // materialize right as the doors part along the live centred Red Thread
      tl.to([doorBackings, doorEdges], { opacity: 1, duration: 0.02 }, 0.155);
      tl.to(filmStage, { autoAlpha: 1, duration: 0.015 }, 0.175);
      tl.fromTo(
        splitState,
        { s: 0 },
        {
          s: 1,
          duration: 0.225,
          ease: 'power2.inOut',
          onUpdate: () => applyShojiSplitProgress(ctrl, leftDoor, rightDoor, splitState.s),
          onComplete: () => applyShojiSplitProgress(ctrl, leftDoor, rightDoor, 1),
          onReverseComplete: () => applyShojiSplitProgress(ctrl, leftDoor, rightDoor, 0),
        },
        0.175
      );
      tl.to(shojiStage, { autoAlpha: 0, duration: 0.02 }, 0.385);

      // BEAT 3 (0.40 – 0.80): Full-bleed Episode + 2px red progress bar
      tl.to(hud, { autoAlpha: 1, duration: 0.03 }, 0.395);
      tl.to(hudProgress, { scaleX: 1, duration: 0.4, ease: 'none' }, 0.4);
      tl.to(hud, { autoAlpha: 0, duration: 0.03 }, 0.78);

      // BEAT 4 (0.80 – 1.00): Visible FLIP scale-down into centred 1100px 16:9 slot
      tl.to([filmFrame, slotEl], { autoAlpha: 1, duration: 0.05 }, 0.8);
      tl.fromTo(
        flipState,
        { u: 0 },
        {
          u: 1,
          duration: 0.16,
          ease: 'power2.inOut',
          onUpdate: () => applyFlipProgress(ctrl, flipState.u),
          onComplete: () => applyFlipProgress(ctrl, 1),
          onReverseComplete: () => applyFlipProgress(ctrl, 0),
        },
        0.8
      );
      tl.to(
        detailsInfo,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.1,
          ease: 'power2.out',
        },
        0.89
      );

      activeTimelines.push(tl);

      // Section-level ScrollTrigger onToggle: hide chapter stages completely
      // before the chapter enters the viewport and after it exits
      const syncSectionStageVisibility = (isSectionActive) => {
        pinEl.classList.toggle('is-stage-inactive', !isSectionActive);
        if (!isSectionActive) {
          pinEl.style.visibility = 'hidden';
          if (detailsStage) detailsStage.style.visibility = 'hidden';
          filmStage.style.visibility = 'hidden';
          hud.style.visibility = 'hidden';
          shojiStage.style.visibility = 'hidden';
        } else {
          pinEl.style.visibility = 'visible';
          const pinProg = tl.scrollTrigger ? tl.scrollTrigger.progress : 0;
          if (pinProg < 0.39) {
            shojiStage.style.visibility = 'visible';
          }
          if (pinProg > 0.01 && detailsStage) {
            detailsStage.style.visibility = 'visible';
          }
          if (pinProg >= 0.175) {
            filmStage.style.visibility = 'visible';
          }
        }
      };

      const stageTrigger = ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => syncSectionStageVisibility(self.isActive),
        onRefresh: (self) => syncSectionStageVisibility(self.isActive),
      });
      activeStageTriggers.push(stageTrigger);
    });

    ScrollTrigger.removeEventListener('refreshInit', disableSmoothScrollForRefresh);
    ScrollTrigger.addEventListener('refreshInit', disableSmoothScrollForRefresh);
    ScrollTrigger.removeEventListener('refresh', onScrollTriggerRefresh);
    ScrollTrigger.addEventListener('refresh', onScrollTriggerRefresh);
    ScrollTrigger.refresh();
  }

  /* =========================================================================
     6. FULL-SCREEN FILM OVERLAY (media.full with native controls & sound)
     ========================================================================= */
  const filmModal = document.getElementById('film-modal');
  const filmModalStage = document.getElementById('film-modal-stage');
  const filmModalClose = document.getElementById('film-modal-close');
  const filmModalVideo = document.getElementById('film-modal-video');
  let lastModalTrigger = null;

  function openFilmModal(fullSrc, titleText, triggerEl) {
    if (!filmModal || !filmModalVideo || !fullSrc) return;
    lastModalTrigger = triggerEl || null;

    if (heroVideo && !heroVideo.paused) {
      heroVideo.pause();
    }
    chapterControllers.forEach((ctrl) => {
      const v = ctrl.section.querySelector('.film-stage__video');
      if (v && !v.paused) v.pause();
    });

    filmModal.setAttribute('aria-label', titleText || 'Full sequence');
    filmModalVideo.src = fullSrc;
    filmModalVideo.muted = false;
    filmModalVideo.volume = 1;
    filmModalVideo.currentTime = 0;
    filmModal.hidden = false;

    const playPromise = filmModalVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }

    if (filmModalClose) {
      filmModalClose.focus();
    }
  }

  function closeFilmModal() {
    if (!filmModal || filmModal.hidden) return;
    if (filmModalVideo) {
      filmModalVideo.pause();
      filmModalVideo.removeAttribute('src');
      filmModalVideo.load();
    }
    filmModal.hidden = true;

    syncHeroVideoMotion();
    if (!reducedMotionQuery.matches) {
      chapterControllers.forEach((ctrl) => {
        const v = ctrl.section.querySelector('.film-stage__video');
        if (v && ctrl.section.getBoundingClientRect().bottom > 0 && ctrl.section.getBoundingClientRect().top < window.innerHeight) {
          v.play().catch(() => {});
        }
      });
    }

    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus();
    }
    lastModalTrigger = null;
  }

  /* =========================================================================
     7. FULL-SCREEN GALLERY IMAGE LIGHTBOX (Esc / backdrop / ArrowLeft-Right)
     ========================================================================= */
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxStage = document.getElementById('lightbox-stage');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let lightboxItems = [];
  let lightboxIndex = 0;
  let lastLightboxTrigger = null;

  function normalizeGalleryItems(project) {
    if (!project || !Array.isArray(project.gallery)) return [];
    return project.gallery
      .map((item) => {
        if (typeof item === 'string') return { src: item, alt: '' };
        return { src: item?.src || '', alt: item?.alt || '' };
      })
      .filter((entry) => Boolean(entry.src));
  }

  function renderLightboxSlide() {
    if (!lightboxImg || lightboxItems.length === 0) return;
    const item = lightboxItems[lightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;

    const showNav = lightboxItems.length > 1;
    if (lightboxPrev) lightboxPrev.hidden = !showNav;
    if (lightboxNext) lightboxNext.hidden = !showNav;
  }

  function openLightbox(projectIdx, imgIdx, triggerEl) {
    const project = PROJECTS[projectIdx];
    const items = normalizeGalleryItems(project);
    if (!lightboxModal || !lightboxImg || items.length === 0) return;

    lightboxItems = items;
    lightboxIndex = Math.max(0, Math.min(imgIdx, items.length - 1));
    lastLightboxTrigger = triggerEl || null;

    lightboxModal.setAttribute(
      'aria-label',
      project?.title ? `${project.title} gallery` : 'Gallery image viewer'
    );
    renderLightboxSlide();
    lightboxModal.hidden = false;

    if (lightboxClose) {
      lightboxClose.focus();
    }
  }

  function stepLightbox(delta) {
    if (!lightboxModal || lightboxModal.hidden || lightboxItems.length < 2) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    renderLightboxSlide();
  }

  function closeLightbox() {
    if (!lightboxModal || lightboxModal.hidden) return;
    lightboxModal.hidden = true;
    if (lightboxImg) {
      lightboxImg.removeAttribute('src');
      lightboxImg.alt = '';
    }
    lightboxItems = [];

    if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
      lastLightboxTrigger.focus();
    }
    lastLightboxTrigger = null;
  }

  if (chaptersRoot) {
    chaptersRoot.addEventListener('click', (event) => {
      const watchBtn = event.target.closest('[data-watch-full]');
      if (watchBtn) {
        const fullSrc = watchBtn.getAttribute('data-watch-full');
        const titleText = watchBtn.getAttribute('data-project-title') || '';
        openFilmModal(fullSrc, titleText, watchBtn);
        return;
      }

      const galleryBtn = event.target.closest('[data-lightbox-project]');
      if (galleryBtn) {
        const pIdx = Number(galleryBtn.getAttribute('data-lightbox-project'));
        const gIdx = Number(galleryBtn.getAttribute('data-lightbox-index')) || 0;
        openLightbox(pIdx, gIdx, galleryBtn);
      }
    });
  }

  if (filmModalClose) {
    filmModalClose.addEventListener('click', closeFilmModal);
  }

  if (filmModal) {
    filmModal.addEventListener('click', (event) => {
      if (event.target === filmModal || event.target === filmModalStage) {
        closeFilmModal();
      }
    });
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => stepLightbox(1));
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (event) => {
      if (event.target === lightboxModal || event.target === lightboxStage) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (lightboxModal && !lightboxModal.hidden) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
      }
      return;
    }

    if (event.key === 'Escape' && filmModal && !filmModal.hidden) {
      event.preventDefault();
      closeFilmModal();
    }
  });

  /* =========================================================================
     8. MEDIA DETERRENTS (Block contextmenu & dragstart on images/posters/videos
        only; keep normal right-click behaviour on text and links)
     ========================================================================= */
  const PROTECTED_MEDIA_SELECTOR =
    'video, .chapter-gallery__item, .chapter-gallery__img, .lightbox__img, .film-stage__poster, .film-stage__video, .film-slide__img';
  const TEXT_OR_LINK_SELECTOR =
    'a, button:not(.chapter-gallery__item), p, h1, h2, h3, dt, dd, li, span, figcaption';

  function isPointOverVisibleMediaSurface(x, y) {
    const heroMedia = document.querySelector('.hero__media');
    if (heroMedia) {
      const hr = heroMedia.getBoundingClientRect();
      if (x >= hr.left && x <= hr.right && y >= hr.top && y <= hr.bottom) {
        return true;
      }
    }

    for (let i = 0; i < chapterControllers.length; i++) {
      const fs = chapterControllers[i].filmStage;
      if (!fs) continue;
      const cs = window.getComputedStyle(fs);
      if (cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.1) continue;
      const fr = fs.getBoundingClientRect();
      if (x >= fr.left && x <= fr.right && y >= fr.top && y <= fr.bottom) {
        return true;
      }
    }

    return false;
  }

  document.addEventListener('contextmenu', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    // Direct hit on gallery button/img, lightbox img, or interactive video
    if (target.closest(PROTECTED_MEDIA_SELECTOR)) {
      event.preventDefault();
      return;
    }

    // Never block right-click on text or links
    if (target.closest(TEXT_OR_LINK_SELECTOR)) {
      return;
    }

    // Block right-click over pointer-events:none background/episode video regions
    if (isPointOverVisibleMediaSurface(event.clientX, event.clientY)) {
      event.preventDefault();
    }
  });

  document.addEventListener('dragstart', (event) => {
    const target = event.target;
    if (target instanceof Element && target.closest(PROTECTED_MEDIA_SELECTOR)) {
      event.preventDefault();
    }
  });

  /* =========================================================================
     6. SCROLL, RESIZE & LIFECYCLE HOOKS
     ========================================================================= */
  function onScroll() {
    if (scrollRafPending || reducedMotionQuery.matches) return;
    scrollRafPending = true;
    requestAnimationFrame(() => {
      scrollRafPending = false;
      renderThreadFrame();
    });
  }

  function scheduleThreadRebuild() {
    if (rebuildRafPending) return;
    rebuildRafPending = true;
    requestAnimationFrame(() => {
      rebuildRafPending = false;
      chapterControllers.forEach(measureChapterGeometry);
      buildThread();
    });
  }

  renderChapters();
  syncHeroVideoMotion();
  initChapterSequences();
  buildThread();

  window.addEventListener('scroll', onScroll, { passive: true });

  if ('ResizeObserver' in window) {
    let lastBodyW = document.body.clientWidth;
    const resizeObserver = new ResizeObserver(() => {
      const w = document.body.clientWidth;
      if (Math.abs(w - lastBodyW) > 1 && window.ScrollTrigger) {
        lastBodyW = w;
        window.ScrollTrigger.refresh();
      } else {
        scheduleThreadRebuild();
      }
    });
    resizeObserver.observe(document.body);
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (window.ScrollTrigger && !reducedMotionQuery.matches) {
        window.ScrollTrigger.refresh();
      } else {
        scheduleThreadRebuild();
      }
    });
  }

  reducedMotionQuery.addEventListener('change', () => {
    syncHeroVideoMotion();
    initChapterSequences();
    renderThreadFrame();
  });
})();
