(function () {
  "use strict";

  function updateControls(slider, currentSlide) {
    const panel = slider.closest(".tab-pane");
    const progressButtons = panel.querySelectorAll(".experience-pathways__progress button");
    const prev = panel.querySelector('[data-experience-direction="previous"]');
    const next = panel.querySelector('[data-experience-direction="next"]');
    const slick = jQuery(slider).slick("getSlick");
    const maxSlide = slick.slideCount - 1;

    progressButtons.forEach((button, index) => {
      button.setAttribute("aria-current", index === currentSlide ? "true" : "false");
    });
    prev.disabled = currentSlide === 0;
    next.disabled = currentSlide >= maxSlide;
  }

  function initializeSlider(slider) {
    if (slider.classList.contains("slick-initialized")) {
      jQuery(slider).slick("setPosition");
      return;
    }

    const progress = slider.closest(".tab-pane").querySelector(".experience-pathways__progress");
    const cards = slider.querySelectorAll(".experience-pathways__card");

    cards.forEach((card, index) => {
      const step = document.createElement("button");
      step.type = "button";
      step.setAttribute("aria-label", `Go to opportunity ${index + 1}`);
      step.setAttribute("aria-current", index === 0 ? "true" : "false");
      step.addEventListener("click", () => jQuery(slider).slick("slickGoTo", index));
      progress.appendChild(step);
    });

    jQuery(slider)
      .on("afterChange", (_, slick, currentSlide) => updateControls(slider, currentSlide))
      .slick({
        accessibility: true,
        arrows: false,
        dots: false,
        draggable: true,
        infinite: false,
        mobileFirst: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        swipe: true,
        swipeToSlide: true,
        touchMove: true,
        variableWidth: true,
        waitForAnimate: false
      });

    const panel = slider.closest(".tab-pane");
    panel.querySelector('[data-experience-direction="previous"]').addEventListener("click", () => jQuery(slider).slick("slickPrev"));
    panel.querySelector('[data-experience-direction="next"]').addEventListener("click", () => jQuery(slider).slick("slickNext"));
    updateControls(slider, 0);
  }

  function initializeExperiencePathways() {
    if (!window.jQuery || !jQuery.fn.slick) return;

    document.querySelectorAll(".experience-pathways [data-experience-slider]").forEach((slider) => {
      if (slider.closest(".tab-pane").classList.contains("active")) initializeSlider(slider);
    });

    document.querySelectorAll('#experiencePathwayTabs [data-bs-toggle="pill"]').forEach((tab) => {
      tab.addEventListener("shown.bs.tab", (event) => {
        const panel = document.querySelector(event.target.dataset.bsTarget);
        const slider = panel.querySelector("[data-experience-slider]");
        if (slider) initializeSlider(slider);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeExperiencePathways, { once: true });
  } else {
    initializeExperiencePathways();
  }
})();
