window.__customWmTopLoaded = true;
 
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
  
  function initSlick() {
    if (typeof window.jQuery === "undefined" || typeof jQuery.fn.slick === "undefined") {
      return;
    }
 
    var isDesktop = window.matchMedia("(min-width: 1200px)").matches;
 
    if (isDesktop && jQuery(".hero-media-slider").hasClass("slick-initialized")) {
      jQuery(".hero-media-slider").slick("unslick");
    }
 
    if (!jQuery(".testimonials-slider").hasClass("slick-initialized")) {
      jQuery(".testimonials-slider").slick({
        arrows: true,
        dots: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        mobileFirst: true,
        responsive: [
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 2
            }
          }
        ]
      });
    }
 
    if (!jQuery(".logos-slider").hasClass("slick-initialized")) {
      jQuery(".logos-slider").slick({
        arrows: false,
        dots: false,
        slidesToShow: 2,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2200,
        mobileFirst: true,
        responsive: [
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 4
            }
          },
          {
            breakpoint: 1200,
            settings: {
              slidesToShow: 5
            }
          }
        ]
      });
    }
 
   
   
/* ============================================================
   IND2 — Industries Figma Redesign slider
   ============================================================ */
   (function () {
    'use strict';
 
    function initInd2() {
      var panels = document.querySelectorAll('.ind2-panel');
 
      panels.forEach(function (panel) {
        var track = panel.querySelector('.ind2-slider-track');
        var slides = panel.querySelectorAll('.ind2-slide');
        var prevBtns = panel.querySelectorAll('.ind2-prev');
        var nextBtns = panel.querySelectorAll('.ind2-next');
        var arrowWraps = panel.querySelectorAll('.ind2-arrows');
        var total = slides.length;
        var current = 0;
 
        // Hide the prev/next arrows entirely when there's nothing to slide to,
        // and make sure they're shown again when there is more than one slide.
        arrowWraps.forEach(function (wrap) {
          wrap.style.display = total > 1 ? '' : 'none';
        });
 
        if (!track || total === 0 || prevBtns.length === 0 || nextBtns.length === 0) {
          return;
        }
 
        if (total <= 1) {
          return;
        }
 
        function goTo(idx) {
          current = Math.max(0, Math.min(idx, total - 1));
          track.style.transform = 'translateX(-' + (current * 100) + '%)';
          prevBtns.forEach(function (btn) {
            btn.disabled = current === 0;
          });
          nextBtns.forEach(function (btn) {
            btn.disabled = current === total - 1;
          });
        }
 
        prevBtns.forEach(function (btn) {
          btn.addEventListener('click', function () { goTo(current - 1); });
        });
        nextBtns.forEach(function (btn) {
          btn.addEventListener('click', function () { goTo(current + 1); });
        });
 
        goTo(0);
 
        // Reset when tab switches
        panel._ind2Reset = function () { goTo(0); };
      });
 
      // Tab switching
      var tabs = document.querySelectorAll('.ind2-tab');
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var ind = tab.dataset.ind;
 
          // Deactivate all tabs
          tabs.forEach(function (t) {
            t.classList.remove('active');
            t.setAttribute('aria-selected', 'false');
          });
 
          // Deactivate all panels
          panels.forEach(function (p) { p.classList.remove('active'); });
 
          // Activate clicked tab + panel
          tab.classList.add('active');
          tab.setAttribute('aria-selected', 'true');
 
          var target = document.getElementById('ind2-panel-' + ind);
          if (target) {
            target.classList.add('active');
            if (typeof target._ind2Reset === 'function') {
              target._ind2Reset();
            }
          }
        });
      });
    }
 
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initInd2);
    } else {
      initInd2();
    }
  })();
 
 
    if (!jQuery(".capabilities-slider").hasClass("slick-initialized")) {
      jQuery(".capabilities-slider").slick({
        arrows: false,
        dots: true,
        slidesToScroll: 1,
        infinite: false,
        mobileFirst: true,
        responsive: [
          {
            breakpoint: 1200,
            settings: "unslick",
 
          },
          {
            breakpoint: 600, // Tablet
            settings: {
                slidesToShow: 2.1
            }
          },
          {
              breakpoint: 320, // Mobile
              settings: {
                  slidesToShow: 1.1
              }
          }
        ]
      });
    }

    if (!jQuery(".success-slider").hasClass("slick-initialized")) {
      jQuery(".success-slider").slick({
        arrows: true,
        dots: true,
        slidesToScroll: 1,
        slidesToShow: 2.25,
        infinite: false,
        responsive: [
          {
            breakpoint: 1200,
            slidesToShow: 2.25
 
          },
          {
            breakpoint: 600, // Tablet
            settings: {
                slidesToShow: 2.1
            }
          },
          {
              breakpoint: 320, // Mobile
              settings: {
                  slidesToShow: 1.1
              }
          }
        ]
      });
    }

    if (!jQuery(".wm-solution-listing-carousel").hasClass("slick-initialized")) {
      jQuery(".wm-solution-listing-carousel").slick({
        arrows: true,
        dots: true,
        slidesToScroll: 1,
        slidesToShow: 4,
        infinite: false,
        speed: 300,
        responsive: [
          {
            breakpoint: 1200,
            settings: {
              slidesToShow: 4,
              slidesToScroll: 1
            }
          },
          {
            breakpoint: 600, // Tablet
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1
            }
          },
          {
            breakpoint: 320, // Mobile
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1
            }
          }
        ]
      });
    }
 
    if (!jQuery(".exl-sets-us-apart-slider").hasClass("slick-initialized")) {
      jQuery(".exl-sets-us-apart-slider").slick({
        arrows: false,
        dots: true,
        slidesToScroll: 1,
        infinite: false,
        mobileFirst: true,
        responsive: [
          {
            breakpoint: 1200,
            settings: "unslick",
 
          },
          {
            breakpoint: 600, // Tablet
            settings: {
                slidesToShow: 2.1
            }
          },
          {
              breakpoint: 320, // Mobile
              settings: {
                  slidesToShow: 1.1
              }
          }
        ]
      });
    }

    if (!jQuery(".wm-operate-slider").hasClass("slick-initialized")) {
        jQuery(".wm-operate-slider").slick({
          arrows: false,
          dots: true,
          slidesToScroll: 1,
          infinite: false,
          mobileFirst: true,
          responsive: [
            {
              breakpoint: 1200,
              settings: "unslick",

            },
            {
              breakpoint: 600, // Tablet
              settings: {
                  slidesToShow: 2.1
              }
            },
            {
                breakpoint: 320, // Mobile
                settings: {
                    slidesToShow: 1.1
                }
            }
          ]
        });
    }


 
    if (!jQuery(".banner-video-slider").hasClass("slick-initialized")) {
      jQuery(".banner-video-slider").slick({
        arrows: true,
        dots: false,
        infinite: false,
        speed: 350,
        slidesToShow: 1,
        slidesToScroll: 1,
        prevArrow: jQuery(".banner-video-arrow-prev"),
        nextArrow: jQuery(".banner-video-arrow-next"),
      });
    }  
   
    if (!jQuery(".exl-leadership__carousel").hasClass("slick-initialized")) {
      jQuery(".exl-leadership__carousel").slick({
        arrows: false,
        dots: true,
        infinite: false,
        slidesToShow: 1.12,
        slidesToScroll: 1,
        variableWidth: true,
        mobileFirst: true,
        responsive: [
          {
            breakpoint: 1200,
            settings: "unslick",
 
          },          
          {
            breakpoint: 768,
            settings: {
              dots: false,
              slidesToShow: 3.5
            }
          }
        ]
      });
    }
 
   
  }
 
  window.addEventListener("load", function () {
    initSlick();
    // Slick can't measure hidden tab panes — recalculate on tab show
    jQuery(document).on("shown.bs.tab", "[data-bs-toggle='tab']", function (e) {
      var target = jQuery(e.target).attr("data-bs-target");
      jQuery(target).find(".industry-case-slider").slick("setPosition");
    });
  });
  window.addEventListener("resize", initSlick);
 
  // Video play button for banner video slider
  const allSlideControllers = [];
 
  document.querySelectorAll('.video-slide').forEach((slide) => {
      const video = slide.querySelector('video');
      const youtube = slide.querySelector(
          'iframe[src*="youtube.com/embed"], iframe[src*="youtube-nocookie.com/embed"]'
      );
      const vimeo = slide.querySelector(
          'iframe[src*="player.vimeo.com"]'
      );
 
      const playBtn = slide.querySelector('.banner-video-arrow-play');
 
      if (!video && !youtube && !vimeo) return;
 
      let isPlayingFullVideo = false;
 
      // Vimeo player - wait for SDK if it hasn't loaded yet
      let vimeoPlayer = null;
      function initVimeoPlayer() {
          if (!vimeo) return;
          if (window.Vimeo && window.Vimeo.Player) {
              vimeoPlayer = new Vimeo.Player(vimeo);
          } else {
              setTimeout(initVimeoPlayer, 100);
          }
      }
      initVimeoPlayer();
 
      // YouTube helper
      function youtubeCommand(command, args = []) {
          if (!youtube || !youtube.contentWindow) return;
 
          youtube.contentWindow.postMessage(JSON.stringify({
              event: 'command',
              func: command,
              args: args
          }), '*');
      }
 
      // Pauses THIS slide's full playback (used when another slide starts playing)
      function pauseThisFullVideo() {
          if (!isPlayingFullVideo) return;
          isPlayingFullVideo = false;
 
          if (video) {
              video.pause();
          }
          else if (youtube) {
              youtubeCommand('pauseVideo');
          }
          else if (vimeoPlayer) {
              vimeoPlayer.pause().catch((error) => {
                  console.error('[Vimeo] Error auto-pausing on other slide play:', error);
              });
          }
 
          if (playBtn) playBtn.style.display = '';
          if (video) video.controls = false;
      }
 
      allSlideControllers.push({ slide, pauseThisFullVideo });
 
      // // Hover preview - play muted, resume from last position
      // slide.addEventListener('mouseenter', () => {
      //     if (isPlayingFullVideo) return;
 
      //     if (video) {
      //         video.muted = true;
      //         video.play();
      //     }
      //     else if (youtube) {
      //         youtubeCommand('mute');
      //         youtubeCommand('playVideo');
      //     }
      //     else if (vimeoPlayer) {
      //         vimeoPlayer
      //             .setMuted(true)
      //             .then(() => vimeoPlayer.play())
      //             .catch((error) => {
      //                 console.error('[Vimeo] Error playing preview:', error);
      //             });
      //     }
      // });
 
      // // Stop preview - pause, keep position (do NOT reset)
      // slide.addEventListener('mouseleave', () => {
      //     if (isPlayingFullVideo) return;
 
      //     if (video) {
      //         video.pause();
      //     }
      //     else if (youtube) {
      //         youtubeCommand('pauseVideo');
      //     }
      //     else if (vimeoPlayer) {
      //         vimeoPlayer
      //             .pause()
      //             .catch((error) => {
      //                 console.error('[Vimeo] Error pausing preview:', error);
      //             });
      //     }
      // });
 
      // Full play - unmuted, pauses every other slide
      if (playBtn) {
          playBtn.addEventListener('click', () => {
              isPlayingFullVideo = true;
              playBtn.style.display = 'none';
 
              allSlideControllers.forEach((ctrl) => {
                  if (ctrl.slide !== slide) ctrl.pauseThisFullVideo();
              });
 
              if (video) {
                  video.muted = true;
                  video.controls = true;
                  video.loop = false;
                  video.currentTime = 0;

                  const playPromise = video.play();
                  if (playPromise && typeof playPromise.then === 'function') {
                    playPromise
                      .then(() => {
                        video.muted = false;
                      })
                      .catch((error) => {
                        console.error('[Banner video] Error starting playback:', error);
                        playBtn.style.display = '';
                        isPlayingFullVideo = false;
                      });
                  } else {
                    video.muted = false;
                  }
              }
              else if (youtube) {
                  youtubeCommand('unMute');
                  youtubeCommand('playVideo');
              }
              else if (vimeoPlayer) {
                  vimeoPlayer
                      .pause()
                      .then(() => vimeoPlayer.setMuted(false))
                      .then(() => vimeoPlayer.setVolume(1))
                      .then(() => vimeoPlayer.play())
                      .catch((error) => {
                          console.error('[Vimeo] Error in pause-unmute-play chain:', error);
                      });
              }
          });
      }
  });
 
 
  window.addEventListener("load", function () {
    initSlick();
    bindTickerDotControls();
    syncBenefitsState();
    bindBenefitsAccordion();
    // Slick can't measure hidden tab panes — recalculate on tab show
    jQuery(document).on("shown.bs.tab", "[data-bs-toggle='tab']", function (e) {
      var target = jQuery(e.target).attr("data-bs-target");
      jQuery(target).find(".industry-case-slider").slick("setPosition");
    });
  });
  window.addEventListener("resize", function () {
    initSlick();
    syncBenefitsState();
  });
 
})();
 
 
// Guaranteed runtime binding for BS5 AI Search in header block output.
window.__customWmBs5SearchToggleLoaded = true;
 
