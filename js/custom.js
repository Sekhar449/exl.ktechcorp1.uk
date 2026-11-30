! function(e, o) {
	o.behaviors.themeScripts = {
		attach: function(o, a) {
			e(once('themeScripts', o === document ? 'html' : o)).each(function () {
				function o(e) {
					var o = document.getElementsByClassName("solution-tile"),
						a = [],
						t = 0;
					if (!0 === e)
						for (t = 0; t < o.length; t++) o[t].style.height = "auto";
					for (t = 0; t < o.length; t++) {
						var n = o[t].clientHeight;
						a.push(n)
					}
					for (t = 0; t < o.length; t++) o[t].style.height = Math.max.apply(Math, a) + "px", !1 === e && (o[t].className = o[t].className + " show")
				}
				e(window).scroll(function() {
						jQuery(window).scrollTop() >= 1 ? e("#navbar").addClass("sticky-header") : e("#navbar").removeClass("sticky-header")
					}), 
                    // e(".site-header .search-icon").click(function() {
					// 	e(".site-header .region-navigation nav").toggleClass("active"), e(".site-header .region-navigation .search-block-form").toggleClass("active"), e("#navbar .logo").toggleClass("search-open")
					// }),
                     e(".dropdown-menu").hover(function() {
						e(this).parent().toggleClass("dropdown-open")
					}), e(".sol-full").length > 0 && o(!1), window.onresize = function() {
						e(".sol-full").length > 0 && o(!0)
					}, e(".path-frontpage .hero-content h2").addClass("sliderAnimation"), e(".path-frontpage .hero-content p").addClass("sliderAnimation"), e(".mobile-menu .menu-button").click(function() {
						e(this).parent().toggleClass("nav-open"), e(".region-navigation nav").toggleClass("nav-open"), e(".main-container").toggleClass("nav-open")
					}),e(".mobile-sub-nav > a").on('click', function (event) {
						if(window.location.href.indexOf("#") != -1){
							e(".nav-open").removeClass("nav-open");
						}
					}),
					 e("#feedback_button").click(function() {
						e("#floating-form form").slideToggle("fast", function() {
							e(this).is(":visible") ? e("#feedback_button").html("CLOSE<span style='color:#fff; padding: 2px 0px 2px 20px;'>X</span>") : e("#feedback_button").html("CONTACT US")
						})
					}),
                    e(".mobile-expand-btn.third-level").click(function () {
                        e(".mobile-expand-btn.third-level")
                          .not(this)
                          .parent()
                          .removeClass("third-level-open"),
                         e(this).parent().toggleClass("third-level-open");
                      }),
                      e(".submenu-wrapper >.row >.col >span").click(function () {
                        e(".submenu-wrapper >.row >.col >span")
                          .not(this)
                          .parent()
                          .removeClass("third-level-open"),
                          e(this).parent().toggleClass("third-level-open");
                    }),
                    e("li.menu-item--expanded > span, li.menu-item--expanded > .mobile-expand-btn").click(function() {
						return e(this).parent().hasClass("expand-mobile-menu") ? (e("li.menu-item--expanded > span, li.menu-item--expanded > .mobile-expand-btn").not(this).parent().removeClass("expand-mobile-menu"), e(this).parent().removeClass("expand-mobile-menu")) : (e("li.menu-item--expanded > span, li.menu-item--expanded > .mobile-expand-btn").not(this).parent().removeClass("expand-mobile-menu"), e(this).parent().children().find(".dropdown-menu").slideDown(), e(this).parent().addClass("expand-mobile-menu")), !1
					}), e(".executive-images .view-content").slick({
						slidesToShow: 4,
						slidesToScroll: 1,
						asNavFor: ".executive-content .view-content",
						dots: !1,
						focusOnSelect: !0,
						adaptiveHeight: !0,
						responsive: [{
							breakpoint: 1921,
							settings: {}
						}, {
							breakpoint: 1367,
							settings: {
								slidesToShow: 3,
								infinite: !0
							}
						}, {
							breakpoint: 992,
							settings: {
								slidesToShow: 2,
								infinite: !0
							}
						}, {
							breakpoint: 640,
							settings: {
								slidesToShow: 2
							}
						}, {
							breakpoint: 480,
							settings: {
								slidesToShow: 1
							}
						}]
					}), e(".executive-content .view-content").slick({
						slidesToShow: 1,
						slidesToScroll: 1,
						arrows: !1,
						fade: !0,
						asNavFor: ".executive-images .view-content",
						lazyLoad: "ondemand ",
						adaptiveHeight: !0
					}), e(".operating-images .view-content").slick({
						slidesToShow: 4,
						slidesToScroll: 1,
						asNavFor: ".operating-content .view-content",
						dots: !1,
						focusOnSelect: !0,
						accessibility: !1,
						adaptiveHeight: !0,
						responsive: [{
							breakpoint: 1921,
							settings: {}
						}, {
							breakpoint: 1367,
							settings: {
								slidesToShow: 3,
								infinite: !0
							}
						}, {
							breakpoint: 992,
							settings: {
								slidesToShow: 2,
								infinite: !0
							}
						}, {
							breakpoint: 640,
							settings: {
								slidesToShow: 2
							}
						}, {
							breakpoint: 480,
							settings: {
								slidesToShow: 1
							}
						}]
					}), e(".operating-content .view-content").slick({
						slidesToShow: 1,
						slidesToScroll: 1,
						arrows: !1,
						fade: !0,
						asNavFor: ".operating-images .view-content",
						lazyLoad: "ondemand",
						adaptiveHeight: !0
					}), e(document).on('ajaxStart', function() {
						if (e("body").hasClass("path-exl-search")) {
							e(".site-ajax-loader").hide();
							//e(".ng-ai-search-loading-parent .ng-ai-search-loading").show();
						}
						else{
							e(".site-ajax-loader").fadeIn("slow");
						}
					}), e(document).on('ajaxStop', function() {
						e(".site-ajax-loader").fadeOut("slow")
					}), e(".solutions-bottom-tiles .tile").click(function() {
						window.location = e(this).data("href")
					}), e("a").each(function() {
						var o = new RegExp("/" + window.location.host + "/"),
							a = new RegExp("/www.youtube.com/");
						o.test(this.href) || a.test(this.href) || "javascript:void(0);" == this.href || e(this).click(function(o) {
							e(this).attr("target", "_blank")
						})
					}), e(".hero-section .row .hero-content .more-link a").each(function() {
						var o = e(this).prop("href", o).prop("hostname");
						"www.youtube.com" !== o && "www.youtu.be" !== o && "youtube.com" !== o && "youtu.be " !== o || (e(this).addClass("ytvideo magnific-popup"), e(this).attr("data-video", o), e(this).removeAttr("target"))
					}), e(".four-column-links .links-wrap .links a").each(function() {
						var o = e(this).attr("href"),
							a = o.substr(o.lastIndexOf(".") + 1).split("?")[0];
						"png" !== a && "jpg" !== a && "jpeg" !== a && "gif" !== a || (e(this).magnificPopup({
							type: "image"
						}), e(this).removeAttr("target"))
					}), e(".magnific-popup").magnificPopup({
						type: "iframe",
						iframe: {
							patterns: {
								youtube: {
									index: "youtube.com/",
									id: function(e) {
										var o = e.match(/[\\?\\&]v=([^\\?\\&]+)/);
										return o && o[1] ? o[1] : null
									},
									src: "//www.youtube.com/embed/%id%?autoplay=1"
								},
								vimeo: {
									index: "vimeo.com/",
									id: function(e) {
										var o = e.match(/(https?:\/\/)?(www.)?(player.)?vimeo.com\/([a-z]*\/)*([0-9]{6,11})[?]?.*/);
										return o && o[5] ? o[5] : null
									},
									src: "//player.vimeo.com/video/%id%?autoplay=1"
								}
							}
						}
					}), e("body :not(script)").contents().filter(function() {
						return 3 === this.nodeType
					}).replaceWith(function() {
						return this.nodeValue.replace(/[™®©℠]/g, "<sup>$&</sup>")
					}), e(function() {
						var e = new ScrollMagic.Controller,
							o = (new TimelineMax).add(TweenMax.to("#image-white-bg", .35, {
								left: "75%"
							})).add(TweenMax.to(".white-bg .home-hero__flex", .35, {
								left: 0
							})),
							a = (new TimelineMax).add(TweenMax.to("#image-whiteandgrey-bg", .35, {
								left: "25%"
							})).add(TweenMax.to(".whiteandgrey-bg .home-hero__flex", .35, {
								right: 0
							})),
							t = (new TimelineMax).add(TweenMax.to("#image-white-bg-2", .35, {
								left: "75%"
							})).add(TweenMax.to(".white-bg-2 .home-hero__flex ", .35, {
								left: 0
							})),
							n = ((new TimelineMax).add(TweenMax.to("#image-white-bg-2", .35, {
								left: "75%"
							})).add(TweenMax.to(".white-bg-2 .home-hero__flex", .35, {
								left: 0
							})), (new TimelineMax).add(TweenMax.to("#equal-2-svg", 1, {
								transform: "scale(1)"
							}))),
							i = ((new TimelineMax).add(TweenMax.to("#equal-2-svg svg path", 1, {
								fill: "white"
							})).add(TweenMax.to("#equal-1", 1, {
								background: "url(/themes/exl_service/images/animation/arrows_pull/GettyImages-483991005_BW.jpg);"
							})), (new TimelineMax).add(TweenMax.to("#equal-1 .svg-wrapper", 1, {
								left: "25%"
							}), "first").add(TweenMax.to("#equal-1 .home-hero__flex", 1, {
								right: 0
							}), "first")),
							s = (new TimelineMax).add(TweenMax.to("#arrow-1 .svg-wrapper", 1, {
								left: "75%"
							}), "second").add(TweenMax.to("#arrow-1 .home-hero__flex", 1, {
								bottom: 0
							}), "second").add(TweenMax.to("#arrow-1 .img-wrapper", 1, {
								left: "75%"
							}), "second"),
							r = (new TimelineMax).add(TweenMax.to("#triangle-2-svg", 1, {
								transform: "scale(0)"
							})),
							l = (new TimelineMax).add(TweenMax.to("#triangle-1 .home-hero__wrapper2", 1, {
								bottom: 0
							}));
						new ScrollMagic.Scene({
							triggerElement: "#triangle-1",
							duration: 570,
							reverse: !0,
							triggerHook: "onLeave"
						}).setPin(".paragraph--type--triangle-animation").addTo(e), new ScrollMagic.Scene({
							triggerElement: "#triangle-1",
							offset: 175,
							duration: 400,
							reverse: !0,
							triggerHook: "onCenter"
						}).setTween(r).addTo(e), new ScrollMagic.Scene({
							triggerElement: "#triangle-1",
							offset: 575,
							duration: 0,
							reverse: !0,
							triggerHook: "onCenter"
						}).setClassToggle("#triangle-1", "zap").setTween(l).addTo(e), new ScrollMagic.Scene({
							triggerElement: "#arrow-1",
							duration: 800,
							reverse: !0,
							triggerHook: "onLeave"
						}).setTween(s).setPin(".paragraph--type--arrow-pull-animation").addTo(e), new ScrollMagic.Scene({
							triggerElement: "#arrow-1",
							offset: 425,
							duration: 100,
							reverse: !0,
							triggerHook: "onCenter"
						}).setClassToggle("#arrow-1", "zap1").addTo(e), new ScrollMagic.Scene({
							triggerElement: "#arrow-1",
							offset: 500,
							duration: 100,
							reverse: !0,
							triggerHook: "onCenter"
						}).setClassToggle("#arrow-1", "zap2").addTo(e), new ScrollMagic.Scene({
							triggerElement: "#arrow-1",
							offset: 575,
							duration: 100,
							reverse: !0,
							triggerHook: "onCenter"
						}).setClassToggle("#arrow-1", "zap3").addTo(e), new ScrollMagic.Scene({
							triggerElement: "#arrow-1",
							offset: 600,
							duration: 0,
							reverse: !0,
							triggerHook: "onCenter"
						}).setClassToggle("#arrow-1", "zap4").addTo(e), new ScrollMagic.Scene({
							triggerElement: "#arrow-1",
							offset: 700,
							duration: 0,
							reverse: !0,
							triggerHook: "onCenter"
						}).setClassToggle("#arrow-1", "zap5").addTo(e), new ScrollMagic.Scene({
							triggerElement: "#triggerAnimate-white-bg",
							duration: 0,
							reverse: !1,
							triggerHook: "onCenter"
						}).setTween(o).addTo(e), new ScrollMagic.Scene({
							triggerElement: "#triggerAnimate-whiteandgrey-bg",
							duration: 0,
							reverse: !1,
							triggerHook: "onCenter"
						}).setTween(a).addTo(e), new ScrollMagic.Scene({
							triggerElement: "#triggerAnimate-white-bg-2",
							duration: 0,
							reverse: !1,
							triggerHook: "onCenter"
						}).setTween(t).addTo(e), new ScrollMagic.Scene({
							triggerElement: "#equal-1",
							duration: 450,
							reverse: !0,
							triggerHook: "onLeave"
						}).setPin(".paragraph--type--equal-animation").addTo(e), new ScrollMagic.Scene({
							triggerElement: "#equal-1",
							offset: 200,
							duration: 200,
							reverse: !0,
							triggerHook: "onCenter"
						}).setTween(n).addTo(e), new ScrollMagic.Scene({
							triggerElement: "#equal-1",
							offset: 400,
							duration: 0,
							reverse: !0,
							triggerHook: "onCenter"
						}).setClassToggle("#equal-1", "zap").addTo(e), new ScrollMagic.Scene({
							triggerElement: "#equal-1",
							offset: 500,
							duration: 0,
							reverse: !0,
							triggerHook: "onCenter"
						}).setTween(i).addTo(e)
					}), e("#introCarousel").on("slid.bs.carousel", function() {
						var o = e(this).find(".active video");
						o.length > 0 && (o[0].currentTime = 0, o[0].play())
					}), e("#container_digital_LifePRO").length && e(window).scroll(function() {
						e(this).scrollTop() > e("#container_digital_LifePRO").position().top - 700 ? (e(".wow1").addClass("LifePRO1-slideInUp"), e(".wow2").addClass("LifePRO2_rotateIn"), e(".wow3").addClass("LifePRO3_fadeInRight"), e(".wow4").addClass("LifePRO3_fadeInLeft ")) : (e(".wow1").removeClass("LifePRO1-slideInUp"), e(".wow2").removeClass("LifePRO2_rotateIn"), e(".wow3").removeClass("LifePRO3_fadeInRight"), e(".wow4").removeClass("LifePRO3_fadeInLeft "))
					}), e("#container_digital_KYC").length && e(window).scroll(function() {
						e(this).scrollTop() > e("#container_digital_KYC").position().top - 700 ? (e(".wow1").addClass("kyc1-slideInUp"), e(".wow2").addClass("kyc2_rotateIn"), e(".wow3").addClass("kyc3_fadeInRight"), e(".wow4").addClass("kyc3_fadeInLeft ")) : (e(".wow1").removeClass("kyc1-slideInUp"), e(".wow2").removeClass("kyc2_rotateIn"), e(".wow3").removeClass("kyc3_fadeInRight"), e(".wow4").removeClass("kyc3_fadeInLeft "))
					}), e("#container_Digi-MarkIT").length && e(window).scroll(function() {
						e(this).scrollTop() > e("#container_Digi-MarkIT").position().top - 700 ? (e(".wow1").addClass("DCC1-slideInUp"), e(".wow2").addClass("DCC2_rotateIn"), e(".wow3").addClass("DCC3_fadeInRight"), e(".wow4").addClass("DCC3_fadeInLeft ")) : (e(".wow1").removeClass("DCC1-slideInUp"), e(".wow2").removeClass("DCC2_rotateIn"), e(".wow3").removeClass("DCC3_fadeInRight"), e(".wow4").removeClass("DCC3_fadeInLeft "))
					}), e("#container_digital_DIVA").length && e(window).scroll(function() {
						e(this).scrollTop() > e("#container_digital_DIVA").position().top - 700 ? (e(".wow1").addClass("DIVA1-slideInUp"), e(".wow2").addClass("DIVA2_rotateIn"), e(".wow3").addClass("DIVA3_fadeInRight"), e(".wow4").addClass("DIVA3_fadeInLeft ")) : (e(".wow1").removeClass("DIVA1-slideInUp"), e(".wow2").removeClass("DIVA2_rotateIn"), e(".wow3").removeClass("DIVA3_fadeInRight"), e(".wow4").removeClass("DIVA3_fadeInLeft "))
					}), e("#container_Conversational").length && e(window).scroll(function() {
						e(this).scrollTop() > e("#container_Conversational").position().top - 700 ? (e(".wow1").addClass("DIVA1-slideInUp"), e(".wow2").addClass("DIVA2_rotateIn"), e(".wow3").addClass("DIVA3_fadeInRight"), e(".wow4").addClass("DIVA3_fadeInLeft ")) : (e(".wow1").removeClass("DIVA1-slideInUp"), e(".wow2").removeClass("DIVA2_rotateIn"), e(".wow3").removeClass("DIVA3_fadeInRight"), e(".wow4").removeClass("DIVA3_fadeInLeft "))
					}), e("#container_LDS").length && e(window).scroll(function() {
						e(this).scrollTop() > e("#container_LDS").position().top - 700 ? (e(".wow1").addClass("DIVA1-slideInUp"), e(".wow2").addClass("DIVA2_rotateIn"), e(".wow3").addClass("DIVA3_fadeInRight"), e(".wow4").addClass("DIVA3_fadeInLeft ")) : (e(".wow1").removeClass("DIVA1-slideInUp"), e(".wow2").removeClass("DIVA2_rotateIn"), e(".wow3").removeClass("DIVA3_fadeInRight"), e(".wow4").removeClass("DIVA3_fadeInLeft "))
					}), e("#container_Insurance_Wallet").length && e(window).scroll(function() {
						e(this).scrollTop() > e("#container_Insurance_Wallet").position().top - 700 ? (e(".wow1").addClass("DIVA1-slideInUp"), e(".wow2").addClass("DIVA2_rotateIn"), e(".wow3").addClass("DIVA3_fadeInRight"), e(".wow4").addClass("DIVA3_fadeInLeft ")) : (e(".wow1").removeClass("DIVA1-slideInUp"), e(".wow2").removeClass("DIVA2_rotateIn"), e(".wow3").removeClass("DIVA3_fadeInRight"), e(".wow4").removeClass("DIVA3_fadeInLeft "))
					}), e("#container_digital_DES").length && e(window).scroll(function() {
						e(this).scrollTop() > e("#container_digital_DES").position().top - 700 ? (e(".wow1").addClass("DES1-slideInUp"), e(".wow2").addClass("DES2_rotateIn"), e(".wow3").addClass("DES3_fadeInRight"), e(".wow4").addClass("DES3_fadeInLeft ")) : (e(".wow1").removeClass("DES1-slideInUp"), e(".wow2").removeClass("DES2_rotateIn"), e(".wow3").removeClass("DES3_fadeInRight"), e(".wow4").removeClass("DES3_fadeInLeft "))
					}), e("#container_digital_smart").length && e(window).scroll(function() {
						e(this).scrollTop() > e("#container_digital_smart").position().top - 700 ? (e(".wow1").addClass("smart1-slideInUp"), e(".wow2").addClass("smart2_rotateIn"), e(".wow3").addClass("smart3_fadeInRight"), e(".wow4").addClass("smart3_fadeInLeft ")) : (e(".wow1").removeClass("smart1-slideInUp"), e(".wow2").removeClass("smart2_rotateIn"), e(".wow3").removeClass("smart3_fadeInRight"), e(".wow4").removeClass("smart3_fadeInLeft "))
					}), e("#container_digital_DCC").length && e(window).scroll(function() {
						e(this).scrollTop() > e("#container_digital_DCC").position().top - 700 ? (e(".wow1").addClass("DCC1-slideInUp"), e(".wow2").addClass("DCC2_rotateIn"), e(".wow3").addClass("DCC3_fadeInRight"), e(".wow4").addClass("DCC3_fadeInLeft ")) : (e(".wow1").removeClass("DCC1-slideInUp"), e(".wow2").removeClass("DCC2_rotateIn"), e(".wow3").removeClass("DCC3_fadeInRight"), e(".wow4").removeClass("DCC3_fadeInLeft "))
					}), e("#container_digital_Pay").length && e(window).scroll(function() {
						e(this).scrollTop() > e("#container_digital_Pay").position().top - 700 ? (e(".wow1").addClass("Pay1-slideInUp"), e(".wow2").addClass("Pay2_rotateIn"), e(".wow3").addClass("Pay3_fadeInRight"), e(".wow4").addClass("Pay3_fadeInLeft ")) : (e(".wow1").removeClass("Pay1-slideInUp"), e(".wow2").removeClass("Pay2_rotateIn"), e(".wow3").removeClass("Pay3_fadeInRight"), e(".wow4").removeClass("Pay3_fadeInLeft "))
					}), e("#container_Xtrakto").length && e(window).scroll(function() {
						e(this).scrollTop() > e("#container_Xtrakto").position().top - 700 ? (e(".wow1").addClass("DIVA1-slideInUp"), e(".wow2").addClass("DIVA2_rotateIn"), e(".wow3").addClass("DIVA3_fadeInRight"), e(".wow4").addClass("DIVA3_fadeInLeft ")) : (e(".wow1").removeClass("DIVA1-slideInUp"), e(".wow2").removeClass("DIVA2_rotateIn"), e(".wow3").removeClass("DIVA3_fadeInRight"), e(".wow4").removeClass("DIVA3_fadeInLeft "))
					}), e("#container_Smart_Data").length && e(window).scroll(function() {
						e(this).scrollTop() > e("#container_Smart_Data").position().top - 700 ? (e(".wow1").addClass("Smart_Data1-slideInUp"), e(".wow2").addClass("Smart_Data2_rotateIn"), e(".wow3").addClass("Smart_Data3_fadeInRight"), e(".wow4").addClass("Smart_Data3_fadeInLeft ")) : (e(".wow1").removeClass("Smart_Data1-slideInUp"), e(".wow2").removeClass("Smart_Data2_rotateIn"), e(".wow3").removeClass("Smart_Data3_fadeInRight"), e(".wow4").removeClass("Smart_Data3_fadeInLeft "))
					})
                    
					// /*** FD header Search ***/
					// e(".fd-site-header .search-icon").click(function() {
					// 	e(".fd-site-header .region-navigation nav").toggleClass("active"), e(".fd-site-header .region-navigation .search-block-form").toggleClass("active"), e("#navbar .logo").toggleClass("search-open"),
					// 	e(".fd-site-header .region-navigation nav").hasClass("active") ? e( ".fd-site-header .navbar-header .region-navigation .search-block-form .input-group" ).prepend( "<i class='glyphicon glyphicon-search fd__closeSearch'></i>" ): e( ".fd__closeSearch" ).remove()
					// }),
					// // /*** FD header Search Close ***/
					// e(document).on('click', ".fd__closeSearch" , function() {
					// 	e( ".fd__closeSearch" ).remove(),e(".fd-site-header .region-navigation nav").toggleClass("active"), e(".fd-site-header .region-navigation .search-block-form").toggleClass("active"), e("#navbar .logo").toggleClass("search-open")
					// }),
                    // // /*** FD header Search hide on click outside ***/
					// e(document).on('click', function (event) {
                    //     if(e(event.target).hasClass("glyphicon-search") || e(event.target).hasClass("search-btn") ||  e(event.target).hasClass("form-search") ){
                    //         return
                    //     }
                    //     else{
                    //         e( ".fd__closeSearch" ).remove(),e(".fd-site-header .region-navigation nav").removeClass("active"), e(".fd-site-header .region-navigation .search-block-form").removeClass("active"), e("#navbar .logo").removeClass("search-open")
                    //     }
                    // }) 
			})
		}
	}
}(jQuery, Drupal);