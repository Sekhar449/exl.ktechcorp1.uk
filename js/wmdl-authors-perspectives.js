(() => {
  const section = document.querySelector("[data-perspectives]");
  if (!section) return;

  const track = section.querySelector("[data-perspectives-track]");
  let cards = Array.from(track.querySelectorAll(":scope > .authors-perspectives__card"));
  const pagination = section.querySelector("[data-perspectives-pagination]");
  const previous = section.querySelector("[data-perspectives-previous]");
  const next = section.querySelector("[data-perspectives-next]");
  const loadMore = section.querySelector("[data-perspectives-load]");
  const status = section.querySelector("[data-perspectives-status]");
  const mobileQuery = window.matchMedia("(max-width: 767.98px)");
  let activeIndex = 0;
  let mobileVisibleCount = 3;

  const visibleCardCount = () => window.matchMedia("(min-width: 1200px)").matches ? 3 : 2;
  const maxIndex = () => Math.max(0, cards.length - 1);

  const syncPagination = () => {
    const indicatorCount = cards.length;
    if (pagination.childElementCount !== indicatorCount) {
      pagination.replaceChildren();
      for (let index = 0; index < indicatorCount; index += 1) {
        const indicator = document.createElement("button");
        indicator.type = "button";
        indicator.setAttribute("aria-label", `Show perspectives starting at card ${index + 1}`);
        indicator.addEventListener("click", () => {
          activeIndex = index;
          update();
        });
        pagination.append(indicator);
      }
    }

    Array.from(pagination.children).forEach((indicator, index) => {
      if (index === activeIndex) {
        indicator.setAttribute("aria-current", "true");
      } else {
        indicator.removeAttribute("aria-current");
      }
    });
  };

  const update = () => {
    const isMobile = mobileQuery.matches;
    activeIndex = Math.min(activeIndex, maxIndex());

    if (isMobile) {
      mobileVisibleCount = Math.min(mobileVisibleCount, cards.length);
      cards.forEach((card, index) => {
        card.hidden = index >= mobileVisibleCount;
        card.inert = card.hidden;
        card.setAttribute("aria-hidden", String(card.hidden));
      });
      loadMore.hidden = mobileVisibleCount >= cards.length;
      section.querySelector(".authors-perspectives__controls").hidden = true;
      status.textContent = `Showing ${Math.min(mobileVisibleCount, cards.length)} of ${cards.length} results.`;
      return;
    }

    section.querySelector(".authors-perspectives__controls").hidden = false;
    cards.forEach((card) => {
      card.hidden = false;
    });
    loadMore.hidden = true;

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = cards.length ? cards[0].getBoundingClientRect().width + gap : 0;
    const shift = activeIndex * step;
    track.style.transform = `translateX(-${shift}px)`;

    const visibleCount = visibleCardCount();
    cards.forEach((card, index) => {
      const isVisible = index >= activeIndex && index < activeIndex + visibleCount;
      card.inert = !isVisible;
      card.setAttribute("aria-hidden", String(!isVisible));
    });

    syncPagination();

    previous.disabled = activeIndex === 0;
    next.disabled = activeIndex === maxIndex();
    status.textContent = cards.length
      ? `Showing perspective ${activeIndex + 1} of ${cards.length}.`
      : "No perspectives available.";
  };

  previous.addEventListener("click", () => {
    activeIndex = Math.max(0, activeIndex - 1);
    update();
  });

  next.addEventListener("click", () => {
    activeIndex = Math.min(maxIndex(), activeIndex + 1);
    update();
  });

  loadMore.addEventListener("click", () => {
    mobileVisibleCount = Math.min(cards.length, mobileVisibleCount + 3);
    update();
  });

  window.addEventListener("resize", update);
  mobileQuery.addEventListener("change", update);
  new MutationObserver(() => {
    cards = Array.from(track.querySelectorAll(":scope > .authors-perspectives__card"));
    mobileVisibleCount = Math.min(Math.max(mobileVisibleCount, 3), cards.length);
    update();
  }).observe(track, { childList: true });
  update();
})();
