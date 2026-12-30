/**
 * Dark Cinematic Portfolio — Interactive Controller
 * Reads all content from window.PORTFOLIO_DATA (data/portfolio.js)
 */

(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // DOM helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // State
  const INITIAL_VISIBLE_COUNT = 3;
  let activeVideoCat = "All";
  let activeReelCat = "All";
  let activePhotoCat = "All";
  let videosExpanded = false;
  let reelsExpanded = false;
  let photosExpanded = false;
  let filteredPhotos = [...data.photos];
  let currentPhotoIdx = 0;
  let activeGradeIdx = 0;
  let wipePercent = 50;
  let toastTimer = null;

  /* ========================================================================
     1. HYDRATE HERO, PROFILE, ABOUT & CONTACT
     ======================================================================== */
  function hydrateProfile() {
    const { profile, showreel, about } = data;

    document.title = profile.pageTitle || `${profile.fullName} — ${profile.role}`;
    $("#nav-brand-mark").textContent = profile.brandMark;
    $("#hero-eyebrow").textContent = profile.heroEyebrow;
    $("#hero-location").textContent = profile.location;
    $("#availability-text").textContent = profile.availability;
    $("#hero-subheadline").textContent = profile.heroSubheadline;
    $("#hero-bg-img").src = profile.heroImage;
    $("#showreel-duration").textContent = showreel.duration;

    if (!profile.availableNow) {
      $("#status-dot").classList.add("is-limited");
    }

    // Highlight last word of hero headline in italic editorial serif
    const words = profile.heroHeadline.trim().split(/\s+/);
    if (words.length > 1) {
      const lead = words.slice(0, -1).join(" ");
      const accent = words.slice(-1).join(" ");
      $("#hero-headline").innerHTML = `${escapeHtml(lead)} <em>${escapeHtml(accent)}</em>`;
    } else {
      $("#hero-headline").textContent = profile.heroHeadline;
    }

    // Quick-check counts
    $("#count-videos").textContent = data.videos.length;
    $("#count-reels").textContent = data.reels.length;
    $("#count-photos").textContent = data.photos.length;
    $("#count-grades").textContent = data.colorGrades.length;

    // Stats bar
    $("#stats-bar").innerHTML = profile.stats
      .map(
        (stat) => `
        <div class="stat-item">
          <span class="stat-value">${escapeHtml(stat.value)}</span>
          <span class="stat-label">${escapeHtml(stat.label)}</span>
        </div>`
      )
      .join("");

    // About section
    $("#about-heading").textContent = about.headline;
    $("#about-bio").innerHTML = about.bio
      .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
      .join("");

    $("#tool-pills").innerHTML = about.tools
      .map((tool) => `<span class="tool-pill">${escapeHtml(tool)}</span>`)
      .join("");

    $("#services-grid").innerHTML = about.services
      .map(
        (srv) => `
        <article class="service-card">
          <h3>${escapeHtml(srv.title)}</h3>
          <p>${escapeHtml(srv.desc)}</p>
        </article>`
      )
      .join("");

    $("#workflow-steps").innerHTML = about.workflow
      .map(
        (step) => `
        <div class="workflow-step">
          <span class="workflow-num">${escapeHtml(step.step)}</span>
          <h3>${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.desc)}</p>
        </div>`
      )
      .join("");

    // Contact & footer
    const emailLink = $("#contact-email-link");
    emailLink.textContent = profile.email;
    emailLink.href = `mailto:${profile.email}`;
    const sendEmailBtn = $("#send-email-btn");
    if (sendEmailBtn) sendEmailBtn.href = `mailto:${profile.email}`;

    const contactIcons = {
      telegram: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.94 4.34a1.1 1.1 0 0 0-1.15-.19L2.7 11.17a1.05 1.05 0 0 0 .06 1.98l4.53 1.56 1.75 5.41a1.05 1.05 0 0 0 1.77.38l2.58-2.66 4.71 3.45a1.1 1.1 0 0 0 1.72-.66l2.8-15.16a1.1 1.1 0 0 0-.68-1.13zm-4.18 3.6-8.4 7.4-.3 3.24-1.08-3.36 9.78-7.28z"/></svg>`,
      behance: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.6 11.2c.9-.45 1.4-1.18 1.4-2.2 0-1.86-1.38-2.8-3.78-2.8H2v11.6h5.52c2.58 0 4.22-1.12 4.22-3.28 0-1.58-.78-2.72-2.14-3.32zM4.65 8.2h2.25c1 0 1.58.4 1.58 1.18 0 .82-.58 1.24-1.58 1.24H4.65V8.2zm2.5 7.58H4.65v-2.96h2.5c1.14 0 1.84.48 1.84 1.48 0 1.04-.68 1.48-1.84 1.48zM20.2 7.2h-4.7v1.5h4.7V7.2zm-2.32 2.4c-2.66 0-4.48 1.82-4.48 4.44 0 2.7 1.78 4.36 4.56 4.36 2.04 0 3.52-.9 4.14-2.54h-2.18c-.32.56-.98.9-1.88.9-1.26 0-2.06-.66-2.2-1.92h6.46c.04-.28.06-.58.06-.92 0-2.52-1.7-4.32-4.48-4.32zm-1.98 3.54c.16-1.08.88-1.78 1.98-1.78 1.12 0 1.82.7 1.94 1.78H15.9z"/></svg>`,
      linkedin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
      phone: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`
    };

    $("#social-links").innerHTML = profile.socials
      .map((soc) => {
        const isTel = /^tel:/i.test(soc.url);
        const key = isTel
          ? "phone"
          : /t\.me|telegram/i.test(soc.url)
            ? "telegram"
            : /behance/i.test(soc.url)
              ? "behance"
              : /linkedin/i.test(soc.url)
                ? "linkedin"
                : "";
        if (isTel) {
          return `
        <button type="button" class="social-link social-icon-btn social-phone-btn" data-phone-num="${escapeAttr(soc.label)}" data-phone-href="${escapeAttr(soc.url)}" aria-label="Show phone number" aria-expanded="false" title="Click to reveal phone number">
          ${contactIcons.phone}
          <span class="phone-reveal-text" hidden></span>
        </button>`;
        }
        const tip = `${soc.label}${soc.handle ? ` (${soc.handle})` : ""}`;
        const iconMarkup = key && contactIcons[key];
        if (iconMarkup) {
          return `
        <a class="social-link social-icon-btn" href="${escapeAttr(soc.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(tip)}" title="${escapeAttr(tip)}">
          ${iconMarkup}
        </a>`;
        }
        return `
        <a class="social-link" href="${escapeAttr(soc.url)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(soc.label)}</span>
          <span aria-hidden="true">&nearr;</span>
        </a>`;
      })
      .join("");

    // Click phone logo to reveal number (second click calls)
    $$(".social-phone-btn", $("#social-links")).forEach((btn) => {
      btn.addEventListener("click", async () => {
        const num = btn.dataset.phoneNum || "";
        const href = btn.dataset.phoneHref || "";
        const textEl = $(".phone-reveal-text", btn);
        const alreadyRevealed = btn.classList.contains("is-revealed");

        if (!alreadyRevealed) {
          btn.classList.add("is-revealed");
          btn.setAttribute("aria-expanded", "true");
          btn.setAttribute("aria-label", `Call ${num}`);
          btn.setAttribute("title", `Click again to call ${num}`);
          if (textEl) {
            textEl.textContent = num;
            textEl.hidden = false;
          }
          try {
            await navigator.clipboard.writeText(num);
            showToast(`Copied ${num}`);
          } catch {
            showToast(`Phone: ${num}`);
          }
        } else if (href) {
          window.location.href = href;
        }
      });
    });

    $("#footer-year").textContent = new Date().getFullYear();
    $("#footer-name").textContent = profile.fullName;

    // Showreel CTA
    $("#play-showreel-btn").addEventListener("click", () => {
      openVideoModal(
        {
          title: showreel.title,
          category: `SHOWREEL · ${showreel.year}`,
          duration: showreel.duration,
          role: showreel.role,
          tools: showreel.tools,
          summary: showreel.description,
          videoUrl: showreel.videoUrl,
          qualities: showreel.qualities
        },
        false
      );
    });
  }

  /* ========================================================================
     2. LONG-FORM VIDEO SECTION
     ======================================================================== */
  function initVideos() {
    const categories = ["All", ...new Set(data.videos.map((v) => v.category))];
    renderFilterButtons("#video-filters", categories, activeVideoCat, (cat) => {
      activeVideoCat = cat;
      videosExpanded = false;
      renderVideos();
    });

    const toggleBtn = $("#video-toggle-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        videosExpanded = !videosExpanded;
        renderVideos();
        if (!videosExpanded) {
          $("#videos")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
    renderVideos();
  }

  function renderVideos() {
    const items =
      activeVideoCat === "All"
        ? data.videos
        : data.videos.filter((v) => v.category === activeVideoCat);

    const visibleItems = videosExpanded
      ? items
      : items.slice(0, INITIAL_VISIBLE_COUNT);

    const grid = $("#video-grid");
    grid.innerHTML = visibleItems
      .map(
        (item) => `
        <article class="video-card" tabindex="0" data-video-id="${escapeAttr(item.id)}" role="button" aria-label="Watch ${escapeAttr(item.title)}">
          <div class="video-thumb-wrap">
            <img src="${escapeAttr(item.thumbnail)}" alt="${escapeAttr(item.title)}" loading="lazy" />
            <div class="media-overlay-top">
              <span class="pill-badge pill-badge-accent">${escapeHtml(item.category)}</span>
              <span class="pill-badge">${escapeHtml(item.duration)}</span>
            </div>
            <div class="play-circle" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/>
              </svg>
            </div>
          </div>
          <div class="video-body">
            <div class="video-meta-top">
              <span>${escapeHtml(item.client)}</span>
              <span>${escapeHtml(item.year)}</span>
            </div>
            <h3 class="video-title">${escapeHtml(item.title)}</h3>
            <p class="video-summary">${escapeHtml(item.summary)}</p>
            <div class="video-role">${escapeHtml(item.role)}</div>
          </div>
        </article>`
      )
      .join("");

    $$(".video-card", grid).forEach((card) => {
      const open = () => {
        const found = data.videos.find((v) => v.id === card.dataset.videoId);
        if (found) openVideoModal(found, false);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    updateMoreButton("#video-more-wrap", "#video-toggle-btn", "#video-toggle-label", items.length, videosExpanded);
  }

  /* ========================================================================
     3. SHORT-FORM REELS (9:16 VERTICAL)
     ======================================================================== */
  function initReels() {
    const categories = ["All", ...new Set(data.reels.map((r) => r.category))];
    renderFilterButtons("#reel-filters", categories, activeReelCat, (cat) => {
      activeReelCat = cat;
      reelsExpanded = false;
      renderReels();
    });

    const toggleBtn = $("#reel-toggle-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        reelsExpanded = !reelsExpanded;
        renderReels();
        if (!reelsExpanded) {
          $("#reels")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
    renderReels();
  }

  function renderReels() {
    const items =
      activeReelCat === "All"
        ? data.reels
        : data.reels.filter((r) => r.category === activeReelCat);

    const visibleItems = reelsExpanded
      ? items
      : items.slice(0, INITIAL_VISIBLE_COUNT);

    const grid = $("#reel-grid");
    grid.innerHTML = visibleItems
      .map(
        (reel) => `
        <article class="reel-card" tabindex="0" data-reel-id="${escapeAttr(reel.id)}" role="button" aria-label="Watch reel ${escapeAttr(reel.title)}">
          <img src="${escapeAttr(reel.thumbnail)}" alt="${escapeAttr(reel.title)}" loading="lazy" />
          <div class="reel-gradient"></div>
          <div class="media-overlay-top">
            <span class="pill-badge pill-badge-accent">${escapeHtml(reel.metric)}</span>
            <span class="pill-badge">${escapeHtml(reel.duration)}</span>
          </div>
          <div class="play-circle" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/>
            </svg>
          </div>
          <div class="reel-info">
            <span class="reel-client">${escapeHtml(reel.client)} · ${escapeHtml(reel.category)}</span>
            <h3 class="reel-title">${escapeHtml(reel.title)}</h3>
            <p class="reel-role">${escapeHtml(reel.role)}</p>
          </div>
        </article>`
      )
      .join("");

    $$(".reel-card", grid).forEach((card) => {
      const open = () => {
        const found = data.reels.find((r) => r.id === card.dataset.reelId);
        if (found) openVideoModal(found, true);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    updateMoreButton("#reel-more-wrap", "#reel-toggle-btn", "#reel-toggle-label", items.length, reelsExpanded);
  }

  /* ========================================================================
     4. PHOTOGRAPHY GALLERY & LIGHTBOX
     ======================================================================== */
  function initPhotos() {
    const categories = ["All", ...new Set(data.photos.map((p) => p.category))];
    renderFilterButtons("#photo-filters", categories, activePhotoCat, (cat) => {
      activePhotoCat = cat;
      photosExpanded = false;
      renderPhotos();
    });

    const toggleBtn = $("#photo-toggle-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        photosExpanded = !photosExpanded;
        renderPhotos();
        if (!photosExpanded) {
          $("#photos")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
    renderPhotos();

    // Lightbox controls
    $$("[data-close-lightbox]").forEach((el) => el.addEventListener("click", closeLightbox));
    $("#lightbox-prev").addEventListener("click", () => stepLightbox(-1));
    $("#lightbox-next").addEventListener("click", () => stepLightbox(1));

    // Touch swipe in lightbox
    let touchStartX = 0;
    const modal = $("#photo-modal");
    modal.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    modal.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 48) stepLightbox(dx > 0 ? -1 : 1);
      },
      { passive: true }
    );
  }

  function renderPhotos() {
    filteredPhotos =
      activePhotoCat === "All"
        ? [...data.photos]
        : data.photos.filter((p) => p.category === activePhotoCat);

    const visiblePhotos = photosExpanded
      ? filteredPhotos
      : filteredPhotos.slice(0, INITIAL_VISIBLE_COUNT);

    const grid = $("#photo-grid");
    grid.innerHTML = visiblePhotos
      .map(
        (photo, idx) => `
        <figure class="photo-card ${photo.aspect === "landscape" ? "is-landscape" : ""}" tabindex="0" data-photo-idx="${idx}" role="button" aria-label="View photograph ${escapeAttr(photo.title)}">
          <img src="${escapeAttr(photo.src)}" alt="${escapeAttr(photo.title)}" loading="lazy" />
          <figcaption class="photo-overlay">
            <span class="photo-overlay-cat">${escapeHtml(photo.category)} · ${escapeHtml(photo.location)}</span>
            <h3>${escapeHtml(photo.title)}</h3>
            <p>${escapeHtml(photo.camera)}</p>
          </figcaption>
        </figure>`
      )
      .join("");

    updateMoreButton("#photo-more-wrap", "#photo-toggle-btn", "#photo-toggle-label", filteredPhotos.length, photosExpanded);

    $$(".photo-card", grid).forEach((card) => {
      const open = () => openLightbox(Number(card.dataset.photoIdx));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openLightbox(index) {
    currentPhotoIdx = index;
    updateLightboxFrame();
    $("#photo-modal").hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeLightbox() {
    $("#photo-modal").hidden = true;
    document.body.classList.remove("modal-open");
  }

  function stepLightbox(delta) {
    if (!filteredPhotos.length) return;
    currentPhotoIdx = (currentPhotoIdx + delta + filteredPhotos.length) % filteredPhotos.length;
    updateLightboxFrame();
  }

  function updateLightboxFrame() {
    const photo = filteredPhotos[currentPhotoIdx];
    if (!photo) return;
    $("#lightbox-img").src = photo.src;
    $("#lightbox-img").alt = photo.title;
    $("#photo-modal-title").textContent = `${photo.title} — ${photo.location}`;
    $("#lightbox-desc").textContent = photo.caption;
    $("#lightbox-camera").textContent = photo.camera;
    $("#lightbox-settings").textContent = photo.settings;
    $("#lightbox-counter").textContent = `${currentPhotoIdx + 1} / ${filteredPhotos.length}`;
  }

  /* ========================================================================
     5. COLOR GRADING — COLORIST TAB WITH LIVE SCOPES & TRACKBALL WHEELS
     ======================================================================== */
  let activeScopeMode = "parade";
  let scopeBeforePixels = null;
  let scopeAfterPixels = null;
  const scopeOffscreen = document.createElement("canvas");
  scopeOffscreen.width = 160;
  scopeOffscreen.height = 90;
  const scopeOffCtx = scopeOffscreen.getContext("2d", { willReadFrequently: true });
  let scopeRafId = null;

  function initColorGrading() {
    const selector = $("#grade-selector");
    selector.innerHTML = data.colorGrades
      .map(
        (grade, idx) => `
        <button type="button" class="grade-tab ${idx === 0 ? "is-active" : ""}" data-grade-idx="${idx}" role="tab" aria-selected="${idx === 0}">
          <img src="${escapeAttr(grade.afterImage)}" alt="" />
          <div>
            <span class="grade-tab-idx">${String(idx + 1).padStart(2, "0")}</span>
            <span class="grade-tab-title">${escapeHtml(grade.title)}</span>
            <span class="grade-tab-meta">C-Log 3 &rarr; Rec.709</span>
          </div>
        </button>`
      )
      .join("");

    $$(".grade-tab", selector).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGradeIdx = Number(btn.dataset.gradeIdx);
        $$(".grade-tab", selector).forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderActiveGrade();
      });
    });

    // Quick wipe preset buttons
    $$(".wipe-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setWipePosition(Number(btn.dataset.wipe));
      });
    });

    // Scope mode toggle (Parade / Waveform)
    $$(".scope-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeScopeMode = btn.dataset.scope;
        $$(".scope-tab").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        scheduleScopeDraw();
      });
    });

    // Refresh live scope whenever before/after images load
    $("#compare-before-img").addEventListener("load", sampleScopeImages);
    $("#compare-after-img").addEventListener("load", sampleScopeImages);

    // Pointer drag & keyboard support on comparison stage
    const stage = $("#compare-stage");
    let dragging = false;

    const updateFromClientX = (clientX) => {
      const rect = stage.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setWipePosition(Math.max(2, Math.min(98, pct)));
    };

    stage.addEventListener("pointerdown", (e) => {
      dragging = true;
      stage.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    stage.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    stage.addEventListener("pointerup", () => {
      dragging = false;
    });

    stage.addEventListener("pointercancel", () => {
      dragging = false;
    });

    stage.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setWipePosition(Math.max(0, wipePercent - 5));
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setWipePosition(Math.min(100, wipePercent + 5));
      }
    });

    renderActiveGrade();
    setWipePosition(50);
  }

  function renderActiveGrade() {
    const grade = data.colorGrades[activeGradeIdx];
    if (!grade) return;

    scopeBeforePixels = null;
    scopeAfterPixels = null;

    $("#compare-before-img").src = grade.beforeImage;
    $("#compare-after-img").src = grade.afterImage;
    $("#compare-before-label").textContent = grade.beforeLabel;
    $("#compare-after-label").textContent = grade.afterLabel;
    $("#grade-title").textContent = grade.title;
    $("#grade-notes").textContent = grade.notes;
    $("#grade-camera").textContent = grade.cameraProfile;
    $("#grade-look").textContent = grade.lookProfile;
    $("#grade-software").textContent = grade.software;

    // Position color wheel pucks subtly per clip
    const wheelPresets = [
      { lift: ["-2px", "3px", "-0.02"], gamma: ["1px", "-1px", "+0.01"], gain: ["-2px", "1px", "+0.02"] },
      { lift: ["-2px", "2px", "-0.02"], gamma: ["4px", "-2px", "+0.02"], gain: ["3px", "-2px", "+0.02"] },
      { lift: ["-2px", "2px", "-0.01"], gamma: ["3px", "-1px", "+0.02"], gain: ["2px", "-1px", "+0.03"] }
    ];
    const preset = wheelPresets[activeGradeIdx % wheelPresets.length];
    ["lift", "gamma", "gain"].forEach((w) => {
      const puck = $(`#wheel-${w} .wheel-puck`);
      const val = $(`#wheel-${w}-val`);
      if (puck) puck.style.transform = `translate(calc(-50% + ${preset[w][0]}), calc(-50% + ${preset[w][1]}))`;
      if (val) val.textContent = preset[w][2];
    });
  }

  function sampleScopeImages() {
    const bImg = $("#compare-before-img");
    const aImg = $("#compare-after-img");
    try {
      if (bImg.complete && bImg.naturalWidth > 0) {
        scopeOffCtx.drawImage(bImg, 0, 0, scopeOffscreen.width, scopeOffscreen.height);
        scopeBeforePixels = scopeOffCtx.getImageData(0, 0, scopeOffscreen.width, scopeOffscreen.height).data;
      }
      if (aImg.complete && aImg.naturalWidth > 0) {
        scopeOffCtx.drawImage(aImg, 0, 0, scopeOffscreen.width, scopeOffscreen.height);
        scopeAfterPixels = scopeOffCtx.getImageData(0, 0, scopeOffscreen.width, scopeOffscreen.height).data;
      }
    } catch {
      // Skip cleanly if image canvas reading is blocked
    }
    scheduleScopeDraw();
  }

  function scheduleScopeDraw() {
    if (scopeRafId) cancelAnimationFrame(scopeRafId);
    scopeRafId = requestAnimationFrame(drawColorScope);
  }

  function drawColorScope() {
    const canvas = $("#color-scope-canvas");
    if (!canvas || (!scopeBeforePixels && !scopeAfterPixels)) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const sw = scopeOffscreen.width;
    const sh = scopeOffscreen.height;
    const splitCol = Math.round((wipePercent / 100) * sw);

    ctx.fillStyle = "#07080b";
    ctx.fillRect(0, 0, W, H);

    // Subtle Resolve graticule lines
    ctx.strokeStyle = "rgba(120, 200, 140, 0.14)";
    ctx.lineWidth = 1;
    [0.2, 0.4, 0.5, 0.6, 0.8].forEach((f) => {
      const y = Math.round(H * f) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    });

    const bPix = scopeBeforePixels || scopeAfterPixels;
    const aPix = scopeAfterPixels || scopeBeforePixels;

    if (activeScopeMode === "waveform") {
      // Luma Waveform (composite reflecting live wipe split!)
      ctx.fillStyle = "rgba(115, 225, 165, 0.34)";
      for (let x = 0; x < sw; x++) {
        const src = x < splitCol ? bPix : aPix;
        const dx = Math.floor((x / sw) * W);
        for (let y = 0; y < sh; y += 2) {
          const idx = (y * sw + x) * 4;
          const luma = 0.299 * src[idx] + 0.587 * src[idx + 1] + 0.114 * src[idx + 2];
          const py = Math.floor(H - 6 - (luma / 255) * (H - 12));
          ctx.fillRect(dx, py, 2, 1.5);
        }
      }
    } else {
      // RGB Parade (3 side-by-side channels)
      const chW = W / 3;
      const colors = [
        "rgba(255, 86, 86, 0.34)",
        "rgba(96, 225, 128, 0.34)",
        "rgba(92, 165, 255, 0.38)"
      ];
      for (let ch = 0; ch < 3; ch++) {
        ctx.fillStyle = colors[ch];
        const offsetX = ch * chW;
        for (let x = 0; x < sw; x++) {
          const src = x < splitCol ? bPix : aPix;
          const dx = Math.floor(offsetX + (x / sw) * (chW - 4) + 2);
          for (let y = 0; y < sh; y += 2) {
            const idx = (y * sw + x) * 4;
            const val = src[idx + ch];
            const py = Math.floor(H - 6 - (val / 255) * (H - 12));
            ctx.fillRect(dx, py, 1.5, 1.5);
          }
        }
      }
      // Channel divider lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      [chW, chW * 2].forEach((cx) => {
        ctx.beginPath();
        ctx.moveTo(Math.round(cx) + 0.5, 0);
        ctx.lineTo(Math.round(cx) + 0.5, H);
        ctx.stroke();
      });
    }
  }

  function setWipePosition(pct) {
    wipePercent = pct;
    const rightInset = 100 - pct;
    $("#compare-before-wrap").style.clipPath = `inset(0 ${rightInset}% 0 0)`;
    $("#compare-divider").style.left = `${pct}%`;
    $("#compare-stage").setAttribute("aria-valuenow", String(Math.round(pct)));

    const readout = $("#wipe-readout");
    if (readout) readout.textContent = `WIPE ${Math.round(pct)}%`;

    $$(".wipe-preset-btn").forEach((btn) => {
      const target = Number(btn.dataset.wipe);
      btn.classList.toggle("is-active", Math.abs(target - pct) < 4);
    });

    scheduleScopeDraw();
  }

  /* ========================================================================
     6. SMART THEATER VIDEO MODAL (YouTube / Shorts / Vimeo / Direct MP4)
     ======================================================================== */
  function initVideoModal() {
    $$("[data-close-modal]").forEach((el) => el.addEventListener("click", closeVideoModal));
  }

  function buildEmbedMarkup(url, poster) {
    const clean = (url || "").trim();

    // Direct local or remote video file (.mp4 / .webm / .mov)
    if (/\.(mp4|webm|mov)(\?.*)?$/i.test(clean)) {
      const posterAttr = poster ? ` poster="${escapeAttr(poster)}"` : "";
      return `<video src="${escapeAttr(clean)}"${posterAttr} controls autoplay playsinline preload="metadata"></video>`;
    }

    // YouTube (standard watch, youtu.be, or youtube.com/shorts/)
    const ytMatch = clean.match(
      /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
    );
    if (ytMatch) {
      const id = ytMatch[1];
      return `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1" title="Video player" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    }

    // Vimeo
    const vimeoMatch = clean.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch) {
      const id = vimeoMatch[1];
      return `<iframe src="https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0" title="Vimeo player" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    }

    // Fallback link card
    return `
      <div style="display:grid;place-items:center;height:100%;padding:32px;text-align:center;">
        <div>
          <p style="margin:0 0 14px;color:#a1a7b3;">This video opens best on its native platform.</p>
          <a href="${escapeAttr(clean)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Video &nearr;</a>
        </div>
      </div>`;
  }

  function openVideoModal(item, isVertical) {
    const dialog = $("#video-modal-dialog");
    dialog.classList.toggle("is-vertical", Boolean(isVertical));

    const qualities = Array.isArray(item.qualities) && item.qualities.length ? item.qualities : null;
    const defaultSource = qualities
      ? (qualities.find((q) => q.label === "720p") || qualities[0])
      : { label: "HD", url: item.videoUrl };

    $("#video-stage").innerHTML = buildEmbedMarkup(defaultSource.url, item.thumbnail);
    $("#video-modal-category").textContent = item.client
      ? `${item.category} · ${item.client}`
      : item.category;
    $("#video-modal-title").textContent = item.title;
    $("#video-modal-summary").textContent = item.summary || "";
    $("#video-modal-external").href = defaultSource.url || "#";

    // Quality switcher button bar (appears whenever video has multiple real resolutions)
    const switcher = $("#video-quality-switcher");
    const btnWrap = $("#video-quality-btns");
    if (switcher && btnWrap) {
      if (qualities && qualities.length > 1) {
        switcher.hidden = false;
        btnWrap.innerHTML = qualities
          .map(
            (q) =>
              `<button type="button" class="quality-btn ${q.label === defaultSource.label ? "is-active" : ""}" data-q-label="${escapeAttr(q.label)}" data-q-url="${escapeAttr(q.url)}">${escapeHtml(q.label)}</button>`
          )
          .join("");

        $$(".quality-btn", btnWrap).forEach((btn) => {
          btn.addEventListener("click", () => {
            const newUrl = btn.dataset.qUrl;
            const newLabel = btn.dataset.qLabel;
            const videoEl = $("#video-stage video");
            if (!videoEl || !newUrl || btn.classList.contains("is-active")) return;

            const savedTime = videoEl.currentTime || 0;
            const wasPlaying = !videoEl.paused;

            $$(".quality-btn", btnWrap).forEach((b) => b.classList.toggle("is-active", b === btn));
            $("#video-modal-external").href = newUrl;

            videoEl.src = newUrl;
            videoEl.load();
            videoEl.addEventListener(
              "loadedmetadata",
              () => {
                if (savedTime > 0 && savedTime < (videoEl.duration || Infinity)) {
                  videoEl.currentTime = savedTime;
                }
                if (wasPlaying) videoEl.play().catch(() => {});
              },
              { once: true }
            );
            showToast(`Switched quality to ${newLabel}`);
          });
        });
      } else {
        switcher.hidden = true;
        btnWrap.innerHTML = "";
      }
    }

    const specs = [];
    if (item.role) specs.push({ label: "Role", val: item.role });
    if (item.tools) specs.push({ label: "Tools", val: item.tools });
    if (item.deliverable) specs.push({ label: "Format", val: item.deliverable });
    if (item.metric) specs.push({ label: "Result", val: item.metric });
    if (item.duration) specs.push({ label: "Length", val: item.duration });

    $("#video-modal-specs").innerHTML = specs
      .map(
        (s) =>
          `<span class="spec-chip">${escapeHtml(s.label)}: <strong>${escapeHtml(s.val)}</strong></span>`
      )
      .join("");

    $("#video-modal").hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeVideoModal() {
    $("#video-modal").hidden = true;
    $("#video-stage").innerHTML = ""; // Stop playback cleanly
    document.body.classList.remove("modal-open");
  }

  /* ========================================================================
     7. NAVIGATION, CONTACT FORM, COPY EMAIL & KEYBOARD SHORTCUTS
     ======================================================================== */
  function initNavigationAndContact() {
    const header = $("#site-header");
    const menuToggle = $("#menu-toggle");
    const mobileNav = $("#mobile-nav");

    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
    });

    $$("a", mobileNav).forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });

    // Active nav section highlight
    const sections = ["videos", "reels", "photos", "color", "about"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            $$(".nav-links a").forEach((a) => {
              a.classList.toggle("is-active", a.dataset.nav === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Copy email button
    $("#copy-email-btn").addEventListener("click", async () => {
      const email = data.profile.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });

    // Contact QR Code switcher (Full Contact vCard vs Direct Portfolio Link)
    $$(".qr-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const src = tab.dataset.qrSrc;
        const label = tab.dataset.qrLabel;
        const dlName = tab.dataset.qrFile;
        $$(".qr-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        const img = $("#contact-qr-img");
        const cap = $("#contact-qr-caption");
        const dl = $("#contact-qr-download");
        if (img && src) img.src = src;
        if (cap && label) cap.textContent = label;
        if (dl && src && dlName) {
          dl.href = src;
          dl.setAttribute("download", dlName);
        }
      });
    });

    // Global keyboard shortcuts for modals
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!$("#video-modal").hidden) closeVideoModal();
        if (!$("#photo-modal").hidden) closeLightbox();
      } else if (!$("#photo-modal").hidden) {
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
      }
    });
  }

  /* ========================================================================
     SHARED UTILITIES
     ======================================================================== */
  function updateMoreButton(wrapSel, btnSel, labelSel, totalCount, isExpanded) {
    const moreWrap = $(wrapSel);
    const toggleBtn = $(btnSel);
    const toggleLabel = $(labelSel);
    if (!moreWrap || !toggleBtn || !toggleLabel) return;
    if (totalCount > INITIAL_VISIBLE_COUNT) {
      moreWrap.hidden = false;
      toggleBtn.setAttribute("aria-expanded", String(isExpanded));
      toggleLabel.textContent = isExpanded ? "Show Less" : "Show More";
    } else {
      moreWrap.hidden = true;
    }
  }

  function renderFilterButtons(selector, categories, active, onSelect) {
    const wrap = $(selector);
    wrap.innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="filter-btn ${cat === active ? "is-active" : ""}" role="tab" aria-selected="${cat === active}" data-cat="${escapeAttr(cat)}">
          ${escapeHtml(cat)}
        </button>`
      )
      .join("");

    $$(".filter-btn", wrap).forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.dataset.cat;
        $$(".filter-btn", wrap).forEach((b) => {
          const isAct = b === btn;
          b.classList.toggle("is-active", isAct);
          b.setAttribute("aria-selected", String(isAct));
        });
        onSelect(chosen);
      });
    });
  }

  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  // Boot
  hydrateProfile();
  initVideos();
  initReels();
  initPhotos();
  initColorGrading();
  initVideoModal();
  initNavigationAndContact();
})();
