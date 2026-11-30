! function (e, o) {
    e(document, o).each(function () {
     e(document).on('ajaxStop', function () {
                e(".site-ajax-loader").fadeOut("slow");
                AOS.refreshHard();
                let scrollRef = 0;
                e(window).on("resize scroll", function () {
                    // increase value up to 10, then refresh AOS
                    scrollRef <= 10 ? scrollRef++ : AOS.refresh();
                });
                if( e(".fd_insight_filter_dropdown_search .form-type-textfield input").length){
                    e(".fd_insight_filter_dropdown_search .form-type-textfield input").attr( 'type','search');
                }
                if(e(".new_insight_filter_section .form-group").length){
                    e(".new_insight_filter_section").css("visibility","hidden")
                    e('.new_insight_filter_section > .form-group').filter(function (index) { 
                        return e(this).children().length < 1; 
                    }).remove();
                    var count = e(".new_insight_filter_section").children().length
                    if(count<4 || !count === 1 ){
                        e(".new_insight_filter_section").css("justifyContent","start")
                    } 
                    else{
                        e(".new_insight_filter_section").css("justifyContent","space-between")
                    }
                    if(count === 1){
                        e('.new_insight_filter_section .form-group').hide();
                    }
                    e(".new_insight_filter_section").css("visibility","visible")
                }
                
                if(e("[data-drupal-selector='edit-field-insight-theme-target-id']").closest('div').find('button > span').is(':empty'))
                {
                    e("[data-drupal-selector='edit-field-insight-theme-target-id']").closest('div').find('button > span').text("Theme");
                }
                if(e("[data-drupal-selector='edit-field-business-unit-target-id']").closest('div').find('button > span').is(':empty'))
                {
                    e("[data-drupal-selector='edit-field-business-unit-target-id']").closest('div').find('button > span').text("Industry");
                }
                if(e("[data-drupal-selector='edit-field-category-target-id']").closest('div').find('button > span').is(':empty'))
                {
                    e("[data-drupal-selector='edit-field-category-target-id']").closest('div').find('button > span').text("Asset type");
                }

                if(e("[data-drupal-selector='edit-field-insight-theme']").closest('div').find('button > span').is(':empty'))
                {
                    e("[data-drupal-selector='edit-field-insight-theme']").closest('div').find('button > span').text("Theme");
                }
                if(e("[data-drupal-selector='edit-field-business-unit']").closest('div').find('button > span').is(':empty'))
                {
                    e("[data-drupal-selector='edit-field-business-unit']").closest('div').find('button > span').text("Industry");
                }
                if(e("[data-drupal-selector='edit-field-category']").closest('div').find('button > span').is(':empty'))
                {
                    e("[data-drupal-selector='edit-field-category']").closest('div').find('button > span').text("Asset type");
                }
                e(".view-display-id-past_events .btn-info").on('click', function () {
                    setTimeout(() => { 
                     e(".site-ajax-loader").fadeIn("slow");
                    e('html, body').animate({
                        scrollTop: e('.insights-empty-results-past, .fd__events__container__past').offset().top - 200
                      }, 0);
                   e(".site-ajax-loader").fadeOut("slow");
                    }, 1500);
                });
                if(e(".fd__news__room__tabs .bef-link--selected").length)
                {   
                   let tabTitle =  e(".fd__news__room__tabs .bef-link--selected").text()
                   e(".fd__news__room__tabs__drop__down .dropdown button.dropdown-toggle").text(tabTitle);
                   e(".fd__news__room__tabs__drop__down .dropdown-menu .dropdown-item").each(function() {
                        if(tabTitle == e(this).text()){
                            e(this).addClass('d-none')
                        }
                    })
                }
                if (e(".success_stories_cards_parent").length > 3) {
                    // e(".site-ajax-loader").show();
                    e(".success_stories_cards").css("opacity","0");
                    e(".success_stories_cards").not('.slick-initialized').slick({
                      infinite: true,
                      slidesToShow: 3,
                      slidesToScroll: 1,
                      dots: false,
                      speed: 1000,
                      arrows: true,
                      loop: true,
            
                      responsive: [{
                        breakpoint: 1921,
                        settings: {}
                      }, {
                        breakpoint: 1100,
                        settings: {
                          slidesToShow: 3,
                          centerMode: false,
                          variableWidth: false,
                          arrows: true,
                          dots: false,
            
                        }
                      },
                      {
                        breakpoint: 1024,
                        settings: {
                          slidesToShow: 2,
                          slidesToScroll: 2,
                          centerMode: false,
                          variableWidth: false,
                          dots: true,
                          arrows: false,
                        }
            
                      }, {
                        breakpoint: 768,
                        settings: {
                          slidesToShow: 1,
                          centerMode: false,
                          variableWidth: false,
                          dots: true,
                          arrows: false,
                        }
                      }]
                    })
                    
                    setTimeout(function() {
                        e(".success_stories_cards").css("opacity","1");
                        // e(".site-ajax-loader").hide();
                    }, 1000);
                  }
                  else {
                    insightSlickCheck();
                    function insightSlickCheck() {
                      var width = e(window).width();
                      if (width < 1023) {
                        e(".success_stories_cards").not('.slick-initialized').slick({
                          infinite: true,
                          slidesToShow: 3,
                          slidesToScroll: 1,
                          dots: false,
                          speed: 1000,
                          arrows: true,
                          loop: true,
            
                          responsive: [{
                            breakpoint: 1921,
                            settings: {}
                          }, {
                            breakpoint: 1100,
                            settings: {
                              slidesToShow: 3,
                              centerMode: false,
                              variableWidth: false,
                              arrows: true,
                              dots: false,
            
                            }
                          },
                          {
                            breakpoint: 1024,
                            settings: {
                              slidesToShow: 2,
                              slidesToScroll: 2,
                              centerMode: false,
                              variableWidth: false,
                              dots: true,
                              arrows: false,
                            }
            
                          }, {
                            breakpoint: 768,
                            settings: {
                              slidesToShow: 1,
                              centerMode: false,
                              variableWidth: false,
                              dots: true,
                              arrows: false,
                            }
                          }]
                        })
            
                      } else {
                        e(".success_stories_cards_parent:nth-child(3n)").mouseenter(function () {
                          e(".success_stories_cards").animate({ scrollLeft: '+=1500' }, 1500);
                        }).mouseleave(function () {
                          e(".success_stories_cards").animate({ scrollLeft: '-=500' }, 1500);
                        })
                        // e(".success_stories_cards").not('.slick-initialized').slick('unslick')
                      }
                    }
                    e(window).resize(insightSlickCheck);
            
                  }
                /* Insight Filter Tag Code Start*/
                let insightFilterArr = [];
                e(".ms-options input:checked").each(function() {
                    let safeTitle = DOMPurify.sanitize(e(this).attr('title'));
                    let safeId = DOMPurify.sanitize(e(this).attr('id'));
                    let insightTag =  ('<span class="fd__seleted__tag"><span>' + safeTitle + '</span><label class="ml-3" for="'+ safeId +'"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6.2248 18.8248L5.1748 17.7748L10.9498 11.9998L5.1748 6.2248L6.2248 5.1748L11.9998 10.9498L17.7748 5.1748L18.8248 6.2248L13.0498 11.9998L18.8248 17.7748L17.7748 18.8248L11.9998 13.0498L6.2248 18.8248Z" fill="#808080"/></svg></label></span>')
                    insightFilterArr.push(insightTag)
                }),
                e(".fd__seleted__tags").html(insightFilterArr.join(""));
                /*Insight Filter Tag Code End*/
            
                /*fd__outcome__card__title__maxHeight height adjustment.*/
                    let fd__outcome__card__title = e('.fd__outcome__card__title');
                                    
                    let fd__outcome__card__title__maxHeight = 0;
                    fd__outcome__card__title.each(function(index, element) {
                        var divHeight = e(element).height();
                        if (divHeight > fd__outcome__card__title__maxHeight) {
                            fd__outcome__card__title__maxHeight = divHeight;
                        }
                    });
                    fd__outcome__card__title.height(fd__outcome__card__title__maxHeight);
                /*fd__outcome__card__title__maxHeight adjustment end.*/
                e(".fd__all__casestudy__section__slider__ajax").slick({
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    dots: true,
                    speed: 500,
                    cssEase: 'linear',
                    arrows: false,
                    variableWidth: true,
                    centerMode: true,
                    centerPadding: '10px',
                    responsive: [{
                        breakpoint: 1921,
                        settings: {}
                    }, {
                        breakpoint: 1100,
                        settings: {
                            slidesToShow: 3,
                            centerMode: false,
                            variableWidth: false,
                            arrows: true,
                            dots: false,

                        }
                    }, {
                        breakpoint: 1024,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 2,
                            centerMode: false,
                            variableWidth: false,
                            dots: true,
                        }

                    }, {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 1,
                            centerMode: false,
                            variableWidth: false,
                            dots: true,
                        }
                    }]
                }).on('beforeChange', (event, slick, currentSlide, nextSlide) => {
                    if (currentSlide !== nextSlide) {
                        document.querySelectorAll('.slick-center + .slick-cloned').forEach((next) => {
                            // timeout required or Slick will overwrite the classes
                            setTimeout(() => next.classList.add('slick-current', 'slick-center'));
                        });
                    }
                }),
                e('.fd__indispensable__slider').slick({
                    infinite: true,
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    dots: false,
                    arrows: true,
                    responsive: [{
                        breakpoint: 1921,
                        settings: {}
                    }, {
                        breakpoint: 1100,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 1,
                            centerMode: false,
                            variableWidth: false,
                            arrows: true,
                            dots: false,

                        }
                    }, {
                        breakpoint: 1024,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 2,
                            centerMode: false,
                            variableWidth: false,
                            arrows: false,
                            dots: true,
                        }

                    }, 
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1,
                            centerMode: false,
                            variableWidth: false,
                            arrows: false,
                            dots: true,
                        }
                    }]
                });
            }),
             e(document).on('mouseenter', '.fd__allinsight__main__section .slick-active:last', function () {
                e(".fd__allinsight__scroll").slick('slickNext');
            }),
            e(document).ready(function () { 
                    $slickSucess = false;
                    function SucessStroiesWidthSlider(){   
                        if(e(".fd_success_stories_new_tiles").length){ 
                        if(e(window).width() < 1024 && e(window).width() > 767){
                            
                            if(!$slickSucess){
                                e(".success_stories_mobile_slider").slick({
                                    appendDots: '.sucess-dots',
                                    slidesToShow: 2,
                                    slidesToScroll: 2,
                                    centerMode: false,
                                    variableWidth: false,
                                    arrows: false,
                                    dots: true,
                                });
                                $slickSucess = true;
                            }
                        } else if(e(window).width() < 768){
                            
                            if(!$slickSucess){
                                e(".success_stories_mobile_slider").slick({
                                    appendDots: '.sucess-dots',
                                    slidesToShow: 1,
                                    slidesToScroll: 1,
                                    centerMode: false,
                                    variableWidth: false,
                                    arrows: false,
                                    dots: true,
                                });
                                $slickSucess = true;
                            }
                        }
                        else if(e(window).width() > 1024){
                            if($slickSucess){
                                e(".success_stories_mobile_slider").slick('unslick');
                                $slickSucess = false;
                            }
                        }

                     }
                    }
                SucessStroiesWidthSlider();
                // Home Page New Slider
                AOS.init();
                let scrollRef = 0;
                e(window).on("resize scroll", function () {
                    // increase value up to 10, then refresh AOS
                    scrollRef <= 10 ? scrollRef++ : AOS.refresh();
                });
                if(e(".homepage-slider-new").length){
                e(".homepage-slider-new-banner").css("visibility","visible");     
                e(".homepage-slider-new-banner").css("maxHeight","inherit"); 
                e(".fd_intro_content_section").css("visibility","visible"); 
                e(".fd_intro_content_section .fd_intro_content_section_text").addClass("animate");   
                e(".homepage-slider-new").slick({
                    infinite: true,
                    arrows: false,
                    dots: false,
                    fade:true,
                    autoplay: false,
                    speed: 800,
                    slidesToShow: 1,
                    autoplaySpeed: 10000,
                    slidesToScroll: 1,
                  });
                  
                   //ticking machine
                      var percentTime;
                      var tick;
                      var time = .1;
                      var progressBarIndex = 0;
                  
                      e('.progressBarContainer .progressBar').each(function(index) {
                          var progress = "<div class='inProgress inProgress" + index + "'></div>";
                          e(this).html(progress);
                      });
                  
                      function startProgressbar() {
                          resetProgressbar();
                          percentTime = 0;
                          tick = setInterval(interval, 20);
                      }
                  
                      function interval() {
                          if ((e('.homepage-slider-new .slick-track div[data-slick-index="' + progressBarIndex + '"]').attr("aria-hidden")) === "true") {
                              progressBarIndex = e('.homepage-slider-new .slick-track div[aria-hidden="false"]').data("slickIndex");
                              startProgressbar();
                          } else {
                              percentTime += 1 / (time + 5);
                              e('.inProgress' + progressBarIndex).css({
                                  width: percentTime + "%"
                              });
                              e(".progressBarContainer .item").removeClass("bar-active")
                              e('.inProgress' + progressBarIndex).closest('.item').addClass("bar-active");
                              if (percentTime >= 100) {
                                  e('.single-item').slick('slickNext');
                                  progressBarIndex++;
                                  if (progressBarIndex > 1) {
                                      progressBarIndex = 0;
                                  }
                                  let videoHero =  e(".homepage-slider-new-banner .slick-active video")
                                  let noOfSlides  = e(".homepage-slider-new-banner .progressBarContainer .item").length
                                  if(noOfSlides > 1)
                                    {
                                        if(videoHero[0]){
                                            videoHero[0].pause();
                                            videoHero[0].load();
                                            videoHero[0].play();
                                        }
                                        if(videoHero[1]){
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
                          e('.inProgress').css({
                              width: 0 + '%'
                          });
                          clearInterval(tick);
                      }
                      startProgressbar();
                      // End ticking machine
                  
                      e('.progressBarContainer .item').click(function () {
                          clearInterval(tick);
                          e(".progressBarContainer .item").removeClass("bar-active")
                          e(this).addClass("bar-active")
                          var goToThisIndex = e(this).find("span").data("slickIndex");
                          e('.single-item').slick('slickGoTo', goToThisIndex, false);
                          let videoHero =  e(".homepage-slider-new-banner .slick-active video")
                          if(videoHero[0]){
                            videoHero[0].pause();
                            videoHero[0].load();
                            videoHero[0].play();
                          }
                          if(videoHero[1]){
                            videoHero[1].pause();
                            videoHero[1].load();
                            videoHero[1].play();
                          }
                          startProgressbar();
                      });
                // Home Page New Slider End
                  }
                
                if(e(".new_insight_filter_section .form-group").length){
                    e(".new_insight_filter_section").css("visibility","hidden")
                    e('.new_insight_filter_section > .form-group').filter(function (index) { 
                        return e(this).children().length < 1; 
                    }).remove();
                    var count = e(".new_insight_filter_section").children().length
                    if(count<4 || !count === 1 ){
                        e(".new_insight_filter_section").css("justifyContent","start")
                    } 
                    else{
                        e(".new_insight_filter_section").css("justifyContent","space-between")
                    }
                    if(count === 1){
                        e('.new_insight_filter_section .form-group').hide();
                    }
                    e(".new_insight_filter_section").css("visibility","visible")
                }
                e('.search-resest-all').on("click", function(){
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
                        // Redirect to the constructed URL
                        window.location.href = url.toString();
                    } catch (error) {
                        console.error("Error in search reset:", error);
                        // Fallback to safe default URL
                        const origin = window.location.origin;
                        const path = window.location.pathname;

                        if (/^https?:\/\/[a-zA-Z0-9\-.:]+$/.test(origin) && /^\/[a-zA-Z0-9\-/_]*$/.test(path)) {
                        const safeUrl = new URL(`${path}?keys=`, origin);
                        window.location.assign(safeUrl.href);
                        }
                    }
                });
                e(".search-filter-continer-parent .content-type-acc").on("click", function(){
                 
                    e('.search-filter-continer-parent .content-type-acc-content').slideToggle();
                    e('.search-filter-continer-parent .content-type-acc').toggleClass("active"); 
                    

                    e('.search-filter-continer-parent .asset-type-acc-content').slideUp();
                    e('.search-filter-continer-parent .asset-type-acc').removeClass("active"); 


                    e('.search-filter-continer-parent .business-type-acc-content').slideUp();
                    e('.search-filter-continer-parent .business-type-acc').removeClass("active"); 
                  
                   
                });
                e(".search-filter-continer-parent .asset-type-acc").on("click", function(){
                   
                    e('.search-filter-continer-parent .asset-type-acc-content').slideToggle();
                    e('.search-filter-continer-parent .asset-type-acc').toggleClass("active"); 

                    e('.search-filter-continer-parent .content-type-acc-content').slideUp();
                    e('.search-filter-continer-parent .content-type-acc').removeClass("active"); 

                    e('.search-filter-continer-parent .business-type-acc-content').slideUp();
                    e('.search-filter-continer-parent .business-type-acc').removeClass("active");
                   
                });
                e(".search-filter-continer-parent .business-type-acc").on("click", function(){
                  
                    e('.search-filter-continer-parent .business-type-acc-content').slideToggle();
                    e('search-filter-continer-parent .business-type-acc').toggleClass("active"); 

                    e('.search-filter-continer-parent .asset-type-acc-content').slideUp();
                    e('.search-filter-continer-parent .asset-type-acc').removeClass("active"); 
                    e('.search-filter-continer-parent .content-type-acc-content').slideUp();
                    e('.search-filter-continer-parent .content-type-acc').removeClass("active");
                    

                });
                setTimeout(() => {
                if( e(".fd_global_search_page .form-type-textfield input").length){
                    e(".fd_global_search_page .form-type-textfield input").attr( 'type','search');
                }
                if( e(".fd_insight_filter_dropdown_search .form-type-textfield input").length){
                    e(".fd_insight_filter_dropdown_search .form-type-textfield input").attr( 'type','search');
                }
                if( e(".fd_past_event_filter_dropdown_search .search-aprent .form-type-textfield input").length){
                    e(".fd_past_event_filter_dropdown_search .search-aprent .form-type-textfield input").attr( 'type','search');
                }
                if(e(".search-page .view-header").length){
                    let searchPageTextContext =  e(".search-page .view-header").text()
                    e(".fd_search_result_text").text(searchPageTextContext)
                    }
                }, 0);
                // if(e(".form-group .facet-empty").length){
                //     e(".facet-empty").parent().parent().hide();
                // }
                if(e(".fd_search_filter_container_inner .business-unit-tag section").is(":hidden")){ 
                    e(".fd_search_filter_container_inner .filter-by-business-unit").hide();
                }
                else{
                    e(".fd_search_filter_container_inner .filter-by-business-unit").show();
                }
                if(e(".fd_search_filter_container_inner .asset-type-tag section").is(":hidden")){ 
                    e(".fd_search_filter_container_inner .filter-by-asset-type").hide();
                }
                else{
                    e(".fd_search_filter_container_inner .filter-by-asset-type").show();
                }
                if(e(".fd_search_filter_container_inner .content-type-tag section").is(":hidden")){ 
                    e(".fd_search_filter_container_inner .filter-by-content-type").hide();
                }
                else{
                    e(".fd_search_filter_container_inner .filter-by-content-type").show();
                }

                let width =  e(".first-exposed .fd_searchBox_container .form-text").width() + e(".first-exposed .fd_searchBox_container .quick_search_toggle").width() + 34;
                
                e('.first-exposed .quick_search_dropdown').width(width);
                e(".first-exposed .quick_search_toggle").on("click", function(){
                    e('.first-exposed .quick_search_dropdown').slideToggle();
                    e('.first-exposed .quick_search_toggle').toggleClass("quick_search_toggle_visibale");
                    
                });
                if(e(".first-exposed .form-checkboxes").length){
                    e(".first-exposed .form-checkboxes").remove();
                }
                 let $boxesContent = e('.search-filter-continer-parent .content-type-acc-content .form-checkbox:checked');
                 let $boxesAsset = e('.search-filter-continer-parent  .asset-type-acc-content .form-checkbox:checked');
                 let $boxesBusiness = e('.search-filter-continer-parent  .business-type-acc-content .form-checkbox:checked');

                 e(".secondary-exposed .search-resest-all").hide();
                if($boxesContent.length>0){
                    e(".secondary-exposed .search-resest-all").show();
                    e(".content-type-acc").addClass("active_filter");
                }
                if($boxesAsset.length>0){
                    e(".secondary-exposed .search-resest-all").show();
                    e(".asset-type-acc").addClass("active_filter");
                }
                if($boxesBusiness.length>0){
                    e(".secondary-exposed .search-resest-all").show();
                    e(".business-type-acc").addClass("active_filter");
                }else{
                    e(".dropdown-acc").remove("active_filter");
                }
               
                e(".search-btn").on("click", function(){
                    e('.fd_mainSearchBox').slideDown();
                });
                e(".fd_close_mainSearch").on("click", function(){
                    e('.fd_mainSearchBox').slideUp();
                });
                e(document).on('click', function (event) {
                    let container = e(".fd_mainSearchBox, .search-icon");

                    // if the target of the click isn't the container nor a descendant of the container
                    if (!container.is(event.target) && container.has(event.target).length === 0) 
                    {
                        e('.fd_mainSearchBox').slideUp();
                    }
                }) 
                e(document).on('click', function (event) {
                    let container = e(".quick_search_dropdown, .quick_search_toggle");

                    // if the target of the click isn't the container nor a descendant of the container
                    if (!container.is(event.target) && container.has(event.target).length === 0) 
                    {
                        e('.quick_search_dropdown').slideUp();
                        e('.quick_search_toggle').removeClass("quick_search_toggle_visibale");
                    }
                }) 
                setTimeout(() => {
                    if(e( ".years_container a" ).length) {
                        e(".years_container a").on("click",function() {
                        let yearsRange = [];
                        let $timelineStart =  e(".timeline-start");
                        let smallest_number;
                        let largest_number; 
                            $timelineStart.each(function () {
                                const $this = e(this);
                                if ($this.text()) {
                                    yearsRange.push(parseInt($this.text()));
                                }
                            });
                            const textLink = e(this).text();
                            const range =  textLink.split("-")
                            smallest_number = parseInt(range[0]);
                            largest_number = parseInt(range[1]);
                            var expandedRange = [];
                            for (var i = smallest_number; i <= largest_number; i++) {
                                expandedRange.push(i);
                            }
                            
                            
                            const intersection = yearsRange.filter(element => expandedRange.includes(element))
                            smallest_number_year = Math.min(...intersection);
                            
                            e('html, body').animate({
                                scrollTop: e("#" + smallest_number_year).offset().top - 250
                            }, 1000);
                        });
                    }
                  }, 0);
                let isToggling = false;

                e(".menu-item--expanded.item span").on("mouseenter", function () {
                    if (isToggling) return;

                    const $this = e(this);
                    const $currentNav = $this.siblings(".fd__desktop__nav");

                    if ($this.hasClass("fd__header__active")) {
                        isToggling = true;
                        $this.removeClass("fd__header__active");

                        $currentNav.stop(true, true).hide();
                        isToggling = false;

                    } else {
                        isToggling = true;

                        // Remove active class from all and add to current
                        e(".menu-item--expanded.item span").removeClass("fd__header__active");
                        $this.addClass("fd__header__active");

                        // Instantly hide all others
                        e(".fd__desktop__nav").not($currentNav).stop(true, true).hide();

                        // Instantly show current
                        $currentNav.stop(true, true).show();

                        isToggling = false;
                    }
                });

                // Auto-hide on mouseleave from .menu-item
                e(".fd__desktop__nav").on("mouseleave", function () {
                    e(".fd__header__active").removeClass("fd__header__active");
                    e(this).stop(true, true).hide();
                });

                // Hide nav on mouse enter for non-expanded items
                e('.menu-item:not(.menu-item--expanded)').on('mouseenter', function () {
                    e('.fd__desktop__nav').hide();    
                    e(".menu-item--expanded.item span").removeClass("fd__header__active");
                });

                // Click event to hide nav when clicking outside
                // e(document).on('click', function (event) {
                //     if (e(event.target).closest(".new_nav").length === 0) {
                //         e('.fd__desktop__nav').hide();
                //         e(".menu-item--expanded.item span").removeClass("fd__header__active");
                //     }
                // });
                e(".indivisual_link > a").on('click', function (event) {
                    if(window.location.href.indexOf("#") != -1){
                        e('.fd__desktop__nav').hide();
                        e(".menu-item--expanded.item span").removeClass("fd__header__active"); 
                        e(".nav-open").removeClass("nav-open");
                    }
                });
               
                e(window).scroll(function() {
                    if(e( ".years_container" ).length) {
                    const $yearRanageList = e(".years_container_desktop .year_jump_link");
                    const $yearFromTimeline = e(".timeline-start");
                    let $topCat = $yearFromTimeline.filter((i, el) => e(el).offset().top > e(window).scrollTop()).first();
                  
                    $yearRanageList.each(function () {
                      const textLink = e(this).text();
                      const range =  textLink.split("-")
                      function isBetween(n, a, b) {
                        return (n - a) * (n - b) <= 0
                        }                     
                 
                      if(isBetween(parseInt($topCat.prop('id')),parseInt(range[0]),parseInt(range[1]))) {
                        e(".year_jump_link").removeClass("active")
                        e(this).addClass("active")
                        e("#dropdownMenuButtonHistory").text(range[0]+"-"+range[1])
                      }
                    });
                }
                }).scroll();
                if(e( ".years_container" ).length) {
                        // Cache selectors for faster performance.
                            var $window = e(window),
                            $years_containerAnchor = e('.years_container'),
                            $mainTimelineAnchor = e('#mainTimelineAnchor');

                        // Run this on scroll events.
                        $window.scroll(function() {
                            var window_top = $window.scrollTop();
                            var div_top = $mainTimelineAnchor.offset().top;
                            if (window_top > div_top) {
                                // Make the div sticky.
                                $years_containerAnchor.addClass('stick');
                                $mainTimelineAnchor.height($years_containerAnchor.height());
                            }
                            else {
                                // Unstick the div.
                                $years_containerAnchor.removeClass('stick');
                                $mainTimelineAnchor.height(0);
                            }
                        });
                    }
                    if(e( ".fd_global_search_page_content" ).length) {
                        $fd_global_search_page_content_height =  e('.fd_global_search_page_content .exl-container').height();
                        
                        let totalHeight = 0;

                        e('.search-filter-continer-sticky').children().each(function(){
                            totalHeight = totalHeight + e(this).outerHeight(true);
                        });
                        e('.search-filter-continer').height($fd_global_search_page_content_height);
                    }
                    function findParam(url, param){
                        var check = "" + param;
                        if(url.search(check )>=0){
                            return url.substring(url.search(check )).split('&')[0].split('=')[1];
                        }
                    } 
                    let rawCategoryId = findParam(window.location.href, "field_category_target_id");
                    let url = encodeURIComponent(DOMPurify.sanitize(rawCategoryId));
                    let urlPath = window.location.pathname;
                    if(url || urlPath === "/events")
                    if(e('.fd__news__room__filters').length) {
                        e('html, body').animate({
                         scrollTop: e(".fd__news__room__filters").offset().top - 200
                       }, 200);
                    } 
                    // Tabs to drop down mobile start
                    e.fn.ignore = function(sel) {
                        return this.clone().find(sel || ">*").remove().end();
                    };
                    const $tabsToDropdown = e(".tabs-to-dropdown");
                    function generateDropdownMarkup(container) {
                    const $navWrapper = container.find(".tabs-to-dropdown-nav-wrapper");
                    const $navPills = container.find(".career_nav_tab");
                    const firstTextLink = $navPills.find("li:first-child a").ignore("span").text();
                    const $items = $navPills.find("li");
                    const markup = `
                        <div class="dropdown">
                        <button class="btn dropdown-toggle" type="button" id="dropdownMenuButton" data-toggle="dropdown" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                            ${firstTextLink}
                        </button>
                        <div class="dropdown-menu" aria-labelledby="dropdownMenuButton"> 
                            ${generateDropdownLinksMarkup($items)}
                        </div>
                        </div>
                    `;
                    $navWrapper.prepend(markup);
                    }

                    function generateDropdownLinksMarkup(items) {
                    let markup = "";
                    items.each(function (index) {
                        const textLink = e(this).find("a").ignore("span").text();
                        markup += `<a class="dropdown-item data-dropdown-item-`+index+`" href="#">${textLink}</a>`;
                    });

                    return markup;
                    }

                    function showDropdownHandler(event) {
                    // works also
                    //const $this = $(this);
                    const $this = e(event.target);
                    const $dropdownToggle = $this.find(".dropdown-toggle");
                    const dropdownToggleText = $dropdownToggle.text().trim();
                    const $dropdownMenuLinks = $this.find(".dropdown-menu a");
                    const dNoneClass = "d-none";
                    $dropdownMenuLinks.each(function () {
                        const $this = e(this);
                        if ($this.text() == dropdownToggleText) {
                        $this.addClass(dNoneClass);
                        } else {
                        $this.removeClass(dNoneClass);
                        }
                    });
                    }

                    function clickHandler(event) {
                    event.preventDefault();
                    const $this = e(this);
                    const index = $this.index();
                    const text = $this.text();
                    $this.closest(".dropdown").find(".dropdown-toggle").text(`${text}`);
                    const $targetTabLink = $this
                        .closest($tabsToDropdown)
                        .find(`.career_nav_tab li:eq(${index}) a`);

                    const targetTabLinkElement = $targetTabLink.get(0);
                    if (window.bootstrap && window.bootstrap.Tab && targetTabLinkElement) {
                        window.bootstrap.Tab.getOrCreateInstance(targetTabLinkElement).show();
                    } else if (typeof $targetTabLink.tab === "function") {
                        $targetTabLink.tab("show");
                    }
                    }

                    function shownTabsHandler(event) {
                    // works also
                    //const $this = $(this);
                    const $this = e(event.target);
                    const index = $this.parent().index();
                    const $parent = $this.closest($tabsToDropdown);
                    const $targetDropdownLink = $parent.find(".dropdown-menu a").eq(index);
                    const targetDropdownLinkText = $targetDropdownLink.text();
                    $parent.find(".dropdown-toggle").text(targetDropdownLinkText);
                    }

                    $tabsToDropdown.each(function () {
                    const $this = e(this);
                    const $pills = $this.find('a[data-toggle="tab"], a[data-bs-toggle="tab"]');

                    generateDropdownMarkup($this);

                    const $dropdown = $this.find(".dropdown");
                    const $dropdownLinks = $this.find(".dropdown-menu a");

                    $dropdown.on("show.bs.dropdown", showDropdownHandler);
                    $dropdownLinks.on("click", clickHandler);
                    $pills.on("shown.bs.tab", shownTabsHandler);
                    });
            // Tabs to drop down mobile End
            //Slider Jump Code Start
            var isFirst = true;
            e(".executive-images .view-content").on('afterChange', function(event,slick) {
                
                if(isFirst){  
                    if(slick.slideCount <= slick.options.slidesToShow){
                        
                        e(".executive-images .view-content .slick-track img").removeClass("slick-current"); 
                        e(window.location.hash).addClass("slick-current") 
                        var dataId = e('.executive-images .slick-current').attr("id");  
                        window.history.replaceState(null, null, "#"+dataId); 
                    }
                    else{
                        var dataId = e('.executive-images .slick-current').attr("id");  
                        window.history.replaceState(null, null, '#'+dataId);
                    }
                isFirst = false;  
                }
                else
                {
                var dataId = e('.executive-images .slick-current').attr("id");  
                window.history.replaceState(null, null, '#'+dataId);
                }
                
            });
            e(".operating-images .view-content").on('afterChange', function(event) {
                var dataId = e('.operating-images .slick-current').attr("id"); 
                window.history.replaceState(null, null, '#'+dataId);
            });
            function slideGoToEmp(){
                let urlDirectors = document.URL.substr(document.URL.indexOf('#')+1) 
                if(window.location.hash !== "")
                    {
                    if(e('.executive-images').length || e('.operating-images').length) {
                      let directoerSlickIndex =   e('#'+urlDirectors).attr('data-slick-index')
                      if(e(".executive-images .view-content #" + urlDirectors).length != 0) {
                        e("html, body").animate({ 
                            scrollTop:e('#'+urlDirectors).offset().top - 100
                        }, 1000);
                            setTimeout(() => { 
                                if(e(".executive-images .view-content").hasClass("slick-initialized")){
                                    e(".executive-images .view-content").slick('slickGoTo', directoerSlickIndex);  
                                    e(".executive-images .view-content").slick('slickSetOption', 'speed', 1000);
                                    e(".executive-images .view-content").slick('refresh');
                                }
                        }, 1000);
                    }
                      if(e(".operating-images .view-content #" + urlDirectors).length != 0) {
                        e("html, body").animate({ 
                            scrollTop:e('#'+urlDirectors).offset().top - 100
                        }, 1000);
                        setTimeout(() => {
                             if(e(".operating-images .view-content").hasClass("slick-initialized")){
                                    e(".operating-images .view-content").slick('slickGoTo', directoerSlickIndex);  
                                    e(".operating-images .view-content").slick('slickSetOption', 'speed', 1000);
                                    e(".operating-images .view-content").slick('refresh');
                                }
                        }, 1000);
                        
                      }
                     
                    }
                }
                else{
                    if(e('.executive-images').length || e('.operating-images').length) {
                        var dataId = e('.executive-images .slick-current').attr("id"); 
                        window.history.replaceState(null, null, '#'+dataId);
                    }
                }
            }
            e(window).on("hashchange", function() {
                if(e('.page-node-7371').length || e('.page-node-7321').length) {
                    slideGoToEmp();
                }
               
            });
            if(e('.page-node-7371').length || e('.page-node-7321').length) {
                slideGoToEmp();
            }
            //Slider Jump Code End
            e(".magnific-popup-img").magnificPopup({
                type: "image"
            });
            e( ".fd_vertical_stepper .nav-link" ).on("click",function() {
                e( ".fd_vertical_stepper .nav-link" ).removeClass("active-prev");
                e( this ).parent().prevAll().children().addClass("active-prev");
              }); 
            if(e("[data-drupal-selector='edit-field-insight-theme-target-id']").closest('div').find('button > span').is(':empty'))
            {
                e("[data-drupal-selector='edit-field-insight-theme-target-id']").closest('div').find('button > span').text("Theme");
            }
            if(e("[data-drupal-selector='edit-field-business-unit-target-id']").closest('div').find('button > span').is(':empty'))
            {
                e("[data-drupal-selector='edit-field-business-unit-target-id']").closest('div').find('button > span').text("Industry");
            }
            if(e("[data-drupal-selector='edit-field-category-target-id']").closest('div').find('button > span').is(':empty'))
            {
                e("[data-drupal-selector='edit-field-category-target-id']").closest('div').find('button > span').text("Asset type");
            }
            if(e("[data-drupal-facet-id='business_unit']").closest('div').find('button > span').is(':empty'))
            {
                e("[data-drupal-facet-id='business_unit']").closest('div').find('button > span').text("Business unit");
            }
            if(e("[data-drupal-facet-id='asset_type']").closest('div').find('button > span').is(':empty'))
            {
                e("[data-drupal-facet-id='asset_type']").closest('div').find('button > span').text("Asset type");
            }

            if(e("[data-drupal-selector='edit-field-insight-theme']").closest('div').find('button > span').is(':empty'))
                {
                    e("[data-drupal-selector='edit-field-insight-theme']").closest('div').find('button > span').text("Theme");
                }
                if(e("[data-drupal-selector='edit-field-business-unit']").closest('div').find('button > span').is(':empty'))
                {
                    e("[data-drupal-selector='edit-field-business-unit']").closest('div').find('button > span').text("Industry");
                }
                if(e("[data-drupal-selector='edit-field-category']").closest('div').find('button > span').is(':empty'))
                {
                    e("[data-drupal-selector='edit-field-category']").closest('div').find('button > span').text("Asset type");
                }
            
            if(e(".fd__news__room__tabs .bef-link--selected").length)
            {   
                   let tabTitle =  e(".fd__news__room__tabs .bef-link--selected").text()
                   e(".fd__news__room__tabs__drop__down .dropdown button.dropdown-toggle").text(tabTitle);
                   e(".fd__news__room__tabs__drop__down .dropdown-menu .dropdown-item").each(function() {
                    if(tabTitle == e(this).text()){
                        e(this).addClass('d-none')
                    }
                })
            }
            window.addEventListener("resize", function() {
                e('.fd-analytics-slider.slick-initialized').slick('resize');
                e('.fd__allinsight__scroll.slick-initialized').slick('resize');
                e('.fd__indispensable__slider.slick-initialized').slick('resize');
                e(".fd__all__casestudy__section__slider__ajax.slick-initialized").slick('resize');
                e(".success_stories_cards.slick-initialized").slick('resize');
                e('.fd-analytics-slider.slick-initialized').slick('resize');
                e('.fd__outcome__row.slick-initialized').slick('resize');
                e('.fd__indispensable__slider__insight.slick-initialized').slick('resize');
                e(".fd__all__casestudy__section__slider.slick-initialized").slick('resize');				
                e(".fd__career__mobile__container.slick-initialized").slick('resize');
                e('.fd__parent-card_mobile.slick-initialized').slick('resize');
                e(".insight_banner_body.slick-initialized").slick('resize');
                e('.fd__ss__awards__row.slick-initialized').slick('resize');
                e('.insight_banner_mobile_view.slick-initialized').slick('resize');
                e('.mo-flex-container.slick-initialized').slick('resize');
                e(".master-container-probanner-career-desktop").slick('resize');
                e(".master-container-probanner-career-tab").slick('resize');
                e(".master-container-probanner-career-mobile").slick('resize');
                e(".fd_career_test_card_container").slick('resize');
                e(".open_opportunity_slider").slick('resize');
                e(".fd__leaders__slider").slick('resize');
				e(".fd_awards_history .fd__all__casestudy__section__slider.slick-initialized").slick('resize');
                careerContent();
                if(e(".first-exposed .fd_searchBox_container .form-text").length){
                    let width =  e(".first-exposed .fd_searchBox_container .form-text").width() + e(".first-exposed .fd_searchBox_container .quick_search_toggle").width() + 34;
                    e('.first-exposed .quick_search_dropdown').width(width);
                }
                SucessStroiesWidthSlider();
                if(e(".fd_success_stories_new_tiles").length){ 
                    e(".success_stories_mobile_slider").slick('resize');
                }
            }, false);
           e('.open_opportunity_slider').not('.slick-initialized').slick({
                infinite: true,
                slidesToShow: 3,
                slidesToScroll: 1,
                dots: false,
                arrows: true,
                responsive: [{
                    breakpoint: 1921,
                    settings: {}
                }, {
                    breakpoint: 1100,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 1,
                        centerMode: false,
                        variableWidth: false,
                        arrows: true,
                        dots: false,

                    }
                }, {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 2,
                        centerMode: false,
                        variableWidth: false,
                        arrows: false,
                        dots: true,
                    }

                }, 
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        centerMode: false,
                        variableWidth: false,
                        arrows: false,
                        dots: true,
                    }
                }]
            });
            e('a[data-toggle="tab"], a[data-bs-toggle="tab"]').on('shown.bs.tab', function (event) {
                setTimeout(() => { e('.open_opportunity_slider').slick('refresh'); }, 0);
            }),
            e("#introCarousel2").bsTouchSlider();
              /* code to update positioning values based on descriptionWidth testimonials Service and solution*/
              function updatePositioning() {
              /* Get the width of .fd_description*/
              const descriptionElement = e('.fd_mobile_testimonial .fd_ss_testimonial .fd_ss_card .fd_ss_content');
              if (descriptionElement.length > 0) {
             const flex1Element = e('.fd_mobile_testimonial .fd_ss_testimonial .fd_ss_card .flex-1');
              const flex4Element = e('.fd_mobile_testimonial .fd_ss_testimonial .fd_ss_card .flex-4');
              const descriptionLeft = descriptionElement[0].offsetLeft;
               /* Calculate new left values based on descriptionWidth*/
              const newLeftValueForFlex1 = descriptionLeft -10; // Start at the beginning
              const newLeftValueForFlex4 = descriptionLeft + descriptionElement[0].offsetWidth - flex4Element[0].offsetWidth + 10; // End of description

              flex1Element[0].style.left = `${newLeftValueForFlex1}px`;
              flex4Element[0].style.left = `${newLeftValueForFlex4}px`;
              }
              /*Desktop*/
              const descriptionElementD = e('.fd_desktop_testimonial .fd_ss_testimonial .fd_ss_card .fd_ss_content');
              if (descriptionElementD.length > 0) {
              const Left = descriptionElementD[0].offsetLeft;
              const newLeftValue = Left + descriptionElementD[0].offsetWidth -150;  

              const flex2ElementD = e('.fd_desktop_testimonial .fd_ss_testimonial .fd_ss_card .flex-2');
              const flex4ElementD = e('.fd_desktop_testimonial .fd_ss_testimonial .fd_ss_card .flex-4');
              const vedioWidth = flex2ElementD[0].offsetWidth;
              flex4ElementD[0].style.left = `${newLeftValue+vedioWidth*0.5}px`;
              flex2ElementD[0].style.left = `${newLeftValue}px`;
              }
              }
              /*call function to update positioning values based on descriptionWidth testimonials Service and solution*/
              updatePositioning();
              /* Add an event listener for window resize */
              e(window).resize(updatePositioning);
              /* code to update positioning values based on descriptionWidth testimonials Service and solution end*/

              /* FD Our analytics and AI solutions starts.*/
              e('.fd-analytics-slider').slick({
                infinite: true,
                slidesToShow: 3,
                slidesToScroll: 1,
              dots: false,
              arrows: true,
              responsive: [{
                  breakpoint: 1921,
                  settings: {}
              }, {
                  breakpoint: 1100,
                  settings: {
                      slidesToShow: 3,
                      slidesToScroll: 1,
                      centerMode: false,
                      variableWidth: false,
                      arrows: true,
                      dots: false,

                  }
              }, {
                  breakpoint: 1024,
                  settings: {
                      slidesToShow: 2,
                      slidesToScroll: 2,
                      centerMode: false,
                      variableWidth: false,
                      arrows: false,
                      dots: true,
                  }

              }, 
              {
                  breakpoint: 768,
                  settings: {
                      slidesToShow: 1,
                      slidesToScroll: 1,
                      centerMode: false,
                      variableWidth: false,
                      arrows: false,
                      dots: true,
                  }
              }]
            });
              /*ss What we do card title height adjustment.*/
              const updateDescriptionHeight=()=>{
                      let divs = e('.fd_ss_analytics .fd_ss_content .fd_analytics_card_item .fd_card_title');
                    /*Find the maximum height among the divs*/
                    let maxHeight = 0;
                    divs.height('100%');
                    divs.each(function(index, element) {
                      var divHeight = e(element).height();
                      if (divHeight > maxHeight) {
                        maxHeight = divHeight;
                      }
                    });
                    divs.height(maxHeight);

                   /*Find the maximum Description height among the divs*/
                    let maxHeightDescription = 0;
                    let descriptionDivs = e('.fd_ss_analytics .fd_ss_content .fd_analytics_card .fd_card_description');
                    descriptionDivs.height('100%');
                    let fd_analytics_card_item = e('.fd_ss_analytics .fd_ss_content .fd_analytics_card');
                    if (fd_analytics_card_item.length <= 2) {
                      console.log(fd_analytics_card_item.length); // This will print the count of divs
                      let slick = e('.fd_ss_analytics .fd_ss_content .slick-track');
                      e(slick).addClass('force-full-width');
                      fd_analytics_card_item.each(function(index, element) {
                        e(element).addClass('force-full-width');
                      });
                     }
                    setTimeout(() => {
                      descriptionDivs.each(function(index, element) {
                        var divHeight = e(element).height();
                        if (divHeight > maxHeightDescription) {
                          maxHeightDescription = divHeight;
                        }
                      });
                      descriptionDivs.height(maxHeightDescription);
                    }, 300);
                  }
                  updateDescriptionHeight();
                    e(window).resize(updateDescriptionHeight);

                    const items = e('.fd_ss_analytics .fd_ss_content .fd_analytics_card_item .fd_card_description li');
                 /*   Code for bullets in Li */
            
                    for (let i = 0; i < items.length; i++) {
                        const listItem = items[i];
                        const svgBullet = document.createElement('span');
                        svgBullet.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="6" height="14" viewBox="0 0 6 14" fill="none">
                        <g clip-path="url(#clip0_1912_344)">
                        <path d="M0 0V14L6 7.00018L0 0Z" fill="#045071"/>
                        </g>
                        <defs>
                        <clipPath id="clip0_1912_344">
                        <rect width="6" height="14" fill="white"/>
                        </clipPath>
                        </defs>
                        </svg>`;
                        listItem.insertBefore(svgBullet, listItem.firstChild);
                    }

              /* FD Our analytics and AI solutions ends.*/
              /* Code for FD SS hero banner SVG path.*/
                function updatePathForMobile() {
                setTimeout(function () {
                    var el = document.querySelector('.fd_desktop_hero .fd_hero_inner_content');
                    if (!el) {
                    return; // element not yet in DOM (Drupal AJAX / delayed render)
                    }
                    var windowWidth = window.innerWidth;
                    var targetWidth;
                    if (windowWidth <= 900) {
                    targetWidth = (windowWidth <= 700) ? '400px' : '600px';
                    } else {
                    targetWidth = '710px';
                    }
                    el.style.setProperty('width', targetWidth);
                }, 300);
                }
                /* Initial call and add event listener to update on window resize*/
                updatePathForMobile();
                e(window).resize(updatePathForMobile);
              /* Code for FD SS hero banner SVG path ends.*/
                if (e(".ng-site-header-old .m-menu").find("> ul > a").length > 0) {
                    e(".ng-site-header-old .m-menu").find("> ul > a").addClass("yourclass");
                }
                 /*insights card title height adjustment.*/
                 function updateInsightCardTitleHeight() {
                 let fd__allinsightsection__cards__title = e('.fd__allinsight__main__section .fd__card__title__container');
                 
                 /*Find the maximum height among the divs*/
                 let fd__allinsightsection__cards__title__maxHeight = 0;
                 fd__allinsightsection__cards__title.each(function(index, element) {
                    
                     var divHeight = e(element).height();
                     console.log("divHeight",divHeight)
                     if (divHeight > fd__allinsightsection__cards__title__maxHeight) {
                       fd__allinsightsection__cards__title__maxHeight = divHeight;
                     }
                     
                 });
                 fd__allinsightsection__cards__title.height(fd__allinsightsection__cards__title__maxHeight);
                }
                updateInsightCardTitleHeight();
                 e(window).resize(updateInsightCardTitleHeight);
                  /*insights card title height adjustment end.*/
                if (e(".fd__allinsight__card__parent").length > 3) {
                    e('.fd__allinsight__scroll').slick({
                        infinite: true,
                        slidesToShow: 3,
                        slidesToScroll: 1,
                        dots: false,
                        speed: 1000,
                        arrows: true,
                        loop: true,

                        responsive: [{
                            breakpoint: 1921,
                            settings: {}
                        }, {
                            breakpoint: 1100,
                            settings: {
                                slidesToShow: 3,
                                centerMode: false,
                                variableWidth: false,
                                arrows: true,
                                dots: false,

                            }
                        },
                        {
                            breakpoint: 1024,
                            settings: {
                                slidesToShow: 2,
                                slidesToScroll: 2,
                                centerMode: false,
                                variableWidth: false,
                                dots: true,
                                arrows: false,
                            }

                        }, {
                            breakpoint: 768,
                            settings: {
                                slidesToShow: 1,
                                centerMode: false,
                                variableWidth: false,
                                dots: true,
                                arrows: false,
                            }
                        }]
                    })
                }
                else {
                    insightSlickCheck();
                    function insightSlickCheck(){
                        var width = e(window).width();
                        if (width < 1023) {
                            e('.fd__allinsight__scroll').slick({
                                infinite: true,
                                slidesToShow: 3,
                                slidesToScroll: 1,
                                dots: false,
                                speed: 1000,
                                arrows: true,
                                loop: true,

                                responsive: [{
                                    breakpoint: 1921,
                                    settings: {}
                                }, {
                                    breakpoint: 1100,
                                    settings: {
                                        slidesToShow: 3,
                                        centerMode: false,
                                        variableWidth: false,
                                        arrows: true,
                                        dots: false,

                                    }
                                },
                                {
                                    breakpoint: 1024,
                                    settings: {
                                        slidesToShow: 2,
                                        slidesToScroll: 2,
                                        centerMode: false,
                                        variableWidth: false,
                                        dots: true,
                                        arrows: false,
                                    }

                                }, {
                                    breakpoint: 768,
                                    settings: {
                                        slidesToShow: 1,
                                        centerMode: false,
                                        variableWidth: false,
                                        dots: true,
                                        arrows: false,
                                    }
                                }]
                            })
                            
                        } else {
                            e(".fd__allinsight__card__parent:nth-child(3n)").mouseenter(function () {
                                e(".fd__allinsight__scroll").animate({ scrollLeft: '+=1500' }, 1500);
                            }).mouseleave(function () {
                                e(".fd__allinsight__scroll").animate({ scrollLeft: '-=500' }, 1500);
                            })
                            e('.fd__allinsight__scroll').slick('unslick')
                        }
                    }
                    e(window).resize(insightSlickCheck);
                    
                }
                var fdOutComeWidth = e(window).width();
                if (fdOutComeWidth < 480) {
                    e('.fd__outcome__row').slick({
                        infinite: true,
                        slidesToShow: 3,
                        slidesToScroll: 1,
                        dots: false,

                        arrows: true,
                        responsive: [{
                            breakpoint: 1921,
                            settings: {}
                        }, {
                            breakpoint: 1100,
                            settings: {
                                slidesToShow: 3,
                                slidesToScroll: 1,
                                centerMode: false,
                                variableWidth: false,
                                arrows: true,
                                dots: false,
    
                            }
                        }, {
                            breakpoint: 1025,
                            settings: {
                                slidesToShow: 3,
                                slidesToScroll: 1,
                                centerMode: false,
                                variableWidth: false,
                                arrows: false,
                                dots: true,
                            }
    
                        }, {
                            breakpoint: 769,
                            settings: {
                                slidesToShow: 2,
                                slidesToScroll: 2,
                                dots: true,
                                arrows: false,
                            }
                        }, {
                            breakpoint: 480,
                            settings: {
                                slidesToShow: 1,
                                slidesToScroll: 1,
                                centerMode: false,
                                variableWidth: false,
                                arrows: false,
                                dots: true,
                            }
                        }]
                    })
                    .on('setPosition', function (event, slick) {
                        slick.$slides.css('height', slick.$slideTrack.height() + 'px');
                    });
                }
            },
            ),
            e('.fd__indispensable__slider__insight').slick({
                infinite: true,
                slidesToShow: 3,
                slidesToScroll: 1,
                dots: false,
                arrows: true,
                responsive: [{
                    breakpoint: 1921,
                    settings: {}
                }, {
                    breakpoint: 1100,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 1,
                        centerMode: false,
                        variableWidth: false,
                        arrows: true,
                        dots: false,

                    }
                }, {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 2,
                        centerMode: false,
                        variableWidth: false,
                        arrows: false,
                        dots: true,
                    }

                }, 
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        centerMode: false,
                        variableWidth: false,
                        arrows: false,
                        dots: true,
                    }
                }]
            }),
            e(".ng-site-header .a-label__chevron").click(function () {
                let $chevron = e(this);
                let $menu = $chevron.siblings(".thirdLevel_menu");

                if ($menu.is(":visible")) {
                    // If it's already open → close it
                    $menu.hide();
                    $chevron.removeClass("active");
                } else {
                    // Close all other menus
                    e(".thirdLevel_menu").hide();
                    e(".a-label__chevron").removeClass("active");

                    // Open this one
                    $menu.show();
                    $chevron.addClass("active");
                }
            });
            e(".ng-site-header-old .a-label__chevron").hover(function () {
                e(this).parent().parent().find(".a-label__chevron").removeClass("active"),
                e(this).addClass("active")
            }),
            e(".ng-site-header-old .m-menu > div > label").not('.a-label__chevron').hover(function () {
                e(this).parent().parent().find(".a-label__chevron").removeClass("active")
            }),
            e(".ng-site-header-old .desktop-sub-nav ul div > a").hover(function () {
                e(this).parent().parent().find(".a-label__chevron").removeClass("active")
            }),
            // e(".mobile-expand-btn.fourth-level, .submenu-wrapper .row .col span").click(function () {
            //     e(".mobile-expand-btn.fourth-level").not(this).parent().removeClass("fourth-level-open"), e(this).parent().toggleClass("fourth-level-open")
            // }),
            // e(".menu-item").hover(function () {
            //     if (e(this).find(".fd__desktop__nav").is(':visible')) {
            //         e(".menu-item").removeClass("fd__header__active")
            //         e(this).addClass("fd__header__active")
            //      }else{
            //         e(".menu-item").removeClass("fd__header__active")
            //     }
            // }),
            e(".mobile-expand-btn.fourth-level").click(function () {
                e(".mobile-expand-btn.fourth-level")
                  .not(this)
                  .parent()
                  .removeClass("fourth-level-open"),
                 e(this).parent().toggleClass("fourth-level-open");
              }),
            e(".submenu-wrapper .row .col .row .col").click(function () {
                e(".fourth-level-open").removeClass("fourth-level-open")
                e(this).toggleClass("fourth-level-open");
            }),
            e(".fd__career__triangle__hover__1, .fd__career__triangle__hover__2, .fd__career__triangle__hover__3").mouseenter(function () {
                var str = e(this).attr('class');
                var ret = str.split("__");
                var str2 = ret[4];
                e(".fd__career__t" + str2).addClass('fd__career__triangle__active')
            }).mouseleave(function () {
                e(".fd__career__triangle").removeClass('fd__career__triangle__active')
            });
        e(".fd__allinsight__card__parent").mouseenter(function () {
            e(".fd__allinsight__card__parent").addClass('fd__card__disabled')
            e(this).removeClass('fd__card__disabled')
        }).mouseleave(function () {
            e(".fd__allinsight__card__parent").removeClass('fd__card__disabled')
        });
        e(".master-container-probanner-career-desktop").slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            speed: 500,
            cssEase: 'linear',
            fade:true,
            arrows: false,
            appendDots: e(".slick-dots-container-desktop"),
        });
        e(".master-container-probanner-career-tab").slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            speed: 500,
            cssEase: 'linear',
            fade:true,
            arrows: false,
            appendDots: e(".slick-dots-container-tab")
        });
        e(".master-container-probanner-career-mobile").slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            speed: 500,
            cssEase: 'linear',
            fade:true,
            arrows: false,
            appendDots: e(".slick-dots-container-mobile")
        });
        e(".fd__leaders__slider").slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            dots: false,
            speed: 500,
            cssEase: 'linear',
            arrows: true,
            responsive: [{
                breakpoint: 1921,
                settings: {}
            },{
                breakpoint: 1100,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    centerMode: false,
                    variableWidth: false,
                    dots: true,
                    arrows: false,
                }

            },{
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    centerMode: false,
                    variableWidth: false,
                    dots: true,
                    arrows: false,
                }
            }]
        });
        function careerContent (){
            var cards = e('.fd-leaders-card .card-content');
            var maxHeight = 0;
    
            for (var i = 0; i < cards.length; i++) {
            if (maxHeight < e(cards[i]).outerHeight()) {
                maxHeight = e(cards[i]).outerHeight();
            }
            }
    
            for (var i = 0; i < cards.length; i++) {
            e(cards[i]).height(maxHeight);
            }
        }
        careerContent();
        
        e(".fd_career_test_card_container").slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            speed: 500,
            cssEase: 'linear',
            arrows: false,
            responsive: [{
                breakpoint: 1921,
                settings: {}
            }, {
                breakpoint: 1100,
                settings: {
                    slidesToShow: 1,
                    centerMode: false,
                    variableWidth: false,
                    arrows: false,
                    dots: true,

                }
            }, {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    centerMode: false,
                    variableWidth: false,
                    dots: true,
                    arrows: false,
                }

            }, {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    centerMode: false,
                    variableWidth: false,
                    dots: true,
                    arrows: false,
                }
            }]
        });
        e(".fd__all__casestudy__section__slider").slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            speed: 500,
            cssEase: 'linear',
            arrows: false,
            variableWidth: true,
            centerMode: true,
            centerPadding: '10px',
            responsive: [{
                breakpoint: 1921,
                settings: {}
            }, {
                breakpoint: 1100,
                settings: {
                    slidesToShow: 3,
                    centerMode: false,
                    variableWidth: false,
                    arrows: true,
                    dots: false,

                }
            }, {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    centerMode: false,
                    variableWidth: false,
                    dots: true,
                }

            }, {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    centerMode: false,
                    variableWidth: false,
                    dots: true,
                }
            }]
        }).on('beforeChange', (event, slick, currentSlide, nextSlide) => {
            if (currentSlide !== nextSlide) {
                document.querySelectorAll('.slick-center + .slick-cloned').forEach((next) => {
                    // timeout required or Slick will overwrite the classes
                    setTimeout(() => next.classList.add('slick-current', 'slick-center'));
                });
            }
        });
            e(".fd__career__mobile__container").slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                dots: true,
                speed: 1000,
                cssEase: 'linear',
                arrows: false,
                centerPadding: '10px',
                responsive: [{
                    breakpoint: 1921,
                    settings: {}
                }, {
                    breakpoint: 1100,
                    settings: {
                        slidesToShow: 3,
                        centerMode: false,
                        variableWidth: false,

                    }
                }, {
                    breakpoint: 1025,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 2,
                        centerMode: false,
                        variableWidth: false,
                    }

                }, {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1,
                        centerMode: false,
                        variableWidth: false,
                    }
                }]
            }),
            e('.fd__parent-card_mobile').slick({
                infinite: true,
                slidesToShow: 1,
                slidesToScroll: 1,
                dots: false,
                arrows: true,
                responsive: [{
                    breakpoint: 1921,
                    settings: {}
                }, {
                    breakpoint: 1100,
                    settings: {
                        slidesToShow: 3,
                        centerMode: false,
                        variableWidth: false,
                        arrows: true,
                        dots: false,

                    }
                }, {
                    breakpoint: 1025,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 2,
                        centerMode: false,
                        variableWidth: false,
                        arrows: true,
                        dots: false,
                    }

                }, 
                 {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        centerMode: false,
                        variableWidth: false,
                        arrows: false,
                        dots: true,
                    }
                }]
            }),
            e(".insight_banner_body").slick({
                infinite: true,
                slidesToShow: 1,
                slidesToScroll: 1,
                dots: true,
                arrows: false,
                responsive: [{
                  breakpoint: 1921,
                  settings: {}
                }, {
                  breakpoint: 1100,
                  settings: {
                    slidesToShow: 3,
                    centerMode: false,
                    variableWidth: false,
                    arrows: false,
                    dots: true,
                  }
                },
                {
                  breakpoint: 1025,
                  settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    centerMode: false,
                    variableWidth: false,
                    arrows: false,
                    dots: true,
                  }
                }
                  , {
                  breakpoint: 769,
                  settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    dots: true,
                    arrows: false,
                  }
                }, {
                  breakpoint: 480,
                  settings: {
                    slidesToShow: 1,
                    centerMode: false,
                    variableWidth: false,
                    arrows: false,
                    dots: true,
                  }
                }]
            }),
            e('.fd__ss__awards__row').slick({
                infinite: true,
                slidesToShow: 4,
                slidesToScroll: 4,
                dots: true,
                arrows: false,
                responsive: [{
                    breakpoint: 1921,
                    settings: {}
                }, {
                    breakpoint: 1100,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 1,
                        centerMode: false,
                        variableWidth: false,
                        dots: true,
                        arrows: false,

                    }
                }, {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 1,
                        centerMode: false,
                        variableWidth: false,
                        arrows: false,
                        dots: true,
                    }

                }, {
                    breakpoint: 769,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 2,
                        dots: true,
                        arrows: false,
                    }
                }, {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        centerMode: false,
                        variableWidth: false,
                        arrows: false,
                        dots: true,
                    }
                }]
            }),
            e('.insight_banner_mobile_view').slick({
                infinite: true,
                slidesToShow: 1,
                slidesToScroll: 1,
                dots: true,
                arrows: false,
                responsive: [{
                    breakpoint: 1921,
                    settings: {}
                }, {
                    breakpoint: 1100,
                    settings: {
                        slidesToShow: 3,
                        centerMode: false,
                        variableWidth: false,
                        arrows: false,
                        dots: true,
                    }
                }, {
                    breakpoint: 1025,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        centerMode: false,
                        variableWidth: false,
                        arrows: false,
                        dots: true,
                    }
                }, {
                    breakpoint: 769,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        dots: true,
                        arrows: false,
                    }
                }, {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                        centerMode: false,
                        variableWidth: false,
                        arrows: false,
                        dots: true,
                    }
                }]
            }),
            e('.mo-flex-container').slick({
                infinite: true,
                slidesToShow: 1,
                slidesToScroll: 1,
                dots: true,
                arrows: false,
                responsive: [{
                    breakpoint: 1921,
                    settings: {}
                }, {
                    breakpoint: 1100,
                    settings: {
                        slidesToShow: 3,
                        centerMode: false,
                        variableWidth: false,
                        arrows: false,
                        dots: true,
                    }
                },
                {
                    breakpoint: 1025,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        centerMode: false,
                        variableWidth: false,
                        arrows: false,
                        dots: true,
                    }
                }
                    , {
                    breakpoint: 769,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        dots: true,
                        arrows: false,
                    }
                }, {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                        centerMode: false,
                        variableWidth: false,
                        arrows: false,
                        dots: true,
                    }
                }]
            }),
            e('a[data-toggle="tab"], a[data-bs-toggle="tab"]').on('shown.bs.tab', function (event) {
                e('.fd__indispensable__slider').slick('setPosition');
            }),
            e('#fd__show__toggle__more').on('click', function (event) {
                e('.fd__show__less').hide();
                e('.fd__show__more').fadeIn();
                e(this).hide();
                e('#fd__show__toggle__less').fadeIn();

            }),
            e('#fd__show__toggle__less').on('click', function (event) {
                e('.fd__show__more').hide();
                e('.fd__show__less').fadeIn();
                e(this).hide();
                e('#fd__show__toggle__more').fadeIn();
            }),
            e("#feedback_button2").click(function () {
                e("#floating-form form").slideToggle("fast", function () {
                    e(this).is(":visible") ? e("#feedback_button2").html(
                        `
                        <div class="closebutton"><div class="closecontent"><div class="closeicon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none">
                        <path d="M1.05959 24L0 22.9404L10.9404 12L0 1.05959L1.05959 0L12 10.9404L22.9404 0L24 1.05959L13.0596 12L24 22.9404L22.9404 24L12 13.0596L1.05959 24Z" fill="#FB4E0B"/>
                        </svg>
                            </div>
                            <span class="closespan">Close</span>
                            </div>
                        </div>
</div > `
                    ) : e("#feedback_button2").html(`
                        <div class="openbutton"><div class="openicon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="51" height="51" viewBox="0 0 51 51" fill="none">
                                    <circle cx="25.5" cy="25.5" r="23.5" fill="#FB4E0B" stroke="white" stroke-width="4" />
                                    <path d="M16 36V18.8412C16 18.4476 16.1418 18.1079 16.4255 17.8222C16.7092 17.5364 17.0465 17.3935 17.4372 17.3935H28.0458C27.9921 17.5698 27.9503 17.7555 27.9203 17.9504C27.8903 18.1453 27.8772 18.3393 27.881 18.5323H17.4372C17.3606 18.5323 17.2903 18.5645 17.2264 18.6288C17.1625 18.6932 17.1306 18.764 17.1306 18.8412V33.3365L19.0316 31.3098H33.4957C33.5723 31.3098 33.6426 31.2776 33.7065 31.2133C33.7704 31.149 33.8023 31.0782 33.8023 31.001V22.9388C34.011 22.8809 34.2062 22.8018 34.388 22.7014C34.5699 22.6011 34.7515 22.4846 34.9329 22.3521V31.001C34.9329 31.3946 34.7911 31.7342 34.5074 32.02C34.2237 32.3057 33.8864 32.4486 33.4957 32.4486H19.526L16 36ZM17.1306 18.8412V32.0047V18.5323V18.8412ZM32.4383 21.1535C31.7277 21.1535 31.1243 20.9023 30.628 20.4001C30.1317 19.8978 29.8835 19.2889 29.8835 18.5732C29.8835 17.8575 30.1328 17.2498 30.6315 16.7499C31.1301 16.25 31.7347 16 32.4452 16C33.1558 16 33.7592 16.2511 34.2555 16.7534C34.7518 17.2556 35 17.8646 35 18.5802C35 19.2959 34.7507 19.9037 34.252 20.4036C33.7534 20.9035 33.1488 21.1535 32.4383 21.1535Z" fill="white" />
                                </svg>
                            </div>
                            <span class="openspan">Contact us</span>
                        </div>
</div > `)
                })
            })
    })
}(jQuery, Drupal);

(function (Drupal, once) {
    Drupal.behaviors.exlMenuClassFix = {
        attach: function (context) {
            once('exlMenuClassFix', '#block-exl-service-bs5-fdmainmenu .ml-auto', context)
            .forEach(function (el) {
                el.classList.remove('ml-auto');
                el.classList.add('ms-auto');
            });
        }
    };
})(Drupal, once);