(function () {
  var section = document.querySelector(".customer-stories-section");
  if (!section || typeof window.Swiper === "undefined") {
    return;
  }

  var element = section.querySelector(".customer-stories-swiper");
  var wrapper = element.querySelector(".swiper-wrapper");
  var stories = Array.from(wrapper.children);
  var storyCount = stories.length;
  stories.forEach(function (story) {
    wrapper.appendChild(story.cloneNode(true));
  });

  function updateCards(slider) {
    var mobile = window.matchMedia("(max-width: 991.98px)").matches;
    slider.slides.forEach(function (slide) {
      var progress = slide.progress || 0;
      var distance = Math.min(Math.abs(progress), 2);
      var scale = mobile
        ? 1 - Math.min(distance, 1) / 6
        : 1 - Math.min(distance, 1) * (70 / 310) - Math.max(distance - 1, 0) * (40 / 310);
      var offset = mobile
        ? Math.sign(progress) * Math.min(distance, 1) * 20
        : Math.sign(progress) * (Math.min(distance, 1) * 35 + Math.max(distance - 1, 0) * 90);
      slide.style.setProperty("--story-scale", scale);
      slide.style.setProperty("--story-offset", offset + "px");
    });
  }

  var slider = new Swiper(element, {
    initialSlide: 2,
    slidesPerView: "auto",
    centeredSlides: true,
    spaceBetween: 12,
    loop: true,
    watchSlidesProgress: true,
    speed: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 450,
    keyboard: { enabled: true, onlyInViewport: true },
    a11y: { prevSlideMessage: "Previous customer story", nextSlideMessage: "Next customer story" },
    navigation: {
      prevEl: section.querySelector(".customer-stories-prev"),
      nextEl: section.querySelector(".customer-stories-next")
    },
    pagination: {
      el: section.querySelector(".customer-stories-pagination"),
      type: "custom",
      renderCustom: function (instance) {
        return stories.map(function (story, index) {
          return '<button type="button" data-story-index="' + index + '" aria-label="Show ' + story.dataset.partner + ' success story" aria-current="' + (instance.realIndex % storyCount === index) + '"></button>';
        }).join("");
      }
    },
    breakpoints: { 992: { spaceBetween: 24 } },
    on: {
      init: updateCards,
      setTranslate: updateCards,
      resize: updateCards,
      setTransition: function (instance, duration) {
        instance.slides.forEach(function (slide) {
          slide.querySelector(".customer-story-card").style.transitionDuration = duration + "ms";
        });
      }
    }
  });

  section.querySelector(".customer-stories-pagination").addEventListener("click", function (event) {
    var button = event.target.closest("[data-story-index]");
    if (!button) {
      return;
    }
    var target = Number(button.dataset.storyIndex);
    var alternate = target + storyCount;
    var total = storyCount * 2;
    function distance(index) {
      var gap = Math.abs(index - slider.realIndex);
      return Math.min(gap, total - gap);
    }
    slider.slideToLoop(distance(target) <= distance(alternate) ? target : alternate);
  });
})();