/* MAIN APPLICATION — connects configuration, scenes, animations and accessibility. */
(() => {
  "use strict";

  const config = window.GREETING_CONFIG;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const countdownScreen = document.querySelector("#countdown-screen");
  const experience = document.querySelector("#experience");
  const envelopeStage = document.querySelector("#envelope-stage");
  const openEnvelope = document.querySelector("#open-envelope");
  const letter = document.querySelector("#letter-paper");
  let envelopeTimer = null;
  let unlockStarted = false;
  let revealObserver = null;

  // Interface labels only; personal text belongs in config.js.
  const translations = {
    en: {
      midnight: "Until midnight", countdown: "New Year Countdown",
      days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds",
      countdownNote: "Something special is waiting for you.",
      firstNight: "The first night of", happyNewYear: "Happy New Year",
      openLetter: "Open the letter ↓", justForYou: "Just for you",
      tapSeal: "Tap to open", keepClose: "Moments to keep close",
      memories: "Memories", onFilm: "A memory in motion", playVideo: "Play video",
      newBeginning: "A new beginning", experienceAgain: "Read again"
    },
    ckb: {
      midnight: "تا نیوەشەو", countdown: "ژماردنەوە بۆ ساڵی نوێ",
      days: "ڕۆژ", hours: "کاتژمێر", minutes: "خولەک", seconds: "چرکە",
      countdownNote: "شتێکی تایبەت چاوەڕێت دەکات.",
      firstNight: "یەکەم شەوی", happyNewYear: "ساڵی نوێت پیرۆز بێت",
      openLetter: "نامەکە بکەرەوە ↓", justForYou: "تەنها بۆ تۆ",
      tapSeal: "بۆ کردنەوە دەستی لێ بدە", keepClose: "ئەو ساتانەی دەیانپارێزین",
      memories: "یادەوەرییەکان", onFilm: "یادەوەرییەک بە جووڵە",
      playVideo: "ڤیدیۆکە ببینە", newBeginning: "دەستپێکێکی نوێ",
      experienceAgain: "دووبارە بیخوێنەرەوە"
    }
  };

  function applyContent() {
    const language = config.language === "ckb" ? "ckb" : "en";
    const labels = translations[language];
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ckb" ? "rtl" : "ltr";
    document.title = `${labels.happyNewYear} · ${config.year}`;

    document.querySelectorAll("[data-year]").forEach(element => {
      element.textContent = config.year;
    });
    document.querySelectorAll("[data-i18n]").forEach(element => {
      element.textContent = labels[element.dataset.i18n] || element.textContent;
    });

    document.querySelector('[data-content="letter-heading"]').textContent = config.letter.heading;
    document.querySelector('[data-content="video-title"]').textContent = config.video.title;
    createParagraphs("#letter-text", config.letter.paragraphs);
    createParagraphs("#closing-text", config.closing.paragraphs);

    const signature = document.querySelector("#letter-signature");
    signature.textContent = config.letter.signature || "";
    signature.hidden = !config.letter.signature;

    const unlockDate = new Date(config.unlockAt);
    if (Number.isFinite(unlockDate.getTime())) {
      const formattedDate = new Intl.DateTimeFormat(language === "ckb" ? "ckb" : "en-GB", {
        dateStyle: "long", timeStyle: "short", timeZone: "Asia/Baghdad", hour12: false
      }).format(unlockDate);
      document.querySelector("#unlock-date").textContent =
        formattedDate + (language === "ckb" ? " · کاتی هەولێر" : " · Erbil time");
    }
    openEnvelope.setAttribute("aria-label", labels.tapSeal);
    document.querySelector("#play-video").setAttribute("aria-label", labels.playVideo);
    if (language === "ckb") {
      document.querySelector("#timer").setAttribute("aria-label", "کاتی ماوە");
      document.querySelector("#lightbox").setAttribute("aria-label", "بینینی وێنە");
      document.querySelector("#lightbox-close").setAttribute("aria-label", "داخستن");
      document.querySelector("#lightbox-prev").setAttribute("aria-label", "وێنەی پێشوو");
      document.querySelector("#lightbox-next").setAttribute("aria-label", "وێنەی دواتر");
    }
  }

  function createParagraphs(selector, paragraphs) {
    const container = document.querySelector(selector);
    paragraphs.forEach(content => {
      const paragraph = document.createElement("p");
      paragraph.dir = "auto";
      paragraph.textContent = content;
      container.append(paragraph);
    });
  }

  // Small CSS-driven particle count keeps the experience lightweight.
  function createParticles() {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 29; i++) {
      const particle = document.createElement("i");
      particle.style.setProperty("--x", `${Math.random() * 100}%`);
      particle.style.setProperty("--size", `${1 + Math.random() * 2.6}px`);
      particle.style.setProperty("--duration", `${11 + Math.random() * 17}s`);
      particle.style.setProperty("--delay", `-${Math.random() * 24}s`);
      particle.style.setProperty("--drift", `${Math.random() * 50 - 25}px`);
      fragment.append(particle);
    }
    document.querySelector("#particles").append(fragment);
  }

  function initReveals() {
    const elements = experience.querySelectorAll(".reveal");
    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("visible"));
      return;
    }

    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach(element => revealObserver.observe(element));
  }

  function confetti() {
    if (prefersReducedMotion.matches) return;
    const layer = document.querySelector("#celebration");
    for (let i = 0; i < 38; i++) {
      const bit = document.createElement("i");
      bit.style.setProperty("--x", `${Math.random() * 100}%`);
      bit.style.setProperty("--delay", `${Math.random() * 1.5}s`);
      bit.style.setProperty("--spin", `${220 + Math.random() * 550}deg`);
      bit.style.setProperty("--color", ["#c6a06c", "#f5e9d5", "#8b3547"][i % 3]);
      layer.append(bit);
    }
    window.setTimeout(() => layer.replaceChildren(), 6000);
  }

  function showExperience(animated) {
    if (unlockStarted) return;
    unlockStarted = true;
    const reveal = () => {
      countdownScreen.hidden = true;
      experience.hidden = false;
      document.body.classList.remove("is-locked");
      document.body.classList.add("is-unlocked");
      window.scrollTo({ top: 0, behavior: "instant" });
      initReveals();
      confetti();
    };

    if (animated && !prefersReducedMotion.matches) {
      countdownScreen.classList.add("unlocking");
      window.setTimeout(reveal, 700);
    } else reveal();
  }

  // Envelope animation; the letter becomes a normally scrollable document afterward.
  function unfoldLetter() {
    if (openEnvelope.disabled) return;
    openEnvelope.disabled = true;
    openEnvelope.setAttribute("aria-expanded", "true");
    envelopeStage.classList.add("opening");
    const finish = () => {
      envelopeStage.hidden = true;
      letter.hidden = false;
      letter.classList.add("unfolded");
      letter.focus({ preventScroll: true });
      letter.scrollIntoView({ behavior: prefersReducedMotion.matches ? "instant" : "smooth", block: "start" });
    };
    envelopeTimer = window.setTimeout(finish, prefersReducedMotion.matches ? 0 : 1550);
  }

  function resetExperience() {
    window.clearTimeout(envelopeTimer);
    letter.hidden = true;
    letter.classList.remove("unfolded");
    envelopeStage.hidden = false;
    envelopeStage.classList.remove("opening");
    openEnvelope.disabled = false;
    openEnvelope.setAttribute("aria-expanded", "false");
    window.MemoryVideo.reset();
    document.querySelector("#welcome").scrollIntoView({
      behavior: prefersReducedMotion.matches ? "instant" : "smooth"
    });
  }

  applyContent();
  createParticles();
  window.Gallery.init(config.memories);
  window.MemoryVideo.init(config.video);
  openEnvelope.addEventListener("click", unfoldLetter);
  document.querySelector("#replay").addEventListener("click", resetExperience);
  window.Countdown.start(config, showExperience);
})();

const music = document.getElementById("background-music");

music.volume = 0.25;

document.getElementById("open-envelope")
    .addEventListener("click", () => {
        music.play().catch(console.error);
    });