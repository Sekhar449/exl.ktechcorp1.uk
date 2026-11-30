!(function ($, o) {
  $.fn.extend({
    ifexists: function (callback) {
      if (this.length > 0) {
        return callback($(this));
      }
    },
  });
  $(document, o).each(function () {
    $(document).ready(function () {
		
		console.log("next gen ready exl !");
		
		// Code for Light to Dark theme slider		
        if($('#slick-slide22').hasClass('slick-active')) {
			$('.page-node-12991 #navbar').addClass("ngdarkslide");
		}
		
		
		// add sticky 
		window.addEventListener('scroll', function() {
		  const myDiv = document.getElementById('exlscrollpos');
		  const scrollPosition = window.scrollY; // Get current vertical scroll position

		  // Define the scroll threshold (e.g., add class when scrolled 100 pixels down)
		  const scrollThreshold = 1600;

		  if (myDiv) {
			if (scrollPosition > scrollThreshold) {
			  myDiv.classList.add('is-sticky'); // Add the 'scrolled' class
			} else {
			  myDiv.classList.remove('is-sticky'); // Remove the 'scrolled' class if scrolled back up
			}
		  }
		});
		
		/***
		
		$('.data-nxt-event-hero-cta-register-2').on('click', function() {
		   console.log("trigger button Clicked")
		 // Access the iframe's document
		 var iframe = $('#hubspot-conversations-iframe').get(0);
		 var innerDoc = iframe.contentDocument || iframe.contentWindow.document;

		// Trigger the click event on the button inside the iframe
		$(innerDoc).find('.reagan--widget-loaded').trigger('click');
		});
		
		***/
		
		if ($('body').hasClass('page-node-19831')) {
			var $firstCollapse = $('.accordion-section #accordion .collapse').first();
			var $firstTrigger = $('.accordion-section #accordion .card-header a').first();

			$firstCollapse.addClass('show').attr('aria-expanded', 'true');
			$firstTrigger.removeClass('collapsed').attr('aria-expanded', 'true');
        }

    var $ngFooterAccordion = $('#ng-footer-mobile-accordion');
    if ($ngFooterAccordion.length) {
      $ngFooterAccordion.on('show.bs.collapse', '.footer-menu-collapse', function () {
        if (!window.matchMedia('(max-width: 767px)').matches) {
          return;
        }

        $ngFooterAccordion.find('.footer-menu-collapse.show').not(this).each(function () {
          if (window.bootstrap && window.bootstrap.Collapse) {
            window.bootstrap.Collapse.getOrCreateInstance(this, { toggle: false }).hide();
          }
        });
      });

      if (window.matchMedia('(max-width: 767px)').matches) {
        var $openPanels = $ngFooterAccordion.find('.footer-menu-collapse.show');
        $openPanels.not($openPanels.first()).each(function () {
          if (window.bootstrap && window.bootstrap.Collapse) {
            window.bootstrap.Collapse.getOrCreateInstance(this, { toggle: false }).hide();
          }
        });
      }
    }

		
	//   Code for next gen home page hero slider start
    $(".ng-hero-slider-v4").ifexists(function (elem) {
       // Function to trigger animation on current slide

	const isMobile = window.innerWidth < 768;

	$('.caption-title').each(function () {
      const rawHtml = $(this).html();

      // On mobile: wrap entire content in a single line
      if (isMobile) {
        const safe = DOMPurify.sanitize(rawHtml.trim(), { ALLOWED_TAGS: ['sup', 'sub', 'em', 'strong'], ALLOWED_ATTR: [] }); // Sanitize with no tags or attributes
        $(this).html(`<span class="caption-line-1">${safe}</span>`);
        return;
      }

      // Desktop/tablet: split on <br>
      const parts = rawHtml.split('<br>');
      let safeHTML = '';

      parts.forEach((line, index) => {
        const lineClass = `caption-line-${index + 1}`;
        const cleanLine = DOMPurify.sanitize(line.trim(), { ALLOWED_TAGS: ['sup', 'sub', 'em', 'strong'], ALLOWED_ATTR: [] }); // Sanitize with no tags or attributes
        safeHTML += `<span class="${lineClass}">${cleanLine}</span>`;
        if (index < parts.length - 1) {
          safeHTML += '<br>'; // Preserve line breaks
        }
      });

      // If there's only one part, ensure it's sanitized
      if (parts.length === 1) {
        safeHTML = `<span class="caption-line-1">${DOMPurify.sanitize(rawHtml.trim(), { ALLOWED_TAGS: ['sup', 'sub', 'em', 'strong'], ALLOWED_ATTR: [] })}</span>`;
      }

      $(this).html(safeHTML); // No need to sanitize again, already sanitized
    });

    function animateSlideElements() {
      const $slide = $('.ng-hero-slider-v4 .slick-current');
      const $title = $slide.find('.caption-title');
      const $lines = $title.find('span[class^="caption-line-"]');
      const $subtitle = $slide.find('.caption-sub-title');
      const $buttons = $slide.find('.ng-btn-arrow');

      // Remove animation classes before applying new ones
      $('.caption-title').removeClass('animate-arrow');
      $('span[class^="caption-line-"]').removeClass('animate');
      $('.caption-sub-title').removeClass('animate-subtitle');
      $('.ng-btn-arrow').removeClass('animate-btn');
      void $title[0].offsetWidth; // Trigger reflow to restart animation

      // Animate arrow
      $title.addClass('animate-arrow');

      // Super fast line-by-line animation
      let delay = 250; // Arrow finishes
      $lines.each(function (i, line) {
        setTimeout(() => {
          $(line).addClass('animate');
        }, delay);
        delay += 180; // Short delay per line
      });

      // Subtitle
      setTimeout(() => {
        $subtitle.addClass('animate-subtitle');

        // Buttons
        $buttons.each((i, btn) => {
          setTimeout(() => {
            $(btn).addClass('animate-btn');
          }, i * 120);
        });
      }, delay);
    }
        var slideWrapper = $(".full-wide-slider"),
          iframes = slideWrapper.find(".embed-player"),
          lazyImages = slideWrapper.find(".slide-image"),
          lazyCounter = 0;

        // When the slide is changing
        function changeSlide(slick, control) {
          var currentSlide, slideType, startTime, player, video;

          currentSlide = slick.find(".slick-current");
          slideType = currentSlide.attr("class").split(" ")[1];
          slideTheme = currentSlide.attr("class").split(" ")[2];
          player = currentSlide.find("iframe").get(0);
          startTime = currentSlide.data("video-start");
          if (slideTheme && slideTheme === "dark") {
            $(".ng-site-header").css("background", "rgba(255, 255, 255, 0.95)");
            $(".ng-featured-content").css(
              "background",
              "rgba(255, 255, 255, 0.95)"
            );
            $(".ng-hero-slider-v4").addClass("dark-arrow");
          } else {
            $(".ng-site-header").css("background", "rgba(255, 255, 255, 0.9)");
            $(".ng-featured-content").css(
              "background",
              "rgba(255, 255, 255, 0.8)"
            );
            $(".ng-hero-slider-v4").removeClass("dark-arrow");
          }
          if (slideType === "video") {
            video = currentSlide.children("video").get(0);
            if (video != null) {
              if (control === "play") {
                video.play();
              } else {
                video.pause();
              }
            }
          }
        }
        // DOM Ready
        $(function () {
          // Initialize
          slideWrapper.on("init", function (slick) {
            slick = $(slick.currentTarget);
            setTimeout(animateSlideElements, 100);
            setTimeout(function () {
              changeSlide(slick, "play");
            }, 1000);
          });
          slideWrapper.on("beforeChange", function (event, slick) {
            slick = $(slick.$slider);
            changeSlide(slick, "pause");
          });
          slideWrapper.on("afterChange", function (event, slick) {
            animateSlideElements();
            slick = $(slick.$slider);
            changeSlide(slick, "play");
          });
          slideWrapper.on(
            "lazyLoaded",
            function (event, slick, image, imageSource) {
              lazyCounter++;
              if (lazyCounter === lazyImages.length) {
                lazyImages.addClass("show");
                slideWrapper.slick("slickPlay");
              }
            }
          );
    
          //start the slider
          slideWrapper.slick({
            fade: true,
            autoplay: true /* this is the new line */,
            autoplaySpeed: 10000,
            lazyLoad: "ondemand",
            speed: 800,
            arrows: true,
            dots: true,
            // cssEase: "cubic-bezier(0.87, 0.03, 0.41, 0.9)",
            appendDots: $(".ng-hero-slider-v4-dots, .ng-progressBarContainer"),
            responsive: [
              {
                breakpoint: 480,
                settings: {
                  dots: false,
                  arrows: false,
                },
              },
            ],
          });
        });
        //ticking machine

        var percentTime;
        var tick;
        var time = 0.1;
        var progressBarIndex = 0;

        $(".progressBarContainer .progressBar").each(function (index) {
          var progress =
            "<div class='inProgress inProgress" + index + "'></div>";
          $(this).html(progress);
        });

        function startProgressbar() {
          resetProgressbar();
          percentTime = 0;
          tick = setInterval(interval, 20);
        }

        function interval() {
          if (
            $(
              '.ng-hero-slider-v4 .slick-track div[data-slick-index="' +
                progressBarIndex +
                '"]'
            ).attr("aria-hidden") === "true"
          ) {
            progressBarIndex = $(
              '.ng-hero-slider-v4 .slick-track div[aria-hidden="false"]'
            ).data("slickIndex");
            startProgressbar();
          } else {
            percentTime += 1 / (time + 5);
            $(".inProgress" + progressBarIndex).css({
              width: percentTime + "%",
            });
            $(".progressBarContainer .item").removeClass("bar-active");
            $(".inProgress" + progressBarIndex)
              .closest(".item")
              .addClass("bar-active");
            if (percentTime >= 100) {
              $(".single-item").slick("slickNext");
              progressBarIndex++;
              if (progressBarIndex > 1) {
                progressBarIndex = 0;
              }
              let videoHero = $(".ng-hero-slider-v4 .slick-active video");
              let noOfSlides = $(
                ".ng-hero-slider-v4 .progressBarContainer .item"
              ).length;
              if (noOfSlides > 1) {
                if (videoHero[0]) {
                  videoHero[0].pause();
                  videoHero[0].load();
                  videoHero[0].play();
                }
                if (videoHero[1]) {
                  videoHero[1].pause();
                  videoHero[1].load();
                  videoHero[1].play();
                }
              }
              startProgressbar();
            }
          }
        }

        function resetProgressbar() {
          $(".inProgress").css({
            width: 0 + "%",
          });
          clearInterval(tick);
        }
        startProgressbar();
        // End ticking machine

        $(".progressBarContainer .item").click(function () {
          clearInterval(tick);
          $(".progressBarContainer .item").removeClass("bar-active");
          $(this).addClass("bar-active");
          var goToThisIndex = $(this).find("span").data("slickIndex");
          $(".single-item").slick("slickGoTo", goToThisIndex, false);
          let videoHero = $(".ng-hero-slider-v4 .slick-active video");
          if (videoHero[0]) {
            videoHero[0].pause();
            videoHero[0].load();
            videoHero[0].play();
          }
          if (videoHero[1]) {
            videoHero[1].pause();
            videoHero[1].load();
            videoHero[1].play();
          }
          startProgressbar();
        });
      });
      
    });
  });
})(jQuery, Drupal);
