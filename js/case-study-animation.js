(function ($, Drupal, once) {
  Drupal.behaviors.exlCaseStudyAnimation = {
    attach: function (context, settings) {
      // 'once' is loaded from core/once and works perfectly in Drupal 11
      const elements = once('exl-gsap-init', '.nxt-ai-case-study-form', context);
      
      elements.forEach(function (element) {
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
          gsap.registerPlugin(ScrollTrigger);
          
          gsap.fromTo(".exl-ai-case-study-letter", 
            { scale: 0.5 }, 
            { 
              scale: 1,     
              scrollTrigger: {
                trigger: ".exl-ai-case-study-letter-col",
                start: "top bottom", 
                end: "bottom top",    
                scrub: 2.0
              }
            }
          );
        }
      });
    }
  };
})(jQuery, Drupal, once);