var aiSearchMobileQuery = window.matchMedia('(max-width: 1199.98px)');
var aiSearchBlockSelector = '.exl-custom-gpt-non-streamed-block-form.block.block-exl-custom-gpt-non-streamed.block-exl-custom-gpt-non-streamed-block';
var aiSearchOriginalPlacement = null;
 
function getAiSearchBlock() {
  return document.querySelector(aiSearchBlockSelector);
}
 
function getAiSearchMobileMount() {
  return document.querySelector('.exl-mobile-ai-search-mount');
}
 
function rememberAiSearchPlacement(block) {
  if (!block || aiSearchOriginalPlacement) {
    return;
  }
 
  aiSearchOriginalPlacement = {
    parent: block.parentNode,
    nextSibling: block.nextSibling
  };
}
 
function moveAiSearchBlockForViewport() {
  var block = getAiSearchBlock();
  var mobileMount = getAiSearchMobileMount();
 
  if (!block || !mobileMount) {
    return;
  }
 
  rememberAiSearchPlacement(block);
 
  if (aiSearchMobileQuery.matches) {
    if (block.parentNode !== mobileMount) {
      mobileMount.appendChild(block);
    }
    return;
  }
 
  if (!aiSearchOriginalPlacement || !aiSearchOriginalPlacement.parent) {
    return;
  }
 
  if (aiSearchOriginalPlacement.nextSibling && aiSearchOriginalPlacement.nextSibling.parentNode === aiSearchOriginalPlacement.parent) {
    aiSearchOriginalPlacement.parent.insertBefore(block, aiSearchOriginalPlacement.nextSibling);
  }
  else {
    aiSearchOriginalPlacement.parent.appendChild(block);
  }
}
 
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', moveAiSearchBlockForViewport);
}
else {
  moveAiSearchBlockForViewport();
}
 
