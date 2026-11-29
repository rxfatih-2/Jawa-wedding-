document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "6288226621362";
  const WEDDING_DATE = new Date("2026-12-20T08:00:00+07:00").getTime();

  const body = document.body;
  const gateOverlay = document.getElementById("gate-overlay");
  const gateVideo = document.getElementById("gate-video");
  const openGateBtn = document.getElementById("open-gate-btn");
  const bgMusic = document.getElementById("bg-music");

  const hamburgerBtn = document.getElementById("hamburger-btn");
  const navDrawer = document.getElementById("nav-drawer");
  const navBackdrop = document.getElementById("nav-backdrop");
  const closeDrawerBtn = document.getElementById("close-drawer-btn");
  const drawerLinks = document.querySelectorAll(".drawer-link");

  let isMusicPlaying = false;
  let isGateOpened = false;
  let touchStartY = 0;

  function startBackgroundMusic() {
    if (!bgMusic || isMusicPlaying) return;

    bgMusic.volume = 0.25;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          isMusicPlaying = true;
          let vol = 0.25;
          const fadeTimer = setInterval(() => {
            if (vol < 0.85) {
              vol = Math.min(0.85, vol + 0.1);
              bgMusic.volume = vol;
            } else {
              clearInterval(fadeTimer);
            }
          }, 180);
          removeAudioUnlockListeners();
        })
        .catch(() => {
          isMusicPlaying = false;
        });
    }
  }

  function handleUserAudioGesture() {
    startBackgroundMusic();
  }

  const audioEvents = ["click", "touchstart", "touchmove", "wheel", "scroll", "keydown"];
  audioEvents.forEach((evt) => {
    window.addEventListener(evt, handleUserAudioGesture, { passive: true });
  });

  function removeAudioUnlockListeners() {
    audioEvents.forEach((evt) => {
      window.removeEventListener(evt, handleUserAudioGesture);
    });
  }

  function openInvitationGate() {
    startBackgroundMusic();
    if (!gateOverlay || isGateOpened) return;

    isGateOpened = true;
    gateOverlay.classList.add("is-opened");
    gateOverlay.setAttribute("aria-hidden", "true");
    body.classList.remove("gate-locked");

    setTimeout(() => {
      if (gateVideo && !gateVideo.paused) {
        gateVideo.pause();
      }
      gateOverlay.style.display = "none";
    }, 900);
  }

  if (openGateBtn) {
    openGateBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openInvitationGate();
    });
  }

  if (gateOverlay) {
    gateOverlay.addEventListener("click", () => {
      openInvitationGate();
    });

    gateOverlay.addEventListener(
      "wheel",
      (e) => {
        if (e.deltaY > 5) {
          openInvitationGate();
        }
      },
      { passive: true }
    );

    gateOverlay.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches && e.touches.length > 0) {
          touchStartY = e.touches[0].clientY;
        }
        startBackgroundMusic();
      },
      { passive: true }
    );

    gateOverlay.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches && e.touches.length > 0) {
          const deltaY = touchStartY - e.touches[0].clientY;
          if (Math.abs(deltaY) > 22) {
            openInvitationGate();
          }
        }
      },
      { passive: true }
    );
  }

  // Hamburger Menu Mengikuti Scroll
  window.addEventListener(
    "scroll",
    () => {
      if (!hamburgerBtn) return;
      if (window.scrollY > 50) {
        hamburgerBtn.classList.add("is-scrolled");
      } else {
        hamburgerBtn.classList.remove("is-scrolled");
      }
    },
    { passive: true }
  );

  function openDrawer() {
    if (!navDrawer || !navBackdrop || !hamburgerBtn) return;
    navDrawer.classList.add("is-open");
    navDrawer.setAttribute("aria-hidden", "false");
    navBackdrop.hidden = false;
    hamburgerBtn.setAttribute("aria-expanded", "true");
    if (closeDrawerBtn) closeDrawerBtn.focus();
  }

  function closeDrawer() {
    if (!navDrawer || !navBackdrop || !hamburgerBtn) return;
    navDrawer.classList.remove("is-open");
    navDrawer.setAttribute("aria-hidden", "true");
    navBackdrop.hidden = true;
    hamburgerBtn.setAttribute("aria-expanded", "false");
    hamburgerBtn.focus();
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", () => {
      const expanded = hamburgerBtn.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (closeDrawerBtn) {
    closeDrawerBtn.addEventListener("click", closeDrawer);
  }

  if (navBackdrop) {
    navBackdrop.addEventListener("click", closeDrawer);
  }

  drawerLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeDrawer();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navDrawer && navDrawer.classList.contains("is-open")) {
      closeDrawer();
    }
    if (!isGateOpened && (e.key === "Enter" || e.key === "ArrowDown")) {
      openInvitationGate();
    }
  });

  // Hitung Mundur
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minutesEl = document.getElementById("cd-minutes");
  const secondsEl = document.getElementById("cd-seconds");

  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, WEDDING_DATE - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Reveal Saat Discroll
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Buku Tamu & WhatsApp RSVP
  const rsvpForm = document.getElementById("rsvp-form");
  const wishesList = document.getElementById("wishes-list");
  const wishBadge = document.getElementById("wish-count-badge");
  const formFeedback = document.getElementById("form-feedback");
  const waRsvpBtn = document.getElementById("wa-rsvp-btn");
  const STORAGE_KEY = "jawa_wedding_wishes_v1";

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function renderWishCard(item) {
    if (!wishesList) return;
    const card = document.createElement("article");
    card.className = "wish-card";
    card.innerHTML = `
      <div class="wish-top">
        <strong>${escapeHTML(item.name)}</strong>
        <span class="wish-tag">${escapeHTML(item.status)} (${escapeHTML(item.count)})</span>
      </div>
      <p>${escapeHTML(item.wish)}</p>
    `;
    wishesList.prepend(card);
  }

  function updateWishCount() {
    if (!wishesList || !wishBadge) return;
    const total = wishesList.querySelectorAll(".wish-card").length;
    wishBadge.textContent = `${total} Ucapan`;
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    saved.forEach((item) => renderWishCard(item));
    updateWishCount();
  } catch (_) {
    updateWishCount();
  }

  if (rsvpForm) {
    rsvpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("guest-name");
      const statusInput = document.getElementById("guest-status");
      const countInput = document.getElementById("guest-count");
      const wishInput = document.getElementById("guest-wish");

      const name = nameInput.value.trim();
      const status = statusInput.value;
      const count = countInput.value;
      const wish = wishInput.value.trim();

      if (!name || !wish) {
        if (formFeedback) {
          formFeedback.textContent = "Mohon lengkapi nama tamu dan doa restu terlebih dahulu.";
        }
        (!name ? nameInput : wishInput).focus();
        return;
      }

      const newEntry = { name, status, count, wish };
      renderWishCard(newEntry);
      updateWishCount();

      try {
        const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        existing.push(newEntry);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
      } catch (_) {}

      rsvpForm.reset();
      if (formFeedback) {
        formFeedback.textContent = "Matur nuwun, doa restu panjenengan sampun kacathet.";
      }
    });
  }

  if (waRsvpBtn) {
    waRsvpBtn.addEventListener("click", () => {
      const name = document.getElementById("guest-name").value.trim() || "Tamu Undangan";
      const status = document.getElementById("guest-status").value;
      const count = document.getElementById("guest-count").value;
      const wish =
        document.getElementById("guest-wish").value.trim() ||
        "Ndherek mangayubagya pawiwahan Arya & Sekar.";

      const message =
        `Sugeng Rawuh, kula *${name}* badhe konfirmasi pawiwahan Arya & Sekar.%0A` +
        `Keterangan: *${status}* (${count})%0A` +
        `Doa Restu: "${wish}"`;

      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener,noreferrer");
    });
  }

  // Salin Nomor Rekening
  const copyButtons = document.querySelectorAll(".btn-copy");
  const copyStatus = document.getElementById("copy-status");

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const textToCopy = targetEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(textToCopy);
        if (copyStatus) {
          copyStatus.textContent = `Nomor rekening ${textToCopy} berhasil disalin.`;
        }
      } catch (_) {
        if (copyStatus) {
          copyStatus.textContent = `Silakan salin manual nomor rekening: ${textToCopy}`;
        }
      }
    });
  });
});
