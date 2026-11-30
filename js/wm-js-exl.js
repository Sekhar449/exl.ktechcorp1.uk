(function() {
'use strict';
	
// testimonial js start
var wmtestimonial = document.querySelector('[data-testimonial-carousel]');
if (!wmtestimonial) {
	return;
} else {
    var track = wmtestimonial.querySelector('[data-carousel-track]');
    var viewport = wmtestimonial.querySelector('[data-carousel-viewport]');
    var cards = Array.prototype.slice.call(wmtestimonial.querySelectorAll('.wme-testimonials-section__card'));
    var dots = Array.prototype.slice.call(wmtestimonial.querySelectorAll('.wme-testimonials-section__dot'));
    var prev = wmtestimonial.querySelector('[data-carousel-prev]');
    var next = wmtestimonial.querySelector('[data-carousel-next]');
    var status = wmtestimonial.querySelector('[data-carousel-status]');
    var active = 0,
        startX = 0,
        endX = 0;

    function gapValue() {
        var styles = window.getComputedStyle(track);
        return parseFloat(styles.columnGap || styles.gap || '0') || 0
    }

    function stepWidth() {
        return cards[0].getBoundingClientRect().width + gapValue()
    }

    function update() {
        track.style.transform = 'translateX(' + (-active * stepWidth()) + 'px)';
        cards.forEach(function(card, index) {
            var isActive = index === active;
            card.classList.toggle('is-active', isActive);
            card.setAttribute('aria-hidden', isActive ? 'false' : 'true')
        });
        dots.forEach(function(dot, index) {
            var isActive = index === active;
            dot.classList.toggle('is-active', isActive);
            if (isActive) dot.setAttribute('aria-current', 'true');
            else dot.removeAttribute('aria-current')
        });
        if (status) status.textContent = 'Showing testimonial ' + (active + 1) + ' of ' + cards.length
    }

    function goTo(index) {
        active = (index + cards.length) % cards.length;
        update()
    }
    prev.addEventListener('click', function() {
        goTo(active - 1)
    });
    next.addEventListener('click', function() {
        goTo(active + 1)
    });
    dots.forEach(function(dot) {
        dot.addEventListener('click', function() {
            goTo(Number(dot.getAttribute('data-slide')))
        })
    });
    viewport.addEventListener('keydown', function(event) {
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            goTo(active + 1)
        }
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            goTo(active - 1)
        }
        if (event.key === 'Home') {
            event.preventDefault();
            goTo(0)
        }
        if (event.key === 'End') {
            event.preventDefault();
            goTo(cards.length - 1)
        }
    });
    viewport.addEventListener('touchstart', function(event) {
        startX = event.changedTouches[0].clientX
    }, {
        passive: true
    });
    viewport.addEventListener('touchend', function(event) {
        endX = event.changedTouches[0].clientX;
        if (Math.abs(startX - endX) > 45) goTo(startX > endX ? active + 1 : active - 1)
    }, {
        passive: true
    });
    window.addEventListener('resize', update);
    update();
}
// testimonial js end 
	
// addEventListener start 
document.addEventListener('DOMContentLoaded', function () {
const wmachievements = document.querySelectorAll('.wm-achievements-section__value');
// Null check
if (!wmachievements || !wmachievements.length) {	
    return;
} else {	
    // Find parent section safely
    const section =
      wmachievements[0].closest('.wm-achievements-section') ||
      wmachievements[0].parentElement;

    if (!section) {
      return;
    }

    let hasAnimated = false;

    function animateValue(element) {

      if (!element) {
        return;
      }

      const finalText = element.textContent.trim();

      // Extract numeric value
      const numericMatch = finalText.match(/[\d,.]+/);

      if (!numericMatch) {
        return;
      }

      const numericValue = parseFloat(
        numericMatch[0].replace(/,/g, '')
      );

      if (isNaN(numericValue)) {
        return;
      }

      const prefix = finalText.match(/^[^\d]*/)?.[0] || '';
      const suffix = finalText.replace(prefix + numericMatch[0], '');

      const duration = 2000;
      const startTime = performance.now();

      function updateCounter(currentTime) {

        const elapsed = currentTime - startTime;

        const progress = Math.min(
          elapsed / duration,
          1
        );

        const currentValue =
          numericValue * progress;

        let displayValue;

        // Preserve decimals if present
        if (numericValue % 1 !== 0) {
          displayValue = currentValue.toFixed(1);
        } else {
          displayValue = Math.floor(currentValue)
            .toLocaleString();
        }

        element.textContent =
          prefix + displayValue + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          element.textContent = finalText;
        }
      }

      requestAnimationFrame(updateCounter);
    }

    const observer = new IntersectionObserver(
      function (entries) {

        entries.forEach(function (entry) {

          if (
            entry.isIntersecting &&
            !hasAnimated
          ) {
            hasAnimated = true;

            wmachievements.forEach(function (value) {
              animateValue(value);
            });

            observer.unobserve(section);
          }
        });

      },
      {
        threshold: 0.35,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    observer.observe(section);
	
}  //Achievements js end 

}); // addEventListener end
  
}());