aiSearchMobileQuery.addEventListener('change', moveAiSearchBlockForViewport);
 
document.addEventListener('click', function (event) {
  function setDisplay(selector, value) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.style.display = value;
    });
  }
 
  var openBtn = event.target.closest('.search-item-outer .search-btn.data-ai-search');
  if (openBtn) {
    event.preventDefault();
    moveAiSearchBlockForViewport();
    setDisplay('.search-item-outer .search-item', 'none');
    setDisplay('.search-item-outer li:not(.search-item)', 'none');
    setDisplay('.menu.main-menu', 'none');
    setDisplay('.mb-xl-0', 'none');
    setDisplay('.ms-xl-auto', 'none');
    setDisplay('#exl-custom-gpt-block-form .ng_mainSearchBox, #exl-custom-gpt-non-streamed-block-form .ng_mainSearchBox', 'block');
    // var mainNav = document.querySelector('#exlMainNav');
    // if (mainNav) {
    //   mainNav.classList.remove('show');
    // }
    // return;
  }
 
  var closeBtn = event.target.closest('.fd_close_mainSearch, .fd_close_mainSearch_2');
  if (closeBtn) {
    setDisplay('#exl-custom-gpt-block-form .ng_mainSearchBox, #exl-custom-gpt-non-streamed-block-form .ng_mainSearchBox', 'none');
    setDisplay('.search-item-outer .search-item', '');
    setDisplay('.search-item-outer li:not(.search-item)', '');
    setDisplay('.menu.main-menu', '');
    setDisplay('.mb-xl-0', '');
    setDisplay('.ms-xl-auto', '');
  }
}, true);
 
