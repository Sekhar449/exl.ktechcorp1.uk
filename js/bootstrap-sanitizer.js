/**
 * Bootstrap XSS Sanitizer
 * Fixes CVE-2019-8331 by sanitizing tooltip and popover data attributes
 * before Bootstrap initialization
 */

(function($, Drupal) {
  'use strict';

  Drupal.behaviors.bootstrapSanitizer = {
    attach: function(context, settings) {
      // Only run once per page
      if (context !== document) {
        return;
      }

      // console.log('Bootstrap Sanitizer: Running XSS prevention for CVE-2019-8331');

      // Sanitize tooltip and popover data attributes
      $('[data-toggle="tooltip"], [data-toggle="popover"]').each(function() {
        var $el = $(this);
        var title = $el.attr('data-original-title') || $el.attr('title') || $el.attr('data-title');
        if (title) {
          // Sanitize title attribute
          var sanitizedTitle = DOMPurify.sanitize(title);
          $el.attr('data-original-title', sanitizedTitle);
        }
        var content = $el.attr('data-content');
        if (content) {
          // Sanitize content attribute
          var sanitizedContent = DOMPurify.sanitize(content);
          $el.attr('data-content', sanitizedContent);
        }
      });
    }
  };

})(jQuery, Drupal);
