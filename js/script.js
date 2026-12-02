(() => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const marqueeWords = [
    "drayzosensei",
    "gaming",
    "karachi",
    "content creator",
    "live streams",
    "good vibes",
    "gaming community",
    "youtube",
    "discord.gg/AuHjm4zj4H",
    "creator journey",
  ];
  const marqueeItems = marqueeWords
    .map((word) => `<span>${word}</span><span class="hearty">♡</span>`)
    .join("");
  document.getElementById("mq").innerHTML = marqueeItems + marqueeItems;
  
  // Ensure marquee has content to scroll
  const marqueeTrack = document.getElementById("mq");
  if (marqueeTrack) {
    // Pre-calculate content to prevent layout shifts
    marqueeTrack.style.minWidth = `${marqueeTrack.scrollWidth}px`;
  }
  
  document.querySelectorAll(".currentYear").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const menuToggle = document.getElementById("menuToggle");
  const siteLinks = document.getElementById("site-links");
  const menuToggleMedia = window.matchMedia("(max-width: 820px)");
  const closeMenu = (restoreFocus = false) => {
    const wasOpen = menuToggle.getAttribute("aria-expanded") === "true";
    siteLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    if (restoreFocus && wasOpen && menuToggleMedia.matches) menuToggle.focus();
    return wasOpen;
  };
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    siteLinks.classList.toggle("open", !isOpen);
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
  });
  siteLinks.addEventListener("click", (event) => {
    if (event.target.closest("a") && closeMenu()) {
      window.setTimeout(() => {
        if (menuToggleMedia.matches) menuToggle.focus();
      }, 0);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu(true);
  });

  const revealElements = document.querySelectorAll(".rv");
  const revealElementsList = [...revealElements];
  revealElementsList.forEach((element) => {
    const siblings = [...element.parentElement.children].filter((child) =>
      child.classList.contains("rv"),
    );
    const index = siblings.indexOf(element);
    element.style.transitionDelay = `${(Math.max(0, index) % 6) * 80}ms`;
  });
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1 },
  );
  revealElementsList.forEach((element) => {
    revealObserver.observe(element);
  });

  const topButton = document.getElementById("backToTop");
  let scrollFrame = 0;
  let topButtonVisible = false;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        const shouldShow = window.scrollY > 600;
        if (shouldShow !== topButtonVisible) {
          topButton.classList.toggle("on", shouldShow);
          topButtonVisible = shouldShow;
        }
        scrollFrame = 0;
      });
    },
    { passive: true },
  );
  topButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  });

  const lightbox = document.getElementById("lb");
  const lightboxImage = lightbox.querySelector("img");
  const lightboxCloseButton = lightbox.querySelector(".lightbox-close");
  const proofGrid = document.getElementById("proofGrid");
  let lastFocusedElement = null;
  let lightboxFocusFrame = 0;
  const closeLightbox = () => {
    if (!lightbox.classList.contains("on")) return;
    cancelAnimationFrame(lightboxFocusFrame);
    lightbox.classList.remove("on");
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.setAttribute("aria-modal", "false");
    lightboxImage.removeAttribute("src");
    const elementToFocus = lastFocusedElement;
    lastFocusedElement = null;
    if (elementToFocus?.isConnected) {
      lightboxFocusFrame = requestAnimationFrame(() => {
        elementToFocus.focus({ preventScroll: true });
        lightboxFocusFrame = 0;
      });
    }
  };
  const openLightbox = (figure, trigger) => {
    const image = figure.querySelector("img");
    if (!image) return;
    cancelAnimationFrame(lightboxFocusFrame);
    lastFocusedElement = trigger;
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add("on");
    lightbox.setAttribute("aria-hidden", "false");
    lightbox.setAttribute("aria-modal", "true");
    lightboxFocusFrame = requestAnimationFrame(() => {
      lightboxCloseButton.focus({ preventScroll: true });
      lightboxFocusFrame = 0;
    });
  };
  proofGrid.addEventListener("click", (event) => {
    const trigger = event.target.closest(".proof-open");
    if (!trigger || !proofGrid.contains(trigger)) return;
    const figure = trigger.closest("figure.rv");
    if (figure) {
      openLightbox(figure, trigger);
    }
  });
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target.closest(".lightbox-close")) {
      closeLightbox();
    }
  });
  lightbox.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    event.preventDefault();
    lightboxCloseButton.focus({ preventScroll: true });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });

  if (reduceMotion) return;

  const canvas = document.getElementById("bg");
  const context = canvas.getContext("2d");
  if (!context)
    throw new Error(
      "The decorative background canvas could not be initialized.",
    );

  const glyphs = ["♡", "✦", "✧", "⋆", "♥", "✿", "🎀", "🍒", "🌹"];
  const colors = [
    "#70012b",
    "#5d0124",
    "#a3134a",
    "#ff7aa8",
    "#ffb3cc",
    "#ffe4ec",
  ];
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  let canvasWidth = 0;
  let canvasHeight = 0;
  let particles = [];

  const makeParticle = (randomizeHeight) => ({
    x: Math.random() * canvasWidth,
    y: randomizeHeight
      ? Math.random() * canvasHeight
      : canvasHeight + 40 * pixelRatio,
    size: (10 + 18 * Math.random()) * pixelRatio,
    speed: (0.25 + 0.55 * Math.random()) * pixelRatio,
    sway: Math.random() * Math.PI * 2,
    swaySpeed: 0.4 + 1.2 * Math.random(),
    rotation: 6 * Math.random(),
    rotationSpeed: (Math.random() - 0.5) * 0.02,
    glyph: glyphs[(Math.random() * glyphs.length) | 0],
    color: colors[(Math.random() * colors.length) | 0],
    opacity: 0.35 + 0.45 * Math.random(),
    twinkle: 6 * Math.random(),
  });

  const resizeCanvas = () => {
    canvasWidth = canvas.width = window.innerWidth * pixelRatio;
    canvasHeight = canvas.height = window.innerHeight * pixelRatio;
    particles = Array.from(
      { length: Math.round(Math.min(36, window.innerWidth / 32)) },
      () => makeParticle(true),
    );
  };

  resizeCanvas();
  let resizeFrame = 0;
  const onResize = () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(resizeCanvas);
  };
  window.addEventListener("resize", onResize, { passive: true });
  let animationFrame = 0;
  const drawParticles = (time) => {
    context.clearRect(0, 0, canvasWidth, canvasHeight);
    particles.forEach((particle) => {
      particle.y -= particle.speed;
      particle.sway += 0.012;
      particle.rotation += particle.rotationSpeed;
      particle.x +=
        Math.sin(particle.sway) * particle.swaySpeed * 0.5 * pixelRatio;
      if (particle.y < -40 * pixelRatio) {
        Object.assign(particle, makeParticle(false));
      }

      const angle = 0.5 * Math.sin(particle.rotation);
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      context.setTransform(cos, sin, -sin, cos, particle.x, particle.y);
      context.globalAlpha =
        particle.opacity *
        (0.7 + 0.3 * Math.sin(time / 500 + particle.twinkle));
      context.fillStyle = particle.color;
      context.font = `${particle.size}px Fredoka, sans-serif`;
      context.fillText(particle.glyph, 0, 0);
    });
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.globalAlpha = 1;
    animationFrame = requestAnimationFrame(drawParticles);
  };
  const startParticleAnimation = () => {
    if (!reduceMotion && !document.hidden && !animationFrame)
      animationFrame = requestAnimationFrame(drawParticles);
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      return;
    }
    startParticleAnimation();
  });
  startParticleAnimation();

  for (let index = 0; index < 3; index += 1) {
    const cloud = document.createElement("div");
    cloud.className = "cloud";
    cloud.setAttribute("aria-hidden", "true");
    cloud.innerHTML = `<svg width="${120 + 40 * index}" viewBox="0 0 120 60"><path d="M25 50a18 18 0 0 1 2-36 24 24 0 0 1 44-4 20 20 0 0 1 30 18 14 14 0 0 1-4 22z" fill="#4b011d" opacity=".55"/></svg>`;
    cloud.style.top = `${12 + 28 * index}%`;
    cloud.style.animationDuration = `${60 + 25 * index}s`;
    cloud.style.animationDelay = `${-22 * index}s`;
    document.body.append(cloud);
  }

  let lastSparkAt = 0;
  let sparkFrame = 0;
  const onPointerMove = (event) => {
    const now = performance.now();
    if (now - lastSparkAt < 45 || event.pointerType !== "mouse" || sparkFrame) return;
    lastSparkAt = now;
    sparkFrame = requestAnimationFrame(() => {
      const spark = document.createElement("span");
      spark.className = "spark";
      spark.setAttribute("aria-hidden", "true");
      spark.textContent = ["✦", "♡", "✧", "⋆"][(Math.random() * 4) | 0];
      spark.style.color = colors[(Math.random() * colors.length) | 0];
      spark.style.left = `${event.clientX}px`;
      spark.style.top = `${event.clientY}px`;
      spark.style.setProperty("--dx", `${Math.random() * 30 - 15}px`);
      spark.style.setProperty("--dy", `${10 + Math.random() * 25}px`);
      document.body.append(spark);
      window.setTimeout(() => spark.remove(), 900);
      sparkFrame = 0;
    });
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  window.addEventListener("click", (event) => {
    const fragment = document.createDocumentFragment();
    const bursts = [];
    for (let index = 0; index < 8; index += 1) {
      const burst = document.createElement("span");
      const angle = (index / 8) * Math.PI * 2;
      const distance = 40 + Math.random() * 30;
      burst.className = "burst";
      burst.setAttribute("aria-hidden", "true");
      burst.textContent = ["💖", "💜", "✨", "🎀"][index % 4];
      burst.style.left = `${event.clientX - 9}px`;
      burst.style.top = `${event.clientY - 9}px`;
      burst.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      burst.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
      fragment.appendChild(burst);
      bursts.push(burst);
    }
    document.body.appendChild(fragment);
    window.setTimeout(() => {
      bursts.forEach((burst) => burst.remove());
    }, 800);
  });
})();
