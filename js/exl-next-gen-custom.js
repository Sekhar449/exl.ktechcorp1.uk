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
        if ($(".nxt-sticky-continer-2026").length) {
        $('.field--item').each(function () {
          var $fieldItem = $(this);
          if ($fieldItem.find('.nxt-sticky-continer-2026').length > 0) {
            $fieldItem.addClass('nxt-sticky-tabs-wrapper');
          }
        });
      }
      if ($(".nxt-ai-action-tabs-parent-container").length) {
        $('.field--item').each(function () {
          var $fieldItem = $(this);
          if ($fieldItem.find('.nxt-ai-action-tabs-parent').length > 0) {
            $fieldItem.addClass('nxt-sticky-tabs-wrapper');
          }
        });
      }
      if ($(".nxt-ai-action-tabs-parent-container").length) {

        // Collect marker field items in rendered order
        var markers = $('.field--item').filter(function () {
          return $(this).find('.ai-apac, .ai-americas, .ai-emia').length > 0;
        });

        // Detect end marker
        var endMarker = $('.field--item').filter(function () {
          return $(this).find('.ai-tab-content-end').length > 0;
        }).first();

        function showRegion(markerIndex, specificSelector) {
          // Hide all content between markers, stop at end marker if it exists
          markers.each(function () {
            var $start = $(this);
            if (endMarker.length) {
              $start.nextUntil(markers.add(endMarker), 'div').hide();
            } else {
              $start.nextUntil(markers, 'div').hide();
            }
          });

          // Always show the field--item that contains the special section
          $('.nxt-multi-cards-with-text--type-4').closest('.field--item').show();

          // If specific element selector provided
          if (specificSelector) {
            $(specificSelector).show();
            $('.nxt-multi-cards-with-text--type-4').closest('.field--item').show();
            return;
          }

          // Show content for selected marker
          if (endMarker.length) {
            markers.eq(markerIndex).nextUntil(markers.add(endMarker), 'div').show();
          } else {
            markers.eq(markerIndex).nextUntil(markers, 'div').show();
          }

          // Keep special section visible
          $('.nxt-multi-cards-with-text--type-4').closest('.field--item').show();
        }

        // Tab click binding — works with <a> inside <p> inside <li>
        $('.nxt-ai-action-tab').on('click', function (e) {
          e.preventDefault(); // prevent default anchor behavior
          $(".site-ajax-loader").fadeIn();
          var idx = $(this).closest('li').index(); // parent li index
          $('.nxt-ai-action-tab').removeClass('active');
          $(this).addClass('active');
          showRegion(idx);
          setTimeout(function () {
            $(".site-ajax-loader").fadeOut();
          }, 500);
        });

        // Default state: show first region
        showRegion(0);
        $('.nxt-ai-action-tab').eq(0).addClass('active');
      }
      if ($(".ai-in-action-2026-banner").length) {
        jQuery(function ($) {
          const tl = gsap.timeline();

          // Smooth arrow SVG animation
          tl.fromTo(
            ".nxt-custom-hero-image svg",
            {
              x: -200,
              opacity: 0
            },
            {
              x: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.20,
              ease: "power3.out"
            }
          );

          // Slight overlap to remove pause and make it smoother
          tl.fromTo(
            ".nxt-custom-hero-content",
            {
              x: -220,
              opacity: 0
            },
            {
              x: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out"
            },
            "-=0.3" // <<< overlap by 0.3s so no idle time
          );
        });
      }

    $("[data-drupal-selector='edit-field-podcast-category-target-id']").length &&
    $("[data-drupal-selector='edit-field-podcast-category-target-id']")
    .closest('div')
    .find('button > span')
    .filter(function () { return $(this).text().trim() === ''; })
    .text('Select category');
    gsap.registerPlugin(ScrollTrigger, SplitText);
       if ($(".ng-industry-animation").length) {
    const section = $(".ng-industry-animation");
    const h2Elements = section.find("h2");
    const h3Elements = section.find("h3");
    const listItems = section.find(".solution-right-col li");
    const ctaButton = section.find(".data-ng-exl-our-solutions-learn-how-cta");

    // Combined timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section[0],
        start: "top 70%",
        toggleActions: "restart none restart reverse"
      }
    });

    // Animate each H2 word by word
    h2Elements.each(function () {
      const splitH2 = new SplitText(this, { type: "words" });
      gsap.set(splitH2.words, { y: 50, opacity: 0, filter: "blur(8px)" });
      tl.to(splitH2.words, {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        stagger: 0.1,
        duration: 0.6,
        ease: "power3.out"
      });
    });

    // Animate each H3 line by line
    h3Elements.each(function () {
      const splitH3 = new SplitText(this, { type: "lines" });
      gsap.set(splitH3.lines, { y: 50, opacity: 0, filter: "blur(8px)" });
      tl.to(splitH3.lines, {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out"
      }, "<0.2"); // slight overlap with H2
    });

    // Animate li items slightly overlapping with text animation
    tl.from(listItems, {
      y: 50,
      opacity: 0,
      filter: "blur(8px)",
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.15
    }, "<0.3");

    // Animate CTA button last
    tl.from(ctaButton, {
      y: 40,
      opacity: 0,
      filter: "blur(8px)",
      duration: 0.8,
      ease: "power3.out"
    });
  }
  if ($(".ng-insights").length) {
    const section = $(".ng-insights");
    const h2Element = section.find("h2");
    const h3Element = section.find("h3");

    // Combine normal cards and large CTA card
    const cards = section.find(".ng-insights-card-parent, .ng-large-cta-parent");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section[0],
        start: "top 70%",
        toggleActions: "restart none restart reverse"
      }
    });

    // Animate H2 word by word
    if (h2Element.length) {
      const splitH2 = new SplitText(h2Element[0], { type: "words" });
      gsap.set(splitH2.words, { y: 50, opacity: 0, filter: "blur(8px)" });
      tl.to(splitH2.words, {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        stagger: 0.1,
        duration: 0.6,
        ease: "power3.out"
      });
    }

    // Animate H3 line by line
    if (h3Element.length) {
      const splitH3 = new SplitText(h3Element[0], { type: "lines" });
      gsap.set(splitH3.lines, { y: 50, opacity: 0, filter: "blur(8px)" });
      tl.to(splitH3.lines, {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out"
      }, "<0.2");
    }

    // Vertical stacked deck animation
    if (cards.length) {
      // Stack cards below each other (shift them down)
      gsap.set(cards, { y: 100, opacity: 0, filter: "blur(8px)", position: "relative" });

      // Animate each card up to its original position one by one
      cards.each(function (i) {
        tl.to(this, {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.6,
          ease: "power3.out"
        }, i * 0.15); // stagger vertically
      });
    }
  }
      if ($('.nxt-gen-ai-quickSearch-tag-container').length) {
          // Use event delegation on a static parent to avoid rebinding issues
          $(document).off('click.quickSearchTag').on('click.quickSearchTag', '.nxt-gen-ai-quickSearch-tag', function (event) {
            event.preventDefault();

            const $clickedTag = $(this);
            const keys1 = $clickedTag.text().trim();

            // Show loader with animation
            $(".ng-loader-ai-full-page")
              .css("display", "flex")
              .hide()
              .fadeIn("slow");

            const keys = 'reset_query';
            const myurl = '/render-genai-non-streamed-response';

            $.ajax({
              url: myurl,
              type: 'POST',
              data: { keys, keys1 },
              dataType: 'json',
              success: function (response) {
                try {
                  const safeResponseData = DOMPurify.sanitize(response[0].data);
                  $(".ng-custom-gpt-non-streamed .ng-ai-search-main-container").html(safeResponseData);
                  Drupal.attachBehaviors($('.ng-ai-search-main-container'));
                  if ($('.ng-api-error').length) {
                    $('html, body').animate({ scrollTop: 0 }, 600);
                    $('#edit-gptkeys, #edit-keys').prop('readonly', true);
                  }
                   $(".ng-custom-gpt-non-streamed").addClass("ng_is_from_tab") ; 
                   if($(".ng_is_from_tab").length){
                      setTimeout(() => {
                      $(".ng-custom-gpt-non-streamed .ng-ai-search-resposne").last().children(".ng-ai-search-resposne-content").slideToggle().toggleClass("ai-search-accord-acive");
                      $(".ng-custom-gpt-non-streamed .ng-ai-search-key-container").last()[0].scrollIntoView();
                      $(".ai-search-accord-acive").prev(".ng-ai-title").addClass("ng-title-hidden");
                    }, 500);
                    $(".ng_is_from_tab").removeClass("ng_is_from_tab");
                  }
                } catch (e) { 
                  console.error("Error sanitizing or rendering response:", e);
                }
              },
              error: function (jqXHR, textStatus, errorThrown) {
                console.error("AJAX request failed:", textStatus, errorThrown);
              }
            });
          });
        }

       if (
        $('.gen-ai-search input[id^="edit-keys"]').length
      ) {
        $(document).off('search keydown', '.gen-ai-search input[id^="edit-keys"]').on('search keydown', '.gen-ai-search input[id^="edit-keys"]', function (event) {
         if(this.value && event.keyCode == "13"){
           if ($(this).closest('.fd_insight_filter_dropdown').length) {
              return;
            }
           const $input = $(this);
                  $input
                  .closest('.ng_searchBox_container')
                  .find('.glyphicon-search')
                  .removeClass('searchplaceHolder')
                  .addClass('searchplaceHolder-ai');
            var searchKey =$input.val();
            const ajaxUrl = '/store-gpt-params';
              // Fetch CSRF token
              $.get(Drupal.url('session/token'), function (token) {
                $.ajax({
                  url: ajaxUrl,
                  type: 'POST',
                  headers: {
                    'X-CSRF-Token': token,
                  },
                  data: {
                    keys: searchKey,
                    // genai: genai,
                  },
                  dataType: 'json',
                  success: function (response) {
                     if ($('.ng-custom-gpt-non-streamed').length) {
                      $(".ng-custom-gpt-non-streamed").addClass("ng_autoclose_false") ; 
                     }
                    // Redirect to the URL from the response
                    window.location.href = response.redirect;
                  },
                  error: function (jqXHR, textStatus, errorThrown) {
                    console.error('AJAX error:', textStatus, errorThrown);
                    console.error('Response text:', jqXHR.responseText);
                  },
                });
              });
          }
        });
      }
     if (!localStorage.getItem("showBottomSearchBar")) {
        // First time visiting (no value stored yet)
        localStorage.setItem("showBottomSearchBar", "true"); // or 'false' / any default value
      } else {
        // Value already exists
        const showBar = localStorage.getItem("showBottomSearchBar");
        if (showBar !== "true") {
          $("#exl-custom-gpt-non-streamed-block-form--2").hide();
          $("#exl-custom-gpt-block-form--2").hide();
        }
      }

      $(
        "#exl-custom-gpt-non-streamed-block-form--2 .ng_searchBox_container input[type=search], #exl-custom-gpt-block-form--2 .ng_searchBox_container input[type=search]"
      ).on("search keydown", function (event) {
        if (this.value && event.keyCode == "13") {
          localStorage.setItem("showBottomSearchBar", "false"); // or 'false' / any value
        }
      });
      $("#exl-custom-gpt-non-streamed-block-form--2").ifexists(function (elem) {
        $(
          "#exl-custom-gpt-non-streamed-block-form--2 .ng_mainSearchBox"
        ).slideDown();
        $("#exl-custom-gpt-non-streamed-block-form--2 .fd_close_mainSearch")
          .removeClass("fd_close_mainSearch")
          .addClass("fd_close_mainSearch_2");
        $("#exl-custom-gpt-non-streamed-block-form--2 .fd_close_mainSearch_2")
          .off("click")
          .on("click", function () {
            $(
              "#exl-custom-gpt-non-streamed-block-form--2 .ng_mainSearchBox"
            ).addClass("minimised");
            localStorage.setItem("showBottomSearchBar", "false"); // or 'false' / any value
          });
      });
      $("#exl-custom-gpt-block-form--2").ifexists(function (elem) {
        $("#exl-custom-gpt-block-form--2 .ng_mainSearchBox").slideDown();
        $("#exl-custom-gpt-block-form--2 .fd_close_mainSearch")
          .removeClass("fd_close_mainSearch")
          .addClass("fd_close_mainSearch_2");
        $("#exl-custom-gpt-block-form--2 .fd_close_mainSearch_2")
          .off("click")
          .on("click", function () {
            $("#exl-custom-gpt-block-form--2 .ng_mainSearchBox").addClass(
              "minimised"
            );
            localStorage.setItem("showBottomSearchBar", "false"); // or 'false' / any value
          });
      });
      if ($(".path-exl-search").length) {
        let urlParamGpt = localStorage.getItem("whichSearchVersion");
        if (!urlParamGpt || urlParamGpt == "") {
          $(".path-exl-search .ng-keyword-search-container").hide();
        }
      }

      $(".genai-search-bar-enabled").ifexists(function (elem) {
        $(".search-icon").hide();
        $(".global-icon").hide();
        $(".menu.main-menu").hide();
        $(
          "#exl-custom-gpt-block-form .ng_mainSearchBox, #exl-custom-gpt-non-streamed-block-form .ng_mainSearchBox"
        ).fadeIn();
        $(".nav-open").removeClass("nav-open");
        $(".ng-site-header, .ng-site-header-old").css("background", "rgba(255, 255, 255, 1)");
      });
      $(".ng-loader-tags").ifexists(function (elem) {
        $(".ng-loader-tags").on("click", function () {
          $(".ng-loader-ai-full-page")
            .css("display", "flex")
            .hide()
            .fadeIn("slow");
        });
      });
      $(
        ".path-gpt-search, .path-genai-search, .ng_searchBox_container, .path-gpt-search-v1"
      ).ifexists(function (elem) {
        $(".data-keyword-search")
          .removeClass("data-keyword-search")
          .addClass("data-ai-search");
      });
      // js/eventsource_checker.js
      // Attach the click event to the button
      $("#eventsource-check-button").on("click", function () {
        $("#eventsource-output").empty(); // Clear previous output
        const eventSource = new EventSource("/eventsource-check");

        eventSource.onopen = function () {
          console.log("EventSource connection opened.");
        };

    eventSource.onmessage = function(event) {
      console.log('Message from server:', event.data);
      // Append the event data to the div
      const cleanHtml = DOMPurify.sanitize(event.data);
      $('#eventsource-output').append('<div>' + cleanHtml + '</div>');
    };

        eventSource.onerror = function (event) {
          // console.error('EventSource failed:', event);
          // $('#eventsource-output').append('<div>Error with EventSource!</div>');
          eventSource.close(); // Close the connection on error
        };
      });
      //Navigation Code Start
      $(".gen-ai-search .ng-site-header .search-btn, .gen-ai-search .ng-site-header-old .search-btn").on("click", function () {
        // $("#exl-custom-gpt-non-streamed-block-form--2").ifexists(function (elem) {
        //   $('#exl-custom-gpt-non-streamed-block-form--2 .ng_mainSearchBox').removeClass("minimised");
        //   $('#exl-custom-gpt-non-streamed-block-form--2 .ng_mainSearchBox').hide();

        //     $('#exl-custom-gpt-non-streamed-block-form--2 .ng_mainSearchBox').show();

        //   $('#exl-custom-gpt-non-streamed-block-form--2 .fd_close_mainSearch').removeClass("fd_close_mainSearch").addClass("fd_close_mainSearch_2");
        //   $("#exl-custom-gpt-non-streamed-block-form--2 .fd_close_mainSearch_2").off("click").on("click", function(){
        //   $('#exl-custom-gpt-non-streamed-block-form--2 .ng_mainSearchBox').addClass("minimised");
        //   });
        // });
        // $("#exl-custom-gpt-block-form--2").ifexists(function (elem) {
        //   $('#exl-custom-gpt-block-form--2 .ng_mainSearchBox').removeClass("minimised");
        //   $('#exl-custom-gpt-block-form--2 .ng_mainSearchBox').hide();

        //     $('#exl-custom-gpt-block-form--2 .ng_mainSearchBox').show();

        //   $('#exl-custom-gpt-block-form--2 .fd_close_mainSearch').removeClass("fd_close_mainSearch").addClass("fd_close_mainSearch_2");
        //   $("#exl-custom-gpt-block-form--2 .fd_close_mainSearch_2").off("click").on("click", function(){
        //   $('#exl-custom-gpt-block-form--2 .ng_mainSearchBox').addClass("minimised");
        //   });
        // });
        $(".search-icon").hide();
        $(".global-icon").hide();
        $(".menu.main-menu").hide();
        $(
          "#exl-custom-gpt-block-form .ng_mainSearchBox, #exl-custom-gpt-non-streamed-block-form .ng_mainSearchBox"
        ).fadeIn();
        $(".nav-open").removeClass("nav-open");
        $(".ng-site-header, .ng-site-header-old").css("background", "rgba(255, 255, 255, 1)");
      });
      $(".ng-site-header .fd_close_mainSearch, .ng-site-header-old .fd_close_mainSearch").on("click", function () {
        $(
          "#exl-custom-gpt-block-form .ng_mainSearchBox, #exl-custom-gpt-non-streamed-block-form .ng_mainSearchBox"
        ).hide();
        $(".search-icon").show();
        $(".global-icon").show();
        $(".menu.main-menu").show();
        $(".ng-site-header, .ng-site-header-old").css("background", "rgba(255, 255, 255, 0.9)");
      });
      $(".ng-site-header .mobile-menu .menu-button, .ng-site-header-old .mobile-menu .menu-button").on("click", function () {
        $(".ng_mainSearchBox").hide();
        $(".search-icon").show();
        $(".menu.main-menu").fadeIn();
      });
      $(".ng-site-header .menu-item > span, .ng-site-header-old .menu-item > span").on("click", function () {
        if (
          $(".ng-site-header .menu-item > span, .ng-site-header-old .menu-item > span").hasClass("fd__header__active")
        ) {
          $(".ng-site-header, .ng-site-header-old").addClass("sticky-header");
        }
      });
      //Navigation code End
      // Code for next gen ai search  start
      if ($(".path-exl-search .fd_global_search_page_content").length) {
        $(".fd_searchBox_container .quick_search_toggle").removeClass(
          "quick_search_toggle_empty"
        );
      } else {
        $(".fd_searchBox_container .quick_search_toggle").addClass(
          "quick_search_toggle_empty"
        );
      }
      if ($(".ng-feedback").length) {
        $(".ng-like")
          .off("click")
          .on("click", function (event) {
            event.preventDefault();
            let ngUniqueId = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-unique-id")
              .text();
            let ngResposneId = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-response-id")
              .text();
            let ngResposneTitle = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-ai-title")
              .text();
            let ngResposneDesc = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-ai-body-expanded")
              .text();
            var ngCitationHrefs = [];
            $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-ai-citations .ng-ai-citation-links")
              .find("a[href]") // only target <a>s which have a href attribute
              .each(function () {
                ngCitationHrefs.push(this.href);
              });
            var dataArray = [
              ngUniqueId,
              ngResposneId,
              ngResposneTitle,
              ngResposneDesc,
              ngCitationHrefs,
              1,
            ];
            console.log(dataArray);
            // Get the current URL
            let feedbackUrl = new URL(window.location);

            // Add or update the query parameter
            feedbackUrl.searchParams.set("feedbackreq", true);

            // Update the URL without reloading the page
            history.pushState({}, "", feedbackUrl);
            // Send AJAX request.
            let $likeContext = $(this);
            $.ajax({
              url: "/genai-feedback", // The path to your controller
              type: "GET",
              data: {
                data: dataArray, // Pass the array here
              },
              dataType: "json",
              success: function (response) {
                if (response) {
                  console.log("Received data:", response);
                  $likeContext.removeClass("ng-like-active");
                  $likeContext.addClass("ng-like-active");
                  $likeContext
                    .parent()
                    .find(".ng-dislike-active")
                    .removeClass("ng-dislike-active");
                  // Optionally, update the DOM or handle the response
                }
              },
              error: function (xhr, status, error) {
                console.error("AJAX error:", status, error);
              },
            });
          });
        $(".ng-dislike")
          .off("click")
          .on("click", function (event) {
            event.preventDefault();
            let ngUniqueId = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-unique-id")
              .text();
            let ngResposneId = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-response-id")
              .text();
            let ngResposneTitle = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-ai-title")
              .text();
            let ngResposneDesc = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-ai-body-expanded")
              .text();
            var ngCitationHrefs = [];
            $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-ai-citations .ng-ai-citation-links")
              .find("a[href]") // only target <a>s which have a href attribute
              .each(function () {
                ngCitationHrefs.push(this.href);
              });
            var dataArray = [
              ngUniqueId,
              ngResposneId,
              ngResposneTitle,
              ngResposneDesc,
              ngCitationHrefs,
              2,
            ];
            // Get the current URL
            let feedbackUrl = new URL(window.location);

            // Add or update the query parameter
            feedbackUrl.searchParams.set("feedbackreq", true);

            // Update the URL without reloading the page
            history.pushState({}, "", feedbackUrl);
            let $dislikeContext = $(this);
            $.ajax({
              url: "/genai-feedback", // The path to your controller
              type: "GET",
              data: {
                data: dataArray, // Pass the array here
              },
              dataType: "json",
              success: function (response) {
                if (response) {
                  console.log("Received data:", response);
                  $dislikeContext.removeClass("ng-dislike-active");
                  $dislikeContext.addClass("ng-dislike-active");
                  $dislikeContext
                    .parent()
                    .find(".ng-like-active")
                    .removeClass("ng-like-active");
                  // Optionally, update the DOM or handle the response
                }
              },
              error: function (xhr, status, error) {
                console.error("AJAX error:", status, error);
              },
            });
          });
      }
      $("#genai-btn")
        .off("click")
        .on("click", function (event) {
          event.preventDefault();
          // Get the current URL
          let feedbackUrl = new URL(window.location);

          // Add or update the query parameter
          feedbackUrl.searchParams.set("feedbackreq", false);

          // Update the URL without reloading the page
          history.pushState({}, "", feedbackUrl);
          var keys = encodeURIComponent(
            new URL(location.href).searchParams.get("keys")
          );
          $(".exl-continue-search-container").addClass(
            "exl-continue-search-container-ai"
          );
          var keys1 = encodeURIComponent($("#continue-search").val());
          $("input[name=keys]").val($("#continue-search").val());
          var myurl = "/genaisearch/" + keys + "/" + keys1;
          $.ajax({
            url: myurl,
            type: "GET",
            dataType: "json",
           success: function (response) {
              // sanitize server HTML before injecting
              var safeHtml = (typeof DOMPurify !== 'undefined') 
                ? DOMPurify.sanitize(response[0].data) 
                : String(response[0].data || '');
              $(".ng-ai-search-main-container").html(safeHtml);
              Drupal.attachBehaviors($(".ng-ai-search-main-container"));
            },
          });
        });
      if ($(".gen-ai-showless").length) {
        $(".gen-ai-showless").on("click", function (event) {
          $(this).parent(".ng-ai-body-expanded").hide();
          $(this).parent().siblings(".ng-ai-body-cropped").show();
        });
      }
      if ($(".gen-ai-showmore").length) {
        $(".gen-ai-showmore").on("click", function (event) {
          $(this).parent(".ng-ai-body-cropped").hide();
          $(this).parent().siblings(".ng-ai-body-expanded").show();
        });
      }

      if ($(".ng_searchBox_container .form-type-search input").length) {
        $(".ng_searchBox_container .form-type-search input").attr(
          "autocomplete",
          "off"
        );
      }
      if ($("#continue-search").length) {
        $("#continue-search").on("search", function () {
          if (this.value) {
            //  // Get the current URL
            $(".path-ng-exl-search").ifexists(function (elem) {
              let feedbackUrl = new URL(window.location);

              // Add or update the query parameter
              feedbackUrl.searchParams.set("feedbackreq", false);

              // Update the URL without reloading the page
              history.pushState({}, "", feedbackUrl);
              $(".exl-continue-search-container").addClass(
                "exl-continue-search-container-ai"
              );
            });
          }
        });
      }
      let isGenAIPageLoad = findParam(window.location.href, "genai");
      $(".path-ng-exl-search").ifexists(function (elem) {
        if (isGenAIPageLoad == "true") {
          setTimeout(() => {
            $(".ng-ai-search-resposne")
              .last()
              .children(".ng-ai-search-resposne-content")
              .toggle()
              .toggleClass("ai-search-accord-acive");
            $(".path-ng-exl-search .ng-ai-search-resposne")
              .last()
              .children(".ng-ai-title")
              .addClass("ng-title-hidden");
          }, 100);
        }
        $(".ng-ai-title").ifexists(function (elem) {
          $(".ng-ai-title").on("click", function (event) {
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
              $(this)
                .next(".ng-ai-search-resposne-content")
                .addClass("ai-search-accord-acive");
              $(this).next(".ng-ai-search-resposne-content").show();
              $(this).addClass("ng-title-hidden");
            }
          });
        });
      });
      if ($(".ng_global_search_page_content").length) {
        $ng_global_search_page_content_height = $(
          ".ng_global_search_page_content .exl-container"
        ).height();

        let totalHeight = 0;

        $(".ng-search-page .search-filter-continer-sticky")
          .children()
          .each(function () {
            totalHeight = totalHeight + $(this).outerHeight(true);
          });
        $(".ng-search-page .search-filter-continer").height(
          $ng_global_search_page_content_height
        );
      }
      $("#edit-keys--4").keydown(function (event) {
        var dInput = this.value;
        $(this).attr("value", dInput);
      });
      $(window).bind("pageshow", function () {
        $(".ng-loader-ai-full-page").ifexists(function (elem) {
          $(".ng-loader-ai-full-page").fadeOut();
        });
        $("[data-drupal-selector='edit-genai']").ifexists(function (elem) {
          $("[data-drupal-selector='edit-genai']").prop("checked", false); // Unchecks it
        });
        $("#edit-keyword-to-gen-ai").ifexists(function (elem) {
          $("#edit-keyword-to-gen-ai").prop("checked", false); // Unchecks it
        });
        $(".edit-gen-ai-to-keyword").ifexists(function (elem) {
          $(".edit-gen-ai-to-keyword").prop("checked", false); // Unchecks it
        });
      });
      $("[data-drupal-selector='edit-genai']").change(function () {
      if (this.checked) {
        localStorage.setItem("showBottomSearchBar", "false");

        const currentPage = window.location.href.match(/([^\/]*)\/*$/)[1].split("?")[0];
        if (currentPage === "gpt-search-v1" || $(".exl-custom-gpt-non-streamed-v1-block-form").length) {
          localStorage.setItem("whichSearchVersion", "gpt-search-v1");
        } else if (currentPage === "genai-search" || $(".exl-custom-gpt-block-form").length) {
          localStorage.setItem("whichSearchVersion", "genai-search");
        } else {
          localStorage.setItem("whichSearchVersion", "gpt-search");
        }
        try {
          const origin = window.location.origin;
          if (!origin || !(/^https?:\/\/[a-zA-Z0-9-.:]+$/).test(origin)) {
            console.error("Invalid origin detected, aborting redirect");
            return;
          }
          const redirectPath = "/exl-search";
          window.location.assign(new URL(redirectPath, origin).href);
        } catch (e) {
          console.error("Redirect failed:", e);
        }
      } else {
        $(".ng_searchBox_container .glyphicon-search")
          .removeClass("searchplaceHolder-traditional")
          .addClass("searchplaceHolder");
      }
    });

    $("#edit-keyword-to-gen-ai").change(function () {
      if (this.checked) {
        // Define allowed versions and default redirect as constants
        const ALLOWED_VERSIONS = ["gpt-search-v1", "genai-search"];
        const DEFAULT_REDIRECT = "/gpt-search";
        
        // Safely retrieve and validate the search version
        let urlParamGpt = null;
        try {
          urlParamGpt = localStorage.getItem("whichSearchVersion");
        } catch (e) {
          console.warn("Error accessing localStorage:", e);
        }

        // Sanitize and validate the redirect path
        let safeRedirect = DEFAULT_REDIRECT;
        if (urlParamGpt && ALLOWED_VERSIONS.includes(urlParamGpt)) {
          safeRedirect = `/${encodeURIComponent(urlParamGpt)}?keys=&genai=true&feedbackreq=false`;
        }

        // Construct full URL with origin validation
        const origin = window.location.origin;
        if (!origin || !(/^https?:\/\/[a-zA-Z0-9-.:]+$/).test(origin)) {
          console.error("Invalid origin detected, aborting redirect");
          return;
        }

        // Perform the redirect safely
        try {
          window.location.assign(new URL(safeRedirect, origin).href);
        } catch (e) {
          console.error("Redirect failed:", e);
          window.location.assign(new URL(DEFAULT_REDIRECT, origin).href);
        }
      }
    });

    $(".edit-gen-ai-to-keyword").change(function () {
      const currentPage = window.location.href.match(/([^\/]*)\/*$/)[1].split("?")[0];

      if (this.checked) {
        if (["gpt-search-v1", "genai-search"].includes(currentPage)) {
          localStorage.setItem("whichSearchVersion", currentPage);
        } else {
          localStorage.setItem("whichSearchVersion", "gpt-search");
        }

        try {
        const origin = window.location.origin;
        if (!origin || !(/^https?:\/\/[a-zA-Z0-9-.:]+$/).test(origin)) {
        console.error("Invalid origin detected, aborting redirect");
        return;
        }
        const redirectPath = "/exl-search";
        window.location.assign(new URL(redirectPath, origin).href);
        } catch (e) {
        console.error("Redirect failed:", e);
        }
      }
    });
      if ($(".ng-search-page").length) {
        let isGenAI = findParam(window.location.href, "genai");
        if (isGenAI == "true") {
          // $('.toggle-and-help .ng-genai-search-container input[type=checkbox]').prop('checked', true);
          $(".toggle-label").text("Use keyword search");
        } else {
          //$('.toggle-and-help .ng-genai-search-container input[type=checkbox]').prop('checked', false);
          // $(".ng_searchBox_container .glyphicon-search")
          //   .removeClass("searchplaceHolder")
          //   .addClass("searchplaceHolder-traditional");
          // $(".toggle-label").text("Try Gen AI Search");
        }
       $("#genai-page-check").change(function() {
        try {
            // Get the checkbox state and key value
            const isGenAICheck = findParam(window.location.href, "genai") === "true";
            let keyval = $(".ng_searchBox_container .form-type-textfield input").val() || "";
            // Sanitize and encode the input
            let sanitizedKey = DOMPurify.sanitize(keyval.trim(), {
                ALLOWED_TAGS: [], // Disallow all HTML tags
                ALLOWED_ATTR: []  // Disallow all HTML attributes
            });
            // Additional validation for URL safety
            if (sanitizedKey) {
                // Ensure the key only contains allowed characters for URL query
                sanitizedKey = encodeURIComponent(sanitizedKey.replace(/[^a-zA-Z0-9-_.,]/g, ""));
            }
            // Construct URL safely using URL API
            const url = new URL(window.location.origin + window.location.pathname);
            url.searchParams.set("keys", sanitizedKey);
            url.searchParams.set("genai", isGenAICheck ? "false" : "true");
            // Redirect to the constructed URL
            window.location.href = url.toString();
            } catch (error) {
                console.error("Error in genai toggle:", error);
                // Fallback to safe default URL
                const url = new URL(window.location.origin + window.location.pathname);
                url.searchParams.set("keys", "");
                url.searchParams.set("genai", "false");
                window.location.href = url.toString();
            }
        });
      }
      if ($(".ng-ai-related-topics-links-container").length) {
        $(".ng-ai-related-topics-links-container").on("click", function () {
          $("html, body").animate({ scrollTop: 0 }, "slow");
          $(".ng-search-page .fd_search_filter_container").hide();
          $(".ng-search-page .ng-ai-search-container").hide();
          $(".ng-search-page .ng_global_search_page_pager").hide();
          $(".ng-search-page .ng_search-filter-continer-parent").hide();
          // $(".ng-search-page .ng-ai-search-loading").show();
        });
      }
      if ($(".quick_search_dropdown_content").length) {
        $(".fd_quickSearch_tag").on("click", function () {
          $(".quick_search_dropdown").slideUp();
          $("html, body").animate({ scrollTop: 0 }, "slow");
          $(".ng-search-page .fd_search_filter_container").hide();
          $(".ng-search-page .ng-ai-search-container").hide();
          $(".ng-search-page .ng_global_search_page_pager").hide();
          $(".ng-search-page .ng_search-filter-continer-parent").hide();
          //$(".ng-search-page .ng-ai-search-loading").show();
        });
      }
      if ($(".ng-ai-search-no-result").length) {
        $(".ng-search-page .fd_search_result_text").hide();
        $(
          ".ng-search-page .ng-secondary-exposed .fd_search_result_text"
        ).remove();
      } else {
        $(".ng-search-page .fd_search_result_text").show();
        $(
          ".ng-search-page .ng-secondary-exposed .fd_search_result_text"
        ).remove();
      }
      if (
        $(".ng-search-page .ng-secondary-exposed .ng-ai-search-resposne").length
      ) {
        $(
          ".ng-search-page .ng-secondary-exposed .ng-ai-search-resposne"
        ).remove();
      }
      if (
        $(".ng-search-page .ng-secondary-exposed .ng_global_search_page-input")
          .length
      ) {
        $(
          ".ng-search-page .ng-secondary-exposed .ng_global_search_page-input"
        ).remove();
      }
      $(".ng_search-filter-continer-parent .search-resest-all").on("click", function() {
        try {
            // Extract and validate the keys parameter
            let rawKey = findParam(window.location.href, "keys") || "";
            // Sanitize and encode the input
            let sanitizedKey = DOMPurify.sanitize(rawKey.trim(), {
                ALLOWED_TAGS: [], // Disallow all HTML tags
                ALLOWED_ATTR: []  // Disallow all HTML attributes
            });
            // Additional validation for URL safety
            if (sanitizedKey) {
                // Ensure the key only contains allowed characters for URL query
                sanitizedKey = encodeURIComponent(sanitizedKey.replace(/[^a-zA-Z0-9-_.,]/g, ""));
            }
            // Construct URL safely using URL API
            const url = new URL(window.location.origin + window.location.pathname);
            url.searchParams.set("keys", sanitizedKey);
            url.searchParams.set("genai", "false");
            // Redirect to the constructed URL
            window.location.href = url.toString();
        } catch (error) {
            console.error("Error in search reset:", error);
            // Fallback to safe default URL
            const url = new URL(window.location.origin + window.location.pathname);
            url.searchParams.set("keys", "");
            url.searchParams.set("genai", "false");
            window.location.href = url.toString();
        }
      });
      $(".ng_search-filter-continer-parent .content-type-acc").on(
        "click",
        function () {
          $(
            ".ng_search-filter-continer-parent .content-type-acc-content"
          ).slideToggle();
          $(".ng_search-filter-continer-parent .content-type-acc").toggleClass(
            "active"
          );

          $(
            ".ng_search-filter-continer-parent .asset-type-acc-content"
          ).slideUp();
          $(".ng_search-filter-continer-parent .asset-type-acc").removeClass(
            "active"
          );

          $(
            ".ng_search-filter-continer-parent .business-type-acc-content"
          ).slideUp();
          $(".ng_search-filter-continer-parent .business-type-acc").removeClass(
            "active"
          );
        }
      );
      $(".ng_search-filter-continer-parent .asset-type-acc").on(
        "click",
        function () {
          $(
            ".ng_search-filter-continer-parent .asset-type-acc-content"
          ).slideToggle();
          $(".ng_search-filter-continer-parent .asset-type-acc").toggleClass(
            "active"
          );

          $(
            ".ng_search-filter-continer-parent .content-type-acc-content"
          ).slideUp();
          $(".ng_search-filter-continer-parent .content-type-acc").removeClass(
            "active"
          );

          $(
            ".ng_search-filter-continer-parent .business-type-acc-content"
          ).slideUp();
          $(".ng_search-filter-continer-parent .business-type-acc").removeClass(
            "active"
          );
        }
      );
      $(".ng_search-filter-continer-parent .business-type-acc").on(
        "click",
        function () {
          $(
            ".ng_search-filter-continer-parent .business-type-acc-content"
          ).slideToggle();
          $(".ng_search-filter-continer-parent .business-type-acc").toggleClass(
            "active"
          );

          $(
            ".ng_search-filter-continer-parent .asset-type-acc-content"
          ).slideUp();
          $(".ng_search-filter-continer-parent .asset-type-acc").removeClass(
            "active"
          );
          $(
            ".ng_search-filter-continer-parent .content-type-acc-content"
          ).slideUp();
          $(".ng_search-filter-continer-parent .content-type-acc").removeClass(
            "active"
          );
        }
      );
      setTimeout(() => {
        if ($(".ng_global_search_page .form-type-textfield input").length) {
          $(".ng_global_search_page .form-type-textfield input").attr(
            "type",
            "search"
          );
        }
        if (
          $(".fd_insight_filter_dropdown_search .form-type-textfield input")
            .length
        ) {
          $(
            ".fd_insight_filter_dropdown_search .form-type-textfield input"
          ).attr("type", "search");
        }
        if (
          $(
            ".fd_past_event_filter_dropdown_search .search-aprent .form-type-textfield input"
          ).length
        ) {
          $(
            ".fd_past_event_filter_dropdown_search .search-aprent .form-type-textfield input"
          ).attr("type", "search");
        }
        if ($(".ng-search-page .view-header").length) {
          let searchPageTextContext = $(".ng-search-page .view-header").text();
          $(".fd_search_result_text").text(searchPageTextContext);
        }
      }, 0);
      // if($(".form-group .facet-empty").length){
      //     $(".facet-empty").parent().parent().hide();
      // }
      if (
        $(".ng_search_filter_container_inner .business-unit-tag section").is(
          ":hidden"
        )
      ) {
        $(".ng_search_filter_container_inner .filter-by-business-unit").hide();
      } else {
        $(".ng_search_filter_container_inner .filter-by-business-unit").show();
      }
      if (
        $(".ng_search_filter_container_inner .asset-type-tag section").is(
          ":hidden"
        )
      ) {
        $(".ng_search_filter_container_inner .filter-by-asset-type").hide();
      } else {
        $(".ng_search_filter_container_inner .filter-by-asset-type").show();
      }
      if (
        $(".ng_search_filter_container_inner .content-type-tag section").is(
          ":hidden"
        )
      ) {
        $(".ng_search_filter_container_inner .filter-by-content-type").hide();
      } else {
        $(".ng_search_filter_container_inner .filter-by-content-type").show();
      }

      let width =
        $(".ng-first-exposed .ng_searchBox_container .form-text").width() +
        $(
          ".ng-first-exposed .ng_searchBox_container .quick_search_toggle"
        ).width() +
        34;

      $(".ng-first-exposed .quick_search_dropdown").width(width);
      $(".ng-first-exposed .quick_search_toggle").on("click", function () {
        $(".ng-first-exposed .quick_search_dropdown").slideToggle();
        $(".ng-first-exposed .quick_search_toggle").toggleClass(
          "quick_search_toggle_visibale"
        );
      });
      if ($(".ng-first-exposed .form-checkboxes").length) {
        $(".ng-first-exposed .form-checkboxes").remove();
      }
      let $boxesContent = $(
        ".ng_search-filter-continer-parent .content-type-acc-content .form-checkbox:checked"
      );
      let $boxesAsset = $(
        ".ng_search-filter-continer-parent .asset-type-acc-content .form-checkbox:checked"
      );
      let $boxesBusiness = $(
        ".ng_search-filter-continer-parent .business-type-acc-content .form-checkbox:checked"
      );

      $(".ng-secondary-exposed .search-resest-all").hide();
      if ($boxesContent.length > 0) {
        $(".ng-secondary-exposed .search-resest-all").show();
        $(".ng_search-filter-continer-parent .content-type-acc").addClass(
          "active_filter"
        );
      }
      if ($boxesAsset.length > 0) {
        $(".ng-secondary-exposed .search-resest-all").show();
        $(".ng_search-filter-continer-parent .asset-type-acc").addClass(
          "active_filter"
        );
      }
      if ($boxesBusiness.length > 0) {
        $(".ng-secondary-exposed .search-resest-all").show();
        $(".ng_search-filter-continer-parent .business-type-acc").addClass(
          "active_filter"
        );
      } else {
        $(".ng_search-filter-continer-parent .dropdown-acc").remove(
          "active_filter"
        );
      }
      function findParam(url, param) {
        var check = "" + param;
        if (url.search(check) >= 0) {
          return url.substring(url.search(check)).split("&")[0].split("=")[1];
        }
      }
      // Code for next gen ai search  end
      console.log("next gen ready!");
      // Code for next gen our services  start
      $(".ng-our-services").ifexists(function (elem) {
        const text = $("#ng-our-services-tab .bef-link-active").text();
        $(".ng-our-services .dropdown-menu a")
          .closest(".dropdown")
          .find(".dropdown-toggle")
          .text(`${text}`);
      });
      $(".nxt-leadership-videos_filter").ifexists(function (elem) {
        const text = $(".nxt-leadership-videos_filter .bef-link-active").text();
        $(".nxt-leadership-videos_filter .dropdown-menu a")
          .closest(".dropdown")
          .find(".dropdown-toggle")
          .text(`${text}`);
      });
      // Code for next gen our services end
      // Code for Xtrakto start
      $(".extracto-slider").ifexists(function (elem) {
        $(".extracto-slider")
          .slick({
            dots: false,
            infinite: true,
            arrows: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            variableWidth: false,
          })
          .slick("resize");
      });
      $(".ng-xtrackto-tabs .nav-tabs")
        .find("a")
        .on("show.bs.tab", function () {
          $(".extracto-slider").slick("refresh");
        });
      // Code for Xtrakto End
      //   Code for next gen home page hero slider start
      $(".ng-hero-slider-v1").ifexists(function (elem) 
{
       // Function to trigger animation on current slide

        const isMobile = window.innerWidth < 768;

        $('.caption-title').each(function () {
              const rawHtml = $(this).html();

              // On mobile: wrap entire content in a single line
      if (isMobile) {
        const safe = DOMPurify.sanitize(rawHtml.trim(), { ALLOWED_TAGS: ['sup', 'sub', 'em', 'strong'], ALLOWED_ATTR: [] }); // Sanitize with no tags or attributes
        $(this).html(`<span class="caption-line-1">${safe}</span>`);
        return;
      }

      // Desktop/tablet: split on <br>
      const parts = rawHtml.split('<br>');
      let safeHTML = '';

      parts.forEach((line, index) => {
        const lineClass = `caption-line-${index + 1}`;
        const cleanLine = DOMPurify.sanitize(line.trim(), { ALLOWED_TAGS: ['sup', 'sub', 'em', 'strong'], ALLOWED_ATTR: [] }); // Sanitize with no tags or attributes
        safeHTML += `<span class="${lineClass}">${cleanLine}</span>`;
        if (index < parts.length - 1) {
          safeHTML += '<br>'; // Preserve line breaks
        }
      });

      // If there's only one part, ensure it's sanitized
      if (parts.length === 1) {
        safeHTML = `<span class="caption-line-1">${DOMPurify.sanitize(rawHtml.trim(), { ALLOWED_TAGS: ['sup', 'sub', 'em', 'strong'], ALLOWED_ATTR: [] })}</span>`;
      }

      $(this).html(safeHTML); // No need to sanitize again, already sanitized
    });
    function resetSlideElements($slide) {
        if (typeof gsap === 'undefined') return;

        const $title = $slide.find('.caption-title');
        const $lines = $title.find('span[class^="caption-line-"]');
        const $subtitle = $slide.find('.caption-sub-title');
        const $buttons = $slide.find('.ng-btn-arrow');

        // Set all elements immediately to their initial hidden state
        gsap.set([$lines, $subtitle, $buttons], { y: 30, opacity: 0, filter: 'blur(5px)', overwrite: true });
        gsap.set($title, { '--arrow-width': '0%', overwrite: true });
        gsap.set($title, {
        '--arrow-opacity': 0,
        '--arrow-translate-x': '-50px', // Set back to the initial off-screen position
        overwrite: true
        });
      }
   function animateSlideElements() {
      // Exit gracefully if GSAP is not loaded
      if (typeof gsap === 'undefined') {
        console.error('GSAP is not available.');
        return;
      }

      // Target only the elements within the currently active slide
      const $slide = $('.ng-hero-slider-v1 .slick-current');
      const $title = $slide.find('.caption-title');
      const $lines = $title.find('span[class^="caption-line-"]');
      const $subtitle = $slide.find('.caption-sub-title');
      const $buttons = $slide.find('.ng-btn-arrow');
      resetSlideElements($slide);
      // Use GSAP's timeline for precise control and sequencing
      const tl = gsap.timeline();

      // 1. Set the initial "from" state for all elements.
      // This makes them invisible and shifted down before the animation starts.
      // It replaces the need for a separate reset function.
      gsap.set([$lines, $subtitle, $buttons], { y: 30, opacity: 0, filter: 'blur(5px)' });
      // This CSS variable is for the orange arrow effect. Your CSS for .animate-arrow should use it.
      gsap.set($title, { '--arrow-width': '0%' });

      // 2. Build the animation sequence on the timeline.
      tl
        // Animate the orange arrow (replicates the .animate-arrow class)
        // Animate the title lines in, one by one
    tl
    .to($lines.get(), {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      stagger: 0.18,
      duration: 0.8,
      ease: 'power3.out'
    })

    // MODIFIED: Animate TO the final -30px position
    .to($title, {
      '--arrow-opacity': 1,
      '--arrow-translate-x': '-30px', // This is the new final position
      duration: 0.8,
      ease: 'power3.out'
    }, "<")

    .to($subtitle.get(), {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      duration: 0.8,
      ease: 'power3.out'
    }, "-=0.6")

    .to($buttons.get(), {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      stagger: 0.12,
      duration: 0.6,
      ease: 'power3.out'
    }, "-=0.6");
    }
 
        var eXLSlideWrapper = $(".full-wide-slider"),
          iframes = eXLSlideWrapper.find(".embed-player"),
          lazyImages = eXLSlideWrapper.find(".slide-image"),
          lazyCounter = 0;

        // When the slide is changing
        function changeSlide(slick, control) {
          var currentSlide, slideType, startTime, player, video;

          currentSlide = slick.find(".slick-current");
          slideType = currentSlide.attr("class").split(" ")[1];
          slideTheme = currentSlide.attr("class").split(" ")[2];
          player = currentSlide.find("iframe").get(0);
          startTime = currentSlide.data("video-start");
          if (slideTheme && slideTheme === "dark") {
            $(".ng-site-header, .ng-site-header-old").css("background", "rgba(255, 255, 255, 0.95)");
            $(".ng-featured-content").css(
              "background",
              "rgba(255, 255, 255, 0.95)"
            );
            $(".ng-hero-slider-v1").addClass("dark-arrow");
          } else {
            $(".ng-site-header, .ng-site-header-old").css("background", "rgba(255, 255, 255, 0.9)");
            $(".ng-featured-content").css(
              "background",
              "rgba(255, 255, 255, 0.8)"
            );
            $(".ng-hero-slider-v1").removeClass("dark-arrow");
          }
          if (slideType === "video") {
            video = currentSlide.children("video").get(0);
            if (video != null) {
              if (control === "play") {
                video.play();
              } else {
                video.pause();
              }
            }
          }
        }
       
        $(function () {
       
          eXLSlideWrapper.on("init", function (slick) {
            slick = $(slick.currentTarget);
           animateSlideElements();
           changeSlide(slick, "play");
           
          });
          eXLSlideWrapper.on("beforeChange", function (event, slick,currentSlide, nextSlide) {
            slick = $(slick.$slider);
            const $outgoingSlide = $(slick.find(".slick-slide").get(currentSlide))
            resetSlideElements($outgoingSlide); // Reset the slide that is leaving view   
            changeSlide(slick, "pause");
          });
          eXLSlideWrapper.on("afterChange", function (event, slick) {
            
            slick = $(slick.$slider);
            changeSlide(slick, "play");
            animateSlideElements();
          });
          eXLSlideWrapper.on(
            "lazyLoaded",
            function (event, slick, image, imageSource) {
              lazyCounter++;
              if (lazyCounter === lazyImages.length) {
                lazyImages.addClass("show");
                eXLSlideWrapper.slick("slickPlay");
              }
            }
          );
    
          //start the slider
          eXLSlideWrapper.slick({
            fade: true,
            autoplay: true /* this is the new line */,
            autoplaySpeed: 10000,
            lazyLoad: "ondemand",
            speed: 800,
            arrows: true,
            dots: true,
            // cssEase: "cubic-bezier(0.87, 0.03, 0.41, 0.9)",
            appendDots: $(".ng-hero-slider-v1-dots, .ng-progressBarContainer"),
            responsive: [
              {
                breakpoint: 480,
                settings: {
                  dots: false,
                  arrows: false,
                },
              },
            ],
          });
        });
        //ticking machine

        var percentTime;
        var tick;
        var time = 0.1;
        var progressBarIndex = 0;

        $(".progressBarContainer .progressBar").each(function (index) {
          var progress =
            "<div class='inProgress inProgress" + index + "'></div>";
          $(this).html(progress);
        });

        function startProgressbar() {
          resetProgressbar();
          percentTime = 0;
          tick = setInterval(interval, 20);
        }

        function interval() {
          if (
            $(
              '.ng-hero-slider-v1 .slick-track div[data-slick-index="' +
                progressBarIndex +
                '"]'
            ).attr("aria-hidden") === "true"
          ) {
            progressBarIndex = $(
              '.ng-hero-slider-v1 .slick-track div[aria-hidden="false"]'
            ).data("slickIndex");
            startProgressbar();
          } else {
            percentTime += 1 / (time + 5);
            $(".inProgress" + progressBarIndex).css({
              width: percentTime + "%",
            });
            $(".progressBarContainer .item").removeClass("bar-active");
            $(".inProgress" + progressBarIndex)
              .closest(".item")
              .addClass("bar-active");
            if (percentTime >= 100) {
              $(".single-item").slick("slickNext");
              progressBarIndex++;
              if (progressBarIndex > 1) {
                progressBarIndex = 0;
              }
              let videoHero = $(".ng-hero-slider-v1 .slick-active video");
              let noOfSlides = $(
                ".ng-hero-slider-v1 .progressBarContainer .item"
              ).length;
              if (noOfSlides > 1) {
                if (videoHero[0]) {
                  videoHero[0].pause();
                  videoHero[0].load();
                  videoHero[0].play();
                }
                if (videoHero[1]) {
                  videoHero[1].pause();
                  videoHero[1].load();
                  videoHero[1].play();
                }
              }
              startProgressbar();
            }
          }
        }

        function resetProgressbar() {
          $(".inProgress").css({
            width: 0 + "%",
          });
          clearInterval(tick);
        }
        startProgressbar();
        // End ticking machine

        $(".progressBarContainer .item").click(function () {
          clearInterval(tick);
          $(".progressBarContainer .item").removeClass("bar-active");
          $(this).addClass("bar-active");
          var goToThisIndex = $(this).find("span").data("slickIndex");
          $(".single-item").slick("slickGoTo", goToThisIndex, false);
          let videoHero = $(".ng-hero-slider-v1 .slick-active video");
          if (videoHero[0]) {
            videoHero[0].pause();
            videoHero[0].load();
            videoHero[0].play();
          }
          if (videoHero[1]) {
            videoHero[1].pause();
            videoHero[1].load();
            videoHero[1].play();
          }
          startProgressbar();
        });
      });
     
  const section = $(".ng-featured-content-v1");

  if (section.length) {
    const cards = section.find(".ng-featured-content-card-parent");

    gsap.from(cards, {
      y: 60,
      opacity: 0,
      filter: "blur(8px)",
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.2, // cards appear one by one
      scrollTrigger: {
        trigger: section[0],
        start: "top 80%",  // trigger when section is in view
        toggleActions: "play none none reverse"
      }
    });
  }
      $(".ng-hero-slider").ifexists(function (elem) {
        var eXLSlideWrapper = $(".full-wide-slider"),
          iframes = eXLSlideWrapper.find(".embed-player"),
          lazyImages = eXLSlideWrapper.find(".slide-image"),
          lazyCounter = 0;
        eXLSlideWrapper.on("init", function (event, slick) {
          $(".ng-hero-slider .slick-dots").ifexists(function (elem) {
            $(".ng-hero-slider .slick-dots li")
              .find("button")
              .each(function (i) {
                $(this).addClass("ng-hero-slider-indicator-" + [i]);
              });
          });
        });
        // When the slide is changing
        function changeSlide(slick, control) {
          var currentSlide, slideType, startTime, player, video;

          currentSlide = slick.find(".slick-current");
          slideType = currentSlide.attr("class").split(" ")[1];
          slideTheme = currentSlide.attr("class").split(" ")[2];
          player = currentSlide.find("iframe").get(0);
          startTime = currentSlide.data("video-start");
          if (slideTheme && slideTheme === "dark") {
            $(".ng-site-header, .ng-site-header-old").css("background", "rgba(255, 255, 255, 0.95)");
            $(".ng-featured-content").css(
              "background",
              "rgba(255, 255, 255, 0.95)"
            );
          } else {
            $(".ng-site-header, .ng-site-header-old").css("background", "rgba(255, 255, 255, 0.9)");
            $(".ng-featured-content").css(
              "background",
              "rgba(255, 255, 255, 0.8)"
            );
          }
          if (slideType === "video") {
            video = currentSlide.children("video").get(0);
            if (video != null) {
              if (control === "play") {
                video.play();
              } else {
                video.pause();
              }
            }
          }
        }
        // DOM Ready
        $(function () {
          // Initialize
          eXLSlideWrapper.on("init", function (slick) {
            slick = $(slick.currentTarget);
            setTimeout(function () {
              changeSlide(slick, "play");
            }, 1000);
          });
          eXLSlideWrapper.on("beforeChange", function (event, slick) {
            slick = $(slick.$slider);
            changeSlide(slick, "pause");
          });
          eXLSlideWrapper.on("afterChange", function (event, slick) {
            slick = $(slick.$slider);
            changeSlide(slick, "play");
          });
          eXLSlideWrapper.on(
            "lazyLoaded",
            function (event, slick, image, imageSource) {
              lazyCounter++;
              if (lazyCounter === lazyImages.length) {
                lazyImages.addClass("show");
                eXLSlideWrapper.slick("slickPlay");
              }
            }
          );

          //start the slider
          eXLSlideWrapper.slick({
            fade: true,
            autoplay: true /* this is the new line */,
            autoplaySpeed: 10000,
            lazyLoad: "progressive",
            speed: 800,
            arrows: false,
            dots: true,
            cssEase: "cubic-bezier(0.87, 0.03, 0.41, 0.9)",
            appendDots: $(".ng-hero-slider-dots, .ng-progressBarContainer"),
            responsive: [
              {
                breakpoint: 480,
                settings: {
                  dots: false,
                },
              },
            ],
          });
        });
        //ticking machine

        var percentTime;
        var tick;
        var time = 0.1;
        var progressBarIndex = 0;

        $(".progressBarContainer .progressBar").each(function (index) {
          var progress =
            "<div class='inProgress inProgress" + index + "'></div>";
          $(this).html(progress);
        });

        function startProgressbar() {
          resetProgressbar();
          percentTime = 0;
          tick = setInterval(interval, 20);
        }

        function interval() {
          if (
            $(
              '.ng-hero-slider .slick-track div[data-slick-index="' +
                progressBarIndex +
                '"]'
            ).attr("aria-hidden") === "true"
          ) {
            progressBarIndex = $(
              '.ng-hero-slider .slick-track div[aria-hidden="false"]'
            ).data("slickIndex");
            startProgressbar();
          } else {
            percentTime += 1 / (time + 5);
            $(".inProgress" + progressBarIndex).css({
              width: percentTime + "%",
            });
            $(".progressBarContainer .item").removeClass("bar-active");
            $(".inProgress" + progressBarIndex)
              .closest(".item")
              .addClass("bar-active");
            if (percentTime >= 100) {
              $(".single-item").slick("slickNext");
              progressBarIndex++;
              if (progressBarIndex > 1) {
                progressBarIndex = 0;
              }
              let videoHero = $(".ng-hero-slider .slick-active video");
              let noOfSlides = $(
                ".ng-hero-slider .progressBarContainer .item"
              ).length;
              if (noOfSlides > 1) {
                if (videoHero[0]) {
                  videoHero[0].pause();
                  videoHero[0].load();
                  videoHero[0].play();
                }
                if (videoHero[1]) {
                  videoHero[1].pause();
                  videoHero[1].load();
                  videoHero[1].play();
                }
              }
              startProgressbar();
            }
          }
        }

        function resetProgressbar() {
          $(".inProgress").css({
            width: 0 + "%",
          });
          clearInterval(tick);
        }
        startProgressbar();
        // End ticking machine

        $(".progressBarContainer .item").click(function () {
          clearInterval(tick);
          $(".progressBarContainer .item").removeClass("bar-active");
          $(this).addClass("bar-active");
          var goToThisIndex = $(this).find("span").data("slickIndex");
          $(".single-item").slick("slickGoTo", goToThisIndex, false);
          let videoHero = $(".ng-hero-slider .slick-active video");
          if (videoHero[0]) {
            videoHero[0].pause();
            videoHero[0].load();
            videoHero[0].play();
          }
          if (videoHero[1]) {
            videoHero[1].pause();
            videoHero[1].load();
            videoHero[1].play();
          }
          startProgressbar();
        });
      });

      //   Code for next gen home page hero slider End
      //   Code for next gen home featured content  start
      $(".ng-featured-content").ifexists(function (elem) {
        $(".ng-featured-content-slider-v1")
          .slick({
            dots: false,
            infinite: true,
            arrows: true,
            slidesToShow: 3,
            slidesToScroll: 3,
            variableWidth: true,
            responsive: [
              {
                breakpoint: 9999,
                settings: "unslick",
              },
              {
                breakpoint: 1200,
                settings: {
                  slidesToShow: 3,
                  slidesToScroll: 3,
                  variableWidth: false,
                },
              },
              {
                breakpoint: 1000,
                settings: {
                  slidesToShow: 2,
                  slidesToScroll: 2,
                  variableWidth: false,
                },
              },
              {
                breakpoint: 660,
                settings: {
                  slidesToShow: 1,
                  slidesToScroll: 1,
                  variableWidth: false,
                },
              },
            ],
          })
          .slick("resize");
      });
      $(".ng-hr-scroller").ifexists(function (elem) {
        $(".ng-hr-scroller").slick({
          dots: false,
          infinite: true,
          arrows: true,
          slidesToShow: 3,
          slidesToScroll: 1,
          variableWidth: true,
          responsive: [
            {
              breakpoint: 1200,
              settings: {
                slidesToShow: 3,
                arrows: true,
                slidesToScroll: 1,
                variableWidth: true,
              },
            },
            {
              breakpoint: 767,
              settings: {
                slidesToShow: 1,
                infinite: true,
                arrows: true,
                slidesToScroll: 1,
                variableWidth: true,
              },
            },
          ],
        });
      });

      $(".ng-testimonials-slider").ifexists(function (elem) {
        $(".ng-testimonials-slider")
          .slick({
            dots: false,
            infinite: true,
            arrows: true,
            slidesToShow: 2,
            slidesToScroll: 1,
            variableWidth: true,
            responsive: [
              {
                breakpoint: 1200,
                settings: {
                  slidesToShow: 2,
                  arrows: true,
                  slidesToScroll: 1,
                  variableWidth: true,
                },
              },
              {
                breakpoint: 767,
                settings: {
                  slidesToShow: 2,
                  arrows: true,
                  slidesToScroll: 1,
                  variableWidth: true,
                },
              },
            ],
          })
          .on("setPosition", function (event, slick) {
            slick.$slideTrack
              .find(".slick-slide")
              .css("height", slick.$slideTrack.height() + "px");
          });
      });
      $(".ng-leader-slider-content").ifexists(function (elem) {
        $(".ng-leader-slider-content")
          .slick({
            dots: false,
            infinite: true,
            arrows: true,
            slidesToShow: 3,
            slidesToScroll: 1,
            variableWidth: true,
            responsive: [
              {
                breakpoint: 1200,
                settings: {
                  slidesToShow: 2,
                  arrows: true,
                  slidesToScroll: 1,
                  variableWidth: true,
                },
              },
              {
                breakpoint: 767,
                settings: {
                  slidesToShow: 2,
                  arrows: true,
                  slidesToScroll: 1,
                  variableWidth: true,
                },
              },
            ],
          })
          .on("setPosition", function (event, slick) {
            slick.$slideTrack
              .find(".slick-slide")
              .css("height", slick.$slideTrack.height() + "px");
          });
      });
    });

    $(window).resize(function () {
      console.log("next resize ready!");
      if ($(window).width() < 1200 && $("nav").hasClass("nav-open")) {
        $("nav").removeClass("nav-open");
      }
      //   Code for next gen home featured content  start
      $(".ng-featured-content").ifexists(function (elem) {
        $(".ng-featured-content-slider").slick("resize");
      });
      //   Code for next gen home featured content  end
    });
    $(document).scroll(function () {
      console.log("next scroll ready!");
    });
    $(document).ajaxStart(function () {
      //   Code for next gen ai Search Start
      let leader_group = findParam(window.location.href, "_target");
      if (leader_group && window.location.href.indexOf("?") > -1) {
        history.pushState("", document.title, window.location.pathname);
      }
      if (
        $("body").hasClass("path-ng-exl-search") &&
        $(".fd_global_search_card").length
      ) {
        $(".site-ajax-loader").hide();
        // $(".ng-ai-search-loading-parent .ng-ai-search-loading").show();
      }
      if ($(".ng-search-page").length && $(".fd_global_search_card").length) {
        $("html, body").animate({ scrollTop: 0 }, "slow");
      }
      if ($(".ng_searchBox_container .js-form-item-keys input").length) {
        $(".ng_searchBox_container .js-form-item-keys input[type=search]").on(
          "search",
          function () {
            // Get the current URL
            let feedbackUrl = new URL(window.location);

            // Add or update the query parameter
            feedbackUrl.searchParams.set("feedbackreq", false);

            // Update the URL without reloading the page
            history.pushState({}, "", feedbackUrl);
            // $(".ng-search-page .fd_search_filter_container").hide();
            // $(".ng-search-page .ng-ai-search-container").hide();
            // $(".ng-search-page .ng_global_search_page_pager").hide();
            // $(".ng-search-page .ng_search-filter-continer-parent").hide();
            $(".site-ajax-loader").hide();
            $(".path-ng-exl-search .ng_searchBox_container i")
              .removeClass("searchplaceHolder")
              .addClass("searchplaceHolder-gen-ai");
            // $(".ng-ai-search-loading-parent .ng-ai-search-loading").show();
          }
        );
      }
      if ($(".fd_global_search_card").length) {
        $(".ng-search-page .fd_search_filter_container").hide();
        $(".ng-search-page .ng-ai-search-container").hide();
        $(".ng-search-page .ng_global_search_page_pager").hide();
        $(".ng-search-page .ng_search-filter-continer-parent").hide();
      }
      if (
        $(".ng-search-page .ng-secondary-exposed .ng-ai-search-resposne").length
      ) {
        $(
          ".ng-search-page .ng-secondary-exposed .ng-ai-search-resposne"
        ).remove();
      }
      if (
        $(".ng-search-page .ng-secondary-exposed .ng_global_search_page-input")
          .length
      ) {
        $(
          ".ng-search-page .ng-secondary-exposed .ng_global_search_page-input"
        ).remove();
      }
      if (
        $(".ng-search-page .ng-secondary-exposed .ng_global_search_page-input")
          .length
      ) {
        $(
          ".ng-search-page .ng-secondary-exposed .ng_global_search_page-input"
        ).remove();
      }
      if (
        $(".ng-search-page .view-empty .ng-ai-search-loading").is(":visible")
      ) {
        $(".ng-search-page .ng-ai-search-no-result").hide();
      } else {
        $(".ng-search-page .ng-ai-search-no-result").show();
      }
      function findParam(url, param) {
        var check = "" + param;
        if (url.search(check) >= 0) {
          return url.substring(url.search(check)).split("&")[0].split("=")[1];
        }
      }
      //   Code for next gen ai Search End
    });
    $(document).ajaxStop(function () {
      if ($(".path-exl-search").length) {
        let urlParamGpt = localStorage.getItem("whichSearchVersion");
        if (!urlParamGpt || urlParamGpt == "") {
          $(".path-exl-search .ng-keyword-search-container").hide();
        }
      }
      $(".genai-search-bar-enabled").ifexists(function (elem) {
        $(".search-icon").hide();
        $(".global-icon").hide();
        $(".menu.main-menu").hide();
        $(".ng_mainSearchBox").fadeIn();
        $(".nav-open").removeClass("nav-open");
        $(".ng-site-header, .ng-site-header-old").css("background", "rgba(255, 255, 255, 1)");
      });
      $(".edit-gen-ai-to-keyword").change(function () {
        if (this.checked) {
        try {
              const origin = window.location.origin;
              if (!origin || !(/^https?:\/\/[a-zA-Z0-9-.:]+$/).test(origin)) {
                console.error("Invalid origin detected, aborting redirect");
                return;
              }
              const redirectPath = "/exl-search";
              window.location.assign(new URL(redirectPath, origin).href);
            } catch (e) {
              console.error("Redirect failed:", e);
            }
        }
      });
      $(".ng-loader-tags").ifexists(function (elem) {
        $(".ng-loader-tags").on("click", function () {
          $(".ng-loader-ai-full-page")
            .css("display", "flex")
            .hide()
            .fadeIn("slow");
        });
      });
      //Navigation Code Start
      $(".gen-ai-search .ng-site-header .search-btn").on("click", function () {
        $(".menu.main-menu").hide();
        $(
          "#exl-custom-gpt-block-form .ng_mainSearchBox, #exl-custom-gpt-non-streamed-block-form .ng_mainSearchBox"
        ).fadeIn();
        $(".nav-open").removeClass("nav-open");
        $(".ng-site-header, .ng-site-header-old").css("background", "rgba(255, 255, 255, 1)");

        // $("#exl-custom-gpt-non-streamed-block-form--2").ifexists(function (elem) {
        //   $('#exl-custom-gpt-non-streamed-block-form--2 .ng_mainSearchBox').removeClass("minimised");
        //   $('#exl-custom-gpt-non-streamed-block-form--2 .ng_mainSearchBox').hide();

        //     $('#exl-custom-gpt-non-streamed-block-form--2 .ng_mainSearchBox').show();

        //   $('#exl-custom-gpt-non-streamed-block-form--2 .fd_close_mainSearch').removeClass("fd_close_mainSearch").addClass("fd_close_mainSearch_2");
        //   $("#exl-custom-gpt-non-streamed-block-form--2 .fd_close_mainSearch_2").off("click").on("click", function(){
        //   $('#exl-custom-gpt-non-streamed-block-form--2 .ng_mainSearchBox').addClass("minimised");
        //   });
        // });
        // $("#exl-custom-gpt-block-form--2").ifexists(function (elem) {
        //   $('#exl-custom-gpt-block-form--2 .ng_mainSearchBox').removeClass("minimised");
        //   $('#exl-custom-gpt-block-form--2 .ng_mainSearchBox').hide();

        //     $('#exl-custom-gpt-block-form--2 .ng_mainSearchBox').show();

        //   $('#exl-custom-gpt-block-form--2 .fd_close_mainSearch').removeClass("fd_close_mainSearch").addClass("fd_close_mainSearch_2");
        //   $("#exl-custom-gpt-block-form--2 .fd_close_mainSearch_2").off("click").on("click", function(){
        //   $('#exl-custom-gpt-block-form--2 .ng_mainSearchBox').addClass("minimised");
        //   });
        // });
      });
      $(".ng-site-header .fd_close_mainSearch, .ng-site-header-old .fd_close_mainSearch").on("click", function () {
        $("#fd_close_mainSearch .ng_mainSearchBox").hide();
        $(".menu.main-menu").fadeIn();
        $(".ng-site-header, .ng-site-header-old").css("background", "rgba(255, 255, 255, 0.9)");
        $(".menu.main-menu").show();
      });
      $(".ng-site-header .mobile-menu .menu-button, .ng-site-header-old .mobile-menu .menu-button").on("click", function () {
        $(".ng_mainSearchBox").hide();
        $(".search-icon").show();
        $(".menu.main-menu").fadeIn();
      });
      //Navigation code End
      // Code for next gen ai search  start
      if ($(".path-exl-search .fd_global_search_page_content").length) {
        $(".fd_searchBox_container .quick_search_toggle").removeClass(
          "quick_search_toggle_empty"
        );
      } else {
        $(".fd_searchBox_container .quick_search_toggle").addClass(
          "quick_search_toggle_empty"
        );
      }
      $(".path-ng-exl-search").length;
      {
        $(".path-ng-exl-search .ng_searchBox_container i")
          .removeClass("earchplaceHolder-gen-ai")
          .addClass("searchplaceHolder");
      }

      if ($(".ng-feedback").length) {
        $(".ng-like")
          .off("click")
          .on("click", function (event) {
            event.preventDefault();
            let ngUniqueId = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-unique-id")
              .text();
            let ngResposneId = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-response-id")
              .text();
            let ngResposneTitle = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-ai-title")
              .text();
            let ngResposneDesc = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-ai-body-expanded")
              .text();
            var ngCitationHrefs = [];
            $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-ai-citations .ng-ai-citation-links")
              .find("a[href]") // only target <a>s which have a href attribute
              .each(function () {
                ngCitationHrefs.push(this.href);
              });
            var dataArray = [
              ngUniqueId,
              ngResposneId,
              ngResposneTitle,
              ngResposneDesc,
              ngCitationHrefs,
              1,
            ];
            // Get the current URL
            let feedbackUrl = new URL(window.location);

            // Add or update the query parameter
            feedbackUrl.searchParams.set("feedbackreq", true);

            // Update the URL without reloading the page
            history.pushState({}, "", feedbackUrl);
            // Send AJAX request.
            let $likeContext = $(this);
            $.ajax({
              url: "/genai-feedback", // The path to your controller
              type: "GET",
              data: {
                data: dataArray, // Pass the array here
              },
              dataType: "json",
              success: function (response) {
                if (response) {
                  console.log("Received data:", response);
                  $likeContext.removeClass("ng-like-active");
                  $likeContext.addClass("ng-like-active");
                  $likeContext
                    .parent()
                    .find(".ng-dislike-active")
                    .removeClass("ng-dislike-active");
                  // Optionally, update the DOM or handle the response
                }
              },
              error: function (xhr, status, error) {
                console.error("AJAX error:", status, error);
              },
            });
          });
        $(".ng-dislike")
          .off("click")
          .on("click", function (event) {
            event.preventDefault();
            let ngUniqueId = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-unique-id")
              .text();
            let ngResposneId = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-response-id")
              .text();
            let ngResposneTitle = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-ai-title")
              .text();
            let ngResposneDesc = $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-ai-body-expanded")
              .text();
            var ngCitationHrefs = [];
            $(this)
              .parent()
              .parent()
              .parent()
              .find(".ng-ai-citations .ng-ai-citation-links")
              .find("a[href]") // only target <a>s which have a href attribute
              .each(function () {
                ngCitationHrefs.push(this.href);
              });
            var dataArray = [
              ngUniqueId,
              ngResposneId,
              ngResposneTitle,
              ngResposneDesc,
              ngCitationHrefs,
              2,
            ];
            // Get the current URL
            let feedbackUrl = new URL(window.location);

            // Add or update the query parameter
            feedbackUrl.searchParams.set("feedbackreq", true);

            // Update the URL without reloading the page
            history.pushState({}, "", feedbackUrl);
            let $dislikeContext = $(this);
            $.ajax({
              url: "/genai-feedback", // The path to your controller
              type: "GET",
              data: {
                data: dataArray, // Pass the array here
              },
              dataType: "json",
              success: function (response) {
                if (response) {
                  console.log("Received data:", response);
                  $dislikeContext.removeClass("ng-dislike-active");
                  $dislikeContext.addClass("ng-dislike-active");
                  $dislikeContext
                    .parent()
                    .find(".ng-like-active")
                    .removeClass("ng-like-active");
                  // Optionally, update the DOM or handle the response
                }
              },
              error: function (xhr, status, error) {
                console.error("AJAX error:", status, error);
              },
            });
          });
      }

      $("#genai-btn")
        .off("click")
        .on("click", function (event) {
          event.preventDefault();
          // Get the current URL
          let feedbackUrl = new URL(window.location);

          // Add or update the query parameter
          feedbackUrl.searchParams.set("feedbackreq", false);

          // Update the URL without reloading the page
          history.pushState({}, "", feedbackUrl);
          var keys = encodeURIComponent(
            new URL(location.href).searchParams.get("keys")
          );
          $(".exl-continue-search-container").addClass(
            "exl-continue-search-container-ai"
          );
          var keys1 = encodeURIComponent($("#continue-search").val());
          $("input[name=keys]").val($("#continue-search").val());
          var myurl = "/genaisearch/" + keys + "/" + keys1;
          $.ajax({
            url: myurl,
            type: "GET",
            dataType: "json",
            success: function (response) {
              // sanitize server HTML before injecting
              var safeHtml = (typeof DOMPurify !== 'undefined') 
                ? DOMPurify.sanitize(response[0].data) 
                : String(response[0].data || '');
              $(".ng-ai-search-main-container").html(safeHtml);
              Drupal.attachBehaviors($(".ng-ai-search-main-container"));
            },
          });
        });

      if ($(".gen-ai-showless").length) {
        $(".gen-ai-showless").on("click", function (event) {
          $(this).parent(".ng-ai-body-expanded").hide();
          $(this).parent().siblings(".ng-ai-body-cropped").show();
        });
      }
      if ($(".gen-ai-showmore").length) {
        $(".gen-ai-showmore").on("click", function (event) {
          $(this).parent(".ng-ai-body-cropped").hide();
          $(this).parent().siblings(".ng-ai-body-expanded").show();
        });
      }
      if ($("#continue-search").length) {
        let followUpVal = $(".ng-ai-search-key-container").last().text().trim();
        if (followUpVal !== "") {
          $(
            ".path-ng-exl-search .ng_searchBox_container .form-item-keys input"
          ).attr("value", followUpVal);
        }
      }
      if (
        $(".exl-continue-search-container").hasClass(
          "exl-continue-search-container-ai"
        )
      ) {
        $(".exl-continue-search-container").removeClass(
          "exl-continue-search-container-ai"
        );
      }
      if ($(".ng-search-page").length) {
        let isGenAI = findParam(window.location.href, "genai");
        let feedbackreqStatus = findParam(window.location.href, "feedbackreq");
        if (isGenAI == "true") {
          // $('.toggle-and-help .ng-genai-search-container input[type=checkbox]').prop('checked', true);
          $(".toggle-label").text("Use keyword search");
        } else {
          //$('.toggle-and-help .ng-genai-search-container input[type=checkbox]').prop('checked', false);
          // $(".ng_searchBox_container i")
          //   .removeClass("searchplaceHolder")
          //   .addClass("searchplaceHolder-traditional");
          // $(".toggle-label").text("Try Gen AI Search");
        }
       $("#genai-page-check").change(function() {
        try {
            // Get the checkbox state and key value
            const isGenAICheck = findParam(window.location.href, "genai") === "true";
            let keyval = $(".ng_searchBox_container .form-type-textfield input").val() || "";
            // Sanitize and encode the input
            let sanitizedKey = DOMPurify.sanitize(keyval.trim(), {
                ALLOWED_TAGS: [], // Disallow all HTML tags
                ALLOWED_ATTR: []  // Disallow all HTML attributes
            });
            // Additional validation for URL safety
            if (sanitizedKey) {
                // Ensure the key only contains allowed characters for URL query
                sanitizedKey = encodeURIComponent(sanitizedKey.replace(/[^a-zA-Z0-9-_.,]/g, ""));
            }
            // Construct URL safely using URL API
            const url = new URL(window.location.origin + window.location.pathname);
            url.searchParams.set("keys", sanitizedKey);
            url.searchParams.set("genai", isGenAICheck ? "false" : "true");
            // Redirect to the constructed URL
            window.location.href = url.toString();
            } catch (error) {
                console.error("Error in genai toggle:", error);
                // Fallback to safe default URL
                const url = new URL(window.location.origin + window.location.pathname);
                url.searchParams.set("keys", "");
                url.searchParams.set("genai", "false");
                window.location.href = url.toString();
            }
        });
        $(".path-ng-exl-search").ifexists(function (elem) {
          if (isGenAI == "true" && feedbackreqStatus == "false") {
            $(".ng-ai-search-resposne")
              .last()
              .children(".ng-ai-search-resposne-content")
              .slideToggle()
              .toggleClass("ai-search-accord-acive");
            setTimeout(() => {
              $(".ng-ai-search-key-container").last()[0].scrollIntoView();
              $(".path-ng-exl-search .ng-ai-search-resposne")
                .last()
                .children(".ng-ai-title")
                .addClass("ng-title-hidden");
            }, 500);
          }
          $(".ng-ai-title").ifexists(function (elem) {
            $(".ng-ai-title").on("click", function (event) {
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
                $(this)
                  .next(".ng-ai-search-resposne-content")
                  .addClass("ai-search-accord-acive");
                $(this).next(".ng-ai-search-resposne-content").show();
                $(this).addClass("ng-title-hidden");
              }
            });
          });
        });
      }
      if ($("#continue-search").length) {
        $("#continue-search").on("search", function (eve) {
          if (this.value) {
            // Get the current URL
            $(".path-ng-exl-search").ifexists(function (elem) {
              let feedbackUrl = new URL(window.location);

              // Add or update the query parameter
              feedbackUrl.searchParams.set("feedbackreq", false);

              // Update the URL without reloading the page
              history.pushState({}, "", feedbackUrl);
              $(".exl-continue-search-container").addClass(
                "exl-continue-search-container-ai"
              );
            });
          }
        });
      }
      if (
        $(
          ".path-ng-exl-search .fd_mainSearchBoxConetent .js-form-type-search input"
        ).length
      ) {
        $(
          ".path-ng-exl-search .fd_mainSearchBoxConetent .js-form-type-search input[type=search]"
        ).on("search", function () {
          if (this.value) {
            // Get the current URL
            let feedbackUrl = new URL(window.location);

            // Add or update the query parameter
            feedbackUrl.searchParams.set("feedbackreq", false);

            // Update the URL without reloading the page
            history.pushState({}, "", feedbackUrl);
            $(".ng_searchBox_container .glyphicon-search")
              .removeClass("searchplaceHolder-ai")
              .addClass("searchplaceHolder");
          }
        });
      }
      if (
        $(".ng-search-page .view-empty .ng-ai-search-loading").is(":visible")
      ) {
        $(".ng-search-page .ng-ai-search-no-result").hide();
      } else {
        $(".ng-search-page .ng-ai-search-no-result").show();
      }
      if ($(".ng-ai-search-no-result").length) {
        $(".ng-search-page .fd_search_result_text").hide();
        $(
          ".ng-search-page .ng-secondary-exposed .fd_search_result_text"
        ).remove();
      } else {
        $(".ng-search-page .fd_search_result_text").show();
        $(
          ".ng-search-page .ng-secondary-exposed .fd_search_result_text"
        ).remove();
      }
      $(".site-ajax-loader").fadeOut("slow");
      $(".ng-ai-search-loading-parent .ng-ai-search-loading").fadeOut("slow");
      $(".ng-search-page .fd_search_filter_container").show();
      $(".ng-search-page .ng-ai-search-container").show();
      $(".ng-search-page .ng_global_search_page_pager").show();
      $(".ng-search-page .ng_search-filter-continer-parent").show();
      if ($(".ng_global_search_page_content").length) {
        $ng_global_search_page_content_height = $(
          ".ng_global_search_page_content .exl-container"
        ).height();

        let totalHeight = 0;

        $(".search-filter-continer-sticky")
          .children()
          .each(function () {
            totalHeight = totalHeight + $(this).outerHeight(true);
          });
        $(".search-filter-continer").height(
          $ng_global_search_page_content_height
        );
      }
      $(".ng_search-filter-continer-parent .search-resest-all").on("click", function() {
       try {
        // Extract and validate the keys parameter
            let rawKey = findParam(window.location.href, "keys") || "";
            // Sanitize and encode the input
            let sanitizedKey = DOMPurify.sanitize(rawKey.trim(), {
                ALLOWED_TAGS: [], // Disallow all HTML tags
                ALLOWED_ATTR: []  // Disallow all HTML attributes
            });
            // Additional validation for URL safety
            if (sanitizedKey) {
                // Ensure the key only contains allowed characters for URL query
                sanitizedKey = encodeURIComponent(sanitizedKey.replace(/[^a-zA-Z0-9-_.,]/g, ""));
            }
            // Construct URL safely using URL API
            const url = new URL(window.location.origin + window.location.pathname);
            url.searchParams.set("keys", sanitizedKey);
            url.searchParams.set("genai", "false");
            // Redirect to the constructed URL
            window.location.href = url.toString();
        } catch (error) {
            console.error("Error in search reset:", error);
            // Fallback to safe default URL
            const url = new URL(window.location.origin + window.location.pathname);
            url.searchParams.set("keys", "");
            url.searchParams.set("genai", "false");
            window.location.href = url.toString();
        }
      });

      function findParam(url, param) {
        var check = "" + param;
        if (url.search(check) >= 0) {
          return url.substring(url.search(check)).split("&")[0].split("=")[1];
        }
      }
      $(".ng_search-filter-continer-parent .content-type-acc").on(
        "click",
        function () {
          $(
            ".ng_search-filter-continer-parent .content-type-acc-content"
          ).slideToggle();
          $(".ng_search-filter-continer-parent .content-type-acc").toggleClass(
            "active"
          );

          $(
            ".ng_search-filter-continer-parent .asset-type-acc-content"
          ).slideUp();
          $(".ng_search-filter-continer-parent .asset-type-acc").removeClass(
            "active"
          );

          $(
            ".ng_search-filter-continer-parent .business-type-acc-content"
          ).slideUp();
          $(".ng_search-filter-continer-parent .business-type-acc").removeClass(
            "active"
          );
        }
      );
      $(".ng_search-filter-continer-parent .asset-type-acc").on(
        "click",
        function () {
          $(
            ".ng_search-filter-continer-parent .asset-type-acc-content"
          ).slideToggle();
          $(".ng_search-filter-continer-parent .asset-type-acc").toggleClass(
            "active"
          );

          $(
            ".ng_search-filter-continer-parent .content-type-acc-content"
          ).slideUp();
          $(".ng_search-filter-continer-parent .content-type-acc").removeClass(
            "active"
          );

          $(
            ".ng_search-filter-continer-parent .business-type-acc-content"
          ).slideUp();
          $(".ng_search-filter-continer-parent .business-type-acc").removeClass(
            "active"
          );
        }
      );
      $(".ng_search-filter-continer-parent .business-type-acc").on(
        "click",
        function () {
          $(
            ".ng_search-filter-continer-parent .business-type-acc-content"
          ).slideToggle();
          $(".ng_search-filter-continer-parent .business-type-acc").toggleClass(
            "active"
          );

          $(
            ".ng_search-filter-continer-parent .asset-type-acc-content"
          ).slideUp();
          $(".ng_search-filter-continer-parent .asset-type-acc").removeClass(
            "active"
          );
          $(
            ".ng_search-filter-continer-parent .content-type-acc-content"
          ).slideUp();
          $(".ng_search-filter-continer-parent .content-type-acc").removeClass(
            "active"
          );
        }
      );
      setTimeout(() => {
        if ($(".ng_global_search_page .form-type-textfield input").length) {
          $(".ng_global_search_page .form-type-textfield input").attr(
            "type",
            "search"
          );
          $(".ng_global_search_page .form-type-textfield input").attr(
            "autocomplete",
            "off"
          );
        }
        if (
          $(".fd_insight_filter_dropdown_search .form-type-textfield input")
            .length
        ) {
          $(
            ".fd_insight_filter_dropdown_search .form-type-textfield input"
          ).attr("type", "search");
        }
        if (
          $(
            ".fd_past_event_filter_dropdown_search .search-aprent .form-type-textfield input"
          ).length
        ) {
          $(
            ".fd_past_event_filter_dropdown_search .search-aprent .form-type-textfield input"
          ).attr("type", "search");
        }
        if ($(".ng-search-page .view-header").length) {
          let searchPageTextContext = $(".ng-search-page .view-header").text();
          $(".fd_search_result_text").text(searchPageTextContext);
        }
      }, 0);
      // if($(".form-group .facet-empty").length){
      //     $(".facet-empty").parent().parent().hide();
      // }
      if (
        $(".ng_search_filter_container_inner .business-unit-tag section").is(
          ":hidden"
        )
      ) {
        $(".ng_search_filter_container_inner .filter-by-business-unit").hide();
      } else {
        $(".ng_search_filter_container_inner .filter-by-business-unit").show();
      }
      if (
        $(".ng_search_filter_container_inner .asset-type-tag section").is(
          ":hidden"
        )
      ) {
        $(".ng_search_filter_container_inner .filter-by-asset-type").hide();
      } else {
        $(".ng_search_filter_container_inner .filter-by-asset-type").show();
      }
      if (
        $(".ng_search_filter_container_inner .content-type-tag section").is(
          ":hidden"
        )
      ) {
        $(".ng_search_filter_container_inner .filter-by-content-type").hide();
      } else {
        $(".ng_search_filter_container_inner .filter-by-content-type").show();
      }

      let width =
        $(".ng-first-exposed .ng_searchBox_container .form-text").width() +
        $(
          ".ng-first-exposed .ng_searchBox_container .quick_search_toggle"
        ).width() +
        34;

      $(".ng-first-exposed .quick_search_dropdown").width(width);
      $(".ng-first-exposed .quick_search_toggle").on("click", function () {
        $(".ng-first-exposed .quick_search_dropdown").slideToggle();
        $(".ng-first-exposed .quick_search_toggle").toggleClass(
          "quick_search_toggle_visibale"
        );
      });
      if ($(".ng-first-exposed .form-checkboxes").length) {
        $(".ng-first-exposed .form-checkboxes").remove();
      }
      let $boxesContent = $(
        ".ng_search-filter-continer-parent  .content-type-acc-content .form-checkbox:checked"
      );
      let $boxesAsset = $(
        ".ng_search-filter-continer-parent  .asset-type-acc-content .form-checkbox:checked"
      );
      let $boxesBusiness = $(
        " .ng_search-filter-continer-parent .business-type-acc-content .form-checkbox:checked"
      );

      $(".ng-secondary-exposed .search-resest-all").hide();
      if ($boxesContent.length > 0) {
        $(".ng-secondary-exposed .search-resest-all").show();
        $(".ng_search-filter-continer-parent .content-type-acc").addClass(
          "active_filter"
        );
      }
      if ($boxesAsset.length > 0) {
        $(".ng-secondary-exposed .search-resest-all").show();
        $(".ng_search-filter-continer-parent .asset-type-acc").addClass(
          "active_filter"
        );
      }
      if ($boxesBusiness.length > 0) {
        $(".ng-secondary-exposed .search-resest-all").show();
        $(".ng_search-filter-continer-parent .business-type-acc").addClass(
          "active_filter"
        );
      } else {
        $(".ng_search-filter-continer-parent .dropdown-acc").remove(
          "active_filter"
        );
      }
      // Code for next gen ai search  end
      // Code for next gen our services  start
      $(".ng-our-services").ifexists(function (elem) {
        const text = $("#ng-our-services-tab .bef-link-active").text();
        $(".ng-our-services .dropdown-menu a")
          .closest(".dropdown")
          .find(".dropdown-toggle")
          .text(`${text}`);
        $(".ng-our-services .dropdown").on(
          "show.bs.dropdown",
          showDropdownHandler
        );
        function showDropdownHandler(event) {
          const $this = $(event.target);
          const $dropdownToggle = $(".ng-our-services .dropdown-toggle");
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
      });
      $(".nxt-leadership-videos_filter").ifexists(function (elem) {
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
          const $dropdownToggle = $(
            ".nxt-leadership-videos_filter .dropdown-toggle"
          );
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
      });
      // Code for next gen our services end
    });
  });
})(jQuery, Drupal);