// Keep orange active state in sync for any offerings list.
document.addEventListener('click', function (event) {
  const clickedLink = event.target.closest('.js-offerings-active-toggle .offerings-link');
  if (!clickedLink) {
    return;
  }
 
  const activeScope = clickedLink.closest('.resources-grid') || clickedLink.closest('.mega-menu') || document;
 
  activeScope.querySelectorAll('.js-offerings-active-toggle .offerings-link').forEach(function (link) {
    link.classList.remove('active');
    link.setAttribute('aria-selected', 'false');
  });
 
  clickedLink.classList.add('active');
  clickedLink.setAttribute('aria-selected', 'true');
}, true);
 
// mega menu
const mobileMegaMenuQuery = window.matchMedia('(max-width: 1199.98px)');
 
function isMobileMegaMenuMode() {
  return mobileMegaMenuQuery.matches;
}
 
document.querySelectorAll('.nav-item.exl-megamenu-wrapper').forEach(item => {
  const trigger = item.querySelector(':scope > .nav-link');
  const megaMenu = item.querySelector('.mega-menu');
 
  if (!trigger || !megaMenu) {
    return;
  }
 
  trigger.addEventListener('click', (event) => {
    if (!isMobileMegaMenuMode()) {
      return;
    }
 
    event.preventDefault();
    event.stopPropagation();
 
    const isOpening = !megaMenu.classList.contains('active');
 
    closeMegaMenu();
 
    if (isOpening) {
      megaMenu.classList.add('active');
      const logoOuter = document.querySelector('.logo-outer');
      if (logoOuter) {
        logoOuter.classList.add('d-none');
      }
    }
  });
 
  megaMenu.addEventListener('click', (event) => {
    if (!isMobileMegaMenuMode()) {
      return;
    }
 
    event.stopPropagation();
  });
});
 
