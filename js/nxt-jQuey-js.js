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
      //utm code start
    if($(".nxt-ai-hero-content").length){
       var ALLOWED_PARAMS = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_term',
      'utm_content'
    ];

    var pageParams = new URLSearchParams(window.location.search);

    $('a[class*="data-nxt-ai-in-action-2026-register-now-cta"],' +
      'a[class*="data-nxt-event-hero-cta-register-now"]'
    ).each(function () {

      var href = this.getAttribute('href');
      if (!href) {
        return;
      }

      var url;
      try {
        url = new URL(href, window.location.origin);
      } catch (e) {
        return;
      }

      ALLOWED_PARAMS.forEach(function (param) {
        var value = pageParams.get(param);
        if (value && !url.searchParams.has(param)) {
          url.searchParams.set(param, value);
        }
      });

      this.setAttribute('href', url.toString());
    });
    }
    //utm code end

if ($('.nxt-podcast-episode-info-show-notes').length) {
if (window.innerWidth <= 500) { 
  const CHAR_LIMIT = 750;
  const $container = $('.nxt-podcast-episode-info-show-notes');
  if ($container.length === 0) return;

  $container.each(function () {
    const $this = $(this);
    const fullHtml = $this.html().trim();

    // Create a temporary element to measure text length while keeping HTML structure
    const temp = $('<div>').html(fullHtml);
    const fullText = temp.text().trim();

    // If total text <= limit, no need for Read More
    if (fullText.length <= CHAR_LIMIT) {
      $('.nxt-podcast-episode-info-show-notes-read-more-mobile').hide();
      return;
    }

    // Function to safely truncate HTML without breaking tags
    function truncateHtmlPreservingTags(html, limit) {
      const div = document.createElement('div');
      div.innerHTML = html;
      let total = 0;
      const truncateNode = (node) => {
        const clone = node.cloneNode(false);
        if (node.nodeType === Node.TEXT_NODE) {
          const remaining = limit - total;
          if (remaining <= 0) return null;
          const text = node.textContent.slice(0, remaining);
          total += text.length;
          clone.textContent = text;
          return clone;
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          for (const child of node.childNodes) {
            const childClone = truncateNode(child);
            if (childClone) clone.appendChild(childClone);
            if (total >= limit) break;
          }
          return clone;
        }
        return null;
      };
      const frag = truncateNode(div);
      return frag ? frag.innerHTML : '';
    }

    // Generate truncated HTML
    const truncatedHtml = truncateHtmlPreservingTags(fullHtml, CHAR_LIMIT);

    // Wrap the truncated + hidden full content
    const truncatedWrapper = $('<div>')
      .addClass('nxt-podcast-show-notes-truncated')
      .html(truncatedHtml + '...');

    const fullWrapper = $('<div>')
      .addClass('nxt-podcast-show-notes-full hidden')
      .html(fullHtml);

    // Replace content safely
    $this.html('');
    $this.append(truncatedWrapper, fullWrapper);

    // Attach handler to the read more / less toggle
    const $toggleBtn = $('.nxt-podcast-episode-info-show-notes-read-more-mobile');
    let isExpanded = false;

    $toggleBtn.on('click', function () {
      isExpanded = !isExpanded;

      if (isExpanded) {
        truncatedWrapper.hide();
        fullWrapper.removeClass('hidden').show();
        $toggleBtn
          .contents()
          .filter(function () {
            return this.nodeType === 3;
          })
          .first()
          .replaceWith('Read Less ');
          $(this).find('svg').css('transform', 'rotate(180deg)');
      } else {
        fullWrapper.hide();
        truncatedWrapper.show();
        $toggleBtn
          .contents()
          .filter(function () {
            return this.nodeType === 3;
          })
          .first()
          .replaceWith('Read More ');
          $(this).find('svg').css('transform', 'rotate(0deg)');
      }
    });
  });
            }
          }
