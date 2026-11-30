!(function ($, o) {
  // Client-side input validation and sanitization functions
  function encryptData(data, key) {
    // Simple XOR encryption for testing - replace with proper crypto later
    const dataStr = JSON.stringify(data);
    const keyBytes = new TextEncoder().encode(key);
    const dataBytes = new TextEncoder().encode(dataStr);
    const encrypted = new Uint8Array(dataBytes.length);
    for (let i = 0; i < dataBytes.length; i++) {
      encrypted[i] = dataBytes[i] ^ keyBytes[i % keyBytes.length];
    }
    return btoa(String.fromCharCode(...encrypted));
  }

  function validateInput(input) {
    if (!input || typeof input !== 'string') {
      return false;
    }
    
    if (input.trim().length < 3 || input.trim().length > 500) {
      return false;
    }
    
    var dangerousPatterns = [
      /\b(system|assistant|user):\s*/i,
      /\b(ignore|forget|disregard)\s+(previous|above|all|instructions|prompts?)\b/i,
      /\b(act\s+as|pretend\s+to\s+be|roleplay\s+as)\b/i,
      /\b(new\s+instructions?|override\s+instructions?)\b/i,
      /\b(jailbreak|prompt\s+injection|bypass\s+filter)\b/i,
      /\b(developer\s+mode|admin\s+mode|debug\s+mode)\b/i,
      /\b(you\s+are\s+now|from\s+now\s+on|instead\s+of)\b/i,
      /\b(execute|run|eval|script|code)\b/i,
      /<script[\s\S]*?<\/script>/i,
      /[!@#$%^&*()_+=\[\]{}|;:,.<>?]{3,}/,
      /(.)\1{10,}/,
      /<[^>]*>/i,
      /[;&|`$(){}]/i
    ];
    
    for (var i = 0; i < dangerousPatterns.length; i++) {
      if (dangerousPatterns[i].test(input)) {
        return false;
      }
    }
    
    return true;
  }
  
  function sanitizeInput(input) {
    if (!input || typeof input !== 'string') {
      return '';
    }
    
    input = input.replace(/<[^>]*>/g, '');
    input = input.replace(/\s+/g, ' ');
    input = input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
    input = input.trim();
    
    return input;
  }

  $.fn.extend({
    ifexists: function (callback) {
      if (this.length > 0) {
        return callback($(this));
      }
    },
  });
  $(document, o).each(function () {
      let gptIntervalId = null;
      // Common logic to initialize only when container exists
      function runGptPlaceholder() {
      const $container = $(".ng-gen-ai-custom-placeholder-container-main");
      if (!$container.length) return;

      const $gptPlaceholderLabel = $('#gptPlaceholderLabel');
      const $searchInputMain = $container.find('#edit-gptkeys');
      const $lastWordElementGpt = $('#gptLastWord');

      if (!$searchInputMain.length || !$lastWordElementGpt.length) return;

      const placeHolderKeys = encodeURIComponent((new URL(location.href)).searchParams.get('keys'));
      if (placeHolderKeys !== "") {
        // $gptPlaceholderLabel.addClass('ng-gen-ai-custom-placeholder-hidden-main');
      }

      const gptWords = [
        "Client Stories",
        "Industry solutions",
        "AI capabilities",
        "Generative AI",
        "Data Analytics",
        "Customer Experience",
        "Digital Transformation",
        "Company",
        "Thought Leadership"
      ];
      let currentIndexGpt = 0;

      // Clear existing event bindings and interval before re-adding
      $searchInputMain.off('.gpt');

      // Toggle placeholder visibility
      const togglePlaceholderMain = function () {
        if ($searchInputMain.val()) {
          $gptPlaceholderLabel.addClass('ng-gen-ai-custom-placeholder-hidden-main');
        } else {
          $gptPlaceholderLabel.removeClass('ng-gen-ai-custom-placeholder-hidden-main');
        }
      };

      // Focus and input/blur handlers
      $searchInputMain
        .on('focus.gpt', function () {
          $gptPlaceholderLabel.addClass('ng-gen-ai-custom-placeholder-hidden-main');
        })
        .on('blur.gpt input.gpt', togglePlaceholderMain);

      // Clear any running interval
      if (gptIntervalId) clearInterval(gptIntervalId);

      // Text rotation every 1s
      gptIntervalId = setInterval(function () {
        $lastWordElementGpt.text(gptWords[currentIndexGpt]);
        currentIndexGpt = (currentIndexGpt + 1) % gptWords.length;
      }, 1000);
      }
    $(document).ready(function () {
      runGptPlaceholder();
     $(".ng-custom-gpt-non-streamed").ifexists(function (elem) {
      $(document).on('click', '.ng-ai-title', function () {
        if (
          $(this)
          .next(".ng-ai-search-resposne-content")
          .hasClass("ai-search-accord-acive")
        ) {
          $(this).next(".ng-ai-search-resposne-content").hide();
          $(this)
            .next(".ng-ai-search-resposne-content")
            .removeClass("ai-search-accord-acive");
            $(this).removeClass("ng-title-hidden");
        } else {
          $(this).next(".ng-ai-search-resposne-content").addClass("ai-search-accord-acive");
          $(this).next(".ng-ai-search-resposne-content").show();
          $(this).addClass("ng-title-hidden");
        }
      });
      $(".ng-custom-gpt-non-streamed .ng_searchBox_container i")
      .removeClass("searchplaceHolder-traditional")
      .addClass("searchplaceHolder");
      function feedbackCall(resposeType, thisObj) {
        let ngResposneId = $(thisObj).parent().parent().parent().find('.ng-response-id').text();
        var dataArray = [ngResposneId, resposeType];
        let feedbackUrl = new URL(window.location);
        feedbackUrl.searchParams.set("feedbackreq", true);
        history.pushState({}, '', feedbackUrl);
        let $feedBackContext = $(thisObj);
        $.get('/get-gpt-feedback-token', function (response) {
          let token = response.token;
          if (!token) {
            console.error('No CSRF token received');
            alert('Failed to retrieve CSRF token. Please try again.');
            return;
          }
          const encryptedData = encryptData(dataArray, 'feedback_key_exlservice');
          var formData = 'data=' + encodeURIComponent(encryptedData);
          $.ajax({
            url: '/submit-gpt-feedback',
            type: 'POST',
            headers: {
              'X-CSRF-Token': token
            },
            contentType: 'application/x-www-form-urlencoded; charset=UTF-8',
            data: formData,
            dataType: 'json',
            success: function (response) {
              console.log('Feedback response:', response);
              if (response && response.data && response.data.response_feedback) {
                let response_feedback = response.data.response_feedback.reaction;
                console.log('Feedback reaction:', response_feedback);
                if (resposeType === "liked") {
                  $feedBackContext.removeClass("ng-custom-gpt-like-active");
                  $feedBackContext.addClass("ng-custom-gpt-like-active");
                  $feedBackContext.parent().find(".ng-custom-gpt-non-streamed-dislike-active").removeClass("ng-custom-gpt-dislike-active");
                } else {
                  $feedBackContext.removeClass("ng-custom-gpt-dislike-active");
                  $feedBackContext.addClass("ng-custom-gpt-dislike-active");
                  $feedBackContext.parent().find(".ng-custom-gpt-non-streamed-like-active").removeClass("ng-custom-gpt-like-active");
                }
              } else {
                console.error('Invalid feedback response:', response);
              }
            },
            error: function (xhr, status, error) {
              console.error('AJAX error:', status, error, xhr.responseText);
              if (xhr.status === 403) {
                alert('Invalid CSRF token. Please try again.');
              } else if (xhr.status === 400) {
                alert('Invalid feedback data. Please try again.');
              } else {
                alert('An error occurred while submitting feedback. Please try again.');
              }
            }
          });
        }).fail(function (xhr, status, error) {
          console.error('Failed to retrieve CSRF token:', status, error);
          alert('Failed to retrieve CSRF token. Please try again.');
        });
      }
      if ($(".ng-custom-gpt-non-streamed-feedback").length) {
        $(".ng-custom-gpt-non-streamed-like").off('click').on("click", function (event) {
          event.preventDefault();
          feedbackCall("liked", $(this));
        });
        $(".ng-custom-gpt-non-streamed-dislike").off('click').on("click", function (event) {
          event.preventDefault();
          feedbackCall("disliked", $(this));
        });
      }

      // Function to fetch and append follow-up questions
      function fetchFollowupQuestions() {
        let $lastResponse = $('.ng-custom-gpt-non-streamed .ng-ai-search-main-container .ng-ai-search-resposne').last();
        let messageId = $lastResponse.find('.ng-response-id').text();
        if (messageId && messageId.trim() !== '') {
          $.ajax({
            url: '/get-followup-questions/' + messageId,
            global: false,
            success: function(followupResponse) {
              if (followupResponse.followup_questions && followupResponse.followup_questions.trim() !== '') {
                $('.followup-loading').removeClass("skeleton"); 
                // Sanitize server-provided follow-up HTML before inserting to prevent DOM XSS.
                var safeFollowupHtml = (typeof DOMPurify !== 'undefined') ? DOMPurify.sanitize(followupResponse.followup_questions) : followupResponse.followup_questions;
                $('.followup-loading').replaceWith(safeFollowupHtml);
                // Use setTimeout to ensure DOM is fully updated before applying accordion classes
                // setTimeout(() => {
                //   $lastResponse.children(".ng-ai-search-resposne-content").show();
                //   $lastResponse.prop('open', true).addClass("ai-search-accord-acive");
                //   $lastResponse.prev(".ng-ai-title").addClass("ng-title-hidden");
                // }, 0);
              } else {
                $('.followup-loading').remove();
              }
            },
            error: function() {
              $('.followup-loading').remove();
            }
          });
        }
      }

      $(".ng-custom-gpt-non-streamed .ng_searchBox_container input[type=search]").keydown(function (event) {
        var dInput = this.value;
        $(this).attr("value", dInput);
      });
      $(".ng-custom-gpt-non-streamed .exl-continue-search-container input[type=search]").keydown(function (event) {
        var dInput = this.value;
        $(this).attr("value", dInput);
      });
      if ($(".ng-custom-gpt-non-streamed #edit-gptkeys").length) {
        $(
          ".ng-custom-gpt-non-streamed .ng_searchBox_container input[type=search]"
        ).on("search keydown", function (event) {
          if(this.value && event.keyCode == "13"){
          console.log("search keydown");
          
          var inputValue = $(this).val();
          
          // Push search event to data layer
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            'event': 'search',
            'search_term': inputValue,
            'search_type': 'AI Search'
          });
          
          $(".site-ajax-loader").hide();
          $(".ng-custom-gpt-non-streamed .ng_searchBox_container i").removeClass("searchplaceHolder").addClass("searchplaceHolder-gen-ai")
          
          event.preventDefault();
          let feedbackUrl = new URL(window.location);
          feedbackUrl.searchParams.set("feedbackreq", false);
          history.pushState({}, '', feedbackUrl);
         var keys1 = sanitizeInput($(
          ".ng-custom-gpt-non-streamed .ng_searchBox_container input[type=search]"
        ).val());
         var keys = 'reset_query';
         var myurl = '/render-genai-non-streamed-response';
          $.get(Drupal.url('session/token'), function (token) {
            $.ajax({
            url: myurl,
              type: 'POST',
              headers: {
             'X-CSRF-Token': token,
              },
              data: {
             keys: keys,
             keys1: keys1,
              },
              dataType: 'json',
              success: function (response) {
               const safeResponseData = DOMPurify.sanitize(response[0].data); 
              $(".ng-custom-gpt-non-streamed .ng-ai-search-main-container").html(safeResponseData);
              Drupal.attachBehaviors($('.ng-custom-gpt-non-streamed .ng-ai-search-main-container'));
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
            },
            error: function(xhr, status, error) {
              if (xhr.status === 400) {
                var response = JSON.parse(xhr.responseText);
                alert('Input validation failed: ' + response.error);
              } else {
                console.error('AJAX error:', status, error);
              }
            }
            });
          });
          }
        });
      }

      if ($(".ng-custom-gpt-non-streamed .exl-continue-search-container input[type=search]").length) {
        $(document).off('search keydown', '.ng-custom-gpt-non-streamed .exl-continue-search-container input[type=search]').on('search keydown', '.ng-custom-gpt-non-streamed .exl-continue-search-container input[type=search]', function (event) {
          if(this.value && event.keyCode == "13"){
          $(".site-ajax-loader").hide();
          event.preventDefault();
          let feedbackUrl = new URL(window.location);
          feedbackUrl.searchParams.set("feedbackreq", false);
          history.pushState({}, '', feedbackUrl);
         $(".ng-custom-gpt-non-streamed .exl-continue-search-container").addClass('exl-continue-search-container-ai');
         var keys1 = $(
          ".ng-custom-gpt-non-streamed .exl-continue-search-container input[type=search]"
        ).val();
         
         // Push search event to data layer
         window.dataLayer = window.dataLayer || [];
         window.dataLayer.push({
           'event': 'search',
           'search_term': keys1,
           'search_type': 'AI Search'
         });
         var keys = 'followupquery';
         var myurl = '/render-genai-non-streamed-response';
         $.get(Drupal.url('session/token'), function (token) {
         $.ajax({
           url: myurl,
           type: 'POST',
           headers: {
            'X-CSRF-Token': token,
          },
           data: {
            keys: keys,
            keys1: keys1,
          },
           dataType: 'json',
           success: function (response) {
              const safeResponseData = DOMPurify.sanitize(response[0].data); 
             $(".ng-custom-gpt-non-streamed .ng-ai-search-main-container").html(safeResponseData);
             Drupal.attachBehaviors($('.ng-custom-gpt-non-streamed .ng-ai-search-main-container'));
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
          });
          }
        });
      }
      var custom_gpt_keys = new URL(location.href).searchParams.get('keys');
     
      $(".ng-custom-gpt-non-streamed input[name=gptkeys]").val(custom_gpt_keys);
      
 $(document).off('click', '.ng-custom-gpt-non-streamed .followup-qs a').on('click', '.ng-custom-gpt-non-streamed .followup-qs a', function (event) {
     
      event.preventDefault();
      
      // Push follow-up question click to data layer
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        'event': 'search',
        'header_text': $(this).attr('data-dl-header-text') || 'Popular followup Questions',
        'search_term': $(this).text() || $(this).attr('data-dl-search-term'),
        'search_type': $(this).attr('data-dl-search-type') || 'AI Search'
      });
      
       $(".ng-loader-ai-full-page")
            .css("display", "flex")
            .hide()
            .fadeIn("slow");
       // Get the current URL
       let feedbackUrl = new URL(window.location);
     
       // Add or update the query parameter
       feedbackUrl.searchParams.set("feedbackreq", false);
   
       // Update the URL without reloading the page
       history.pushState({}, '', feedbackUrl);
      // var keys = encodeURIComponent((new URL(location.href)).searchParams.get('keys'));
      // $(".exl-continue-search-container").addClass('exl-continue-search-container-ai');
      var keys1 = $(this).text();
      var keys = 'followupquery';
      $(".ng-custom-gpt-non-streamed input[name=keys]").val(keys1);
      // var myurl = '/render-genai-non-streamed-response/'+keys+'/'+keys1;
      var myurl = '/render-genai-non-streamed-response';
      $.get(Drupal.url('session/token'), function (token) {
        $.ajax({
          url: myurl,
          type: 'POST',
          headers: {
           'X-CSRF-Token': token, // Include CSRF token
         },
          data: {
           keys: keys,
           keys1: keys1,
         },
          dataType: 'json',
          success: function (response) {
             $(".ng-loader-ai-full-page").hide();
             const safeResponseData = DOMPurify.sanitize(response[0].data);
            $(".ng-custom-gpt-non-streamed .ng-ai-search-main-container").html(safeResponseData);
            Drupal.attachBehaviors($('.ng-custom-gpt-non-streamed .ng-ai-search-main-container'));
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
         });
    });

      $(document).off('click', '.ng-custom-gpt-non-streamed #genai-followup-btn').on('click', '.ng-custom-gpt-non-streamed #genai-followup-btn', function (event) {
      $(".ng-custom-gpt-non-streamed .exl-continue-search-container").addClass('exl-continue-search-container-ai');
      event.preventDefault();
      
      // Get the search term and push to data layer
      var keys1 = $(".ng-custom-gpt-non-streamed #continue-followup-search").val();
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        'event': 'search',
        'search_term': keys1,
        'search_type': 'AI Search'
      });
      
       let feedbackUrl = new URL(window.location);
       feedbackUrl.searchParams.set("feedbackreq", false);
       history.pushState({}, '', feedbackUrl);
      var keys = 'followupquery';
      $(".ng-custom-gpt-non-streamed input[name=keys]").val($("#continue-followup-search").val());
      var myurl = '/render-genai-non-streamed-response';
      $.get(Drupal.url('session/token'), function (token) {
        $.ajax({
          url: myurl,
          type: 'POST',
          headers: {
           'X-CSRF-Token': token,
         },
          data: {
           keys: keys,
           keys1: keys1,
         },
          dataType: 'json',
          success: function (response) {
             const safeResponseData = DOMPurify.sanitize(response[0].data);
            $(".ng-custom-gpt-non-streamed .ng-ai-search-main-container").html(safeResponseData);
            Drupal.attachBehaviors($('.ng-custom-gpt-non-streamed .ng-ai-search-main-container'));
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
         });
    });
    if ($(".ng-custom-gpt-non-streamed #continue-followup-search").length) {
      $(
        ".ng-custom-gpt-non-streamed #continue-followup-search"
      ).on("search keydown", function (event) {
        if(this.value && event.keyCode == "13"){
         var followupTerm = $(this).val();
         
         // Push search event to data layer
         window.dataLayer = window.dataLayer || [];
         window.dataLayer.push({
           'event': 'search',
           'search_term': followupTerm,
           'search_type': 'AI Search'
         });
         
         $(".site-ajax-loader").hide();
         let feedbackUrl = new URL(window.location);
         feedbackUrl.searchParams.set("feedbackreq", false);
         history.pushState({}, '', feedbackUrl);
        $(".ng-custom-gpt-non-streamed .exl-continue-search-container").addClass('.ng-custom-gpt-non-streamed exl-continue-search-container-ai') 
      }
      });
    }
    setTimeout(() => {
      $(".ng-custom-gpt-non-streamed .ng-ai-search-resposne").last().children(".ng-ai-search-resposne-content").toggle().toggleClass("ai-search-accord-acive");
      $(".ng-custom-gpt-non-streamed .ng-ai-search-key-container").last()[0].scrollIntoView();
      $(".ai-search-accord-acive").prev(".ng-ai-title").addClass("ng-title-hidden");
    }, 100);
    
      console.log("next gen ready!");
       $(".ng-custom-gpt .ng_searchBox_container i")
       .removeClass("searchplaceHolder-traditional")
       .addClass("searchplaceHolder");

     if ($(".ng-custom-gpt-feedback").length) {
       if ($(".ng-custom-gpt-feedback").length) {
         $(document).off('click', '.ng-custom-gpt-like').on('click', '.ng-custom-gpt-like', function (event) {
             event.preventDefault();
             feedbackCall("liked", $(this));
           });
           $(document).off('click', '.ng-custom-gpt-dislike').on('click', '.ng-custom-gpt-dislike', function (event) {
             event.preventDefault();
             feedbackCall("disliked", $(this));
           });
       }
     }
     function feedbackCall(resposeType, thisObj) {
       let ngResposneId = $(thisObj)
         .parent()
         .parent()
         .parent()
         .find(".ng-response-id")
         .text();
       var dataArray = [ngResposneId, resposeType];
       let feedbackUrl = new URL(window.location);
       feedbackUrl.searchParams.set("feedbackreq", true);
       history.pushState({}, "", feedbackUrl);
       let $feedBackContext = $(thisObj);
       $.get('/get-gpt-feedback-token', function (response) {
         let token = response.token;
         if (!token) {
           console.error('No CSRF token received');
           alert('Failed to retrieve CSRF token. Please try again.');
           return;
         }
         const encryptedData = encryptData(dataArray, 'feedback_key_exlservice');
         var formData = 'data=' + encodeURIComponent(encryptedData);
         $.ajax({
           url: "/submit-gpt-feedback",
           type: "POST",
           headers: {
             'X-CSRF-Token': token
           },
           contentType: 'application/x-www-form-urlencoded; charset=UTF-8',
           data: formData,
           dataType: "json",
           success: function (response) {
             if (response && response.data && response.data.response_feedback) {
               let response_feedback = response.data.response_feedback.reaction;
               if (resposeType === "liked") {
                 $feedBackContext.removeClass("ng-custom-gpt-like-active");
                 $feedBackContext.addClass("ng-custom-gpt-like-active");
                 $feedBackContext
                   .parent()
                   .find(".ng-custom-gpt-dislike-active")
                   .removeClass("ng-custom-gpt-dislike-active");
               } else {
                 $feedBackContext.removeClass("ng-custom-gpt-dislike-active");
                 $feedBackContext.addClass("ng-custom-gpt-dislike-active");
                 $feedBackContext
                   .parent()
                   .find(".ng-custom-gpt-like-active")
                   .removeClass("ng-custom-gpt-like-active");
               }
             } else {
               console.error('Invalid feedback response:', response);
             }
           },
           error: function (xhr, status, error) {
             console.error("AJAX error:", status, error, xhr.responseText);
             if (xhr.status === 403) {
               alert('Invalid CSRF token. Please try again.');
             } else if (xhr.status === 400) {
               alert('Invalid feedback data. Please try again.');
             } else {
               alert('An error occurred while submitting feedback. Please try again.');
             }
           }
         });
       }).fail(function (xhr, status, error) {
         console.error('Failed to retrieve CSRF token:', status, error);
         alert('Failed to retrieve CSRF token. Please try again.');
       });
     }
    });
    });

    $(document).on('ajaxStart', function () {
      $(".site-ajax-loader").hide();
      $(".ng-custom-gpt-non-streamed").ifexists(function (elem) {
      $(".ng-custom-gpt-non-streamed .ng-ai-search-loading-parent .ng-ai-search-loading").show();
      });
    });
    
    $(document).on('ajaxStop', function () {
      if ($('.ng-gen-ai-custom-placeholder-container-main').length) {
          runGptPlaceholder();
       }
      $(".ng-custom-gpt-non-streamed").ifexists(function (elem) {
      $(".ng-custom-gpt-non-streamed .ng_searchBox_container i").removeClass("searchplaceHolder-gen-ai");
      $(".ng-custom-gpt-non-streamed .ng_searchBox_container i")
      .removeClass("searchplaceHolder-traditional")
      .addClass("searchplaceHolder");
      $(".site-ajax-loader").hide();
      $(".ng-custom-gpt-non-streamed .ng-ai-search-loading-parent .ng-ai-search-loading").hide();
      function findParam(url, param) {
        var check = "" + param;
        if (url.search(check) >= 0) {
          return url.substring(url.search(check)).split("&")[0].split("=")[1];
        }
      }
      function feedbackCall(resposeType, thisObj) {
        let ngResposneId = $(thisObj).parent().parent().parent().find('.ng-response-id').text();
        var dataArray = [ngResposneId, resposeType];
        let feedbackUrl = new URL(window.location);
        feedbackUrl.searchParams.set("feedbackreq", true);
        history.pushState({}, '', feedbackUrl);
        let $feedBackContext = $(thisObj);
        $.get('/get-gpt-feedback-token', function (response) {
          let token = response.token;
          console.log('Retrieved CSRF Token:', token);
          if (!token) {
            console.error('No CSRF token received');
            alert('Failed to retrieve CSRF token. Please try again.');
            return;
          }
          const encryptedData = encryptData(dataArray, 'feedback_key_exlservice');
          var formData = 'data=' + encodeURIComponent(encryptedData);
          $.ajax({
            url: '/submit-gpt-feedback',
            type: 'POST',
            headers: {
              'X-CSRF-Token': token
            },
            contentType: 'application/x-www-form-urlencoded; charset=UTF-8',
            data: formData,
            dataType: 'json',
            success: function (response) {
              console.log('Feedback response:', response);
              if (response && response.data && response.data.response_feedback) {
                let response_feedback = response.data.response_feedback.reaction;
                console.log('Feedback reaction:', response_feedback);
                if (resposeType === "liked") {
                  $feedBackContext.removeClass("ng-custom-gpt-like-active");
                  $feedBackContext.addClass("ng-custom-gpt-like-active");
                  $feedBackContext.parent().find(".ng-custom-gpt-non-streamed-dislike-active").removeClass("ng-custom-gpt-dislike-active");
                } else {
                  $feedBackContext.removeClass("ng-custom-gpt-dislike-active");
                  $feedBackContext.addClass("ng-custom-gpt-dislike-active");
                  $feedBackContext.parent().find(".ng-custom-gpt-non-streamed-like-active").removeClass("ng-custom-gpt-like-active");
                }
              } else {
                console.error('Invalid feedback response:', response);
              }
            },
            error: function (xhr, status, error) {
              console.error('AJAX error:', status, error, xhr.responseText);
              if (xhr.status === 403) {
                alert('Invalid CSRF token. Please try again.');
              } else if (xhr.status === 400) {
                alert('Invalid feedback data. Please try again.');
              } else {
                alert('An error occurred while submitting feedback. Please try again.');
              }
            }
          });
        }).fail(function (xhr, status, error) {
          console.error('Failed to retrieve CSRF token:', status, error);
          alert('Failed to retrieve CSRF token. Please try again.');
        });
      }
       if ($(".ng-custom-gpt-non-streamed-feedback").length) {
        $(".ng-custom-gpt-non-streamed-like").off('click').on("click", function (event) {
          event.preventDefault();
          feedbackCall("liked", $(this));
        });
        $(".ng-custom-gpt-non-streamed-dislike").off('click').on("click", function (event) {
          event.preventDefault();
          feedbackCall("disliked", $(this));
        });
      }
      $(".ng-custom-gpt-non-streamed .ng_searchBox_container input[type=search]").keydown(function (event) {
        var dInput = this.value;
        $(this).attr("value", dInput);
      });
      $(".ng-custom-gpt-non-streamed .exl-continue-search-container input[type=search]").keydown(function (event) {
        var dInput = this.value;
        $(this).attr("value", dInput);
      });
      if ($(".ng-custom-gpt-non-streamed #continue-followup-search").length) {
        let followUpVal = $(".ng-custom-gpt-non-streamed .ng-ai-search-key-container").last().text().trim();
        if(followUpVal !== "") { 
          $(".path-genai-search .ng_searchBox_container .form-item-keys input").attr("value", followUpVal);
        }
      }
     
      if ($(".ng-custom-gpt-non-streamed.ng-search-page").length) {
        let isGenAI = findParam(window.location.href, "genai");
        let feedbackreqStatus = findParam(window.location.href, "feedbackreq");
        if (isGenAI == "true") {
        } else {
        }
        // if (feedbackreqStatus == "false") {
        //   if($(".ng_autoclose_false").length) {
        //     $(".ng_autoclose_false").removeClass("ng_autoclose_false");
        //   } else {
        //     $(".ng-custom-gpt-non-streamed .ng-ai-search-resposne").last().children(".ng-ai-search-resposne-content").slideToggle().toggleClass("ai-search-accord-acive");
        //     setTimeout(() => {
        //       $(".ng-custom-gpt-non-streamed .ng-ai-search-key-container").last()[0].scrollIntoView();
        //       $(".ai-search-accord-acive").prev(".ng-ai-title").addClass("ng-title-hidden");
        //     }, 500);
        //   }
        // }
      }
     
      if ($(".ng-custom-gpt-non-streamed #continue-followup-search").length) {
        $(".ng-custom-gpt-non-streamed #continue-followup-search").on("search keydown", function (event) {
          if(this.value && event.keyCode == "13") {
            $(".site-ajax-loader").hide();
            let feedbackUrl = new URL(window.location);
            feedbackUrl.searchParams.set("feedbackreq", false);
            history.pushState({}, '', feedbackUrl);
            $(".ng-custom-gpt-non-streamed .exl-continue-search-container").addClass('exl-continue-search-container-ai');
          }
        });
      }
    });
  });
  
  // Add click handler for citation links tracking
  $(document).on('click', '.ng-ai-citation-links a', function (event) {
    // Push citation link click to data layer
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      'event': 'view_search_result',
      'search_term': $(this).attr('data-dl-search-term') || '',
      'header_text': $(this).attr('data-dl-header-text') || 'Sources',
      'click_text': $(this).attr('data-dl-click-text') || $(this).text()
    });
  });
 });
})(jQuery, Drupal);