document.querySelectorAll('.back-to-main-menu, .close-menu').forEach(button => {
  button.addEventListener('click', closeMegaMenu);
});
 
document.addEventListener('click', closeMegaMenu);
 
function closeMegaMenu(event) {
  if (!isMobileMegaMenuMode()) {
    return;
  }
 
  if (event) {
    event.stopPropagation();
  }
 
  // Hide all mega menus
  document.querySelectorAll('.mega-menu').forEach(menu => {
    menu.classList.remove('active');
  });
 
  // Remove test class from logo
  const logoOuter = document.querySelector('.logo-outer');
  if (logoOuter) {
    logoOuter.classList.remove('d-none');
  }
}
 
mobileMegaMenuQuery.addEventListener('change', function (event) {
  if (!event.matches) {
    document.querySelectorAll('.mega-menu').forEach(menu => {
      menu.classList.remove('active');
    });
 
    const logoOuter = document.querySelector('.logo-outer');
    if (logoOuter) {
      logoOuter.classList.remove('d-none');
    }
  }
});
 
function initInsightsCarousel() {
  document.querySelectorAll('[data-insights-carousel]').forEach((carousel) => {
    const cards = Array.from(
      carousel.querySelectorAll('[data-insight-slide]')
    );

    let activeIndex = 0;
    let timer;

    if (cards.length < 2) return;

    const setActiveCard = (index) => {
      activeIndex = index % cards.length;

      cards.forEach((card, cardIndex) => {
        const isActive = cardIndex === activeIndex;

        card.classList.toggle('is-active', isActive);
        card.setAttribute('aria-current', isActive ? 'true' : 'false');
      });
    };

    const start = () => {
      clearInterval(timer);

      timer = setInterval(() => {
        setActiveCard(activeIndex + 1);
      }, 5000);
    };

    const stop = () => {
      clearInterval(timer);
    };

    // Hover individual card
    cards.forEach((card, cardIndex) => {

      card.addEventListener('mouseenter', () => {
        stop();

        // Only hovered card should have active UI
        cards.forEach((item) => {
          item.classList.remove('is-active');
        });

        card.classList.add('is-active');
      });

      card.addEventListener('mouseleave', () => {
        // Restore actual slider active card
        cards.forEach((item, index) => {
          item.classList.toggle('is-active', index === activeIndex);
        });
      });

    });

    // Restart autoplay when leaving complete carousel
    carousel.addEventListener('mouseleave', () => {
      setActiveCard(activeIndex);
      start();
    });

    // Touch handling
    carousel.addEventListener('touchstart', stop, {
      passive: true
    });

    carousel.addEventListener('touchend', start, {
      passive: true
    });

    // Click handling
    carousel.addEventListener('click', (event) => {
      const card = event.target.closest('[data-insight-slide]');

      if (!card) return;

      setActiveCard(cards.indexOf(card));
      start();
    });

    setActiveCard(0);
    start();
  });
}
 
