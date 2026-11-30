"use strict";
(function (Drupal, once) {
    Drupal.behaviors.impactSection = {
        attach: function (context){
            once('impactSection', '.ng-exl-impact', context).forEach(function(section){
                // Check if required libraries are available
                if (!window.gsap || !window.ScrollTrigger || !window.SplitText) {
                    console.warn('GSAP, ScrollTrigger, or SplitText library not loaded');
                    return;
                }

                const title = section.querySelector('.impact-title');
                const subtitle = section.querySelector('.exl-impact-para h3');
                const description = section.querySelector('.exl-impact-para p, .exl-impact-para li, .exl-impact-para div');
                if (!title) return;

                const cards = section.querySelectorAll('.col-6');
                const gsap = window.gsap;
                const ScrollTrigger = window.ScrollTrigger;
                const SplitText = window.SplitText;
                
                // Register plugins only once
                if (!gsap.plugins.ScrollTrigger) {
                    gsap.registerPlugin(ScrollTrigger);
                }
                if (!gsap.plugins.SplitText) {
                    gsap.registerPlugin(SplitText);
                }
                
                try {
                    const ctx = gsap.context(() => {
                        const hasSubtitle = !!(subtitle && subtitle.textContent.trim().length);
                        const hasDescription = !!(description && description.textContent.trim().length);

                        const splitTitle = new SplitText(title, { type: "words" });
                        const splitSubTitle = hasSubtitle ? new SplitText(subtitle, { type: "lines" }) : null;
                        const descriptionSplit = hasDescription ? new SplitText(description, { type: "lines" }) : null;

                        gsap.set(splitTitle.words, { y: 50, opacity: 0, filter: "blur(8px)" });
                        if (splitSubTitle) {
                            gsap.set(splitSubTitle.lines, { y: 50, opacity: 0, filter: "blur(8px)" });
                        }
                        if (descriptionSplit) {
                            gsap.set(descriptionSplit.lines, { y: 30, opacity: 0, filter: "blur(8px)" });
                        }

                        const masterTl = gsap.timeline({
                            scrollTrigger: {
                                trigger: title,
                                start: "top 80%",
                                toggleActions: "restart none restart reverse"
                            }
                        });

                        // Animate Header Text
                        masterTl.to(splitTitle.words, { y: 0, opacity: 1, filter: "blur(0px)", stagger: 0.1, duration: 0.6, ease: "power3.out" });
                        if (splitSubTitle) {
                            masterTl.to(splitSubTitle.lines, { y: 0, opacity: 1, filter: "blur(0px)", stagger: 0.1, duration: 1, ease: "power3.out" }, "<0.2");
                        }
                        if (descriptionSplit) {
                            masterTl.to(descriptionSplit.lines, { y: 0, opacity: 1, filter: "blur(0px)", stagger: 0.2, duration: 1, ease: "power3.out" }, "<0.3");
                        }

                        if (cards.length) {
                            masterTl.from(cards, {
                               y: 50,
                               opacity: 0,
                               duration: 0.8,
                               ease: "power3.out",
                               stagger: 0.2
                            }, "<0.2");
                        }


                        // Animate number counters only on homepage impact section
                        // const isHomepageImpactSection = !!section.closest('.ng-home-impact-parent');
                        // if (!isHomepageImpactSection) {
                        //     return; // Skip counter animation on non-homepage pages
                        // }

                        cards.forEach((card) => {
                            const counterEl = card.querySelector('.impact-info');

                            if (!counterEl) return;
                            const text = counterEl.textContent.trim();
                            const match = text.match(/^(.*?)(\d{1,3}(?:,\d{3})*(?:\.\d+)?|\d+(?:\.\d+)?)(.*)$/);

                            if (!match) {
                                // Keep original behavior for non-counter cards.
                                masterTl.from(counterEl, { y: 40, opacity: 0, duration: 0.7, ease: "power3.out" }, "<");
                            } else {
                                const prefix = match[1] || "";
                                const suffix = match[3] || "";
                                // Remove commas to turn "1,000" into "1000" for calculation
                                const cleanNumber = match[2].replace(/,/g, '');
                                const endValue = parseFloat(cleanNumber);
                                const isDecimal = cleanNumber.includes('.');

                                let counter = { value: 0 };

                                // Keep counters in sync with card animation timeline.
                                counterEl.textContent = `${prefix}0${suffix}`;
                                masterTl.to(counter, {
                                    value: endValue,
                                    duration: 1.6,
                                    ease: "power2.out",
                                    onUpdate: () => {
                                        let val = counter.value.toFixed(isDecimal ? 1 : 0);
                                        // Add commas back for the display (e.g., 1000 -> 1,000)
                                        val = val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

                                        counterEl.textContent = `${prefix}${val}${suffix}`;
                                    },
                                    onComplete: () => {
                                        let finalVal = endValue.toFixed(isDecimal ? 1 : 0);
                                        finalVal = finalVal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                                        counterEl.textContent = `${prefix}${finalVal}${suffix}`;
                                    }
                                }, "<0.1");
                            }
                        });
                    }, section);  // Pass section as scope for GSAP context
                } catch (error) {
                    console.error('Animation error in impactSection:', error);
                }
            });
        }
    }
})(Drupal, once);