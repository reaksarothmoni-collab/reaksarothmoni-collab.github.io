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
  let activeVideoCat = "All";
  let activeReelCat = "All";
  let activePhotoCat = "All";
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

    document.title = `${profile.fullName} — ${profile.role}`;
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

    // Highlight last two words of hero headline in italic editorial serif
    const words = profile.heroHeadline.trim().split(/\s+/);
    if (words.length > 2) {
      const lead = words.slice(0, -2).join(" ");
      const accent = words.slice(-2).join(" ");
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

    $("#social-links").innerHTML = profile.socials
      .map(
        (soc) => `
        <a class="social-link" href="${escapeAttr(soc.url)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(soc.label)}</span>
          <span aria-hidden="true">&nearr;</span>
        </a>`
      )
      .join("");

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
          videoUrl: showreel.videoUrl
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
      renderVideos();
    });
    renderVideos();
  }

  function renderVideos() {
    const items =
      activeVideoCat === "All"
        ? data.videos
        : data.videos.filter((v) => v.category === activeVideoCat);

    const grid = $("#video-grid");
    grid.innerHTML = items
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
  }

  /* ========================================================================
     3. SHORT-FORM REELS (9:16 VERTICAL)
     ======================================================================== */
  function initReels() {
    const categories = ["All", ...new Set(data.reels.map((r) => r.category))];
    renderFilterButtons("#reel-filters", categories, activeReelCat, (cat) => {
      activeReelCat = cat;
      renderReels();
    });
    renderReels();
  }

  function renderReels() {
    const items =
      activeReelCat === "All"
        ? data.reels
        : data.reels.filter((r) => r.category === activeReelCat);

    const grid = $("#reel-grid");
    grid.innerHTML = items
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
  }

  /* ========================================================================
     4. PHOTOGRAPHY GALLERY & LIGHTBOX
     ======================================================================== */
  function initPhotos() {
    const categories = ["All", ...new Set(data.photos.map((p) => p.category))];
    renderFilterButtons("#photo-filters", categories, activePhotoCat, (cat) => {
      activePhotoCat = cat;
      renderPhotos();
    });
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

    const grid = $("#photo-grid");
    grid.innerHTML = filteredPhotos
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
     5. COLOR GRADING — INTERACTIVE BEFORE / AFTER COMPARISON
     ======================================================================== */
  function initColorGrading() {
    const selector = $("#grade-selector");
    selector.innerHTML = data.colorGrades
      .map(
        (grade, idx) => `
        <button type="button" class="grade-tab ${idx === 0 ? "is-active" : ""}" data-grade-idx="${idx}" role="tab" aria-selected="${idx === 0}">
          <img src="${escapeAttr(grade.afterImage)}" alt="" />
          <div>
            <span class="grade-tab-title">${escapeHtml(grade.title)}</span>
            <span class="grade-tab-meta">${escapeHtml(grade.cameraProfile)}</span>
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

    $("#compare-before-img").src = grade.beforeImage;
    $("#compare-after-img").src = grade.afterImage;
    $("#compare-before-label").textContent = grade.beforeLabel;
    $("#compare-after-label").textContent = grade.afterLabel;
    $("#grade-title").textContent = grade.title;
    $("#grade-notes").textContent = grade.notes;
    $("#grade-camera").textContent = grade.cameraProfile;
    $("#grade-look").textContent = grade.lookProfile;
    $("#grade-software").textContent = grade.software;
  }

  function setWipePosition(pct) {
    wipePercent = pct;
    const rightInset = 100 - pct;
    $("#compare-before-wrap").style.clipPath = `inset(0 ${rightInset}% 0 0)`;
    $("#compare-divider").style.left = `${pct}%`;
    $("#compare-stage").setAttribute("aria-valuenow", String(Math.round(pct)));

    $$(".wipe-preset-btn").forEach((btn) => {
      const target = Number(btn.dataset.wipe);
      btn.classList.toggle("is-active", Math.abs(target - pct) < 4);
    });
  }

  /* ========================================================================
     6. SMART THEATER VIDEO MODAL (YouTube / Shorts / Vimeo / Direct MP4)
     ======================================================================== */
  function initVideoModal() {
    $$("[data-close-modal]").forEach((el) => el.addEventListener("click", closeVideoModal));
  }

  function buildEmbedMarkup(url) {
    const clean = (url || "").trim();

    // Direct local or remote video file (.mp4 / .webm / .mov)
    if (/\.(mp4|webm|mov)(\?.*)?$/i.test(clean)) {
      return `<video src="${escapeAttr(clean)}" controls autoplay playsinline></video>`;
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

    $("#video-stage").innerHTML = buildEmbedMarkup(item.videoUrl);
    $("#video-modal-category").textContent = item.client
      ? `${item.category} · ${item.client}`
      : item.category;
    $("#video-modal-title").textContent = item.title;
    $("#video-modal-summary").textContent = item.summary || "";
    $("#video-modal-external").href = item.videoUrl || "#";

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

    // Contact form (Formspree if configured, otherwise smart mailto fallback)
    const form = $("#contact-form");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = fd.get("name")?.toString().trim() || "";
      const email = fd.get("email")?.toString().trim() || "";
      const projectType = fd.get("projectType")?.toString().trim() || "Project Inquiry";
      const message = fd.get("message")?.toString().trim() || "";

      const endpoint = (data.profile.formspreeEndpoint || "").trim();
      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { Accept: "application/json" },
            body: fd
          });
          if (res.ok) {
            form.reset();
            showToast("Inquiry sent! I'll reply within 24 hours.");
            return;
          }
        } catch {
          // Fall through to mailto fallback
        }
      }

      const subject = encodeURIComponent(`[Portfolio Inquiry] ${projectType} — ${name}`);
      const body = encodeURIComponent(
        `Hi ${data.profile.fullName},\n\nName: ${name}\nReply Email: ${email}\nProject Type: ${projectType}\n\nBrief:\n${message}\n`
      );
      window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
      showToast("Opening your email app with your brief...");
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