initInsightsCarousel();

  /*below js is used for challenges solutions component
     and script can be used in feature Start  Added by : ShrikantW 


  document.querySelectorAll("[data-attribute-id]").forEach((trigger) => {
    
    trigger.addEventListener("click", function () {
        const id = trigger.dataset.attributeId;
        const cards = document.querySelectorAll('.wm-solutions-showcase__item');

        cards.forEach((card) => {

            const isActive = card.dataset.cardId === id;

            card.classList.toggle('active', isActive);

            if(isActive) {

                const cardPosition = card.getBoundingClientRect().top + window.pageYOffset;

                window.scrollTo({
                    top: cardPosition - 100,
                    behavior: 'smooth'
                })

            }

        });

    });

  });

  /*above js is used for challenges solutions Ends */


  (() => {
      'use strict';

      const initSolutionsShowcase = () => {
        const component = document.querySelector('.wm-solutions-showcase');
        if (!(component instanceof HTMLElement)) return;

        const viewport = component.querySelector('.wm-solutions-showcase__viewport');
        if (!(viewport instanceof HTMLElement)) return;

        const items = Array.from(component.querySelectorAll('.wm-solutions-showcase__item'))
          .filter((item) => item instanceof HTMLElement);
        const dots = Array.from(component.querySelectorAll('.wm-solutions-showcase__dot'))
          .filter((dot) => dot instanceof HTMLButtonElement);

        if (items.length === 0) return;

        let activeIndex = 0;
        let rafId = 0;

        const setActive = (index) => {
          if (!Number.isInteger(index)) return;

          activeIndex = Math.max(0, Math.min(index, items.length - 1));
          dots.forEach((dot, dotIndex) => {
            const isActive = dotIndex === activeIndex;
            dot.classList.toggle('is-active', isActive);
            dot.setAttribute('aria-current', isActive ? 'true' : 'false');
          });
        };

        const goTo = (index) => {
          if (!Number.isInteger(index)) return;

          const targetItem = items[index];
          if (!(targetItem instanceof HTMLElement)) return;

          const reduceMotion = typeof window.matchMedia === 'function'
            && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

          targetItem.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: 'nearest',
            inline: 'start'
          });
          setActive(index);
        };

        dots.forEach((dot, index) => {
          dot.addEventListener('click', () => goTo(index));
        });

        viewport.addEventListener('keydown', (event) => {
          if (!(event instanceof KeyboardEvent)) return;

          if (event.key === 'ArrowRight') { event.preventDefault(); goTo(activeIndex + 1); }
          if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(activeIndex - 1); }
          if (event.key === 'Home') { event.preventDefault(); goTo(0); }
          if (event.key === 'End') { event.preventDefault(); goTo(items.length - 1); }
        });

        viewport.addEventListener('scroll', () => {
          if (rafId) window.cancelAnimationFrame(rafId);

          rafId = window.requestAnimationFrame(() => {
            const viewportRect = viewport.getBoundingClientRect();
            if (!viewportRect) return;

            let nearestIndex = 0;
            let nearestDistance = Number.POSITIVE_INFINITY;

            items.forEach((item, index) => {
              const itemRect = item.getBoundingClientRect();
              const distance = Math.abs(itemRect.left - viewportRect.left);
              if (distance < nearestDistance) {
                nearestDistance = distance;
                nearestIndex = index;
              }
            });

            setActive(nearestIndex);
          });
        }, { passive: true });
      };

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSolutionsShowcase, { once: true });
      } else {
        initSolutionsShowcase();
      }
    })();

  

