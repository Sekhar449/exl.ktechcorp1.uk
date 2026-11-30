(function (Drupal, once) {
  'use strict';
 
  Drupal.behaviors.leadershipViewAll = {
    attach: function (context) {
 
      once('leadership-view-all', '.view-all-btn', context).forEach(function (button) {
 
        button.addEventListener('click', function (event) {
          event.preventDefault();
 
          // Find the result wrapper containing this button.
          const resultsWrapper = button.closest('.tab-content');
 
          if (!resultsWrapper) {
            return;
          }
 
          const hiddenCards = resultsWrapper.querySelectorAll('.ls-card-hidden');
 
          // Reveal all remaining cards.
          hiddenCards.forEach(function (card) {
            card.classList.remove('ls-card-hidden');
          });
 
          // Hide the View All link after expansion.
          button.closest('.view-all-wrap').style.display = 'none';
 
          button.setAttribute('aria-expanded', 'true');
        });
 
      });
    }
  };
 
})(Drupal, once);