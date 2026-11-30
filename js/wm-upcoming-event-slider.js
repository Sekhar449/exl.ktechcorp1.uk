(function () {
  function syncBenefitsState() {
    var isMobile = window.matchMedia("(max-width: 768px)").matches;
    var items = document.querySelectorAll("[data-benefit-item]");

    items.forEach(function (item) {
      var button = item.querySelector(".benefit-toggle");
      var panel = item.querySelector(".benefit-description");
      var icon = item.querySelector(".benefit-icon");
      var expanded = item.classList.contains("active");

      if (!button || !panel || !icon) {
        return;
      }

      button.setAttribute("aria-expanded", expanded ? "true" : "false");
      panel.hidden = !expanded;
      icon.textContent = expanded ? "−" : "+";

      if (!isMobile) {
        button.setAttribute("tabindex", "-1");
      } else {
        button.removeAttribute("tabindex");
      }
    });
  }

  


  //upcoming event slider start 

  function syncTickerDots(activeIndex) {
    document.querySelectorAll(".ticker-progress .progress-dot").forEach(function (dot, index) {
      var isActive = index === activeIndex;
      dot.classList.toggle("active", isActive);
      dot.setAttribute("aria-current", isActive ? "true" : "false");
    });
  }

  function bindTickerDotControls() {
    var ticker = document.querySelector(".upcoming-event-content");
    if (!ticker) {
      return;
    }

    document.querySelectorAll(".ticker-progress .progress-dot").forEach(function (dot) {
      if (dot.dataset.tickerBound === "true") {
        return;
      }

      function goToSlide() {
        if (typeof window.jQuery === "undefined" || typeof jQuery.fn.slick === "undefined") {
          return;
        }

        var slideIndex = Number(dot.getAttribute("data-slide"));
        jQuery(ticker).slick("slickGoTo", slideIndex);
      }

      dot.addEventListener("click", goToSlide);
      dot.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          goToSlide();
        }
      });
      dot.dataset.tickerBound = "true";
    });
  }

  //upcoming event slider start 

  function initSlick() {
    if (typeof window.jQuery === "undefined" || typeof jQuery.fn.slick === "undefined") {
      return;
    }

    var isDesktop = window.matchMedia("(min-width: 1200px)").matches;


    jQuery(".ticker-content").each(function () {
      var ticker = jQuery(this);

      if (ticker.hasClass("slick-initialized")) {
        return;
      }

      ticker.on("init.ticker afterChange.ticker", function (event, slick, currentSlide) {
        syncTickerDots(typeof currentSlide === "number" ? currentSlide : 0);
      });

      ticker.slick({
        arrows: false,
        dots: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 2600,
        speed: 500,
        pauseOnHover: false,
        pauseOnFocus: false,
        adaptiveHeight: false
      });
    });

    
  }

  window.addEventListener("load", function () {
    initSlick();
    bindTickerDotControls();
    syncBenefitsState();
   
  });

  window.addEventListener("resize", function () {
    initSlick();
    syncBenefitsState();
  });
})();