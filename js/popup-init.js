(function ($, Drupal, once) {
  Drupal.behaviors.nodeInlinePopups = {
    attach: function (context, settings) {
      
      // Safety check: Exit if Magnific Popup asset is missing on the page
      if (!$.fn.magnificPopup) {
        return;
      }

      // ========================================================
      // 1. NODE SPECIFIC INLINE POPUPS (Combined & Deduplicated)
      // ========================================================
      var targetNodes = [
        '.page-node-5006', // Added new target node
        '.page-node-5041', 
        '.page-node-4811', 
        '.page-node-4226', 
        '.page-node-4831', 
        '.page-node-5811', 
        '.page-node-3971'
      ];
      
      var nodeSelector = targetNodes.map(function(n) { 
        return n + ' .more-link .field--name-field-more-link a'; 
      }).join(', ');

      var nodeElements = once('init-node-popup', nodeSelector, context);
      if (nodeElements.length) {
        $(nodeElements).magnificPopup({
          type: 'inline',
          midClick: true,
          mainClass: 'mfp-fade'
        });
      }

      // ========================================================
      // 2. CLASS SPECIFIC INLINE POPUPS
      // ========================================================
      var exlSelector = 'a.exl-popup-form, a.exl-careers-popup';
      var exlElements = once('init-exl-popup', exlSelector, context);
      if (exlElements.length) {
        $(exlElements).magnificPopup({
          type: 'inline',
          midClick: true,
          mainClass: 'mfp-fade'
        });
      }

      // ========================================================
      // 3. SINGLE IMAGE POPUPS
      // ========================================================
      
      // Vertical Fit Single Image
      var imgFitVert = once('init-img-vert', '.image-popup-vertical-fit', context);
      if (imgFitVert.length) {
        $(imgFitVert).magnificPopup({
          type: 'image',
          closeOnContentClick: true,
          mainClass: 'mfp-img-mobile',
          image: {
            verticalFit: true
          }
        });
      }

      // Fit Width Single Image
      var imgFitWidth = once('init-img-width', '.image-popup-fit-width', context);
      if (imgFitWidth.length) {
        $(imgFitWidth).magnificPopup({
          type: 'image',
          closeOnContentClick: true,
          image: {
            verticalFit: false
          }
        });
      }

      // No Margins Single Image (with zoom animations)
      var imgNoMargins = once('init-img-nomargins', '.image-popup-no-margins', context);
      if (imgNoMargins.length) {
        $(imgNoMargins).magnificPopup({
          type: 'image',
          closeOnContentClick: true,
          closeBtnInside: false,
          fixedContentPos: true,
          mainClass: 'mfp-no-margins mfp-with-zoom',
          image: {
            verticalFit: true
          },
          zoom: {
            enabled: true,
            duration: 300
          }
        });
      }

      // ========================================================
      // 4. IMAGE GALLERIES (Looping for multi-gallery stability)
      // ========================================================
      var gallerySelector = '.popup-gallery, .popup-gallery-2, .popup-gallery-3';
      var galleryElements = once('init-gallery', gallerySelector, context);
      
      if (galleryElements.length) {
        $(galleryElements).each(function() {
          $(this).magnificPopup({
            delegate: 'a',
            type: 'image',
            tLoading: 'Loading image #%curr%...',
            mainClass: 'mfp-img-mobile',
            gallery: {
              enabled: true,
              navigateByImgClick: true,
              preload: [0, 1]
            },
            image: {
              tError: '<a href="%url%">The image #%curr%</a> could not be loaded.',
              titleSrc: function(item) {
                var title = item.el.attr('title') || '';
                return title + '<small>by Marsel Van Oosten</small>';
              }
            }
          });
        });
      }

      // ========================================================
      // 5. YOUTUBE IFRAME POPUPS (Replaces legacy ready handler)
      // ========================================================
      var videoElements = once('init-video-popup', '.exl-popup-youtube', context);
      if (videoElements.length) {
        $(videoElements).magnificPopup({
          type: 'iframe'
        });
      }

    }
  };
})(jQuery, Drupal, once);
console.log("complete js loaded");