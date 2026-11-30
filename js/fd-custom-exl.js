! function (e, o) {
    e(document, o).each(function () {     
              
			  /* FD Featured Information starts.*/
              e('.fd-featured-information-slider').slick({
                infinite: true,
                slidesToShow: 5,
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
			
			/* FD Success stories - History starts.*/
			e('.fd_awards_history_custom .fd-success-stories-slider').slick({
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
                      slidesToShow: 2,
                      slidesToScroll: 2,
                      centerMode: false,
                      variableWidth: false,
                      arrows: false,
                      dots: true,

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

             /* FD Success stories History ends.*/
			
			
			/*
			e(".fd_awards_history .fd__all__casestudy__section__slider").slick({
            slidesToShow: 2,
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
		*/
		
              /*ss What we do card title height adjustment.*/
              const updateDescriptionHeight2=()=>{
                      let divs2 = e('.fd_featured_information .fd_featured_information_content .fd_featured_information_card_item .fd_card_title');
                    /*Find the maximum height among the divs*/
                    let maxHeight2 = 0;
                    divs2.height('100%');
                    divs2.each(function(index, element) {
                      var divHeight2 = e(element).height();
                      if (divHeight2 > maxHeight2) {
                        maxHeight2 = divHeight2;
                      }
                    });
                    divs2.height(maxHeight2);

                   /*Find the maximum Description height among the divs*/
                    let maxHeightDescription2 = 0;
                    let descriptionDivs2 = e('.fd_featured_information .fd_featured_information_content .fd_featured_information_card .fd_card_description');
                    descriptionDivs2.height('100%');
                    let fd_featured_information_card_item = e('.fd_featured_information .fd_featured_information_content .fd_featured_information_card');
                    if (fd_featured_information_card_item.length <= 2) {
                      console.log(fd_featured_information_card_item.length); // This will print the count of divs
                      let slick2 = e('.fd_featured_information .fd_featured_information_content .slick-track');
                      e(slick2).addClass('force-full-width');
                      fd_featured_information_card_item.each(function(index, element) {
                        e(element).addClass('force-full-width');
                      });
                     }
                    setTimeout(() => {
                      descriptionDivs2.each(function(index, element) {
                        var divHeight2 = e(element).height();
                        if (divHeight2 > maxHeightDescription2) {
                          maxHeightDescription2 = divHeight2;
                        }
                      });
                      descriptionDivs2.height(maxHeightDescription2);
                    }, 300);
                  }
                  updateDescriptionHeight2();
                    e(window).resize(updateDescriptionHeight2);

                    const items2 = e('.fd_featured_information .fd_featured_information_content .fd_featured_information_card_item .fd_card_description li');
                 /*   Code for bullets in Li */
            
                    for (let i = 0; i < items2.length; i++) {
                        const listItem2 = items2[i];
                        const svgBullet2 = document.createElement('span');
                        svgBullet2.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="6" height="14" viewBox="0 0 6 14" fill="none">
                        <g clip-path="url(#clip0_1912_344)">
                        <path d="M0 0V14L6 7.00018L0 0Z" fill="#045071"/>
                        </g>
                        <defs>
                        <clipPath id="clip0_1912_344">
                        <rect width="6" height="14" fill="white"/>
                        </clipPath>
                        </defs>
                        </svg>`;
                        listItem2.insertBefore(svgBullet2, listItem2.firstChild);
                    }

             /* FD Featured Information ends.*/
		 
		e("#careersel").change(function () {
			//window.location.href = e(this).val();
			var careerlink = e(this).val();
			if (careerlink == 'select') {				
				return true;
			} else {
				window.open(e(this).val());
				//var windowSize = "width=" + window.innerWidth + ",height=" + window.innerHeight + ",scrollbars=no";
				//window.open(e(this).val(), 'popup', windowSize);
				return false;	
			}
		})
		
		
		/* FD Success stories starts.*/
        e('.fd-success-stories-slider').slick({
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
                      slidesToShow: 1,
                      slidesToScroll: 1,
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

        /* FD Success stories ends */
			 
		/* Careers country list start */
		
		var exlx, exli, exlj, exll, exlll, exlselElmnt, exla, exlb, exlc;
		/*look for any elements with the class "custom-select-exl":*/
		exlx = document.getElementsByClassName("custom-select-exl");
		exll = exlx.length;
		for (exli = 0; exli < exll; exli++) {
		  exlselElmnt = exlx[exli].getElementsByTagName("select")[0];
		  exlll = exlselElmnt.length;
		  /*for each element, create a new DIV that will act as the selected item:*/
		  exla = document.createElement("DIV");
		  exla.setAttribute("class", "select-selected");
		  exla.innerHTML = exlselElmnt.options[exlselElmnt.selectedIndex].innerHTML;
		  exlx[exli].appendChild(exla);
		  /*for each element, create a new DIV that will contain the option list:*/
		  exlb = document.createElement("DIV");
		  exlb.setAttribute("class", "select-items select-hide");
		  for (exlj = 1; exlj < exlll; exlj++) {
			/*for each option in the original select element,
			create a new DIV that will act as an option item:*/
			exlc = document.createElement("DIV");
			exlc.innerHTML = exlselElmnt.options[exlj].innerHTML;
			exlc.addEventListener("click", function(e) {
				/*when an item is clicked, update the original select box,
				and the selected item:*/
				var exly, exli, exlk, exls, exlh, exlsl, exlyl;
				exls = this.parentNode.parentNode.getElementsByTagName("select")[0];
				exlsl = exls.length;
				exlh = this.parentNode.previousSibling;
				for (exli = 0; exli < exlsl; exli++) {
					exls.options[exli].removeAttribute('selected');
				  if (exls.options[exli].innerHTML == this.innerHTML) {
					exls.selectedIndex = exli;
					exlh.innerHTML = this.innerHTML;
					exly = this.parentNode.getElementsByClassName("same-as-selected");
					exlyl = exly.length;
					for (exlk = 0; exlk < exlyl; exlk++) {
					  exly[exlk].removeAttribute("class");
					}
					this.setAttribute("class", "same-as-selected");
					exls.options[exli].setAttribute('selected', 'selected');
					var countryUrl = exls.options[exli].value;
					window.open(countryUrl, '_blank');
					break;
				  }
				}
				exlh.click();
				
				/*
				var careerlink = e(this).val();
				if (careerlink == 'select') {				
					return true;
				} else {
					window.open(e(this).val());
					return false;	
				}
				*/
				//alert();
			});
			exlb.appendChild(exlc);
		  }
		  exlx[exli].appendChild(exlb);
		  exla.addEventListener("click", function(e) {			  
			  /*when the select box is clicked, close any other select boxes,
			  and open/close the current select box:*/
			  e.stopPropagation();			  
			  closeAllSelect(this);
			  this.nextSibling.classList.toggle("select-hide");
			  this.classList.toggle("select-arrow-active");
			  //alert();
			});
		}
		function closeAllSelect(elmnt) {
		  /*a function that will close all select boxes in the document,
		  except the current select box:*/		 
		  var x, y, i, xl, yl, arrNo = [];
		  x = document.getElementsByClassName("select-items");
		  y = document.getElementsByClassName("select-selected");
		  xl = x.length;
		  yl = y.length;
		  for (i = 0; i < yl; i++) {
			if (elmnt == y[i]) {
			  arrNo.push(i)
			} else {
			  y[i].classList.remove("select-arrow-active");
			}
		  }
		  for (i = 0; i < xl; i++) {
			if (arrNo.indexOf(i)) {
			  x[i].classList.add("select-hide");
			}
		  }
			
		}
				
		/*if the user clicks anywhere outside the select box,
		then close all select boxes:*/
		document.addEventListener("click", closeAllSelect);	 
		
		/* FD Featured event starts.*/
			e('.fd-featured-event-slider').slick({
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
                      slidesToShow: 1,
                      slidesToScroll: 1,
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

            /* FD Featured event ends.*/
			
			
			/* Remove novalidate attribute from form */
			window.addEventListener('load', (event) => {    			
				var emailForm = document.querySelectorAll("#hsForm_cfb70df7-8dec-4113-a252-acd366f65d93, #hsForm_cb90ff16-15f6-4ded-b3ff-ff3235ecb2ea");
				for (var i = 0; i < emailForm.length; i++) {
					emailForm[i].removeAttribute('novalidate');
				}
			});

			/*****  AI page Back to top *****/
			
			// Get the button
			let mybckbutton = document.getElementById("bck-top");

			// When the user scrolls down 20px from the top of the document, show the button
			window.onscroll = function() {scrollbckFunction()};

			function scrollbckFunction() {
			  if (document.body.scrollTop > 700 || document.documentElement.scrollTop > 700) {
				mybckbutton ? mybckbutton.style.display = "block" : "";
			  } else {
				mybckbutton ? mybckbutton.style.display = "none" : "";
			  }
			}	

			var el = document.getElementById('bck-top');
			el ? el.onclick = topFunction : "";
			
			// When the user clicks on the button, scroll to the top of the document
			function topFunction() {
			  document.body.scrollTop = 700;
			  document.documentElement.scrollTop = 700;
			}
			
			/* FD Client Testimonials starts.*/
			
			e('.fd-client-testimonials-slider').slick({
               infinite: true,
               slidesToShow: 3,
               slidesToScroll: 3,
               dots: true,
               arrows: false,
               responsive: [{
                  breakpoint: 1921,
                  settings: {}
              }, {
                  breakpoint: 1100,
                  settings: {
                      slidesToShow: 3,
                      slidesToScroll: 3,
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

            /*** FD Client Testimonials ends. ***/
			
			/*** Custom FD Success stories starts ***/
			
			e('.fd-success-stories-slider-demo').slick({
			   autoplay:true,
			   autoplaySpeed:1500,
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
                      slidesToShow: 1,
                      slidesToScroll: 1,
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

             /* FD Success stories ends.*/
			
			/*Find the maximum Description height among the divs in FD who we serve*/
			
			const updateDescriptionHeight3=()=>{
            let divs3 = e('.fd_who_we_serve .fd_ss_content .fd_analytics_card_item .fd_card_title');
            /*Find the maximum height among the divs*/
            let maxHeight3 = 0;
            divs3.height('100%');
            divs3.each(function(index, element) {
            var divHeight3 = e(element).height();
            if (divHeight3 > maxHeight3) {
                maxHeight3 = divHeight3;
            }
            });
            divs3.height(maxHeight3);
			
            let maxHeightDescription3 = 0;
            let descriptionDivs3 = e('.fd_who_we_serve .fd_ss_content .fd_analytics_card .fd_card_description');
            descriptionDivs3.height('100%');
            let fd_analytics_card_item3 = e('.fd_who_we_serve .fd_ss_content .fd_analytics_card');
            if (fd_analytics_card_item3.length <= 2) {
                console.log(fd_analytics_card_item3.length); // This will print the count of divs
                let slick = e('.fd_who_we_serve .fd_ss_content .slick-track');
                e(slick).addClass('force-full-width');
                fd_analytics_card_item3.each(function(index, element) {
                    e(element).addClass('force-full-width');
                });
            }
            setTimeout(() => {
                descriptionDivs3.each(function(index, element) {
                var divHeight3 = e(element).height();
                if (divHeight3 > maxHeightDescription3) {
					maxHeightDescription3 = divHeight3;
                }
                });
                descriptionDivs3.height(maxHeightDescription3);
            }, 300);
            }
            
			updateDescriptionHeight3();
            e(window).resize(updateDescriptionHeight3);
            /* FD who we serve end */
    })
}(jQuery, Drupal);