/* Dynamic, single-card carousel with synchronized progress controls. */
(function () {
  'use strict';

  function initAchievementCarousel() {
    document.querySelectorAll('[id="dataModernizationCarousel"]').forEach(setupAchievementCarousel);
  }

  function setupAchievementCarousel(carousel) {
    if (carousel.dataset.achievementInitialized) {
      return;
    }

    var track = carousel.querySelector('.achievement-carousel__track');
    var viewport = carousel.querySelector('.achievement-carousel__viewport');
    var isPartnerCarousel = carousel.classList.contains('wmd-success-component');
    var stepsContainer = carousel.querySelector('.achievement-carousel__steps');
    var previousButton = carousel.querySelector('.achievement-carousel__control--prev');
    var nextButton = carousel.querySelector('.achievement-carousel__control--next');

    if (!track || !viewport || !stepsContainer || !previousButton || !nextButton) {
      return;
    }

    carousel.dataset.achievementInitialized = 'true';
    var observer;
    var destroyCarousel;

    function buildCarousel() {
      if (destroyCarousel) {
        destroyCarousel();
      }

      var slideSelector = isPartnerCarousel ? '.wmdp-success-card' : '.achievement-carousel__slide:not([data-achievement-clone])';
      var slides = Array.prototype.slice.call(track.querySelectorAll(slideSelector));
      var total = slides.length;
      var current = 0;
      var isAnimating = false;
      var animationTimer;
      var steps;

      if (total === 0) {
        stepsContainer.replaceChildren();
        previousButton.disabled = true;
        nextButton.disabled = true;
        track.style.transform = 'translate3d(0, 0, 0)';
        observer.observe(track, { childList: true });
        return;
      }

      observer.disconnect();
      track.querySelectorAll('[data-achievement-clone]').forEach(function (clone) { clone.remove(); });
      stepsContainer.replaceChildren();
      stepsContainer.style.setProperty('--achievement-step-count', total);

      slides.forEach(function (slide, index) {
        var step = document.createElement('button');
        step.className = 'achievement-carousel__step';
        step.type = 'button';
        step.dataset.achievementSlide = index;
        step.setAttribute('aria-label', 'Show achievement ' + (index + 1));
        stepsContainer.appendChild(step);
      });
      steps = stepsContainer.querySelectorAll('.achievement-carousel__step');

      function getStepSize() {
        return slides[0].getBoundingClientRect().width + (Number.parseFloat(window.getComputedStyle(track).columnGap) || 0);
      }

      function getMaximumOffset() {
        var gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
        return Math.max(0, total * getStepSize() - gap - viewport.clientWidth);
      }

      function getLastIndex() {
        return isPartnerCarousel ? Math.max(0, Math.ceil((getMaximumOffset() - 0.5) / getStepSize())) : total - 1;
      }

      function getCurrentOffset() {
        return isPartnerCarousel ? Math.min(current * getStepSize(), getMaximumOffset()) : current * getStepSize();
      }

      function positionTrack(animate) {
        track.style.transition = animate ? '' : 'none';
        track.style.transform = 'translate3d(-' + getCurrentOffset() + 'px, 0, 0)';
        if (!animate) {
          track.offsetHeight;
          track.style.transition = '';
        }
      }

      function setActiveStep() {
        var lastIndex = getLastIndex();
        stepsContainer.style.setProperty('--achievement-step-count', lastIndex + 1);
        steps.forEach(function (step, index) {
          var active = index === current;
          step.hidden = index > lastIndex;
          step.classList.toggle('is-active', active);
          step.toggleAttribute('aria-current', active);
        });
      }

      function setArrowState() {
        previousButton.disabled = current === 0;
        nextButton.disabled = current === getLastIndex();
      }

      function goTo(index) {
        index = Math.max(0, Math.min(index, getLastIndex()));
        if (isAnimating || index === current) {
          return;
        }
        current = index;
        isAnimating = true;
        window.clearTimeout(animationTimer);
        animationTimer = window.setTimeout(function () { isAnimating = false; }, 700);
        setActiveStep();
        setArrowState();
        positionTrack(true);
      }

      function moveBy(offset) {
        if (isAnimating) {
          return;
        }
        var target = current + offset;
        if (target < 0 || target > getLastIndex()) {
          return;
        }
        goTo(target);
      }

      var touchStartX = 0;
      var touchStartY = 0;
      var touchDeltaX = 0;
      var touchDeltaY = 0;
      var isDragging = false;

      function onTouchStart(event) {
        if (event.touches && event.touches.length > 1) {
          return;
        }

        var touch = event.touches ? event.touches[0] : event;
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
        touchDeltaX = 0;
        touchDeltaY = 0;
        isDragging = true;
        track.style.transition = 'none';
      }

      function onTouchMove(event) {
        if (!isDragging) {
          return;
        }

        var touch = event.touches ? event.touches[0] : event;
        touchDeltaX = touch.clientX - touchStartX;
        touchDeltaY = touch.clientY - touchStartY;

        if (Math.abs(touchDeltaX) < Math.abs(touchDeltaY)) {
          return;
        }

        event.preventDefault();

        var baseOffset = -getCurrentOffset();
        var dragOffset = touchDeltaX;

        if (current === 0 && dragOffset > 0) {
          dragOffset *= 0.18;
        }

        if (current === getLastIndex() && dragOffset < 0) {
          dragOffset *= 0.18;
        }

        track.style.transform = 'translate3d(' + (baseOffset + dragOffset) + 'px, 0, 0)';
      }

      function onTouchEnd() {
        if (!isDragging) {
          return;
        }

        isDragging = false;
        var threshold = Math.min(70, getStepSize() * 0.35);

        if (Math.abs(touchDeltaX) > threshold) {
          if (touchDeltaX < 0 && current < getLastIndex()) {
            moveBy(1);
          } else if (touchDeltaX > 0 && current > 0) {
            moveBy(-1);
          } else {
            positionTrack(true);
          }
          return;
        }

        positionTrack(true);
      }

      function onTransitionEnd(event) {
        if (event.target === track) {
          window.clearTimeout(animationTimer);
          isAnimating = false;
        }
      }

      function onStepClick(event) { goTo(Number(event.currentTarget.dataset.achievementSlide)); }
      function onPreviousClick() { moveBy(-1); }
      function onNextClick() { moveBy(1); }
      function onResize() {
        window.clearTimeout(animationTimer);
        isAnimating = false;
        current = Math.min(current, getLastIndex());
        setActiveStep();
        setArrowState();
        positionTrack(false);
      }

      track.addEventListener('transitionend', onTransitionEnd);
      track.addEventListener('touchstart', onTouchStart, { passive: true });
      track.addEventListener('touchmove', onTouchMove, { passive: false });
      track.addEventListener('touchend', onTouchEnd, { passive: true });
      track.addEventListener('touchcancel', onTouchEnd, { passive: true });
      previousButton.addEventListener('click', onPreviousClick);
      nextButton.addEventListener('click', onNextClick);
      steps.forEach(function (step) { step.addEventListener('click', onStepClick); });
      window.addEventListener('resize', onResize);
      setActiveStep();
      setArrowState();
      positionTrack(false);

      destroyCarousel = function () {
        window.clearTimeout(animationTimer);
        track.removeEventListener('transitionend', onTransitionEnd);
        track.removeEventListener('touchstart', onTouchStart);
        track.removeEventListener('touchmove', onTouchMove);
        track.removeEventListener('touchend', onTouchEnd);
        track.removeEventListener('touchcancel', onTouchEnd);
        previousButton.removeEventListener('click', onPreviousClick);
        nextButton.removeEventListener('click', onNextClick);
        steps.forEach(function (step) { step.removeEventListener('click', onStepClick); });
        window.removeEventListener('resize', onResize);
      };
      observer.observe(track, { childList: true });
    }

    observer = new MutationObserver(function (mutations) {
      var realSlideChanged = mutations.some(function (mutation) {
        return Array.prototype.some.call(mutation.addedNodes, function (node) {
          return node.nodeType === 1 && !node.hasAttribute('data-achievement-clone');
        }) || Array.prototype.some.call(mutation.removedNodes, function (node) {
          return node.nodeType === 1 && !node.hasAttribute('data-achievement-clone');
        });
      });
      if (realSlideChanged) {
        buildCarousel();
      }
    });

    buildCarousel();
  }

  if (typeof Drupal !== 'undefined') {
    Drupal.behaviors.partnerSuccessCarousel = {
      attach: function () { initAchievementCarousel(); }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAchievementCarousel);
  } else {
    initAchievementCarousel();
  }
})();

