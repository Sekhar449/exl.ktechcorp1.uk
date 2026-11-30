(function ($, Drupal) {
  Drupal.behaviors.customSearchAutocomplete = {
    attach: function (context, settings) {
      let allSuggestions = [];

      // Secure AJAX call to fetch suggestions
      $.ajax({
        url: '/custom-search-autocomplete/suggestions',
        method: 'GET',
        dataType: 'json',
        success: function (data) {
          allSuggestions = Array.isArray(data) ? data : [];
          Drupal.customSearchAutocomplete.log('Fetched @count suggestions: @data', {
            '@count': allSuggestions.length,
            '@data': JSON.stringify(allSuggestions).substring(0, 100) + '...'
          });
        },
        error: function (xhr, status, error) {
          Drupal.customSearchAutocomplete.log('Error fetching suggestions: @error', {
            '@error': error
          });
        }
      });

      $(context)
        .find(
          '#exl-custom-gpt-non-streamed-block-form input[id^="edit-keys"],' +
          '#exl-custom-gpt-non-streamed-block-form--2 input[id^="edit-keys"],' +
          '.ng-custom-gpt-non-streamed input[id^="edit-gptkeys"]'
        ).filter(function () {
          return !this.classList.contains('custom-search-autocomplete-processed');
        })
        .each(function () {
          const $input = $(this);
          $input.addClass('custom-search-autocomplete-processed');

          const $wrapper = $('<div class="autocomplete-wrapper" style="position: relative;"></div>');
          $input.wrap($wrapper);

          const $suggestionBox = $('<ul class="autocomplete-suggestions"></ul>').css({
            position: 'absolute',
            left: 0,
            zIndex: 1000,
            background: '#fff',
            listStyle: 'none',
            padding: '25px 30px',
            margin: 0,
            width: '100%',
            display: 'none',
            maxHeight: '235px',
            overflowY: 'auto'
          });

          $input.parent().append($suggestionBox);

          function smartPositionDropdown() {
            const rect = $input[0].getBoundingClientRect();
            const dropdownHeight = 200;
            const spaceBelow = window.innerHeight - rect.bottom;
            const spaceAbove = rect.top;

            if (spaceBelow < dropdownHeight && spaceAbove > dropdownHeight) {
              $suggestionBox.css({
                top: 'auto',
                bottom: '100%',
                borderRadius: '10px'
              });
            } else {
              $suggestionBox.css({
                top: '80px',
                bottom: 'auto',
                borderRadius: '10px'
              });
            }
          }

          /**
           * Creates a clickable list item for the suggestions dropdown.
           * This function encapsulates the creation and click handling for any suggestion item.
           * @param {string} item - The suggestion text.
           * @returns {jQuery} A jQuery object representing the <li> element.
           */
          function createClickableSuggestion(item, isTrending) {
            const searchType =  'AI Search | Internal';
            const headerText = isTrending ? 'Trending' : $input.val().trim();
            const $suggestionItem = $('<li class="autocomplete-item"></li>')
              .append($('<span class="search-icon-autocomplete" alt="🔍"></span>'))
              .append($('<span class="suggestion-text"></span>').text(DOMPurify.sanitize(item)))
              .css({ padding: '8px', cursor: 'pointer' })
              .attr({
                'data-dl-event': 'search',
                'data-dl-header-text': headerText,
                'data-dl-search-term': item,
                'data-dl-search-type': searchType
              });

            return $suggestionItem.on('click', function (event) {
                 $input.val(item);
                 $input.closest('.ng-gen-ai-custom-placeholder-container').find('.ng-gen-ai-custom-placeholder').addClass('ng-gen-ai-custom-placeholder-hidden');
                 $input.closest('.ng-gen-ai-custom-placeholder-container-main').find('.ng-gen-ai-custom-placeholder-main').addClass('ng-gen-ai-custom-placeholder-hidden-main');
                 $suggestionBox.hide();
                 if ($input.attr('id') === 'edit-keys--2') {
                   localStorage.setItem("showBottomSearchBar", "false"); // or 'false' / any value
                 }
                 if ($input.attr('id') !== 'edit-gptkeys') {
                   $(".ng-custom-gpt-non-streamed").addClass("ng_autoclose_false");
                 }
                 if ($input.attr('id') === 'edit-gptkeys') {
                   event.preventDefault();
 
                   $(".site-ajax-loader").hide();
                   $(".ng-custom-gpt-non-streamed .ng_searchBox_container i")
                     .removeClass("searchplaceHolder")
                     .addClass("searchplaceHolder-gen-ai");
 
                   try {
                     const feedbackUrl = new URL(window.location.href);
                     feedbackUrl.searchParams.set("feedbackreq", "false");
                     history.pushState({}, '', feedbackUrl);
                   } catch (e) {
                     console.error("Invalid feedback URL update", e);
                   }
 
                   const keys1 = $(".ng-custom-gpt-non-streamed .ng_searchBox_container input[type=search]").val();
                   const keys = 'reset_query';
                   const myurl = '/render-genai-non-streamed-response';
 
                   $.ajax({
                     url: myurl,
                     type: 'POST',
                     data: { keys, keys1 },
                     dataType: 'json',
                     success: function (response) {
                       const safeResponseData = DOMPurify.sanitize(response[0].data);
                       $(".ng-custom-gpt-non-streamed .ng-ai-search-main-container").html(safeResponseData);
                       Drupal.attachBehaviors($('.ng-ai-search-main-container'));
 
                       if ($('.ng-api-error').length) {
                         $('html, body').animate({ scrollTop: 0 }, 600);
                         $('#edit-gptkeys, #edit-keys').prop('readonly', true);
                       }
 
                       // Open the last response accordion immediately
                       const $lastResponse = $(".ng-custom-gpt-non-streamed .ng-ai-search-resposne").last();
                       const $lastResponseContent = $lastResponse.children(".ng-ai-search-resposne-content");
                       $lastResponseContent.show().addClass("ai-search-accord-acive");
                       $lastResponse.prev(".ng-ai-title").addClass("ng-title-hidden");
 
                       // Scroll to the last response key
                       $(".ng-custom-gpt-non-streamed .ng-ai-search-key-container").last()[0].scrollIntoView();
 
                       // Show loading message for follow-up
                       $lastResponse.after('<div class="followup-loading skeleton"><div class="followup-loading-content"> Loading some follow-up questions for you...</div></div>');
 
                       fetchFollowupQuestions();
                     }
                   });
                 } else {
                   $input
                     .closest('.ng_searchBox_container')
                     .find('.glyphicon-search')
                     .removeClass('searchplaceHolder')
                     .addClass('searchplaceHolder-ai');
 
                   const searchKey = $input.val();
                   const ajaxUrl = '/store-gpt-params';
 
                   $.get(Drupal.url('session/token'), function (token) {
                     $.ajax({
                       url: ajaxUrl,
                       type: 'POST',
                       headers: { 'X-CSRF-Token': token },
                       data: { keys: searchKey },
                       dataType: 'json',
                       success: function (response) {
                         try {
                           window.location.href = DOMPurify.sanitize(response.redirect);
                         } catch (e) {
                           console.error("Unsafe redirect caught", e);
                         }
                       },
                       error: function (jqXHR, textStatus, errorThrown) {
                         console.error('AJAX error:', textStatus, errorThrown);
                         console.error('Response text:', jqXHR.responseText);
                       }
                     });
                   });
                 }
               });
          }

          function updateSuggestions(filtered) {
            $suggestionBox.empty();

            if (filtered.length === 0) {
              $suggestionBox.hide();
              return;
            }

            filtered.forEach(function (item) {
              $suggestionBox.append(createClickableSuggestion(item));
            });

            $suggestionBox.show();
            smartPositionDropdown();
          }

          // Show trending topics on focus if input is empty
          $input.on('focus', function () {
            if ($(this).val().trim() === '') {
              const topicsString = $('[data-drupal-selector="edit-trending-topics"]').val() || '';
              const trendingTopics = topicsString.split(',').map(topic => topic.trim()).filter(Boolean);

              if (trendingTopics.length > 0) {
                $suggestionBox.empty();

                // Add "Trendin" header
                const $header = $('<li>Trending</li>').css({
                  'padding': '0',
                  'color': 'black',
                  'font-size': '18px',
                  'font-style': 'normal',
                  'font-weight': '700',
                  'line-height': '16.9px;', 
                  'margin-left': '-10px',
                });
                $suggestionBox.append($header);

                trendingTopics.forEach(function (topic) {
                  $suggestionBox.append(createClickableSuggestion(topic, true));
                });

                $suggestionBox.show();
                smartPositionDropdown();
              }
            }
          });

          // Show filtered suggestions on input
          $input.on('input', function () {
            const query = $(this).val().trim().toLowerCase();
            if (query.length < 2) {
              $suggestionBox.hide();
              return;
            }

            if (allSuggestions.length > 0) {
              const filtered = allSuggestions.filter(item =>
                item.toLowerCase().includes(query)
              );
              updateSuggestions(filtered);
            } else {
              $suggestionBox.empty(); // Clear trending topics
              $suggestionBox
                .append(
                  $('<li class="autocomplete-item"></li>')
                  .text('Loading suggestions...')
                  .css({ padding: '8px', color: '#999' })
                )
                .show();
              smartPositionDropdown();
            }
          });

          $(document).on('click', function (e) {
            if (!$(e.target).closest($input).length && !$(e.target).closest($suggestionBox).length) {
              $suggestionBox.hide();
            }
          });

          $(window).on('scroll resize', function () {
            if ($suggestionBox.is(':visible')) {
              smartPositionDropdown();
            }
          });
        });
    }
  };

  // Add click handler for follow-up questions tracking
  $(document).on('click', '.followup-qs a', function (event) {
    event.preventDefault();
    
    // Push follow-up question click to data layer
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      'event': 'search',
      'header_text': $(this).attr('data-dl-header-text') || 'Popular followup Questions',
      'search_term': $(this).text() || $(this).attr('data-dl-search-term'),
      'search_type': $(this).attr('data-dl-search-type') || 'AI Search'
    });
  });

  // Function to fetch and append follow-up questions
  function fetchFollowupQuestions() {
    let $lastResponse = $('.ng-custom-gpt-non-streamed .ng-ai-search-main-container .ng-ai-search-resposne').last();
    let messageId = $lastResponse.find('.ng-response-id').text();
    let userQuery = $('.ng-custom-gpt-non-streamed .ng-ai-search-key-container').last().text().trim();
    if (messageId && messageId.trim() !== '') {
      $.ajax({
        url: '/get-followup-questions/' + messageId,
        success: function(followupResponse) {
          // If server returned followup HTML, sanitize it before inserting.
          let followupHtml = followupResponse.followup_questions && followupResponse.followup_questions.trim() !== '' ?
            DOMPurify.sanitize(followupResponse.followup_questions) :
            generateStaticFollowupQuestions(userQuery);
          $('.followup-loading').removeClass("skeleton");
          $('.followup-loading').replaceWith(followupHtml);
          
          // Use setTimeout to ensure DOM is fully updated before applying accordion classes
          // setTimeout(() => {
          //   $lastResponse.children(".ng-ai-search-resposne-content").show();
          //   $lastResponse.prop('open', true).addClass("ai-search-accord-acive");
          //   $lastResponse.prev(".ng-ai-title").addClass("ng-title-hidden");
          // }, 0);
        },
        error: function() {
          let staticFollowup = generateStaticFollowupQuestions(userQuery);
          $('.followup-loading').removeClass("skeleton"); 
          $('.followup-loading').replaceWith(staticFollowup);
          // Use setTimeout to ensure DOM is fully updated before applying accordion classes
          setTimeout(() => {
            $lastResponse.children(".ng-ai-search-resposne-content").show();
            $lastResponse.prop('open', true).addClass("ai-search-accord-acive");
            $lastResponse.prev(".ng-ai-title").addClass("ng-title-hidden");
          }, 0);
        }
      });
    }
  
    function generateStaticFollowupQuestions(query) {
      return '<div class="followup-qs">' +
        '<h3>Popular followup Questions</h3>' +
        '<a href="#" data-dl-event="search" data-dl-header-text="Popular followup Questions" data-dl-search-term="Can you provide real-world examples?" data-dl-search-type="AI Search">Can you provide real-world examples?</a><br>' +
        '<a href="#" data-dl-event="search" data-dl-header-text="Popular followup Questions" data-dl-search-term="How does this technology work?" data-dl-search-type="AI Search">How does this technology work?</a><br>' +
        '<a href="#" data-dl-event="search" data-dl-header-text="Popular followup Questions" data-dl-search-term="What are the key benefits?" data-dl-search-type="AI Search">What are the key benefits?</a>' +
        '</div>';
    }
  }
  
  Drupal.customSearchAutocomplete = Drupal.customSearchAutocomplete || {};
  Drupal.customSearchAutocomplete.log = function (message, args) {
    if (
      Drupal.settings &&
      Drupal.settings.custom_search_autocomplete &&
      Drupal.settings.custom_search_autocomplete.debug
    ) {
      console.log(Drupal.t(message, args));
    }
  };
})(jQuery, Drupal);
