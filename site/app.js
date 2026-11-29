(function () {
  const initialConfig = window.CONFIG;
  if (!initialConfig) return;

  let activeEmail = initialConfig.contact?.email || "";

  function sanitizeUrl(url) {
    if (typeof url !== "string") return "";
    const trimmed = url.trim();
    if (!trimmed) return "";
    if (/^(https?:\/\/|mailto:|tel:|media\/)/i.test(trimmed)) return trimmed;
    return "";
  }

  function makeIconImg(src, className) {
    const safeSrc = sanitizeUrl(src);
    if (!safeSrc) return null;
    const img = document.createElement("img");
    img.className = className;
    img.src = safeSrc;
    img.alt = "";
    img.decoding = "async";
    img.addEventListener("error", () => {
      const parent = img.parentElement;
      img.remove();
      if (parent) parent.classList.remove("has-icon");
    });
    return img;
  }

  function renderSkills(C) {
    if (C.skillsEyebrow) document.getElementById("skills-eyebrow").textContent = C.skillsEyebrow;
    if (C.skillsTitle) document.getElementById("skills-title").textContent = C.skillsTitle;

    const skillsEl = document.getElementById("skills-list");
    skillsEl.innerHTML = "";

    (C.skills || []).forEach((sk, i) => {
      const name = typeof sk === "string" ? sk.trim() : (sk?.name || "").trim();
      const image = typeof sk === "object" && sk ? (sk.image || "").trim() : "";
      if (!name) return;

      const span = document.createElement("span");
      span.className = "skill-chip";
      span.style.transitionDelay = `${i * 22}ms`;

      const icon = makeIconImg(image, "skill-icon");
      if (icon) {
        span.classList.add("has-icon");
        span.appendChild(icon);
      }

      const label = document.createElement("span");
      label.textContent = name;
      span.appendChild(label);
      skillsEl.appendChild(span);
    });
  }

  function makeStoreButton(href, iconSrc, text) {
    const safeHref = sanitizeUrl(href);
    if (!safeHref) return null;
    const a = document.createElement("a");
    a.className = "store-btn";
    a.href = safeHref;
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    const icon = makeIconImg(iconSrc, "store-icon");
    if (icon) a.appendChild(icon);

    const span = document.createElement("span");
    span.textContent = `${text} ↗`;
    a.appendChild(span);
    return a;
  }

  function renderProjects(C) {
    if (C.workEyebrow) document.getElementById("work-eyebrow").textContent = C.workEyebrow;
    const workEl = document.getElementById("work-cards");
    workEl.innerHTML = "";

    (C.projects || []).forEach((p, i) => {
      const title = (p.name || p.title || "").trim();
      if (!title) return;

      const card = document.createElement("div");
      card.className = "work-card";
      card.style.transitionDelay = `${i * 90}ms`;

      const header = document.createElement("div");
      header.className = "work-header";

      const titleEl = document.createElement("div");
      titleEl.className = "work-title";
      titleEl.textContent = title;

      const idxEl = document.createElement("span");
      idxEl.className = "work-index";
      idxEl.textContent = String(i + 1).padStart(2, "0");

      header.append(titleEl, idxEl);
      card.appendChild(header);

      const tech = (p.tech || "").trim();
      if (tech) {
        const techEl = document.createElement("div");
        techEl.className = "work-tech";
        techEl.textContent = tech;
        card.appendChild(techEl);
      }

      const overview = (p.over_view || p.overview || p.description || "").trim();
      if (overview) {
        const block = document.createElement("div");
        block.className = "work-block";

        const lbl = document.createElement("div");
        lbl.className = "work-label";
        lbl.textContent = "Overview";

        const body = document.createElement("p");
        body.className = "work-desc";
        body.textContent = overview;

        block.append(lbl, body);
        card.appendChild(block);
      }

      const impact = (p.project_impact || p.impact || "").trim();
      if (impact) {
        const block = document.createElement("div");
        block.className = "work-block";

        const lbl = document.createElement("div");
        lbl.className = "work-label";
        lbl.textContent = "Project Impact";

        const body = document.createElement("p");
        body.className = "work-desc";
        body.textContent = impact;

        block.append(lbl, body);
        card.appendChild(block);
      }

      const playBtn = makeStoreButton(p.play_store, C.playStoreImage, "Play Store");
      const appBtn = makeStoreButton(p.app_store, C.appStoreImage, "App Store");
      const genericBtn = (!playBtn && !appBtn && p.link) ? makeStoreButton(p.link, "", "View Project") : null;

      if (playBtn || appBtn || genericBtn) {
        const linksRow = document.createElement("div");
        linksRow.className = "work-links";
        if (playBtn) linksRow.appendChild(playBtn);
        if (appBtn) linksRow.appendChild(appBtn);
        if (genericBtn) linksRow.appendChild(genericBtn);
        card.appendChild(linksRow);
      }

      workEl.appendChild(card);
    });
  }

  function renderResume(C) {
    const resume = C.resume || {};
    document.getElementById("resume-eyebrow").textContent = resume.eyebrow || "04 — WORK EXPERIENCE & RESUME";

    const expEl = document.getElementById("resume-exp");
    expEl.innerHTML = "";
    (resume.experience || []).forEach((e) => {
      const item = document.createElement("div");
      item.className = "paper-item";

      const roleEl = document.createElement("div");
      roleEl.className = "paper-role";
      roleEl.textContent = e.role || "";

      const metaEl = document.createElement("div");
      metaEl.className = "paper-meta";
      metaEl.textContent = [e.company, e.period, e.location].filter(Boolean).join(" • ");

      item.append(roleEl, metaEl);
      expEl.appendChild(item);
    });

    const eduEl = document.getElementById("resume-edu");
    eduEl.innerHTML = "";
    (resume.education || []).forEach((e) => {
      const item = document.createElement("div");
      item.className = "paper-item";

      const degEl = document.createElement("div");
      degEl.className = "paper-role";
      degEl.textContent = e.degree || "";

      const metaEl = document.createElement("div");
      metaEl.className = "paper-meta";
      metaEl.textContent = [e.school, e.period].filter(Boolean).join(" • ");

      item.append(degEl, metaEl);
      eduEl.appendChild(item);
    });

    const dlBtn = document.getElementById("resume-download");
    const safeFile = sanitizeUrl(resume.file) || "media/resume.pdf";
    dlBtn.href = safeFile;
    if (/^https?:\/\//i.test(safeFile)) {
      dlBtn.removeAttribute("download");
      dlBtn.target = "_blank";
      dlBtn.rel = "noopener noreferrer";
    } else {
      dlBtn.setAttribute("download", "");
      dlBtn.removeAttribute("target");
      dlBtn.removeAttribute("rel");
    }
  }

  function renderContact(C) {
    const contact = C.contact || {};
    document.getElementById("contact-eyebrow").textContent = contact.eyebrow || "05 — CONTACT & REFERENCE";
    document.getElementById("contact-h1").textContent = contact.headlineLine1 || "LET'S BUILD SOMETHING";
    document.getElementById("contact-h2").textContent = contact.headlineLine2 || "TOGETHER.";

    activeEmail = (contact.email || "").trim();
    const emailEl = document.getElementById("contact-email");
    emailEl.textContent = activeEmail;
    emailEl.href = activeEmail ? `mailto:${activeEmail}` : "#";

    const metaEl = document.getElementById("contact-meta");
    metaEl.innerHTML = "";
    if (contact.mobile) {
      const tel = document.createElement("a");
      tel.className = "contact-meta-pill";
      tel.href = `tel:${contact.mobile.replace(/[^+\d]/g, "")}`;
      tel.textContent = `Phone: ${contact.mobile}`;
      metaEl.appendChild(tel);
    }
    if (contact.address) {
      const loc = document.createElement("span");
      loc.className = "contact-meta-pill";
      loc.textContent = `Location: ${contact.address}`;
      metaEl.appendChild(loc);
    }

    const linksEl = document.getElementById("contact-links");
    linksEl.innerHTML = "";
    (contact.links || []).forEach((l) => {
      const safeUrl = sanitizeUrl(l.url);
      if (!safeUrl) return;
      const a = document.createElement("a");
      a.href = safeUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      const icon = makeIconImg(l.image, "contact-icon");
      if (icon) a.appendChild(icon);

      const labelSpan = document.createElement("span");
      labelSpan.textContent = `${l.label || "Link"} ↗`;
      a.appendChild(labelSpan);

      linksEl.appendChild(a);
    });
  }

  function renderPortfolioContent(C) {
    if (!C) return;
    document.documentElement.style.setProperty("--accent", C.accent || "#ff9a4d");

    const fullName = (C.name || `${C.firstName || ""} ${C.lastName || ""}`).trim();
    if (fullName && C.role) {
      document.title = `${fullName} — ${C.role}`;
    }

    document.getElementById("loader-name").textContent = fullName.toUpperCase();
    document.getElementById("nav-brand").textContent = (C.brand || "PORTFOLIO").toUpperCase();
    document.getElementById("intro-hi").textContent = C.greeting || "Hi, I'm";
    document.getElementById("intro-first").textContent = (C.firstName || "").toUpperCase();
    const lastEl = document.getElementById("intro-last");
    lastEl.textContent = (C.lastName || "").toUpperCase();
    lastEl.style.display = C.lastName ? "" : "none";
    document.getElementById("intro-role").textContent = C.role || "";
    document.getElementById("intro-status").textContent = C.status || "";

    const about = C.about || {};
    document.getElementById("about-eyebrow").textContent = about.eyebrow || "01 — ABOUT ME";
    document.getElementById("about-title").textContent = about.title || "";
    document.getElementById("about-bio").textContent = about.bio || "";

    const statsEl = document.getElementById("about-stats");
    statsEl.innerHTML = "";
    (about.stats || []).forEach((s) => {
      const wrap = document.createElement("div");
      const val = document.createElement("div");
      val.className = "stat-val";
      val.textContent = s.value || "";
      const lbl = document.createElement("div");
      lbl.className = "stat-lbl";
      lbl.textContent = s.label || "";
      wrap.append(val, lbl);
      statsEl.appendChild(wrap);
    });

    renderSkills(C);
    renderProjects(C);
    renderResume(C);
    renderContact(C);
  }

  window.updatePortfolioContent = function (nextConfig) {
    window.CONFIG = nextConfig;
    renderPortfolioContent(nextConfig);
  };

  renderPortfolioContent(initialConfig);

  // Copy email helper
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn && navigator.clipboard) {
    copyBtn.addEventListener("click", () => {
      if (!activeEmail) return;
      navigator.clipboard.writeText(activeEmail).then(() => {
        copyBtn.textContent = "Copied ✓";
        copyBtn.classList.add("copied");
        setTimeout(() => {
          copyBtn.textContent = "Copy";
          copyBtn.classList.remove("copied");
        }, 1800);
      }).catch(() => {});
    });
  }

  // Video & Loader
  const video = document.getElementById("film");
  const videoWrap = document.getElementById("video-wrap");
  const stageGlow = document.getElementById("stage-glow");
  const loader = document.getElementById("loader");
  const loaderBar = document.getElementById("loader-bar");
  const loaderPct = document.getElementById("loader-pct");
  const progressBar = document.getElementById("scroll-progress");
  const scrollHint = document.getElementById("scroll-hint");
  const resumeCard = document.getElementById("resume-card");
  const contactSvg = document.getElementById("contact-svg");
  const contactRect = document.getElementById("contact-rect");
  const contactCorners = document.getElementById("contact-corners");

  const rectLen = contactRect.getTotalLength ? contactRect.getTotalLength() : 2200;
  contactRect.style.strokeDasharray = rectLen;
  contactRect.style.strokeDashoffset = rectLen;
  const cornerLen = contactCorners && contactCorners.getTotalLength ? contactCorners.getTotalLength() : 600;
  if (contactCorners) {
    contactCorners.style.strokeDasharray = cornerLen;
    contactCorners.style.strokeDashoffset = cornerLen;
  }

  const isMobile = () => window.innerWidth <= 760;
  const mediaSrc = isMobile() ? "media/film_mobile.mp4?v=6" : "media/film.mp4?v=6";

  let loaderDone = false;
  let fetchActive = false;
  function hideLoader() {
    if (loaderDone) return;
    loaderDone = true;
    loaderBar.style.width = "100%";
    loaderPct.textContent = "100%";
    setTimeout(() => loader.classList.add("hidden"), 250);
  }

  // Fallback timeout only if stream fetch fails to progress
  const fallbackTimer = setTimeout(() => {
    if (!loaderDone && !fetchActive) {
      if (!video.src) video.src = mediaSrc;
      hideLoader();
    }
  }, 8000);

  // Fetch whole film to blob URL for instant forward/reverse scrubbing
  fetch(mediaSrc)
    .then((res) => {
      if (!res.ok) throw new Error("Fetch failed");
      fetchActive = true;
      const total = parseInt(res.headers.get("content-length") || "0", 10);
      const reader = res.body.getReader();
      let received = 0;
      const chunks = [];
      function pump() {
        return reader.read().then(({ done, value }) => {
          if (done) return new Blob(chunks, { type: "video/mp4" });
          chunks.push(value);
          received += value.length;
          if (total > 0) {
            const pct = Math.min(99, Math.round((received / total) * 100));
            loaderBar.style.width = pct + "%";
            loaderPct.textContent = pct + "%";
          }
          return pump();
        });
      }
      return pump();
    })
    .then((blob) => {
      clearTimeout(fallbackTimer);
      const prevTime = video.currentTime || 0;
      video.src = URL.createObjectURL(blob);
      video.addEventListener("loadeddata", () => {
        if (prevTime > 0 && video.duration) {
          video.currentTime = Math.min(video.duration, prevTime);
        }
        hideLoader();
      }, { once: true });
      video.addEventListener("error", hideLoader, { once: true });
    })
    .catch(() => {
      clearTimeout(fallbackTimer);
      video.src = mediaSrc;
      video.addEventListener("loadeddata", hideLoader, { once: true });
      video.addEventListener("error", hideLoader, { once: true });
    });

  // iOS touch unlock
  window.addEventListener("touchstart", () => {
    video.play().then(() => video.pause()).catch(() => {});
  }, { once: true, passive: true });

  // Build scroll spacer height from segments
  const timeline = initialConfig.timeline;
  const segments = timeline.segments;
  const spacer = document.getElementById("scroll-spacer");
  let totalH = 0;
  const segBounds = [];
  function layoutSegments() {
    totalH = 0;
    segBounds.length = 0;
    const vh = window.innerHeight;
    segments.forEach((seg) => {
      const startY = totalH;
      const px = seg.h * vh;
      totalH += px;
      segBounds.push({ ...seg, startY, endY: totalH });
    });
    spacer.style.height = (totalH + vh) + "px";
  }
  layoutSegments();
  window.addEventListener("resize", layoutSegments);

  function jumpToSection(id) {
    const found = segBounds.find((s) => s.id === id);
    if (found) {
      const y = (found.startY + found.endY) * 0.5;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }

  document.querySelectorAll(".nav button, #chapter-rail button").forEach((btn) => {
    btn.addEventListener("click", () => jumpToSection(btn.dataset.target));
  });

  document.getElementById("nav-brand").addEventListener("click", (e) => {
    e.preventDefault();
    jumpToSection("home");
  });

  function scrollToFilmTime(y) {
    if (y <= 0) return segments[0].t[0];
    for (let i = 0; i < segBounds.length; i++) {
      const s = segBounds[i];
      if (y <= s.endY) {
        const p = (y - s.startY) / Math.max(1, s.endY - s.startY);
        return s.t[0] + (s.t[1] - s.t[0]) * p;
      }
    }
    return segments[segments.length - 1].t[1];
  }

  function interpShift(t) {
    if (isMobile()) return 0;
    const kf = timeline.desktopShift;
    if (t <= kf[0][0]) return kf[0][1];
    for (let i = 1; i < kf.length; i++) {
      if (t <= kf[i][0]) {
        const p = (t - kf[i - 1][0]) / (kf[i][0] - kf[i - 1][0]);
        const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        return kf[i - 1][1] + (kf[i][1] - kf[i - 1][1]) * ease;
      }
    }
    return kf[kf.length - 1][1];
  }

  // Subtle pointer parallax for cinematic depth
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener("pointermove", (e) => {
    pointer.tx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    pointer.ty = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
  });

  const sections = {
    home: document.getElementById("sec-home"),
    about: document.getElementById("sec-about"),
    skills: document.getElementById("sec-skills"),
    work: document.getElementById("sec-work"),
    resume: document.getElementById("sec-resume"),
    contact: document.getElementById("sec-contact")
  };

  let targetTime = 0;
  let smoothTime = 0;

  function tick() {
    const y = window.scrollY;
    const maxScroll = Math.max(1, totalH);
    const pct = Math.min(1, Math.max(0, y / maxScroll));
    progressBar.style.width = (pct * 100) + "%";
    if (y > 40) scrollHint.classList.add("hidden");

    pointer.x += (pointer.tx - pointer.x) * 0.08;
    pointer.y += (pointer.ty - pointer.y) * 0.08;

    targetTime = scrollToFilmTime(y);
    smoothTime += (targetTime - smoothTime) * 0.16;

    if (video.readyState >= 2 && !video.seeking) {
      const dur = video.duration || 22.875;
      const clamped = Math.min(dur, Math.max(0, smoothTime));
      if (Math.abs(video.currentTime - clamped) > 0.015) {
        video.currentTime = clamped;
      }
    }

    const shiftVw = interpShift(smoothTime);
    const px = isMobile() ? 0 : pointer.x * -0.7;
    const py = isMobile() ? 0 : pointer.y * -0.35;
    videoWrap.style.transform = `translate3d(calc(${shiftVw.toFixed(2)}vw + ${px.toFixed(2)}vw), ${py.toFixed(2)}vh, 0)`;
    if (stageGlow) {
      stageGlow.style.transform = `translate3d(${(shiftVw * 0.95).toFixed(2)}vw, 0, 0)`;
    }

    Object.entries(timeline.windows).forEach(([key, [s, e]]) => {
      const active = smoothTime >= s && smoothTime <= e;
      if (sections[key]) sections[key].classList.toggle("visible", active);
      document
        .querySelectorAll(`.nav button[data-target="${key}"], #chapter-rail button[data-target="${key}"]`)
        .forEach((btn) => btn.classList.toggle("active", active));
    });

    const [rStart, rEnd] = timeline.resumeDrop;
    const rRaw = Math.min(1, Math.max(0, (smoothTime - rStart) / Math.max(0.01, rEnd - rStart)));
    const rEase = 1 - Math.pow(1 - rRaw, 3);
    const scale = 0.78 + 0.22 * rEase;
    const tx = (1 - rEase) * -58;
    const ty = (1 - rEase) * -8;
    const blur = (1 - rEase) * 5;
    const cardGlow = Math.sin(rRaw * Math.PI) * 0.45;
    resumeCard.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    resumeCard.style.filter = blur > 0.1 ? `blur(${blur.toFixed(1)}px)` : "none";
    resumeCard.style.opacity = `${Math.min(1, Math.max(0.05, rEase * 1.25))}`;
    resumeCard.style.boxShadow = `0 28px 70px rgba(0, 0, 0, 0.85), 0 0 ${(32 + cardGlow * 56).toFixed(0)}px rgba(255, 154, 77, ${(0.12 + cardGlow * 0.34).toFixed(2)}), inset 0 1px 0 rgba(255, 214, 175, 0.14)`;

    const [cStart, cEnd] = timeline.contactFrame;
    const cProg = Math.min(1, Math.max(0, (smoothTime - cStart) / Math.max(0.01, cEnd - cStart)));
    contactSvg.style.opacity = cProg > 0.02 ? "1" : "0";
    contactRect.style.strokeDashoffset = rectLen * (1 - cProg);
    if (contactCorners) {
      contactCorners.style.strokeDashoffset = cornerLen * (1 - Math.min(1, cProg * 1.2));
    }

    requestAnimationFrame(tick);
  }

  // Setup inner scroll containment for scrollable cards (Work cards and Resume)
  function setupInnerScroll(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("wheel", (e) => {
      const isScrollable = el.scrollHeight > el.clientHeight;
      if (!isScrollable) return;
      const atTop = el.scrollTop <= 1;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;

      if ((scrollingDown && !atBottom) || (scrollingUp && !atTop)) {
        e.preventDefault();
        e.stopPropagation();
        el.scrollTop += e.deltaY;
      }
    }, { passive: false });
  }
  setupInnerScroll("work-cards");
  setupInnerScroll("resume-card");

  requestAnimationFrame(tick);
})();
