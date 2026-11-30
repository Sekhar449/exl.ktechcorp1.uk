(function () {
  'use strict';

  // --------------------------------------------------
  // NEWS TICKER (Flickity)
  // --------------------------------------------------

  var tickerSpeed = 1.1;
  var flickity = null;
  var isPaused = false;

  function startTicker(slideshowEl) {
    if (!slideshowEl || typeof Flickity === 'undefined') return;

    flickity = new Flickity(slideshowEl, {
      autoPlay: false,
      prevNextButtons: false,
      pageDots: true,
      draggable: true,
      wrapAround: true,
      selectedAttraction: 0.015,
      friction: 0.25
    });

    flickity.x = 0;

    function update() {
      if (isPaused || !flickity || !flickity.slides) return;

      flickity.x = (flickity.x - tickerSpeed) % flickity.slideableWidth;
      flickity.selectedIndex = flickity.dragEndRestingSelect();
      flickity.updateSelectedSlide();
      flickity.settle(flickity.x);

      window.requestAnimationFrame(update);
    }

    function pause() {
      isPaused = true;
    }

    function play() {
      if (window.innerWidth >= 768 && isPaused) {
        isPaused = false;
        window.requestAnimationFrame(update);
      }
    }

    slideshowEl.addEventListener('mouseenter', pause);
    slideshowEl.addEventListener('focusin', pause);
    slideshowEl.addEventListener('mouseleave', play);
    slideshowEl.addEventListener('focusout', play);

    flickity.on('dragStart', function () {
      isPaused = true;
    });

    if (window.innerWidth >= 769) {
      update();
    }
  }

  // --------------------------------------------------
  // GENERIC DROPDOWN (Reusable)
  // --------------------------------------------------

  function initDropdown(config, context) {
    var root = (context || document).querySelector(config.root);
    if (!root) return;

    var select = root.querySelector(config.select);
    var caret = root.querySelector(config.caret);
    var menu = root.querySelector(config.menu);
    var options = root.querySelectorAll(config.options);
    var selected = root.querySelector(config.selected);

    if (!select || !caret || !menu || !selected || options.length === 0) return;

    var storedValue = sessionStorage.getItem(config.storageKey);
    var defaultText = storedValue || options[0].textContent || 'Default Option';

    selected.textContent = defaultText;
    sessionStorage.setItem(config.storageKey, defaultText);

    options.forEach(function (item) {
      if (item.textContent === defaultText) {
        item.classList.add('active', 'hideVisibility');
      }
    });

    select.addEventListener('click', function () {
      caret.classList.toggle(config.caretRotate);
      menu.classList.toggle(config.menuOpen);
    });

    options.forEach(function (option) {
      option.addEventListener('click', function () {
        var value = option.textContent;

        sessionStorage.setItem(config.storageKey, value);
        selected.textContent = 'Loading...';

        setTimeout(function () {
          selected.textContent = value;

          options.forEach(function (opt) {
            opt.classList.remove('active', 'hideVisibility');
            if (opt.textContent === value) {
              opt.classList.add('active', 'hideVisibility');
            }
          });

          caret.classList.remove(config.caretRotate);
          menu.classList.remove(config.menuOpen);

        }, 500);
      });
    });

    window.addEventListener('click', function (e) {
      if (!root.contains(e.target)) {
        caret.classList.remove(config.caretRotate);
        menu.classList.remove(config.menuOpen);
      }
    });
  }

  // --------------------------------------------------
  // INIT (Drupal-safe timing)
  // --------------------------------------------------

  function initAll(context) {
    // Flickity
    var slideshowEl = (context || document).querySelector('.fd__news__section .js-slick-carousel');
    startTicker(slideshowEl);

    // Dropdown 1
    initDropdown({
      root: '.fd__news__section',
      select: '.select_option',
      caret: '.caret_dia',
      menu: '.menu1',
      options: '.menu1 li',
      selected: '.selected_option',
      storageKey: 'dropdownText',
      caretRotate: 'caret-rotate',
      menuOpen: 'menu-open'
    }, context);

    // Dropdown 2 (Insight)
    initDropdown({
      root: '.fd__news__section',
      select: '.select_option_insight',
      caret: '.caret_dia_insight',
      menu: '.menu1_insight',
      options: '.menu1_insight li',
      selected: '.selected_option_insight',
      storageKey: 'dropdownText_1',
      caretRotate: 'caret-rotate_insight',
      menuOpen: 'menu-open_insight'
    }, context);
  }

  // --------------------------------------------------
  // DOM Ready
  // --------------------------------------------------

  document.addEventListener('DOMContentLoaded', function () {
    initAll(document);
  });

})();
