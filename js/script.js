document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
  }

  // 2. Services dropdown toggle
  const dropdown = document.getElementById("servicesDropdown");
  const dropdownBtn = document.getElementById("servicesDropdownBtn");
  if (dropdown && dropdownBtn) {
    dropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdown.classList.toggle("open");
    });
    document.addEventListener("click", () => dropdown.classList.remove("open"));
  }

  // 3. Hero quick website audit shortcut
  const quickAuditForm = document.getElementById("heroAuditForm");
  if (quickAuditForm) {
    quickAuditForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("heroSiteInput");
      const siteVal = input ? encodeURIComponent(input.value.trim()) : "";
      window.location.href = siteVal ? `audit.html?site=${siteVal}` : "audit.html";
    });
  }

  // 4. Before & After project switcher + view mode
  const caseData = {
    store: {
      title: "Shopify Storefront — Clean Product & Checkout Flow",
      desc: "Replaced slow heavy sections and unclear buttons with a focused layout, faster mobile load, and plain-English shipping details.",
      points: [
        "Clear headline and value promise above the fold",
        "Streamlined mobile product options and buy button",
        "Removed clutter slowing down first-time shoppers",
        "Mobile-first spacing that works on any screen"
      ],
      beforeTitle: "Cluttered Layout & Slow Mobile Load",
      beforeNote: "Competing banners, buried shipping info, and clunky mobile buttons.",
      afterTitle: "Focused Storefront & Fast Load",
      afterNote: "Clear product focus, strong CTA contrast, and smooth mobile flow."
    },
    agency: {
      title: "Service Business — Clear Offer & Lead Flow",
      desc: "Turned a confusing service page with tech buzzwords into simple plain-English offers and a direct Free Website Audit call to action.",
      points: [
        "Plain-English copy with zero confusing jargon",
        "Clear service breakdown so visitors self-qualify",
        "Prominent Free Website Audit & DM 'AUDIT' paths",
        "Clean structure built for speed and SEO"
      ],
      beforeTitle: "Vague Copy & Hidden Next Steps",
      beforeNote: "Visitors had to guess what you actually do or how to start.",
      afterTitle: "Plain-English Positioning & Clear CTA",
      afterNote: "Immediate clarity on what you build and how to get a Free Audit."
    }
  };

  const tabBtns = document.querySelectorAll(".tab-btn");
  const modeBtns = document.querySelectorAll(".mode-btn");
  const sideFrames = document.getElementById("baFramesSide");
  const sliderBox = document.getElementById("baSliderBox");
  const rangeInput = document.getElementById("baRangeInput");
  const sliderAfterCard = document.getElementById("sliderAfterCard");

  function renderCase(key) {
    const item = caseData[key];
    if (!item) return;

    const titleEl = document.getElementById("baCaseTitle");
    const descEl = document.getElementById("baCaseDesc");
    const listEl = document.getElementById("baChecklist");
    const beforeTitleEl = document.getElementById("beforeCardTitle");
    const beforeNoteEl = document.getElementById("beforeCardNote");
    const afterTitleEl = document.getElementById("afterCardTitle");
    const afterNoteEl = document.getElementById("afterCardNote");

    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;
    if (listEl) {
      listEl.innerHTML = item.points
        .map((pt) => `<li><i class="fa-solid fa-check"></i>${pt}</li>`)
        .join("");
    }
    if (beforeTitleEl) beforeTitleEl.textContent = item.beforeTitle;
    if (beforeNoteEl) beforeNoteEl.textContent = item.beforeNote;
    if (afterTitleEl) afterTitleEl.textContent = item.afterTitle;
    if (afterNoteEl) afterNoteEl.textContent = item.afterNote;
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCase(btn.dataset.case);
    });
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      modeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const mode = btn.dataset.mode;
      if (mode === "slider") {
        sideFrames?.classList.add("hidden");
        sliderBox?.classList.add("active");
      } else {
        sideFrames?.classList.remove("hidden");
        sliderBox?.classList.remove("active");
      }
    });
  });

  if (rangeInput && sliderAfterCard) {
    rangeInput.addEventListener("input", () => {
      sliderAfterCard.style.opacity = String(rangeInput.value / 100);
    });
  }

  // 5. FAQ accordion
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const parent = btn.closest(".faq-item");
      parent?.classList.toggle("open");
    });
  });

  // 6. Scroll to top button
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
const reviewsGrid = document.querySelector(".reviews-grid");
const reviewDots = document.querySelectorAll(".reviews-dots button, .reviews-dots span");

if (reviewsGrid && reviewDots.length) {
  const reviewCards = reviewsGrid.querySelectorAll(".review-card");

  const setActiveDot = (index) => {
    reviewDots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === index);
    });
  };

  reviewDots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      const targetCard = reviewCards[idx];
      if (!targetCard) return;

      setActiveDot(idx);
      reviewsGrid.scrollTo({
        left: targetCard.offsetLeft - reviewsGrid.offsetLeft,
        behavior: "smooth"
      });
    });
  });

  reviewsGrid.addEventListener(
    "scroll",
    () => {
      const card = reviewCards[0];
      if (!card) return;
      const step = card.offsetWidth + 16;
      const activeIndex = Math.min(
        reviewDots.length - 1,
        Math.max(0, Math.round(reviewsGrid.scrollLeft / step))
      );
      setActiveDot(activeIndex);
    },
    { passive: true }
  );
}