// --- Podcast Landing Hero Audio Player Code ---
if ($('.nxt-podcast-landing-hero').length) {
  const $hero = $('.nxt-podcast-landing-hero').first();

  // --- Global Config & State (scoped) ---
  let localAudioUrl = '';

  // --- Scoped Cache ---
  const $playerAudio = $hero.find('#player_audio');
  const audioPlayer = ($playerAudio && $playerAudio.length) ? $playerAudio[0] : null;

  const $customControls = $hero.find('#custom-controls');

  // Top Row
  const $currentTimeDisplay = $hero.find('#current-time-display');
  const $totalTimeDisplay = $hero.find('#total-time-display');
  const $seekBar = $hero.find('.seek-bar');
  const $volumeBtn = $hero.find('.volume-btn');
  const $volumeBar = $hero.find('.volume-bar');

  // Bottom Row
  const $rewindBtn = $hero.find('.rewind-btn');
  const $playPauseBtnBottom = $hero.find('.play-pause-btn-bottom');
  const $fastForwardBtn = $hero.find('.fast-forward-btn');
  const $stopBtn = $hero.find('.stop-btn');

  // --- NEW: State for smooth seeking ---
  let isSeeking = false;
  let wasPaused = true;

  // --- SEEK BAR FIX: Set min & step ---
  if ($seekBar.length) {
    $seekBar.attr({
      min: 0,
      step: 1
    });
  }

  // --- Helper: sanitize audio URL ---
  function isSafeAudioUrl(url) {
    if (!url || typeof url !== 'string') return false;
    const trimmed = url.trim();
    const lower = trimmed.toLowerCase();
    if (lower.startsWith('javascript:') || lower.startsWith('vbscript:') || lower.startsWith('data:;base64,')) {
      return false;
    }
    try {
      const parsed = new URL(trimmed, window.location.href);
      const protocol = parsed.protocol.replace(':', '').toLowerCase();
      const allowed = ['http', 'https', 'file', 'blob'];
      return allowed.indexOf(protocol) !== -1;
    } catch (e) {
      const idx = trimmed.indexOf(':');
      const slash = trimmed.indexOf('/');
      if (idx !== -1 && (slash === -1 || idx < slash)) return false;
      return true;
    }
  }

  function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  }

  // --- Updated Stop Player (fixed auto-restart bug) ---
  function stopPlayer() {
    if (audioPlayer) {
      // Remove pending namespaced canplay handlers to prevent auto-play
      $playerAudio.off('canplay.nxtPodcast canplaythrough.nxtPodcast');

      try {
        audioPlayer.pause();
        audioPlayer.currentTime = 0;
      } catch (err) {}
    }

    if ($customControls.length) $customControls.hide();
    $('#play-audio-cta').removeClass('nxt-podcast-opacity-0');
    $(".nxt-podcast-landing-hero-video-cta").removeClass('nxt-podcast-opacity-0');
    $hero.removeClass('is-playing');

    // UI Reset
    if ($seekBar.length) $seekBar.val(0).attr('max', 0);
    if ($currentTimeDisplay.length) $currentTimeDisplay.text('0:00');
    if ($totalTimeDisplay.length) $totalTimeDisplay.text('0:00');

    isSeeking = false;
    wasPaused = true;
  }

  // --- Updated resetPlayer (also fixed) ---
  function resetPlayer() {
    if (audioPlayer) {
      // Remove pending play events
      $playerAudio.off('canplay.nxtPodcast canplaythrough.nxtPodcast');

      try {
        audioPlayer.pause();
        audioPlayer.currentTime = 0;
      } catch (err) {}
    }

    if ($customControls.length) $customControls.hide();
    $('#play-audio-cta').removeClass('nxt-podcast-opacity-0');
    $(".nxt-podcast-landing-hero-video-cta").removeClass('nxt-podcast-opacity-0');
    $hero.removeClass('is-playing');

    if ($seekBar.length) $seekBar.val(0);
    if ($currentTimeDisplay.length) $currentTimeDisplay.text('0:00');

    isSeeking = false;
    wasPaused = true;
  }

  // Read URL safely
  localAudioUrl = $hero.data('audio-url') || '';
  if (!isSafeAudioUrl(localAudioUrl)) {
    console.warn('Blocked unsafe audio URL:', localAudioUrl);
    localAudioUrl = '';
  } else if (audioPlayer) {
    audioPlayer.src = localAudioUrl;
  }

  if (!audioPlayer) {
    console.warn('No audio player found inside .nxt-podcast-landing-hero');
    return;
  }

  // Player Events
  $playerAudio.on('play', function () { $hero.addClass('is-playing'); });
  $playerAudio.on('pause', function () { $hero.removeClass('is-playing'); });
  $playerAudio.on('ended', function () {
    stopPlayer();
    // --- FIX: Reset seekbar state so seeking works after replay ---
    if ($seekBar.length) {
      $seekBar.val(0);              // move thumb back to start
      $seekBar.attr('max', Math.floor(audioPlayer.duration || 0)); // reapply max
    }
    if ($currentTimeDisplay.length) $currentTimeDisplay.text('0:00');
  });

  $playerAudio.on('timeupdate', function () {
    if (!isSeeking && audioPlayer.duration && !isNaN(audioPlayer.currentTime)) {
      if ($seekBar.length) $seekBar.val(Number(Math.floor(audioPlayer.currentTime)));   // FIXED
      if ($currentTimeDisplay.length) $currentTimeDisplay.text(formatTime(audioPlayer.currentTime));
    }
  });

  $playerAudio.on('loadedmetadata', function () {
    try {
      if (!isNaN(audioPlayer.duration) && $seekBar.length) {
        $seekBar.attr('max', Math.floor(audioPlayer.duration));
      }
      if ($currentTimeDisplay.length) $currentTimeDisplay.text(formatTime(audioPlayer.currentTime || 0));
      if ($totalTimeDisplay.length) $totalTimeDisplay.text(formatTime(audioPlayer.duration || 0));
      if ($volumeBar.length) $volumeBar.val(audioPlayer.volume);
    } catch (err) {
      console.warn('Error updating metadata UI', err);
    }
  });

  $playerAudio.on('volumechange', function () {
    try {
      const vol = Number(audioPlayer.volume) || 0;
      if ($volumeBar.length) $volumeBar.val(vol);
      if ($volumeBtn.length) {
        if (audioPlayer.muted || vol === 0) {
          $volumeBtn.addClass('is-muted');
        } else {
          $volumeBtn.removeClass('is-muted');
        }
      }
    } catch (err) {}
  });

  // --- Custom controls ---
  if ($rewindBtn.length) {
    $rewindBtn.on('click', function () {
      try { audioPlayer.currentTime = Math.max(0, audioPlayer.currentTime - 10); } catch (e) {}
    });
  }

  if ($fastForwardBtn.length) {
    $fastForwardBtn.on('click', function () {
      try { audioPlayer.currentTime = Math.min(audioPlayer.duration || Infinity, audioPlayer.currentTime + 10); } catch (e) {}
    });
  }

  if ($playPauseBtnBottom.length) {
    $playPauseBtnBottom.on('click', function () {
      try {
        if (audioPlayer.paused) {
          audioPlayer.play().catch(err => console.warn('Play failed:', err));
        } else {
          audioPlayer.pause();
        }
      } catch (err) {}
    });
  }

  // NEW: Stop button
  if ($stopBtn.length) {
    $stopBtn.on('click', function () {
      resetPlayer();
    });
  }

  // Smooth Seek
  if ($seekBar.length) {
    $seekBar.on('mousedown touchstart', function () {
      isSeeking = true;
      wasPaused = audioPlayer.paused;
      if (!wasPaused) audioPlayer.pause();
    });

    $seekBar.on('input', function () {
      if (isSeeking) {
        const newTime = Number($seekBar.val());    // FIXED
        $currentTimeDisplay.text(formatTime(newTime));
        try { audioPlayer.currentTime = newTime; } catch (e) {}
      }
    });

    $seekBar.on('mouseup touchend', function () {
      if (isSeeking) {
        isSeeking = false;
        try {
          audioPlayer.currentTime = Number($seekBar.val());  // FIXED
          if (!wasPaused) {
            audioPlayer.play().catch(err => console.warn('Seek-end play failed:', err));
          }
        } catch (e) {}
      }
    });

    $seekBar.on('change', function () {
      if (!isSeeking) {
        const val = Number($seekBar.val());   // FIXED
        if (!isNaN(val)) {
          try { audioPlayer.currentTime = val; } catch (e) {}
        }
      }
    });
  }

  // Volume Controls
  if ($volumeBtn.length) {
    $volumeBtn.on('click', function () {
      try { audioPlayer.muted = !audioPlayer.muted; } catch (e) {}
    });
  }

  if ($volumeBar.length) {
    $volumeBar.on('input change', function () {
      const val = Number($volumeBar.val());
      if (!isNaN(val)) {
        try {
          const v = Math.max(0, Math.min(1, val));
          audioPlayer.volume = v;
          audioPlayer.muted = false;
        } catch (e) {}
      }
    });
  }

  // --- CTA Play Handler (namespaced fix) ---
  $hero.find('#play-audio-cta').on('click', function () {
    try {
      if ($hero.hasClass('is-playing')) {
        audioPlayer.pause();
        return;
      }

      $(this).addClass('nxt-podcast-opacity-0');
      $(".nxt-podcast-landing-hero-video-cta").addClass('nxt-podcast-opacity-0');

      if ($customControls.length) $customControls.css('display', 'flex');

      // Remove older pending handlers
      $playerAudio.off('canplay.nxtPodcast canplaythrough.nxtPodcast');

      // Namespaced one-time canplay handler
      $playerAudio.one('canplay.nxtPodcast canplaythrough.nxtPodcast', function () {
        audioPlayer.play().catch(err => console.warn('Delayed play failed:', err));
      });

      if (audioPlayer.readyState >= 3) {
        audioPlayer.play().catch(err => console.warn('Immediate play failed:', err));
      }
    } catch (err) {
      console.warn('play-audio-cta error', err);
    }
  });
}
// --- End of podcast hero audio player code ---




        // Testimonials Section Animations
    if ($('.ng-testimonials-animated').length) {
    // --- GSAP ANIMATION SETUP ---

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || typeof SplitText === 'undefined') {
  console.error('GSAP, ScrollTrigger, or SplitText is not available.');
} else {
  // Register the necessary GSAP plugins
  gsap.registerPlugin(ScrollTrigger, SplitText);

  // Target the static elements
  const section = $('.ng-testimonials-animated');
  const title = section.find('h2');
  const subtitle = section.find('h3');

  // Prepare text for animation
  const splitTitle = new SplitText(title[0], { type: "words" });
  const splitSubtitle = new SplitText(subtitle[0], { type: "words" });

  // Set initial state for text only
  gsap.set(splitTitle.words, { y: 50, opacity: 0, filter: 'blur(8px)' });
  gsap.set(splitSubtitle.words, { y: 50, opacity: 0, filter: 'blur(8px)' });

  // --- Create a Master Timeline ---
  const masterTl = gsap.timeline({
    paused: true,
    scrollTrigger: {
      trigger: section[0],
      start: "top 80%",
      // "restart" is crucial. It ensures the onStart callback runs every time.
      toggleActions: "restart none restart reverse",
    },
    // --- MODIFICATION START ---
    // Use the onStart callback to dynamically find our targets right before the animation runs.
    onStart: function() {
      // 1. Find the slide Slick considers "current" and get its index.
      const currentSlide = section.find('.slick-current');
      const currentIndex = parseInt(currentSlide.data('slick-index'));

      // Safety check: if for some reason we can't find the index, do nothing.
      if (isNaN(currentIndex)) {
        console.error("Could not determine the current slick-index.");
        return;
      }

      // 2. Select the three target slides using their data-slick-index.
      // We explicitly exclude `.slick-cloned` to avoid animating the wrong elements.
      const card1 = section.find(`.slick-slide:not(.slick-cloned)[data-slick-index="${currentIndex}"]`);
      const card2 = section.find(`.slick-slide:not(.slick-cloned)[data-slick-index="${currentIndex + 1}"]`);
      const card3 = section.find(`.slick-slide:not(.slick-cloned)[data-slick-index="${currentIndex + 2}"]`);

      // 3. Combine them into a single, ordered jQuery object for staggering.
      const cardsToAnimate = $().add(card1).add(card2).add(card3);

      // 4. Set the initial "from" state on these specific cards.
      gsap.set(cardsToAnimate, { y: 50, opacity: 0, scale: 0.95 });

      // 5. Add the animation for the cards TO THIS TIMELINE instance ("this").
      this.to(cardsToAnimate, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.2
      }, "<"); // Position it to start with the subtitle animation.
    }
    // --- MODIFICATION END ---
  });

  // Add the static text animations to the timeline.
  // The card animation will be added dynamically by the onStart callback.
  masterTl
    .to(splitTitle.words, {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      stagger: 0.08,
      duration: 0.8,
      ease: "power3.out"
    })
    .to(splitSubtitle.words, {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      stagger: 0.08,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.6");
}

    $('.ng-testimonials-animated .ng-testimonials-card').hover(
      function() {
        const $card = $(this);
        $card.addClass('hovered');
        const video = $card.find('video').get(0);

        if (video) {
          video.currentTime = 0;
          const playPromise = video.play();

          if (playPromise !== undefined) {
            playPromise.catch(error => {
              if (error.name !== 'AbortError') {
                console.error('Video play failed:', error);
              }
            });
          }
        }
      },
      function() {
        const $card = $(this);
        const video = $card.find('video').get(0);
        if (video) {
          $card.removeClass('hovered');
          video.pause();
        }
      }
    );
  }

    var $accordion = $('.nxt-accordion');

    if ($accordion.length) {
      // Ensure the first item is open on page load
      var $firstTitle = $accordion.find('.nxt-accordion-item').first().find('.nxt-accordion-title');
      var $firstContent = $accordion.find('.nxt-accordion-item').first().find('.nxt-accordion-content');

      $firstTitle.addClass('open');
      $firstContent.show();

      // Click toggle — does NOT close others
      $accordion.find('.nxt-accordion-title').on('click', function() {
        var $this = $(this);
        var $content = $this.next('.nxt-accordion-content');

        $this.toggleClass('open');
        $content.slideToggle();
      });
    }

    $(".nxt-tab-type-3").ifexists(function (elem) {
      $('.nxt-tab-type-3 .mobile-view-more').click(function() {
          var $this = $(this);
          var $content = $('.nxt-tab-type-3 .mobile-hide');

          // Toggle the clicked section
          $content.slideToggle(function() {
              // Check if the content is now visible
              if ($content.is(':visible')) {
                  // Use safe DOM creation instead of html(...) to avoid injecting HTML strings
                  $this.empty();
                  $this.text('View less ');
                  const svgLess = document.createElementNS('http://www.w3.org/2000/svg','svg');
                  svgLess.setAttribute('class','ml-3');
                  svgLess.setAttribute('width','12');
                  svgLess.setAttribute('height','8');
                  svgLess.setAttribute('viewBox','0 0 12 8');
                  svgLess.setAttribute('fill','none');
                  const pathLess = document.createElementNS('http://www.w3.org/2000/svg','path');
                  pathLess.setAttribute('d','M6 3.09995L1.4 7.69995L0 6.29995L6 0.299951L12 6.29995L10.6 7.69995L6 3.09995Z');
                  pathLess.setAttribute('fill','#FB4E0B');
                  svgLess.appendChild(pathLess);
                  $this.append(svgLess);
              } else {
                  // Use safe DOM creation for "View more" as well
                  $this.empty();
                  $this.text('View more ');
                  const svgMore = document.createElementNS('http://www.w3.org/2000/svg','svg');
                  svgMore.setAttribute('class','ml-3');
                  svgMore.setAttribute('width','12');
                  svgMore.setAttribute('height','8');
                  svgMore.setAttribute('viewBox','0 0 12 8');
                  svgMore.setAttribute('fill','none');
                  const pathMore = document.createElementNS('http://www.w3.org/2000/svg','path');
                  pathMore.setAttribute('d','M6 4.90005L10.6 0.300049L12 1.70005L6 7.70005L0 1.70005L1.4 0.300049L6 4.90005Z');
                  pathMore.setAttribute('fill','#FB4E0B');
                  svgMore.appendChild(pathMore);
                  $this.append(svgMore);
              }
          });
      });
  });  
    });

    $(window).resize(function () {
    });
    $(document).scroll(function () {
      
    });
    $(document).on('ajaxStart', function () {
    
    });
    $(document).on('ajaxStop', function () {
     
    });
  });
})(jQuery, Drupal);
