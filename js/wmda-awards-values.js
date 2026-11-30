(function ($) {
  if (!$ || !$.fn.slick) {
    return;
  }

  var slider = $(".awards-values__slider");
  if (!slider.length || slider.hasClass("slick-initialized")) {
    return;
  }

  var section = slider.closest(".awards-values");
  var scrollTrack;
  var scrollStep = 1;
  var stickyTop = 0;
  var slideOverflow = 0;
  var syncingScroll = false;
  var framePending = false;
  var wheelGestureActive = false;
  var wheelGestureDirection = 0;
  var wheelGestureTimer;
  var pageReady = false;

  function resetInitialSlide() {
    measureScrollTrack();
    var start = window.scrollY + scrollTrack.getBoundingClientRect().top - stickyTop;

    // Do not let a restored scroll position select a later slide on reload.
    if (window.scrollY > start) {
      window.scrollTo({ top: start, behavior: "instant" });
    }
    syncingScroll = true;
    slider.slick("slickGoTo", 0, true);
    syncingScroll = false;
    pageReady = true;
    scheduleScrollUpdate();
  }

  function handleWheel(event) {
    if (!pageReady || event.ctrlKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      return;
    }

    var instance = slider.slick("getSlick");
    var trackTop = window.scrollY + scrollTrack.getBoundingClientRect().top;
    var start = trackTop - stickyTop;
    var end = start + instance.slideCount * scrollStep;

    if (window.scrollY < start - 1 || window.scrollY >= end) {
      return;
    }

    event.preventDefault();
    var direction = event.deltaY > 0 ? 1 : -1;

    // Bound the gesture lock so continuous wheel input cannot keep it active.
    if (instance.animating || (wheelGestureActive && wheelGestureDirection === direction)) {
      return;
    }
    wheelGestureActive = true;
    wheelGestureDirection = direction;
    window.clearTimeout(wheelGestureTimer);
    wheelGestureTimer = window.setTimeout(function () {
      wheelGestureActive = false;
    }, Math.max(220, instance.options.speed));

    var nextSlide = instance.currentSlide + direction;
    if (nextSlide < 0 || nextSlide >= instance.slideCount) {
      window.scrollTo({
        top: nextSlide < 0 ? start - 2 : end,
        behavior: "instant"
      });
      return;
    }

    slider.slick("slickGoTo", nextSlide);
  }

  function updateFromScroll() {
    framePending = false;
    if (!pageReady) {
      return;
    }
    var instance = slider.slick("getSlick");
    var progress = stickyTop - scrollTrack.getBoundingClientRect().top;
    var index = Math.max(0, Math.min(instance.slideCount - 1, Math.floor((progress + 1) / scrollStep)));
    var slideProgress = Math.max(0, progress - index * scrollStep);

    // Let tall slides move upward before holding their bottom edge in view.
    section[0].style.top = stickyTop - Math.min(slideOverflow, slideProgress) + "px";

    if (!instance.animating && instance.currentSlide !== index) {
      syncingScroll = true;
      slider.slick("slickGoTo", index);
      syncingScroll = false;
    }
  }

  function scheduleScrollUpdate() {
    if (!framePending) {
      framePending = true;
      window.requestAnimationFrame(updateFromScroll);
    }
  }

  function measureScrollTrack() {
    var header = document.querySelector(".exl-header");
    var headerHeight = header ? header.getBoundingClientRect().height : 0;
    var sectionHeight = section[0].offsetHeight;
    var instance = slider.slick("getSlick");

    var availableHeight = Math.max(1, window.innerHeight - headerHeight);
    scrollStep = Math.max(availableHeight, sectionHeight);
    slideOverflow = Math.max(0, sectionHeight - availableHeight);
    stickyTop = headerHeight;
    section[0].style.top = stickyTop + "px";
    scrollTrack.style.height = sectionHeight + instance.slideCount * scrollStep + "px";
    scheduleScrollUpdate();
  }

  slider.on("init afterChange", function (event, instance, currentSlide) {
    var index = currentSlide || 0;
    slider.attr("data-active-index", index);
    section.toggleClass("awards-values--innovation", index === 3);
    if (scrollTrack) {
      scheduleScrollUpdate();
    }
  });

  slider.on("beforeChange", function (event, instance, currentSlide, nextSlide) {
    if (!scrollTrack || syncingScroll) {
      return;
    }

    var trackTop = window.scrollY + scrollTrack.getBoundingClientRect().top;
    window.scrollTo({
      top: trackTop - stickyTop + nextSlide * scrollStep,
      behavior: "instant"
    });
  });

  slider.slick({
    arrows: false,
    dots: true,
    infinite: false,
    initialSlide: 0,
    fade: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    speed: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 350,
    customPaging: function (instance, index) {
      return $("<button>", {
        type: "button",
        "aria-label": "Show " + $(instance.$slides[index]).data("title")
      });
    }
  });

  if (slider.slick("getSlick").slideCount > 1) {
    scrollTrack = document.createElement("div");
    scrollTrack.className = "awards-values__scroll-track";
    section[0].parentNode.insertBefore(scrollTrack, section[0]);
    scrollTrack.appendChild(section[0]);
    section.addClass("awards-values--scroll-driven");

    window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("resize", measureScrollTrack);
    window.addEventListener("load", measureScrollTrack);
    window.addEventListener("pageshow", resetInitialSlide);
    measureScrollTrack();
    if (document.readyState === "complete") {
      resetInitialSlide();
    }

    if (window.ResizeObserver) {
      var resizeObserver = new ResizeObserver(measureScrollTrack);
      resizeObserver.observe(section[0]);
      var header = document.querySelector(".exl-header");
      if (header) {
        resizeObserver.observe(header);
      }
    }
  }

  if (document.fonts) {
    document.fonts.ready.then(function () {
      slider.slick("setPosition");
      if (scrollTrack) {
        measureScrollTrack();
      }
    });
  }
})(window.jQuery);