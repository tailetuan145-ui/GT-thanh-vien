(function () {
  "use strict";

  const DATA = window.SAO_VANG_DATA;
  if (!DATA) return;

  /* --------------------------------------------------------------------------
     1. TRANG CHÀO MỪNG — HIỆU ỨNG MỞ PHONG BÌ / HỒ SƠ LƯU TRỮ
     -------------------------------------------------------------------------- */
  const introOverlay = document.getElementById("introOverlay");
  const archiveEnvelope = document.getElementById("archiveEnvelope");
  const starBurstLayer = document.getElementById("starBurstLayer");
  const enterSiteBtn = document.getElementById("enterSiteBtn");
  const siteMain = document.getElementById("siteMain");
  let introOpened = false;

  function spawnStarBurst() {
    if (!starBurstLayer) return;
    const symbols = ["★", "✦", "✧", "★", "✦"];
    const count = 16;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const dist = 95 + Math.random() * 115;
      const el = document.createElement("span");
      el.className = "burst-star";
      el.textContent = symbols[i % symbols.length];
      el.style.fontSize = `${10 + Math.random() * 12}px`;
      el.style.setProperty("--bx", `${Math.round(Math.cos(angle) * dist)}px`);
      el.style.setProperty("--by", `${Math.round(Math.sin(angle) * dist - 20)}px`);
      el.style.setProperty("--br", `${Math.round((Math.random() - 0.5) * 320)}deg`);
      el.style.animationDelay = `${Math.round(Math.random() * 90)}ms`;
      starBurstLayer.appendChild(el);
    }
  }

  function openExhibition() {
    if (introOpened) return;
    introOpened = true;
    enterSiteBtn.disabled = true;

    // 1. Phá dấu sáp + vòng sóng vàng + mở nắp + bung tia sao vàng
    archiveEnvelope.classList.add("open");
    spawnStarBurst();

    // 2. Sau khi rút nhẹ hồ sơ, cả phong bì nhún nhẹ rồi bay vút lên
    setTimeout(() => {
      archiveEnvelope.classList.add("fly-away");
    }, 680);

    // 3. Làm mờ nền chào mừng & lộ Hero chính mượt mà (~1.45s tổng)
    setTimeout(() => {
      introOverlay.classList.add("dismiss");
      siteMain.classList.add("ready");
      document.body.classList.remove("locked");
      window.scrollTo({ top: 0, behavior: "auto" });
      observeReveals();
    }, 980);

    setTimeout(() => {
      if (introOverlay && introOverlay.parentNode) {
        introOverlay.parentNode.removeChild(introOverlay);
      }
    }, 1900);
  }

  enterSiteBtn.addEventListener("click", openExhibition);
  archiveEnvelope.addEventListener("click", openExhibition);
  archiveEnvelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openExhibition();
    }
  });

  /* --------------------------------------------------------------------------
     2. HEADER CỐ ĐỊNH, MENU DI ĐỘNG, SCROLL SPY & BACK TO TOP
     -------------------------------------------------------------------------- */
  const siteHeader = document.getElementById("siteHeader");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    siteHeader.classList.toggle("scrolled", y > 40);
    backToTopBtn.classList.toggle("show", y > 520);

    const offset = y + 140;
    let activeId = "";
    sections.forEach((sec) => {
      if (sec.offsetTop <= offset) {
        activeId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href").slice(1);
      link.classList.toggle("active", targetId === activeId);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function toggleMobileMenu(forceClose) {
    const shouldOpen = forceClose ? false : !mobileDrawer.classList.contains("open");
    mobileDrawer.classList.toggle("open", shouldOpen);
    mobileMenuBtn.setAttribute("aria-expanded", String(shouldOpen));
    mobileMenuBtn.textContent = shouldOpen ? "×" : "☰";
  }

  mobileMenuBtn.addEventListener("click", () => toggleMobileMenu());
  mobileDrawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => toggleMobileMenu(true));
  });

  /* --------------------------------------------------------------------------
     3. HIỆU ỨNG CUỘN TRANG XUẤT HIỆN LẦN LƯỢT (SCROLL REVEAL)
     -------------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  function observeReveals() {
    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
      revealObserver.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     4. PHẦN 3 — HIỂN THỊ 08 THÀNH VIÊN & MODAL HỒ SƠ CHI TIẾT
     -------------------------------------------------------------------------- */
  const memberGrid = document.getElementById("memberGrid");
  const profileModal = document.getElementById("profileModal");
  const closeProfileBtn = document.getElementById("closeProfileBtn");
  const profileModalPhoto = document.getElementById("profileModalPhoto");
  const profileModalIndex = document.getElementById("profileModalIndex");
  const profileModalName = document.getElementById("profileModalName");
  const profileModalRank = document.getElementById("profileModalRank");
  const profileModalUnit = document.getElementById("profileModalUnit");
  const profileDobRow = document.getElementById("profileDobRow");
  const profileModalDob = document.getElementById("profileModalDob");
  const profilePhoneRow = document.getElementById("profilePhoneRow");
  const profileModalPhone = document.getElementById("profileModalPhone");
  const profileEmailRow = document.getElementById("profileEmailRow");
  const profileModalEmail = document.getElementById("profileModalEmail");

  function getInitials(name) {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  function renderMemberPhotoHTML(member) {
    if (member.image) {
      return `<img src="${member.image}" alt="Chân dung ${member.fullName}" loading="lazy">`;
    }
    return `
      <div class="member-placeholder" aria-label="Vị trí cập nhật ảnh chân dung">
        <div class="ph-avatar">${getInitials(member.name)}</div>
        <small>Vị trí cập nhật<br>ảnh chân dung</small>
      </div>
    `;
  }

  DATA.members.forEach((member) => {
    const card = document.createElement("article");
    card.className = "member-card reveal";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Xem hồ sơ ${member.fullName}`);

    card.innerHTML = `
      <div class="dossier-clip" aria-hidden="true"></div>
      <div class="dossier-top-row">
        <span class="member-index">${member.id}</span>
        <span class="dossier-code">Mã số: SV-0${member.id}</span>
      </div>
      <div class="dossier-card-body">
        <div class="member-photo">
          ${renderMemberPhotoHTML(member)}
        </div>
        <div class="dossier-details">
          <div class="member-rank">${member.rank}</div>
          <h3 class="member-name">${member.name}</h3>
          <p class="member-unit">${member.unit}</p>
          <div class="member-action">Xem hồ sơ →</div>
        </div>
      </div>
    `;

    const open = () => openProfileModal(member);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });

    memberGrid.appendChild(card);
  });

  function openProfileModal(member) {
    profileModalPhoto.innerHTML = renderMemberPhotoHTML(member);
    profileModalIndex.textContent = `Hồ sơ thành viên · ${member.id} / 08`;
    profileModalName.textContent = member.fullName;
    profileModalRank.textContent = member.rank;
    profileModalUnit.textContent = member.unit;

    if (profileDobRow && profileModalDob) {
      if (member.dob) {
        profileModalDob.textContent = member.dob;
        profileDobRow.style.display = "";
      } else {
        profileDobRow.style.display = "none";
      }
    }

    if (profilePhoneRow && profileModalPhone) {
      if (member.phone) {
        profileModalPhone.textContent = member.phone;
        profileModalPhone.href = `tel:${member.phone.replace(/\s+/g, "")}`;
        profilePhoneRow.style.display = "";
      } else {
        profilePhoneRow.style.display = "none";
      }
    }

    if (profileEmailRow && profileModalEmail) {
      if (member.email) {
        profileModalEmail.textContent = member.email;
        profileModalEmail.href = `mailto:${member.email}`;
        profileEmailRow.style.display = "";
      } else {
        profileEmailRow.style.display = "none";
      }
    }

    profileModal.classList.add("show");
    profileModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    closeProfileBtn.focus();
  }

  function closeProfileModal() {
    profileModal.classList.remove("show");
    profileModal.setAttribute("aria-hidden", "true");
    if (!lightboxModal.classList.contains("show")) {
      document.body.classList.remove("locked");
    }
  }

  closeProfileBtn.addEventListener("click", closeProfileModal);
  profileModal.addEventListener("click", (e) => {
    if (e.target === profileModal) closeProfileModal();
  });

  /* --------------------------------------------------------------------------
     5. PHẦN 4 — TRIỂN LÃM 13 SẢN PHẨM, BỘ LỌC NHÓM & LIGHTBOX
     -------------------------------------------------------------------------- */
  const filterBar = document.getElementById("filterBar");
  const exhibitionContainer = document.getElementById("exhibitionContainer");
  const lightboxModal = document.getElementById("lightboxModal");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxGroup = document.getElementById("lightboxGroup");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxActions = document.getElementById("lightboxActions");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let activeFilter = "all";
  let visibleProducts = [...DATA.products];
  let currentLightboxIndex = 0;

  function renderFilterTabs() {
    filterBar.innerHTML = "";
    DATA.productGroups.forEach((group) => {
      const count =
        group.key === "all"
          ? DATA.products.length
          : DATA.products.filter((p) => p.group === group.key).length;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-tab" + (activeFilter === group.key ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(activeFilter === group.key));
      btn.innerHTML = `<span>${group.shortLabel}</span><span class="tab-count">${count}</span>`;
      btn.title = group.label;

      btn.addEventListener("click", () => {
        activeFilter = group.key;
        renderFilterTabs();
        renderExhibition();
      });

      filterBar.appendChild(btn);
    });
  }

  function createProductCard(product, idxInVisible) {
    const card = document.createElement("article");
    card.className = "product-card reveal visible" + (product.featured ? " featured" : "");

    const liveBadge = product.linkUrl
      ? `<span class="product-tag-live">Trực tuyến</span>`
      : "";

    const primaryAction = product.linkUrl
      ? `<a href="${product.linkUrl}" target="_blank" rel="noopener noreferrer" class="btn-experience">${product.linkLabel || "TRẢI NGHIỆM NGAY"} <span aria-hidden="true">↗</span></a>`
      : `<button type="button" class="btn-preview-link" data-open-lightbox="${idxInVisible}">Xem lớn</button>`;

    card.innerHTML = `
      <div class="product-media" role="button" tabindex="0" aria-label="Phóng to hình ảnh ${product.title}">
        ${liveBadge}
        <img src="${product.image}" alt="${product.title}" loading="lazy">
        <div class="media-zoom-hint"><span>Xem lớn</span></div>
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span>Hiện vật ${product.id}</span>
          <span>Nhóm ${product.group}</span>
        </div>
        <h4 class="product-title">${product.title}</h4>
        <p class="product-desc">${product.description}</p>
        <div class="product-footer">
          <span class="product-status">${product.statusNote || ""}</span>
          ${primaryAction}
        </div>
      </div>
    `;

    const media = card.querySelector(".product-media");
    media.addEventListener("click", () => openLightbox(idxInVisible));
    media.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idxInVisible);
      }
    });

    const previewBtn = card.querySelector("[data-open-lightbox]");
    if (previewBtn) {
      previewBtn.addEventListener("click", () => openLightbox(idxInVisible));
    }

    return card;
  }

  function renderExhibition() {
    exhibitionContainer.innerHTML = "";
    visibleProducts =
      activeFilter === "all"
        ? [...DATA.products]
        : DATA.products.filter((p) => p.group === activeFilter);

    const groupsToShow =
      activeFilter === "all"
        ? DATA.productGroups.filter((g) => g.key !== "all")
        : DATA.productGroups.filter((g) => g.key === activeFilter);

    let runningIndex = 0;

    groupsToShow.forEach((group) => {
      const items = visibleProducts.filter((p) => p.group === group.key);
      if (!items.length) return;

      const wrapper = document.createElement("div");
      wrapper.className = "exhibition-group";

      const gridClass =
        items.length === 1
          ? "product-grid single-col"
          : items.length === 2
            ? "product-grid two-col"
            : "product-grid";

      wrapper.innerHTML = `
        <div class="group-header">
          <h3>${group.label}</h3>
          <span class="group-count-badge">${String(items.length).padStart(2, "0")} sản phẩm</span>
        </div>
        <div class="${gridClass}"></div>
      `;

      const grid = wrapper.querySelector(".product-grid");
      items.forEach((product) => {
        const card = createProductCard(product, runningIndex);
        grid.appendChild(card);
        runningIndex++;
      });

      exhibitionContainer.appendChild(wrapper);
    });
  }

  function updateLightboxContent() {
    const product = visibleProducts[currentLightboxIndex];
    if (!product) return;

    lightboxImg.src = product.image;
    lightboxImg.alt = product.title;
    lightboxGroup.textContent = `${product.groupName} · Hiện vật ${product.id}`;
    lightboxTitle.textContent = product.title;
    lightboxDesc.textContent = product.description;

    if (product.linkUrl) {
      lightboxActions.innerHTML = `
        <a href="${product.linkUrl}" target="_blank" rel="noopener noreferrer" class="btn-experience">
          ${product.linkLabel || "TRẢI NGHIỆM NGAY"} <span aria-hidden="true">↗</span>
        </a>
      `;
    } else {
      lightboxActions.innerHTML = "";
    }

    const showNav = visibleProducts.length > 1;
    lightboxPrev.style.display = showNav ? "grid" : "none";
    lightboxNext.style.display = showNav ? "grid" : "none";
  }

  function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightboxContent();
    lightboxModal.classList.add("show");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    closeLightboxBtn.focus();
  }

  function closeLightbox() {
    lightboxModal.classList.remove("show");
    lightboxModal.setAttribute("aria-hidden", "true");
    if (!profileModal.classList.contains("show")) {
      document.body.classList.remove("locked");
    }
  }

  function stepLightbox(delta) {
    if (visibleProducts.length <= 1) return;
    currentLightboxIndex =
      (currentLightboxIndex + delta + visibleProducts.length) % visibleProducts.length;
    updateLightboxContent();
  }

  closeLightboxBtn.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  lightboxNext.addEventListener("click", () => stepLightbox(1));
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightboxModal.classList.contains("show")) closeLightbox();
      if (profileModal.classList.contains("show")) closeProfileModal();
    } else if (lightboxModal.classList.contains("show")) {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    }
  });

  renderFilterTabs();
  renderExhibition();

  /* --------------------------------------------------------------------------
     6. NHẠC NỀN TÙY CHỌN (Mặc định tắt — Hỗ trợ danh sách 2 ca khúc MP3)
     -------------------------------------------------------------------------- */
  const soundBtn = document.getElementById("soundBtn");
  const soundLabel = document.getElementById("soundLabel");
  const bgMusic = document.getElementById("bgMusic");
  const musicPill = document.getElementById("musicPill");
  const musicTrackName = document.getElementById("musicTrackName");
  const musicNextBtn = document.getElementById("musicNextBtn");
  const volumeSlider = document.getElementById("volumeSlider");
  const volumeValue = document.getElementById("volumeValue");
  const volumeIcon = document.getElementById("volumeIcon");

  const playlist = Array.isArray(DATA.playlist) && DATA.playlist.length
    ? DATA.playlist
    : [];
  let trackIndex = 0;
  let soundOn = false;

  bgMusic.loop = false;
  bgMusic.volume = volumeSlider ? Number(volumeSlider.value) / 100 : 0.55;

  function applyVolume(percent) {
    const clamped = Math.max(0, Math.min(100, Number(percent)));
    bgMusic.volume = clamped / 100;
    bgMusic.muted = clamped === 0;
    if (volumeValue) volumeValue.textContent = `${clamped}%`;
    if (volumeIcon) volumeIcon.textContent = clamped === 0 ? "✕" : "♪";
  }

  if (volumeSlider) {
    volumeSlider.addEventListener("input", (e) => applyVolume(e.target.value));
    applyVolume(volumeSlider.value);
  }

  function loadTrack(index) {
    if (!playlist.length) return;
    trackIndex = (index + playlist.length) % playlist.length;
    const track = playlist[trackIndex];
    bgMusic.src = track.url;
    if (musicTrackName) musicTrackName.textContent = track.title;
  }

  if (playlist.length) {
    loadTrack(0);
  }

  function updateSoundUI(playing) {
    soundOn = playing;
    soundBtn.classList.toggle("on", playing);
    soundBtn.setAttribute("aria-pressed", String(playing));
    soundLabel.textContent = playing ? "Nhạc: Bật" : "Nhạc: Tắt";
    if (musicPill) {
      musicPill.classList.toggle("show", playing && playlist.length > 0);
    }
  }

  async function playCurrentTrack() {
    if (!playlist.length) return;
    try {
      await bgMusic.play();
      updateSoundUI(true);
    } catch (err) {
      updateSoundUI(false);
    }
  }

  soundBtn.addEventListener("click", () => {
    if (!soundOn) {
      playCurrentTrack();
    } else {
      bgMusic.pause();
      updateSoundUI(false);
    }
  });

  if (musicNextBtn) {
    musicNextBtn.addEventListener("click", () => {
      loadTrack(trackIndex + 1);
      if (soundOn) playCurrentTrack();
    });
  }

  bgMusic.addEventListener("ended", () => {
    loadTrack(trackIndex + 1);
    if (soundOn) playCurrentTrack();
  });

  /* --------------------------------------------------------------------------
     7. HIỆU ỨNG HẠT SÁNG VÀNG NHẸ TRÊN CANVAS
     -------------------------------------------------------------------------- */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.getElementById("goldCanvas");

  if (!prefersReducedMotion && canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function initParticles() {
      const count = Math.min(28, Math.max(12, Math.floor(window.innerWidth / 55)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.6,
        vy: Math.random() * 0.28 + 0.1,
        vx: (Math.random() - 0.5) * 0.18,
        alpha: Math.random() * 0.45 + 0.12
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(242, 220, 159, ${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }

    resizeCanvas();
    initParticles();
    window.addEventListener("resize", () => {
      resizeCanvas();
      initParticles();
    }, { passive: true });
    tick();
  }

  observeReveals();
})();
