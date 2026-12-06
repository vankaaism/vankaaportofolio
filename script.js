(() => {
  const D = window.PORTFOLIO;
  const $ = (s) => document.querySelector(s);
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    layout: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    mobile: '<rect x="6" y="2" width="12" height="20" rx="2"/><line x1="11" y1="18" x2="13" y2="18"/>',
    data: '<line x1="4" y1="20" x2="4" y2="10"/><line x1="10" y1="20" x2="10" y2="4"/><line x1="16" y1="20" x2="16" y2="13"/><line x1="22" y1="20" x2="2" y2="20"/>',
    design: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    clipboard: '<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1" fill="var(--card-bg)"/><path d="m8 12 1 1 2-2m2 1h3m-8 5 1 1 2-2m2 1h3"/>',
    server: '<rect x="2" y="3" width="20" height="7" rx="1"/><rect x="2" y="14" width="20" height="7" rx="1"/><line x1="6" y1="6.5" x2="6.01" y2="6.5"/><line x1="6" y1="17.5" x2="6.01" y2="17.5"/>',
  };
  const icon = (n) =>
    `<svg class="exp-card__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ICONS.code}</svg>`;
  const projectPoster = (project) =>
    project.animation ? `img/loops/${project.animation}.webp` : project.image;
  const cover = (project) => {
    const poster = projectPoster(project);
    if (project.animation) {
      return `<video class="project-loop" src="img/loops/${esc(project.animation)}.mp4" poster="${esc(poster)}"
                     loop muted playsinline preload="none" aria-hidden="true"></video>`;
    }
    return poster ? `<img src="${esc(poster)}" alt="" loading="lazy" />` :
      `<span aria-hidden="true">${esc(initials(project.title))}</span>`;
  };

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const visibleLoops = new Set();
  const syncProjectLoops = () => {
    visibleLoops.forEach((video) => {
      if (document.hidden || reducedMotion.matches) video.pause();
      else video.play().catch(() => {});
    });
  };
  const loopObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) visibleLoops.add(target);
      else {
        visibleLoops.delete(target);
        target.pause();
      }
    });
    syncProjectLoops();
  }, { threshold: .2 });
  const observeProjectLoops = (region) => {
    region.querySelectorAll(".project-loop").forEach((video) => loopObserver.observe(video));
  };
  document.addEventListener("visibilitychange", syncProjectLoops);
  reducedMotion.addEventListener("change", syncProjectLoops);
  const initials = (s = "") => s.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
  const host = (u = "") => u.replace(/^https?:\/\//, "").replace(/\/$/, "");

  document.title = `${D.name} — Portfolio`;
  // ── Hero ──
  const H = D.hero || {};
  const initial = (D.name || "?")[0].toUpperCase();
  const cardPill = (t) => `<span class="pill">${esc(t)}</span>`;

  const steps = D.howIWork || [];

  $("[data-hero]").innerHTML = `
    <div class="hi">
      <h1 class="hi__title">
        <span class="hi__line">Hi, I'm <span class="hi__avatar">${H.avatar ? `<img src="${esc(H.avatar)}" alt="" />` : `<span>${esc(initial)}</span>`}</span> ${esc(D.name)}!</span>
        <span class="hi__line hi__soft">${esc(H.lead)}</span>
        <span class="hi__line">${esc(H.role)} <span class="hi__soft">${esc(H.connector)}</span></span>
        <span class="hi__line hi__line--last"><span class="hi__accent">${esc(H.accent)}</span></span>
      </h1>
      <p class="sr-only">${esc(D.fullName || "")}. ${esc(D.tagline || "")}</p>
      <div class="hi__cta">
        <p class="hi__note">${esc((H.ctaText || "").replace(/\s*\n\s*/g, " "))}</p>
        ${H.status ? `<span class="hi__status"><i></i>${esc(H.status)}</span>` : ""}
      </div>
    </div>`;

  const howCard = `
      <article class="card card--how">
        ${cardPill("How I work")}
        <div class="how__body">
          ${steps.map((st, i) => `<div class="how__panel" data-step="${i}" ${i ? "hidden" : ""}><h3><span class="how__num">${String(i + 1).padStart(2, "0")}</span> ${esc(st.title)}</h3><p>${esc(st.text)}</p></div>`).join("")}
        </div>
        <div class="how__tabs" role="tablist">
          ${steps.map((st, i) => `<button role="tab" data-step="${i}" aria-selected="${i === 0}">${esc(steps[i].label || `Step ${String(i + 1).padStart(2, "0")}`)}</button>`).join("")}
        </div>
      </article>
  `;

  // Size the teal line to exactly the width of the
  // "Hi, I'm … Vankaa!" line, on every screen size, so the headline reads as one block.
  const fitAccent = () => {
    const el = $(".hi__accent");
    const first = $(".hi__line");
    if (!el || !first) return;
    el.style.fontSize = "";
    const range = document.createRange();
    range.selectNodeContents(first);
    const target = Math.min(range.getBoundingClientRect().width, el.closest(".hi__title").clientWidth);
    const full = el.scrollWidth;
    if (full && target) el.style.fontSize = `${(parseFloat(getComputedStyle(el).fontSize) * target) / full}px`;
  };
  // Keep the "Feel free to explore…" line on one line; shrink it only if it doesn't fit.
  const fitNote = () => {
    const el = $(".hi__note");
    if (!el) return;
    el.style.fontSize = "";
    const avail = el.closest(".hi").clientWidth;
    const full = el.scrollWidth;
    if (full > avail) el.style.fontSize = `${(parseFloat(getComputedStyle(el).fontSize) * avail) / full * 0.98}px`;
  };
  const fitHero = () => { fitAccent(); fitNote(); };
  fitHero();
  document.fonts?.ready.then(fitHero);
  addEventListener("resize", fitHero, { passive: true });



  // ── Expertise ──

  $("[data-expertise]").innerHTML = D.expertise
    .map(
      (e) => `
      <article class="exp-card reveal">
        ${icon(e.icon)}
        <h3 class="exp-card__title">${esc(e.title)}</h3>
        ${e.sub ? `<p class="exp-card__sub">${esc(e.sub)}</p>` : ""}
        <div class="exp-card__description">
          <span class="exp-card__tag" aria-hidden="true">&lt;h3&gt;</span>
          <p class="exp-card__body">${esc(e.body)}</p>
          <span class="exp-card__tag" aria-hidden="true">&lt;/h3&gt;</span>
        </div>
      </article>`
    )
    .join("");

  // ── Work ──
  $("[data-work-intro]").textContent = D.workIntro;
  const f = D.featured;
  $("[data-featured]").innerHTML = `
    <div class="featured__stage">
    <div class="phone" aria-hidden="true">
      <div class="phone__body">
        <div class="phone__screen">${cover(f)}</div>
      </div>
    </div>
    <svg class="featured__arrow" viewBox="0 0 140 130" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 124 C 0 70, 40 30, 118 22" />
      <path d="M20 122 C 10 74, 46 38, 112 30" stroke-width="2" opacity=".7" />
      <path d="M96 8 L 124 22 L 100 42 Z" />
    </svg>
    </div>
    <div class="featured__text">
      <p class="featured__label">${esc(f.label)}</p>
      <p class="featured__title">${esc(f.title)}</p>
      ${f.description ? `<p class="featured__desc">${esc(f.description)}</p>` : ""}
      ${f.url ? `<a class="btn" href="${esc(f.url)}" target="_blank" rel="noopener">View Project</a>` : ""}
    </div>`;

  // ── Selected Projects ──
  const P = D.projects || [];
  const projectTabs = ["AI & Software", "Research & Data", "Social Innovation"];
  const linkLabel = (url) => /github\.com/.test(url) ? "View on GitHub" : "View project";
  const works = $("[data-works]");
  works.innerHTML = `
    <h3 class="projects__title" id="selected-projects-title">Selected Projects</h3>
    <div class="projects__folder">
      <div class="projects__stack" aria-hidden="true">
        ${D.categories.map(() => '<span class="projects__layer"></span>').join("")}
      </div>
      <div class="projects__tabs" role="tablist" aria-labelledby="selected-projects-title">
        ${D.categories.map((category, index) => `
          <button class="projects__tab" type="button" role="tab" id="project-tab-${index}"
                  aria-controls="project-sheet-${index}" aria-selected="false" tabindex="${index === 0 ? 0 : -1}">
            ${esc(projectTabs[index] || category)}
          </button>`).join("")}
      </div>
      <div class="projects__pages" id="project-pages" hidden>
        ${D.categories.map((category, index) => `
          <div class="projects__sheet" id="project-sheet-${index}" role="tabpanel"
               aria-labelledby="project-tab-${index}" hidden>
            <span class="projects__paper-tab" aria-hidden="true">${esc(projectTabs[index] || category)}</span>
            <div class="projects__sheet-grid">
            ${P.map((project, projectIndex) => project.category === category ? `
              <button class="project-thumb" type="button" data-project="${projectIndex}" aria-haspopup="dialog">
                <span class="project-thumb__image">${cover(project)}</span>
                <span class="project-thumb__title">${esc(project.title)}</span>
              </button>` : "").join("")}
            </div>
          </div>`).join("")}
      </div>
      <div class="projects__front">
        <div class="projects__how">${howCard}</div>
        <button class="projects__close" type="button" aria-controls="project-pages" hidden>Close folder</button>
      </div>
    </div>
    <dialog class="project-preview" aria-labelledby="project-preview-title">
      <div class="project-preview__bar">
        <nav class="project-preview__files" aria-label="Switch project">
          ${P.map((project, index) => `<button class="project-preview__file" type="button" data-file="${index}" title="${esc(project.title)}">${esc(project.title)}</button>`).join("")}
        </nav>
        <form method="dialog"><button class="project-preview__close" aria-label="Close project preview" autofocus>×</button></form>
      </div>
      <div class="project-preview__content"></div>
    </dialog>`;

  observeProjectLoops(works);

  $(".how__tabs")?.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    document.querySelectorAll(".how__tabs button").forEach((x) => x.setAttribute("aria-selected", x === b));
    document.querySelectorAll(".how__panel").forEach((p) => (p.hidden = p.dataset.step !== b.dataset.step));
  });

  const tabs = [...works.querySelectorAll('.projects__tab')];
  const folder = works.querySelector(".projects__folder");
  const how = works.querySelector(".projects__how");
  const pages = works.querySelector(".projects__pages");
  const closeFolder = works.querySelector(".projects__close");
  const sheets = [...works.querySelectorAll('[role="tabpanel"]')];
  const preview = works.querySelector(".project-preview");
  const previewContent = preview.querySelector(".project-preview__content");

  let openTab = -1;

  const selectTab = (index, focusIndex = index) => {
    if (index === openTab) return;
    const previous = openTab;
    openTab = index;
    const isOpen = index !== -1;
    const skipSlide = previous === -1 && index === 0;
    const returnSheet = previous !== -1 && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    folder.classList.toggle("is-open", isOpen);
    folder.classList.toggle("is-closing", !isOpen && returnSheet);
    how.hidden = isOpen || returnSheet;
    pages.hidden = !isOpen && !returnSheet;
    closeFolder.hidden = !isOpen;
    tabs.forEach((tab, position) => {
      const selected = position === index;
      const sheet = sheets[position];
      const leaving = !selected && (returnSheet && position === previous ||
        sheet.classList.contains("projects__sheet--leaving"));
      sheet.classList.toggle("projects__sheet--leaving", leaving);
      tab.classList.toggle("projects__tab--returning", leaving);
      sheet.inert = !selected;
      if (selected) sheet.removeAttribute("aria-hidden");
      else sheet.setAttribute("aria-hidden", "true");
      tab.setAttribute("aria-selected", selected);
      tab.tabIndex = position === focusIndex ? 0 : -1;
      sheet.classList.toggle("projects__sheet--instant", selected && skipSlide);
      sheet.hidden = !selected && !leaving;
    });
  };

  const finishSheetReturn = (event) => {
    if (event.animationName !== "return-project-sheet") return;
    const sheet = event.target;
    if (!sheet.classList.contains("projects__sheet--leaving")) return;
    sheet.hidden = true;
    sheet.classList.remove("projects__sheet--leaving");
    document.getElementById(sheet.getAttribute("aria-labelledby")).classList.remove("projects__tab--returning");
    if (openTab === -1 && !pages.querySelector(".projects__sheet--leaving")) {
      folder.classList.remove("is-closing");
      pages.hidden = true;
      how.hidden = false;
    }
  };
  pages.addEventListener("animationend", finishSheetReturn);
  pages.addEventListener("animationcancel", finishSheetReturn);

  works.querySelector(".projects__tabs").addEventListener("keydown", (event) => {
    const index = tabs.indexOf(event.target);
    const destinations = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    const next = destinations[event.key];
    tabs[index].tabIndex = -1;
    tabs[next].tabIndex = 0;
    tabs[next].focus();
  });

  works.addEventListener("click", (event) => {
    const tab = event.target.closest(".projects__tab");
    if (tab) {
      selectTab(tabs.indexOf(tab));
    }

    const thumbnail = event.target.closest(".project-thumb");
    if (!thumbnail) return;
    const index = Number(thumbnail.dataset.project);
    const source = thumbnail.getBoundingClientRect();
    showProject(index);
    preview.showModal();
    const centerX = preview.offsetLeft + preview.offsetWidth / 2;
    const centerY = preview.offsetTop + preview.offsetHeight / 2;
    preview.style.setProperty("--paper-from-x", `${source.left + source.width / 2 - centerX}px`);
    preview.style.setProperty("--paper-from-y", `${source.top + source.height / 2 - centerY}px`);
    revealPreviewFile(index);
  });

  const files = preview.querySelector(".project-preview__files");
  const fileButtons = [...files.querySelectorAll(".project-preview__file")];

  const showProject = (index) => {
    const project = P[index];
    const categoryIndex = D.categories.indexOf(project.category);
    preview.dataset.category = categoryIndex;
    const siblings = P.flatMap((item, position) => item.category === project.category ? [position] : []);
    const figure = siblings.indexOf(index);
    const [previous, next] = [-1, 1].map((step) => siblings[(figure + step + siblings.length) % siblings.length]);
    const formatFigure = (number) => String(number).padStart(2, "0");
    previewContent.querySelectorAll(".project-loop").forEach((video) => {
      loopObserver.unobserve(video);
      visibleLoops.delete(video);
      video.pause();
    });
    previewContent.innerHTML = `
      <figure class="project-preview__frame">
        <div class="project-preview__image">${cover(project)}</div>
        ${siblings.length > 1 ? `
          <button class="project-preview__step project-preview__step--prev" type="button" data-frame-file="${previous}" aria-label="Previous project">‹</button>
          <button class="project-preview__step project-preview__step--next" type="button" data-frame-file="${next}" aria-label="Next project">›</button>` : ""}
        <figcaption class="project-preview__figure">FIG. ${formatFigure(figure + 1)} / ${formatFigure(siblings.length)}</figcaption>
      </figure>
      <div class="project-preview__details">
        ${project.status ? `<p class="project-preview__status">${esc(project.status)}</p>` : ""}
        <h4 id="project-preview-title">${esc(project.title)}</h4>
        ${project.context ? `<p class="project-preview__topics">${esc(project.context)}</p>` : ""}
        <p class="project-preview__description">${esc(project.description)}</p>
        ${project.findings ? `<section class="project-findings" aria-labelledby="project-findings-title">
          <h5 id="project-findings-title">Preliminary findings</h5>
          <p>${esc(project.findings.summary)}</p>
          <dl class="project-findings__metrics">
            ${project.findings.metrics.map(({value, label}) => `
              <div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("")}
          </dl>
          <details class="project-findings__indicators">
            <summary>View indicator counts</summary>
            <ul>
              ${project.findings.indicators.map(({label, count}) => `
                <li><span>${esc(label)}</span><strong>${esc(count)}</strong></li>`).join("")}
            </ul>
          </details>
          <p class="project-findings__note">${esc(project.findings.note)}</p>
        </section>` : ""}
        ${project.libraries?.length || project.resources?.length ? `<dl class="project-preview__sources">
          ${project.libraries?.length ? `<div><dt>Libraries & frameworks</dt><dd>${esc(project.libraries.join(" · "))}</dd></div>` : ""}
          ${project.resources?.length ? `<div><dt>Resources</dt><dd>${esc(project.resources.join(" · "))}</dd></div>` : ""}
        </dl>` : ""}
        ${project.award ? `<p class="project-preview__award">${esc(project.award)}</p>` : ""}
        ${project.url ? `<a class="project-preview__link" href="${esc(project.url)}" target="_blank" rel="noopener">${esc(project.linkLabel || linkLabel(project.url))} ↗</a>` : ""}
      </div>`;
    observeProjectLoops(previewContent);
    fileButtons.forEach((button, position) => {
      button.hidden = P[position].category !== project.category;
      if (position === index) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
    previewContent.scrollTop = 0;
  };

  const revealPreviewFile = (index, animate = false) => {
    const active = fileButtons[index];
    const restoreFocus = files.contains(document.activeElement);
    const starts = animate ? fileButtons.map((button) => button.getBoundingClientRect().left) : [];
    fileButtons.forEach((button) => button.getAnimations().forEach((animation) => animation.cancel()));
    files.append(active, ...fileButtons.filter((button) => button !== active));
    if (restoreFocus) active.focus({ preventScroll: true });
    files.scrollLeft = 0;

    if (!animate) return;
    const offsets = fileButtons.map((button, position) => starts[position] - button.getBoundingClientRect().left);
    fileButtons.forEach((button, position) => {
      const offset = Math.max(-files.clientWidth, Math.min(files.clientWidth, offsets[position]));
      button.animate([{ transform: `translateX(${offset}px)` }, { transform: "none" }], {
        duration: 260,
        easing: "ease-out",
      });
    });
    previewContent.getAnimations().forEach((animation) => animation.cancel());
    previewContent.animate([{ opacity: .55, transform: "translateX(8px)" }, { opacity: 1, transform: "none" }], {
      duration: 200,
      easing: "ease-out",
    });
  };

  files.addEventListener("click", (event) => {
    const button = event.target.closest(".project-preview__file");
    if (!button || button.hasAttribute("aria-current")) return;
    const index = Number(button.dataset.file);
    showProject(index);
    revealPreviewFile(index, !matchMedia("(prefers-reduced-motion: reduce)").matches);
  });

  previewContent.addEventListener("click", (event) => {
    const button = event.target.closest(".project-preview__step");
    if (!button) return;
    const direction = button.classList.contains("project-preview__step--prev") ? "prev" : "next";
    const index = Number(button.dataset.frameFile);
    showProject(index);
    revealPreviewFile(index, !reducedMotion.matches);
    previewContent.querySelector(`.project-preview__step--${direction}`).focus({ preventScroll: true });
  });

  closeFolder.addEventListener("click", () => {
    const tab = tabs[openTab];
    selectTab(-1, openTab);
    tab.focus({ preventScroll: true });
  });

  preview.addEventListener("click", (event) => {
    if (event.target !== preview) return;
    const bounds = preview.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      preview.close();
    }
  });

  // ── Print / PDF project cards ──
  $("[data-works-print]").innerHTML = P.map(
    (p) => `
      <article class="wp">
        <div class="wp__img">${projectPoster(p) ? `<img src="${esc(projectPoster(p))}" alt="" />` : ""}</div>
        <div class="wp__body">
          <p class="wp__meta">${esc([p.category, p.context, p.status].filter(Boolean).join(" · "))}</p>
          <h3 class="wp__title">${esc(p.title)}</h3>
          ${p.description ? `<p class="wp__desc">${esc(p.description)}</p>` : ""}
          ${p.award ? `<p class="wp__meta">${esc(p.award)}</p>` : ""}
          ${p.url ? `<p class="wp__url">${esc(p.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</p>` : ""}
        </div>
      </article>`
  ).join("");

  // ── Experience (accordion; native <details name> = only one open at a time) ──
  if (D.experienceTitle) $("[data-experience-title]").textContent = D.experienceTitle;
  const BRIEF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10 3h4a2 2 0 0 1 2 2v1h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4V5a2 2 0 0 1 2-2zm0 3h4V5h-4v1z"/></svg>';
  const TROPHY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3V3zm0 4H6v1a2 2 0 0 0 1 1.7V7zm10 0v2.7A2 2 0 0 0 18 8V7h-1z"/></svg>';
  const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
  const LINK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm4 4v2h4.6L7 15.6 8.4 17 15 10.4V15h2V7H9z"/></svg>';
  $("[data-experience]").innerHTML = (D.experience || [])
    .map(
      (x, i) => `
      <details class="exp reveal" name="experience" ${i === 0 ? "open" : ""}>
        <summary class="exp__head">
          <span class="exp__role">${esc(x.role)}${x.company ? ` @ ${esc(x.company)}` : ""}</span>
          <span class="exp__period">${esc(x.period)}</span>
          <span class="exp__toggle" aria-hidden="true"></span>
        </summary>
        <div class="exp__body">
          <div class="exp__main">
            <div class="exp__meta">
              ${x.location ? `<span>${PIN}${esc(x.location)}</span>` : ""}
              ${x.type ? `<span>${BRIEF}${esc(x.type)}</span>` : ""}
              ${x.website ? `<a href="https://${esc(host(x.website))}" target="_blank" rel="noopener">${LINK}${esc(host(x.website))}</a>` : ""}
            </div>
            ${x.description ? `<p class="exp__desc">${esc(x.description)}</p>` : ""}
            ${x.award ? `<div class="exp__award">${TROPHY}<div><strong>${esc(x.award.title)}</strong>${x.award.text ? `<p>${esc(x.award.text)}</p>` : ""}</div></div>` : ""}
            <ul class="exp__tags">${(x.tags || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          </div>
          <div class="exp__logo${x.logoFit === "contain" ? " exp__logo--contain" : ""}">${x.logo ? `<img src="${esc(x.logo)}" alt="${esc(x.company)} logo" />` : `<span>${esc(x.initials || initials(x.company || x.role))}</span>`}</div>
        </div>
      </details>`
    )
    .join("");

  // ── Contact ──
  // provider logos (24×24). Outline icons use stroke, brand marks use fill.
  const BRAND = {
    github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg>',
    medium: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42S14.2 15.54 14.2 12s1.52-6.42 3.38-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75s-1.19-2.58-1.19-5.75.53-5.75 1.19-5.75S24 8.83 24 12z"/></svg>',
  };
  const C = D.contact || {};
  $("[data-contact]").innerHTML = `
    ${C.status ? `<p class="contact__status"><span class="contact__dot"></span>${esc(C.status)}</p>` : ""}
    <h2 class="contact__heading">${esc(C.heading)}</h2>
    <p class="contact__text">${esc(C.text).replace(/\n/g, "<br />")}</p>
    <div class="contact__reach">
      ${C.email ? `<a class="contact__email" href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : ""}
      <ul class="contact__links">${(C.links || [])
        .filter((l) => l.url)
        .map((l) => {
          const ico = BRAND[l.label.toLowerCase()];
          return `<li><a href="${esc(l.url)}" target="_blank" rel="noopener" aria-label="${esc(l.label)}" title="${esc(l.label)}"${ico ? ' class="is-icon"' : ""}>${ico || esc(l.label)}</a></li>`;
        })
        .join("")}</ul>
    </div>`;

  // ── Recommendations ──
  const T = (D.testimonials || []).slice(0, 3);
  $("[data-testimonials]").classList.add(`testimonials--${T.length}`);
  $("[data-testimonials]").innerHTML = T
    .map(
      (t, i) => `
      <figure class="tcard tcard--${i + 1}">
        <div class="tcard__top">
          <svg class="tcard__quote" viewBox="0 0 64 44" aria-hidden="true"><path fill="currentColor" d="M14 0C6 0 0 6 0 13.5S5.6 27 13 27c1.4 0 2.6-.2 3.6-.6C14.8 34 9.6 39 3 41l1.5 3C18 40.6 28 30 28 15.5 28 6.5 22 0 14 0zm36 0c-8 0-14 6-14 13.5S41.6 27 49 27c1.4 0 2.6-.2 3.6-.6C50.8 34 45.6 39 39 41l1.5 3C54 40.6 64 30 64 15.5 64 6.5 58 0 50 0z"/></svg>
          <div class="tcard__photo">${t.photo ? `<img src="${esc(t.photo)}" alt="${esc(t.name)}" loading="lazy" />` : `<span>${esc(t.initials || initials(t.name))}</span>`}</div>
        </div>
        <blockquote class="tcard__text">${esc(t.quote)}</blockquote>
        <figcaption>
          <strong>- ${esc(t.name)}</strong>
          ${t.title ? `<span>${esc(t.title)}</span>` : ""}
        </figcaption>
      </figure>`
    )
    .join("");

  // ── Scroll effects ──
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add("in"), io.unobserve(en.target))),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    io.observe(el);
  });

  // Printing / saving as PDF: show every section fully (open accordions, reveal everything).
  addEventListener("beforeprint", () => {
    document.querySelectorAll("details.exp").forEach((d) => { d.removeAttribute("name"); d.open = true; });
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  });

  const top = $(".to-top");
  addEventListener("scroll", () => top.classList.toggle("show", scrollY > 600), { passive: true });
})();
