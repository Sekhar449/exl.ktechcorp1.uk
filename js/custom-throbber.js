/**
 * @file
 * Custom jQuery-based AJAX throbber using Bootstrap glyphicon for fullscreen progress.
 */

(function ($, Drupal, drupalSettings) {
  console.log('Custom throbber script loaded');

  function findGlyphicon(element) {
    return $(element).closest('.form-item').find('.ajax-progress.glyphicon');
  }

  function glyphiconStart(element, message) {
    var $glyphicon = findGlyphicon(element);
    if ($glyphicon.length) {
      $glyphicon.addClass('glyphicon-spin');
      if ($.fn.tooltip && drupalSettings.bootstrap && drupalSettings.bootstrap.tooltip_enabled) {
        $glyphicon
          .removeAttr('data-toggle data-original-title title')
          .tooltip('destroy');
        if (message) {
          $glyphicon
            .attr('data-toggle', 'tooltip')
            .attr('title', message)
            .tooltip();
        }
      }
      if (message) {
        $glyphicon.parent().append('<div class="sr-only message">' + message + '</div>');
      }
    }
    return $glyphicon;
  }

  function glyphiconStop(element) {
    var $glyphicon = findGlyphicon(element);
    if ($glyphicon.length) {
      $glyphicon.removeClass('glyphicon-spin');
      if ($.fn.tooltip && drupalSettings.bootstrap && drupalSettings.bootstrap.tooltip_enabled) {
        $glyphicon
          .removeAttr('data-toggle data-original-title title')
          .tooltip('destroy');
      }
    }
  }

  Drupal.behaviors.customAjaxThrobber = {
    attach: function (context, settings) {
      console.log('Custom throbber behavior attached');
      const $elements = typeof $.fn.once === 'function'
        ? $(context).once('custom-ajax-throbber')
        : $(context);

      $elements.each(function () {
        $(document).ajaxStart(function () {
          console.log('AJAX started, setting fullscreen throbber');
          $('.ajax-progress-fullscreen').remove();
          $(".site-ajax-loader").fadeIn("slow");
          $('.use-ajax, .ajax-progress', context).each(function () {
            var $element = $(this);
            var progressMessage = settings.ajax && settings.ajax[$element.attr('id')] && settings.ajax[$element.attr('id')].progress
              ? settings.ajax[$element.attr('id')].progress.message
              : '';
            // var $glyphicon = glyphiconStart($element, progressMessage);
            // if ($glyphicon.length) {
            //   $element.data('throbber-element', $glyphicon.parent());
            //   return;
            // }
            // var $throbber = $('<div class="ajax-progress ajax-progress-fullscreen"><i class="glyphicon glyphicon-refresh"></i></div>');
            // if (progressMessage) {
            //   $throbber.append('<div class="message">' + progressMessage + '</div>');
            // }
            // $('body').append($throbber);
            // $element.data('throbber-element', $throbber);
            // $throbber.find('.glyphicon').addClass('glyphicon-spin');
            // if ($.fn.tooltip && drupalSettings.bootstrap && drupalSettings.bootstrap.tooltip_enabled && progressMessage) {
            //   $throbber.find('.glyphicon')
            //     .attr('data-toggle', 'tooltip')
            //     .attr('title', progressMessage)
            //     .tooltip();
            // }
            // if (progressMessage) {
            //   $throbber.append('<div class="sr-only message">' + progressMessage + '</div>');
            // }
          });
        });

        $(document).ajaxComplete(function () {
          console.log('AJAX completed, cleaning up throbber');
          $('.ajax-progress-fullscreen').remove();
          $('.use-ajax, .ajax-progress', context).each(function () {
            var $element = $(this);
            glyphiconStop($element);
            $element.parent().find('.message').remove();
            if ($element.data('throbber-element')) {
              $element.data('throbber-element').remove();
              $element.removeData('throbber-element');
            }
          });
        });

        $(document).ajaxStop(function () {
          $("[data-drupal-selector='edit-field-podcast-category-target-id']").length &&
          $("[data-drupal-selector='edit-field-podcast-category-target-id']")
          .closest('div')
          .find('button > span')
          .filter(function () { return $(this).text().trim() === ''; })
          .text('Select category');
           if($(".nxt-leadership-videos_filter").length) {
            const text = $(".nxt-leadership-videos_filter .bef-link-active").text();
            $(".nxt-leadership-videos_filter .dropdown-menu a")
              .closest(".dropdown")
              .find(".dropdown-toggle")
              .text(`${text}`);
            $(".nxt-leadership-videos_filter .dropdown").on(
              "show.bs.dropdown",
              showDropdownHandler
            );
            function showDropdownHandler(event) {
              const $this = $(event.target);
              const $dropdownToggle = $(".nxt-leadership-videos_filter .dropdown-toggle");
              const dropdownToggleText = $dropdownToggle.text().trim();
              const $dropdownMenuLinks = $this.find(".dropdown-menu a");
              const dNoneClass = "d-none";
              $dropdownMenuLinks.each(function () {
                const $this = $(this);
                if ($this.text() == dropdownToggleText) {
                  $this.addClass(dNoneClass);
                } else {
                  $this.removeClass(dNoneClass);
                }
              });
            }
          }
          if ($('.ng-api-error').length) {
            if (!$('#edit-gptkeys').prop('readonly')) {
              $('#edit-gptkeys').prop('readonly', true);
          }
          if (!$('#edit-keys').prop('readonly')) {
              $('#edit-keys').prop('readonly', true);
          }
          }
          console.log('AJAX stopped, removing fullscreen throbber');
          $('.ajax-progress-fullscreen').remove();
          
          $(".site-ajax-loader").fadeOut("slow");
          AOS.refreshHard();
          let scrollRef = 0;
          $(window).on("resize scroll", function () {
              // increase value up to 10, then refresh AOS
              scrollRef <= 10 ? scrollRef++ : AOS.refresh();
          });
          if( $(".fd_insight_filter_dropdown_search .form-type-textfield input").length){
              $(".fd_insight_filter_dropdown_search .form-type-textfield input").attr( 'type','search');
          }
          if($(".new_insight_filter_section .form-group").length){
              $(".new_insight_filter_section").css("visibility","hidden")
              $('.new_insight_filter_section > .form-group').filter(function (index) { 
                  return $(this).children().length < 1; 
              }).remove();
              var count = $(".new_insight_filter_section").children().length
              if(count<4 || !count === 1 ){
                  $(".new_insight_filter_section").css("justifyContent","start")
              } 
              else{
                  $(".new_insight_filter_section").css("justifyContent","space-between")
              }
              if(count === 1){
                  $('.new_insight_filter_section .form-group').hide();
              }
              $(".new_insight_filter_section").css("visibility","visible")
          }
          
          if($("[data-drupal-selector='edit-field-insight-theme-target-id']").closest('div').find('button > span').is(':empty'))
          {
              $("[data-drupal-selector='edit-field-insight-theme-target-id']").closest('div').find('button > span').text("Theme");
          }
          if($("[data-drupal-selector='edit-field-business-unit-target-id']").closest('div').find('button > span').is(':empty'))
          {
              $("[data-drupal-selector='edit-field-business-unit-target-id']").closest('div').find('button > span').text("Industry");
          }
          if($("[data-drupal-selector='edit-field-category-target-id']").closest('div').find('button > span').is(':empty'))
          {
              $("[data-drupal-selector='edit-field-category-target-id']").closest('div').find('button > span').text("Asset type");
          }

          if($("[data-drupal-selector='edit-field-insight-theme']").closest('div').find('button > span').is(':empty'))
          {
              $("[data-drupal-selector='edit-field-insight-theme']").closest('div').find('button > span').text("Theme");
          }
          if($("[data-drupal-selector='edit-field-business-unit']").closest('div').find('button > span').is(':empty'))
          {
              $("[data-drupal-selector='edit-field-business-unit']").closest('div').find('button > span').text("Industry");
          }
          if($("[data-drupal-selector='edit-field-category']").closest('div').find('button > span').is(':empty'))
          {
              $("[data-drupal-selector='edit-field-category']").closest('div').find('button > span').text("Asset type");
          }
          $(".view-display-id-past_events .btn-info").on('click', function () {
              setTimeout(() => { 
               $(".site-ajax-loader").fadeIn("slow");
              $('html, body').animate({
                  scrollTop: $('.insights-empty-results-past, .fd__events__container__past').offset().top - 200
                }, 0);
             $(".site-ajax-loader").fadeOut("slow");
              }, 1500);
          });
          if($(".fd__news__room__tabs .bef-link--selected").length)
          {   
             let tabTitle =  $(".fd__news__room__tabs .bef-link--selected").text()
             $(".fd__news__room__tabs__drop__down .dropdown button.dropdown-toggle").text(tabTitle);
             $(".fd__news__room__tabs__drop__down .dropdown-menu .dropdown-item").each(function() {
                  if(tabTitle == $(this).text()){
                      $(this).addClass('d-none')
                  }
              })
          }
         
          /* Insight Filter Tag Code Start*/
          let insightFilterArr = [];
           $(".ms-options input:checked").each(function() {
                    let safeTitle = DOMPurify.sanitize($(this).attr('title'));
                    let safeId = DOMPurify.sanitize($(this).attr('id'));
                    let insightTag =  ('<span class="fd__seleted__tag"><span>' + safeTitle + '</span><label class="ml-3" for="'+ safeId +'"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6.2248 18.8248L5.1748 17.7748L10.9498 11.9998L5.1748 6.2248L6.2248 5.1748L11.9998 10.9498L17.7748 5.1748L18.8248 6.2248L13.0498 11.9998L18.8248 17.7748L17.7748 18.8248L11.9998 13.0498L6.2248 18.8248Z" fill="#808080"/></svg></label></span>')
                    insightFilterArr.push(insightTag)
            }),
          $(".fd__seleted__tags").html(insightFilterArr.join(""));
          /*Insight Filter Tag Code End*/

          /*Insight Filter Tag Code End*/
          $('.ajax-progress-fullscreen', context).remove();
        });
      });
    }
  };
})(jQuery, Drupal, drupalSettings);