function initSlick() {
  if (typeof window.jQuery === "undefined" || typeof jQuery.fn.slick === "undefined") {
    return;
  }

  var isDesktop = window.matchMedia("(min-width: 1200px)").matches;

  // if (!isDesktop && !jQuery(".hero-media-slider").hasClass("slick-initialized")) {
  //   jQuery(".hero-media-slider").slick({
  //     arrows: false,
  //     dots: true,
  //     slidesToShow: 1.15,
  //     slidesToScroll: 1,
  //     infinite: false,
  //     mobileFirst: true
  //   });
  // }

  if (isDesktop && jQuery(".hero-media-slider").hasClass("slick-initialized")) {
    jQuery(".hero-media-slider").slick("unslick");
  }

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

  if (!jQuery(".testimonials-slider").hasClass("slick-initialized")) {
    jQuery(".testimonials-slider").slick({
      arrows: true,
      dots: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      mobileFirst: true,
      responsive: [
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 2
          }
        }
      ]
    });
  }

  if (!jQuery(".logos-slider").hasClass("slick-initialized")) {
    jQuery(".logos-slider").slick({
      arrows: false,
      dots: false,
      slidesToShow: 2,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 2200,
      mobileFirst: true,
      responsive: [
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 4
          }
        },
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 5
          }
        }
      ]
    });
  }

  // Industry case-study sliders (one per tab pane)
  jQuery(".industry-case-slider").each(function () {
    if (!jQuery(this).hasClass("slick-initialized")) {
      jQuery(this).slick({
        arrows: true,
        dots: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: false,
        responsive: [
          {
            breakpoint: 600, // Tablet
            settings: {
                slidesToShow: 1
            }
          },
          {
              breakpoint: 320, // Mobile
              settings: {
                  slidesToShow: 1
              }
          }
        ]
      });
    }
  });

  if (!jQuery(".capabilities-slider").hasClass("slick-initialized")) {
    jQuery(".capabilities-slider").slick({
      arrows: false,
      dots: true,
      slidesToScroll: 1,
      infinite: false,
      mobileFirst: true,
      responsive: [
        {
          breakpoint: 1200,
          settings: "unslick",

        },
        {
          breakpoint: 600, // Tablet
          settings: {
              slidesToShow: 2.1
          }
        },
        {
            breakpoint: 320, // Mobile
            settings: {
                slidesToShow: 1.1
            }
        }
      ]
    });
  }

  if (!jQuery(".partners-carousel").hasClass("slick-initialized")) {
    jQuery(".partners-carousel").slick({
      arrows: true,
      dots: false,
      infinite: false,
      speed: 350,
      slidesToShow: 3,
      slidesToScroll: 1,
      prevArrow: jQuery(".partners-arrow-prev"),
      nextArrow: jQuery(".partners-arrow-next"),
      responsive: [
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 2.2
          }
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1.55,
            slidesToScroll: 2,
            arrows: false,
            dots: true
          }
        }
      ]
    });
  }
}
