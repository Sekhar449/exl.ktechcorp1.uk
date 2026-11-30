(function ($) {
  if (!$ || !$.fn.slick) {
    return;
  }

  var section = $(".event-glance");
  var slider = section.find(".event-glance__slider");

  if (!slider.length || slider.hasClass("slick-initialized")) {
    return;
  }

  slider.slick({
    arrows: true,
    dots: true,
    infinite: false,
    loop: true,
    slidesToShow: 2.5,
    slidesToScroll: 1,
    variableWidth: true,
    swipeToSlide: true,
    // speed: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 350,
    prevArrow: section.find("[data-event-glance-prev]"),
    nextArrow: section.find("[data-event-glance-next]"),

    responsive: [
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 2.5
            }
          },
          {
            breakpoint: 320,
            settings: {
              slidesToShow: 2.25,
            //   variableWidth: true,
            //   swipeToSlide: true,
            }
          }
        ]
  });
})(window.jQuery);