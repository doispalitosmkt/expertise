(() => {
  const body = document.body;
  const progress = document.getElementById("progress");
  const intro = document.querySelector(".home-intro");
  const motionToggle = document.querySelector("[data-motion-toggle]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = new AbortController();
  const counters = new Map();
  let frameRequest = 0;
  let introTimer = 0;
  let pausedByUser = false;
  const endIntro = () => {
    clearTimeout(introTimer);
    body.classList.remove("intro-active");
  };

  const finishCounters = () => {
    counters.forEach((counter, element) => { element.textContent = counter.finalText; });
    counters.clear();
  };

  const update = (timestamp) => {
    frameRequest = 0;
    if (progress) {
      const maximum = document.documentElement.scrollHeight - window.innerHeight;
      const value = maximum > 0 ? window.scrollY / maximum : 0;
      progress.style.width = `${Math.min(1, Math.max(0, value)) * 100}%`;
    }
    counters.forEach((counter, element) => {
      const elapsed = Math.min(1, (timestamp - counter.start) / 950);
      if (elapsed >= 1) {
        element.textContent = counter.finalText;
        counters.delete(element);
      } else {
        const eased = 1 - (1 - elapsed) ** 3;
        element.textContent = `${Math.max(1, Math.round(counter.target * eased))}${counter.suffix}`;
      }
    });
    if (counters.size) frameRequest = window.requestAnimationFrame(update);
  };

  const requestUpdate = () => {
    if (!frameRequest) frameRequest = window.requestAnimationFrame(update);
  };

  const projectFilters = document.querySelector(".project-filters");
  const moreProjects = document.querySelector(".projects-more");
  const projectGrid = document.getElementById("cases-em-destaque");
  if (projectFilters && moreProjects && projectGrid) {
    const buttons = [...projectFilters.querySelectorAll("[data-project-filter]")];
    const cards = [...projectGrid.querySelectorAll("[data-categories]")];
    const count = document.querySelector("[data-project-count]");
    let category = "todos";

    const showCategory = (value) => {
      category = value;
      let matched = 0;
      cards.forEach((card) => {
        card.hidden = value !== "todos" && !card.dataset.categories.split(" ").includes(value);
        if (!card.hidden) matched++;
      });
      buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.projectFilter === value)));
      if (count) {
        const visible = moreProjects.open ? matched : Math.min(4, matched);
        count.textContent = visible === 1 ? "1 case exibido" : visible + " cases exibidos";
      }
    };

    projectFilters.hidden = false;
    const categories = new Set(cards.flatMap((card) => card.dataset.categories.split(" ")));
    buttons.forEach((button) => {
      button.hidden = button.dataset.projectFilter !== "todos" && !categories.has(button.dataset.projectFilter);
    });
    showCategory("todos");
    buttons.forEach((button) => button.addEventListener("click", () => {
      moreProjects.open = true;
      showCategory(button.dataset.projectFilter);
    }));
    moreProjects.addEventListener("toggle", () => showCategory(moreProjects.open ? category : "todos"));
    const revealLinkedProject = () => {
      const heading = document.getElementById(location.hash.slice(1));
      if (!heading || !projectGrid.contains(heading) || !heading.closest(".case-card")) return;
      moreProjects.open = true;
      showCategory("todos");
      heading.scrollIntoView({ block: "nearest" });
    };
    window.addEventListener("hashchange", revealLinkedProject);
    revealLinkedProject();
  }



  const syncMotion = () => {
    const paused = pausedByUser || reducedMotion.matches;
    body.classList.toggle("motion-paused", paused);
    body.classList.toggle("home-motion-ready", "IntersectionObserver" in window && !reducedMotion.matches);
    if (motionToggle) {
      motionToggle.hidden = false;
      motionToggle.textContent = paused ? "Retomar movimento" : "Pausar movimento";
      motionToggle.setAttribute("aria-pressed", String(paused));
      motionToggle.disabled = reducedMotion.matches;
      if (reducedMotion.matches) motionToggle.title = "Movimento reduzido nas preferências do sistema.";
      else motionToggle.removeAttribute("title");
    }
    if (paused) {
      endIntro();
      finishCounters();
    }
    document.dispatchEvent(new CustomEvent("expertise:motionchange", { detail: { paused } }));
  };

  let counterObserver;
  if ("IntersectionObserver" in window) {
    counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(({ target: element, isIntersecting }) => {
        if (!isIntersecting) return;
        counterObserver.unobserve(element);
        const target = Number(element.dataset.count);
        if (reducedMotion.matches || pausedByUser || !Number.isFinite(target) || target <= 0) return;
        const finalText = element.textContent.trim();
        element.setAttribute("aria-label", finalText);
        counters.set(element, {
          target,
          finalText,
          suffix: element.dataset.suffix || "",
          start: performance.now(),
        });
        requestUpdate();
      });
    }, { threshold: 0.3 });
    document.querySelectorAll("[data-count]").forEach((element) => counterObserver.observe(element));
  }

  const listen = (target, event, callback, options = {}) => {
    target.addEventListener(event, callback, { ...options, signal: listeners.signal });
  };
  listen(window, "scroll", requestUpdate, { passive: true });
  listen(window, "resize", requestUpdate);
  listen(window, "load", requestUpdate);
  listen(reducedMotion, "change", syncMotion);
  if (motionToggle) listen(motionToggle, "click", () => {
    pausedByUser = !pausedByUser;
    syncMotion();
  });
  listen(document, "visibilitychange", () => {
    if (document.hidden) {
      endIntro();
      finishCounters();
    }
    requestUpdate();
  });
  listen(window, "pagehide", (event) => {
    endIntro();
    finishCounters();
    window.cancelAnimationFrame(frameRequest);
    frameRequest = 0;
    if (!event.persisted) {
      listeners.abort();
      counterObserver?.disconnect();
    }
  });
  listen(window, "pageshow", () => {
    requestUpdate();
  });

  if (intro && !reducedMotion.matches && !location.hash && window.scrollY < 1 && !document.hidden) {
    try {
      const sessionKey = "expertise-home-intro-seen";
      if (!sessionStorage.getItem(sessionKey)) {
        sessionStorage.setItem(sessionKey, "1");
        body.classList.add("intro-active");
        introTimer = window.setTimeout(endIntro, 1100);
      }
    } catch {
      // The page remains immediately available when session storage is restricted.
    }
  }
  syncMotion();
  requestUpdate();
})();
