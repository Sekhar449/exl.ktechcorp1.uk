(function ($) {
  if (!$ || !$.fn.slick) {
    return;
  }

  var slider = $(".awards-hero__slider");
  var mobile = window.matchMedia("(max-width: 767.98px)");

  function syncSlider() {
    if (mobile.matches && !slider.hasClass("slick-initialized")) {
      slider.slick({
        arrows: false,
        dots: true,
        infinite: true,
        centerMode: true,
        centerPadding: "0px",
        variableWidth: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        initialSlide: 1,
        speed: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 350,
        customPaging: function (instance, index) {
          var title = $(instance.$slides[index]).find("h2").text();
          return $("<button>", { type: "button", "aria-label": "Show " + title });
        }
      });
    } else if (!mobile.matches && slider.hasClass("slick-initialized")) {
      slider.slick("unslick");
    }
  }

  $(syncSlider);
  mobile.addEventListener("change", syncSlider);
})(window.jQuery);