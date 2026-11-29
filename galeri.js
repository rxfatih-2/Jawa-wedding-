document.addEventListener("DOMContentLoaded", () => {
  const bgMusic = document.getElementById("bg-music");
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const navDrawer = document.getElementById("nav-drawer");
  const navBackdrop = document.getElementById("nav-backdrop");
  const closeDrawerBtn = document.getElementById("close-drawer-btn");
  const drawerLinks = document.querySelectorAll(".drawer-link");
  const galleryVideos = document.querySelectorAll(".gallery-video");

  let isMusicPlaying = false;
  let wasPlayingBeforeVideo = false;

  function startBackgroundMusic() {
    if (!bgMusic || isMusicPlaying) return;
    bgMusic.volume = 0.75;
    const promise = bgMusic.play();
    if (promise !== undefined) {
      promise
        .then(() => {
          isMusicPlaying = true;
          removeUnlockListeners();
        })
        .catch(() => {});
    }
  }

  const unlockEvents = ["click", "touchstart", "wheel", "scroll", "keydown"];
  unlockEvents.forEach((evt) => {
    window.addEventListener(evt, startBackgroundMusic, { passive: true });
  });

  function removeUnlockListeners() {
    unlockEvents.forEach((evt) => {
      window.removeEventListener(evt, startBackgroundMusic);
    });
  }

  // Jeda backsound otomatis saat video diputar agar suara tidak bertabrakan
  galleryVideos.forEach((video) => {
    video.addEventListener("play", () => {
      galleryVideos.forEach((other) => {
        if (other !== video && !other.paused) {
          other.pause();
        }
      });
      if (bgMusic && !bgMusic.paused) {
        wasPlayingBeforeVideo = true;
        bgMusic.pause();
        isMusicPlaying = false;
      }
    });

    const resumeMusic = () => {
      if (wasPlayingBeforeVideo && bgMusic) {
        wasPlayingBeforeVideo = false;
        bgMusic.play().then(() => {
          isMusicPlaying = true;
        }).catch(() => {});
      }
    };

    video.addEventListener("pause", resumeMusic);
    video.addEventListener("ended", resumeMusic);
  });

  // Hamburger Menu Mengikuti Scroll
  window.addEventListener(
    "scroll",
    () => {
      if (!hamburgerBtn) return;
      hamburgerBtn.classList.toggle("is-scrolled", window.scrollY > 40);
    },
    { passive: true }
  );

  function openDrawer() {
    navDrawer.classList.add("is-open");
    navDrawer.setAttribute("aria-hidden", "false");
    navBackdrop.hidden = false;
    hamburgerBtn.setAttribute("aria-expanded", "true");
    if (closeDrawerBtn) closeDrawerBtn.focus();
  }

  function closeDrawer() {
    navDrawer.classList.remove("is-open");
    navDrawer.setAttribute("aria-hidden", "true");
    navBackdrop.hidden = true;
    hamburgerBtn.setAttribute("aria-expanded", "false");
    hamburgerBtn.focus();
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", () => {
      const expanded = hamburgerBtn.getAttribute("aria-expanded") === "true";
      expanded ? closeDrawer() : openDrawer();
    });
  }
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeDrawer);
  if (navBackdrop) navBackdrop.addEventListener("click", closeDrawer);
  drawerLinks.forEach((link) => link.addEventListener("click", closeDrawer));

  // Lightbox Foto 1 s.d. Foto 4
  const photos = [
    { src: "Assets/FOTO1.jpg", caption: "Potret I — Busana Adat Keraton" },
    { src: "Assets/FOTO2.jpg", caption: "Potret II — Pendopo & Sogan" },
    { src: "Assets/FOTO3.jpg", caption: "Potret III — Prasetya Tresna" },
    { src: "Assets/FOTO4.jpg", caption: "Potret IV — Pangestu Kulawarga" }
  ];

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCaption = document.getElementById("lb-caption");
  const lbClose = document.getElementById("lb-close");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const triggers = document.querySelectorAll(".photo-trigger");

  let currentIndex = 0;

  function showPhoto(index) {
    currentIndex = (index + photos.length) % photos.length;
    lbImg.src = photos[currentIndex].src;
    lbImg.alt = photos[currentIndex].caption;
    lbCaption.textContent = photos[currentIndex].caption;
    lightbox.hidden = false;
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
  }

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-index")) || 0;
      showPhoto(idx);
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => showPhoto(currentIndex - 1));
  if (lbNext) lbNext.addEventListener("click", () => showPhoto(currentIndex + 1));

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (navDrawer && navDrawer.classList.contains("is-open")) closeDrawer();
      if (lightbox && !lightbox.hidden) closeLightbox();
    }
    if (lightbox && !lightbox.hidden) {
      if (e.key === "ArrowLeft") showPhoto(currentIndex - 1);
      if (e.key === "ArrowRight") showPhoto(currentIndex + 1);
    }
  });
});
