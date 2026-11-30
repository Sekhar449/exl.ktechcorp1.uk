/* Enterprise Value section
   - Tabs are handled by Bootstrap (data-bs-toggle="tab").
   - Mobile (<768px): each tab's cards become a Slick slider
     (1 card + 30px peek of the next, 24px gap).
   - Desktop/tablet: static 2-card grid per tab (sliders destroyed).
*/
(function () {
    "use strict";

    var MOBILE_QUERY = "(max-width: 767.98px)";
    var CARD_GAP = 24;
    var NEXT_CARD_PEEK = 30;

    var mql = window.matchMedia(MOBILE_QUERY);

    function $sliders() {
        return jQuery("#enterpriseTabsContent .ev-cards");
    }

    function setCardWidth($slider) {
        var width = $slider[0].clientWidth;

        if (!width) {
            return;
        }

        $slider.find(".slick-slide").css({
            width: width - CARD_GAP - NEXT_CARD_PEEK + "px",
            marginRight: CARD_GAP + "px",
            boxSizing: "border-box"
        });
        $slider.slick("setPosition");
    }

    // Slick can't measure hidden panes, so only the visible one is initialised.
    function initSlider($slider) {
        if (!$slider.length) {
            return;
        }

        if ($slider.hasClass("slick-initialized")) {
            $slider.slick("setPosition");
            setCardWidth($slider);
            return;
        }

        $slider.slick({
            arrows: false,
            dots: true,
            dotsClass: "ev-dots slick-dots",
            variableWidth: true,
            slidesToScroll: 1,
            infinite: false,
            speed: 350,
            cssEase: "ease",
            swipe: true,
            swipeToSlide: true,
            draggable: true,
            touchMove: true,
            touchThreshold: 8,
            adaptiveHeight: false,
            initialSlide: 0
        });

        window.requestAnimationFrame(function () {
            setCardWidth($slider);
        });
    }

    function destroySliders() {
        $sliders().each(function () {
            var $slider = jQuery(this);

            if ($slider.hasClass("slick-initialized")) {
                $slider.slick("unslick");
            }
            $slider.children().css({ width: "", marginRight: "", boxSizing: "" });
        });
    }

    function handleMode() {
        if (!mql.matches) {
            destroySliders();
            return;
        }

        $sliders().each(function () {
            var $slider = jQuery(this);
            var isActiveTab = $slider.hasClass("active") || $slider.hasClass("show");

            if (isActiveTab) {
                initSlider($slider);
            } else if ($slider.hasClass("slick-initialized")) {
                $slider.slick("unslick");
                $slider.children().css({ width: "", marginRight: "", boxSizing: "" });
            }
        });
    }

    function handleResize() {
        if (!mql.matches) {
            return;
        }

        $sliders()
            .filter(".slick-initialized")
            .each(function () {
                setCardWidth(jQuery(this));
            });
    }

    function init() {
        if (typeof window.jQuery === "undefined" || typeof jQuery.fn.slick === "undefined") {
            return;
        }

        var $tabButtons = jQuery("#enterpriseTabs [data-bs-toggle='tab']");

        $tabButtons.on("shown.bs.tab", function () {
            if (!mql.matches) {
                return;
            }

            var targetSelector = jQuery(this).attr("data-bs-target");
            var $activePane = targetSelector ? jQuery(targetSelector) : jQuery();

            $sliders().not($activePane).each(function () {
                var $slider = jQuery(this);

                if ($slider.hasClass("slick-initialized")) {
                    $slider.slick("unslick");
                    $slider.children().css({ width: "", marginRight: "", boxSizing: "" });
                }
            });

            if ($activePane.length) {
                setTimeout(function () {
                    initSlider($activePane);
                }, 50);
            }
        });

        handleMode();

        if (typeof mql.addEventListener === "function") {
            mql.addEventListener("change", handleMode);
        } else if (typeof mql.addListener === "function") {
            mql.addListener(handleMode);
        }

        window.addEventListener("resize", handleResize);
        window.addEventListener("orientationchange", function () {
            setTimeout(function () {
                handleMode();
                handleResize();
            }, 200);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
