// JavaScript injection Start menu animtion
document.addEventListener("DOMContentLoaded", function () {
  const menuItems = document.querySelectorAll(".menu-item");

  menuItems.forEach(item => {
    // Select either span or a tag inside the menu item
    const textElement = item.querySelector("span, a");

    if (!textElement) return;

    // Sanitize text content to prevent XSS
    const sanitizedText = DOMPurify.sanitize(textElement.textContent.trim(), { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });

    // Set data-text if not already set
    if (!textElement.dataset.text) {
      textElement.setAttribute("data-text", sanitizedText);
    }

    // Create a temporary hidden element to measure text width
    const temp = document.createElement("span");
    temp.style.position = "absolute";
    temp.style.visibility = "hidden";
    temp.style.whiteSpace = "nowrap";

    // Copy computed font styles
    const computedStyle = window.getComputedStyle(textElement);
    temp.style.font = computedStyle.font;
    temp.style.fontWeight = computedStyle.fontWeight;
    temp.style.fontSize = computedStyle.fontSize;
    temp.style.fontFamily = computedStyle.fontFamily;
    temp.style.letterSpacing = computedStyle.letterSpacing;

    // Add sanitized text content to temp span
    temp.textContent = sanitizedText;
    document.body.appendChild(temp);

    // Add buffer if element is a span (for arrow space)
    const isSpan = textElement.tagName.toLowerCase() === "span";
    const textWidth = temp.offsetWidth + (isSpan ? 20 : 0); // Adjust buffer if needed

    // Cleanup temp span
    document.body.removeChild(temp);

    // Inject .border-line div only if not already added
    if (!textElement.querySelector(".border-line")) {
      const borderLine = document.createElement("div");
      borderLine.className = "border-line";
      borderLine.style.width = `${textWidth}px`;
      textElement.appendChild(borderLine);
    }
  });
});

/**
 * Drupal 10/11 Multiple <sup> Fixer
 * Fixes ® ™ ℠ © and any other symbol wrapped in 10+ nested <sup> tags
 */
document.addEventListener('DOMContentLoaded', function () {
  // List of symbols that should be in <sup> but often get 5–50 nested ones
  const symbols = {
    '®': '®',   // Registered trademark
    '™': '™',   // Trademark
    '℠': '℠',   // Service mark
    '©': '©',   // Copyright
    '°': '°'    // Degree symbol (optional – remove if you use it elsewhere)
    // Add more if needed: '§': '§', '¶': '¶', etc.
  };

  const symbolRegex = new RegExp(Object.keys(symbols).join('|'), 'g');

  // Walk through all text nodes that contain any of our symbols
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: node => symbolRegex.test(node.textContent)
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT
    }
  );

  const nodesToProcess = [];
  let node;
  while (node = walker.nextNode()) {
    nodesToProcess.push(node);
  }

  nodesToProcess.forEach(textNode => {
    if (!textNode.textContent) return;

    // Step 1: Unwrap ANY number of nested <sup> parents around this text node
    let current = textNode;
    while (current.parentNode && current.parentNode.tagName === 'SUP') {
      const sup = current.parentNode;

      // Move all children out (unwrap)
      while (sup.firstChild) {
        sup.parentNode.insertBefore(sup.firstChild, sup);
      }
      sup.parentNode.removeChild(sup);
    }

    // Step 2: Now split the text and re-wrap ONLY the symbol characters in ONE clean <sup>
    const text = textNode.textContent;
    if (symbolRegex.test(text)) {
      const parts = text.split(symbolRegex);
      const matches = text.match(symbolRegex) || [];

      const fragment = document.createDocumentFragment();
      parts.forEach((part, i) => {
        if (part) {
          fragment.appendChild(document.createTextNode(part));
        }
        if (matches[i]) {
          const sup = document.createElement('sup');
          sup.textContent = matches[i];
          fragment.appendChild(sup);
        }
      });

      textNode.parentNode.replaceChild(fragment, textNode);
    }
  });
});

var element = document.querySelector(".nxt-event-hero-parent");
if (typeof element != "undefined" && element != null) {
  // Exists.
  // Select the parent and sticky elements
  const parent = document.querySelector(".hero");
  const sticky = document.querySelector(".nxt-sticky-continer-fixed");

  // Create an Intersection Observer to observe the parent element
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          // If the hero section is out of the viewport, add the sticky class
          sticky?.classList.add("is-sticky");
        } else {
          // If the hero section is visible, remove the sticky class
          sticky?.classList.remove("is-sticky");
        }
      });
    },
    {
      threshold: [0.25], // Trigger when any part of the hero section goes out of the viewport
    }
  );

  // Start observing the hero element
  observer?.observe(parent);
  // Add scroll event listener

  const arrows = document.querySelectorAll(".arrow");
  const stickyContiner = document.querySelector(".nxt-sticky-continer");
  const hero = document.querySelector(".hero");
  const heroImg = document.querySelector(".hero img");
  const heroVideo = document.querySelector(".hero video");
  const dynamicWord = document.getElementById("nxt-dynamic-word");

  hero.addEventListener("mousemove", (e) => {
    const { clientX, clientY } = e;
    const heroRect = hero.getBoundingClientRect();

    arrows.forEach((arrow) => {
      const arrowRect = arrow.getBoundingClientRect();
      const arrowCenterX = arrowRect.left + arrowRect.width / 2;
      const arrowCenterY = arrowRect.top + arrowRect.height / 2;

      const deltaX = arrowCenterX - clientX;
      const deltaY = arrowCenterY - clientY;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      const pushDistance = 50; // Distance to push the arrow away
      const pushFactor = Math.min(pushDistance / distance, 1); // Limit the push factor

      const pushX = (deltaX / distance) * pushFactor * pushDistance;
      const pushY = (deltaY / distance) * pushFactor * pushDistance;

      gsap.to(arrow, {
        x: pushX,
        y: pushY,
        duration: 0.3,
        ease: "power2.out",
      });
    });
  });

  hero.addEventListener("mouseleave", () => {
    gsap.to(arrows, {
      x: 0,
      y: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  // Animate arrows sliding in from the left
  //  window.addEventListener('load', () => {
  const mainTitle = document.querySelector(".nxt-hero-heading");
  const subTitle = document.querySelector(".nxt-hero-sub-heading");
  const navBar = document.querySelector(".ng-site-header, .ng-site-header-old");

  // Create SplitText instances
  const splitMainTitle = new SplitType(mainTitle, { type: "words" });
  const splitSubTitle = new SplitType(subTitle, { type: "words" });

  mainTitle.style.opacity = "1";
  subTitle.style.opacity = "1";
  navBar.style.opacity = "1";

  heroImg
    ? (heroImg.style.filter = "blur(0px)")
    : heroVideo
    ? (heroVideo.style.filter = "blur(0px)")
    : (heroVideo.style.filter = "blur(0px)");

  arrows.forEach((arrow, index) => {
    gsap.fromTo(
      arrow,
      {
        x: -100, // Start position off-screen to the left
        opacity: 0,
      },
      {
        x: 0, // End position
        opacity: 1,
        // duration: 0.2,
        duration: 0.1,
        // delay: index * 0.3, // Staggered delay
        delay: 0.1, // Staggered delay
        ease: "power2.out",
      }
    );
  });

  // const arrowWidth = 90; // Approximate width of the arrow in pixels
  // const stopPoint = window.innerWidth - (arrowWidth * 3); // Adjust for three arrows
  // debugger
  // // GSAP animation
  // gsap.timeline()
  //     .to("#arrow1", { x: stopPoint, duration: 2, ease: "power2.inOut" })
  //     .to("#arrow2", { x: stopPoint, duration: 2, ease: "power2.inOut" }, "<") // Start at the same time as arrow1
  //     .to("#arrow3", { x: stopPoint, duration: 2, ease: "power2.inOut" }, "<") // Start at the same time as arrow1
  //     .to("#arrow2", { y: "-244",x:"+=95", duration: 0.5 }) // Move arrow2 forward
  //     .to("#arrow1", { y: "-244",x: "+=95", duration: 0.5 }, "<") // Move arrow1 forward
  //     .to("#arrow1", { x: "+=90", duration: 0.5 })// Move arrow1 forward

  // GSAP animation for h1 (words)
  gsap.fromTo(
    splitMainTitle.words,
    {
      y: 100,
      opacity: 0, // Start with opacity 0
    },
    {
      y: 0,
      opacity: 1, // End with opacity 1
      duration: 0.5, // Faster duration for h2
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 0.1, // Delay after arrows animation
      ease: "power2.out", // Smoother easing function
      onComplete: () => {},
    }
  );

  // GSAP animation for h2 (words) after h1 is done
  gsap.fromTo(
    splitSubTitle.words,
    {
      y: 100,
      opacity: 0, // Start with opacity 0
    },
    {
      y: 0,
      opacity: 1, // End with opacity 1
      duration: 0.5, // Faster duration for h2
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 0.2, // Delay after arrows animation
      ease: "power2.out", // Smoother easing function
    }
  );

  gsap.fromTo(
    stickyContiner,
    {
      y: 100, // Start position off-screen to the left
      opacity: 0,
    },
    {
      y: 0, // End position
      opacity: 1,
      duration: 0.5,
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 0.9, // Delay after arrows animation
      ease: "power2.out",
    }
  );
  //   gsap.fromTo(navBar, {
  //     y: -100, // Start position off-screen to the left
  //     opacity: 0
  // }, {
  //     y: 0, // End position
  //     opacity: 1,
  //     duration: 0.5,
  //     stagger: 0.1, // Adjust stagger for words,
  //     delay: arrows.length * 0.2 + 1.2, // Delay after arrows animation
  //     ease: "power2.out"
  // });
  gsap.registerPlugin(ScrollTrigger);
  gsap.to(".nxt-featured-speaker-image", {
    scrollTrigger: {
      scrub: 1,
    },
    scale: 1.5,
  });
  gsap.to(".nxt-event-count-down", {
    backgroundPosition: "0% 0%",
    ease: "none",
    scrollTrigger: {
      trigger: ".nxt-event-count-down",
      start: "top bottom",
      end: "bottom top",
      scrub: 2.0,
    },
  });
  //   const background = document.querySelector('.nxt-featured-event');
  //   gsap.to(background, {
  //     y: '10%', // Adjust this value for more or less movement
  //     ease: 'none',
  //     scrollTrigger: {
  //         trigger: background,
  //         start: 'top top',
  //         end: 'bottom top',
  //         scrub: true, // Smooth scrubbing, takes 1 second to "catch up" to the scrollbar
  //     }
  // });

  //  });

  // Ensure that the SplitText plugin is available
  document.addEventListener("DOMContentLoaded", function () {
    // You can initialize or perform actions here if necessary
  });
}
var element = document.querySelector(".nxt-event-count-down");
if (typeof element != "undefined" && element != null) {
  function startCountdown() {
    const targetDate = new Date("2026-03-24T10:00:00+11:00");// Current date
    // targetDate.setDate(targetDate.getDate() + 1); // Set target date to tomorrow

    const countdownElementDays = document.querySelector(".time-num-days");
    const countdownElementHours = document.querySelector(".time-num-hours");
    const countdownElementMinutes = document.querySelector(".time-num-minutes");
    const countdownElementSeconds = document.querySelector(".time-num-seconds");

    const interval = setInterval(() => {
      const now = new Date();
      const distance = targetDate - now;

      // Time calculations
      const days = String(
        Math.floor(distance / (1000 * 60 * 60 * 24))
      ).padStart(2, "0");
      const hours = String(
        Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      ).padStart(2, "0");
      const minutes = String(
        Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      ).padStart(2, "0");
      const seconds = String(
        Math.floor((distance % (1000 * 60)) / 1000)
      ).padStart(2, "0");

      // Display the result in the countdown element
      countdownElementDays.innerHTML = days;
      countdownElementHours.innerHTML = hours;
      countdownElementMinutes.innerHTML = minutes;
      countdownElementSeconds.innerHTML = seconds;

      // If the countdown is finished, display a message
      if (distance < 0) {
        clearInterval(interval);
        countdownElementDays.innerHTML = 0;
        countdownElementHours.innerHTML = 0;
        countdownElementMinutes.innerHTML = 0;
        countdownElementSeconds.innerHTML = 0;
      }
    }, 1000);
  }

  // Start the countdown
  startCountdown();
}
var element = document.querySelector(".nxt-event-hero-parent-demo");
if (typeof element != "undefined" && element != null) {
  // Exists.

  // Select the parent and sticky elements
  const parent = document.querySelector(".hero");
  const sticky = document.querySelector(".nxt-sticky-continer-fixed");

  // Create an Intersection Observer to observe the parent element
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          // If the hero section is out of the viewport, add the sticky class
          sticky.classList.add("is-sticky");
        } else {
          // If the hero section is visible, remove the sticky class
          sticky.classList.remove("is-sticky");
        }
      });
    },
    {
      threshold: [0.25], // Trigger when any part of the hero section goes out of the viewport
    }
  );

  // Start observing the hero element
  observer.observe(parent);
  // Add scroll event listener

  const arrows = document.querySelectorAll(".arrow");
  const stickyContiner = document.querySelector(".nxt-sticky-continer");
  const eventTextContiner = document.querySelector(".nxt-hero-event-details");
  const hero = document.querySelector(".hero");
  const heroImg = document.querySelector(".hero .nxt_event_hero_img");
  const heroVideo = document.querySelector(".hero video");
  const dynamicWord = document.getElementById("nxt-dynamic-word");

  hero.addEventListener("mousemove", (e) => {
    const { clientX, clientY } = e;
    const heroRect = hero.getBoundingClientRect();

    arrows.forEach((arrow) => {
      const arrowRect = arrow.getBoundingClientRect();
      const arrowCenterX = arrowRect.left + arrowRect.width / 2;
      const arrowCenterY = arrowRect.top + arrowRect.height / 2;

      const deltaX = arrowCenterX - clientX;
      const deltaY = arrowCenterY - clientY;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      const pushDistance = 50; // Distance to push the arrow away
      const pushFactor = Math.min(pushDistance / distance, 1); // Limit the push factor

      const pushX = (deltaX / distance) * pushFactor * pushDistance;
      const pushY = (deltaY / distance) * pushFactor * pushDistance;

      gsap.to(arrow, {
        x: pushX,
        y: pushY,
        duration: 0.3,
        ease: "power2.out",
      });
    });
  });

  hero.addEventListener("mouseleave", () => {
    gsap.to(arrows, {
      x: 0,
      y: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  // Animate arrows sliding in from the left
  //  window.addEventListener('load', () => {
  const mainTitle = document.querySelector(".nxt-hero-heading");
  const subTitle = document.querySelector(".nxt-hero-sub-heading");
  const navBar = document.querySelector(".ng-site-header, .ng-site-header-old");

  // Create SplitText instances
  const splitMainTitle = new SplitType(mainTitle, { type: "words" });
  const splitSubTitle = new SplitType(subTitle, { type: "words" });

  mainTitle.style.opacity = "1";
  subTitle.style.opacity = "1";
  navBar.style.opacity = "1";

  heroImg
    ? (heroImg.style.filter = "blur(0px)")
    : heroVideo
    ? (heroVideo.style.filter = "blur(0px)")
    : (heroVideo.style.filter = "blur(0px)");

  arrows.forEach((arrow, index) => {
    gsap.fromTo(
      arrow,
      {
        x: -100, // Start position off-screen to the left
        opacity: 0,
      },
      {
        x: 0, // End position
        opacity: 1,
        // duration: 0.2,
        duration: 0.1,
        // delay: index * 0.3, // Staggered delay
        delay: 0.1, // Staggered delay
        ease: "power2.out",
      }
    );
  });

  // const arrowWidth = 90; // Approximate width of the arrow in pixels
  // const stopPoint = window.innerWidth - (arrowWidth * 3); // Adjust for three arrows
  // debugger
  // // GSAP animation
  // gsap.timeline()
  //     .to("#arrow1", { x: stopPoint, duration: 2, ease: "power2.inOut" })
  //     .to("#arrow2", { x: stopPoint, duration: 2, ease: "power2.inOut" }, "<") // Start at the same time as arrow1
  //     .to("#arrow3", { x: stopPoint, duration: 2, ease: "power2.inOut" }, "<") // Start at the same time as arrow1
  //     .to("#arrow2", { y: "-244",x:"+=95", duration: 0.5 }) // Move arrow2 forward
  //     .to("#arrow1", { y: "-244",x: "+=95", duration: 0.5 }, "<") // Move arrow1 forward
  //     .to("#arrow1", { x: "+=90", duration: 0.5 })// Move arrow1 forward

  // GSAP animation for h1 (words)
  gsap.fromTo(
    splitMainTitle.words,
    {
      y: 100,
      opacity: 0, // Start with opacity 0
    },
    {
      y: 0,
      opacity: 1, // End with opacity 1
      duration: 0.5, // Faster duration for h2
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 0.1, // Delay after arrows animation
      ease: "power2.out", // Smoother easing function
      onComplete: () => {},
    }
  );

  // GSAP animation for h2 (words) after h1 is done
  gsap.fromTo(
    splitSubTitle.words,
    {
      y: 100,
      opacity: 0, // Start with opacity 0
    },
    {
      y: 0,
      opacity: 1, // End with opacity 1
      duration: 0.5, // Faster duration for h2
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 0.2, // Delay after arrows animation
      ease: "power2.out", // Smoother easing function
    }
  );
  gsap.fromTo(
    eventTextContiner,
    {
      y: 100, // Start position off-screen to the left
      opacity: 0,
    },
    {
      y: 0, // End position
      opacity: 1,
      duration: 0.5,
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 0.9, // Delay after arrows animation
      ease: "power2.out",
    }
  );
  gsap.fromTo(
    stickyContiner,
    {
      y: 100, // Start position off-screen to the left
      opacity: 0,
    },
    {
      y: 0, // End position
      opacity: 1,
      duration: 0.5,
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 1.2, // Delay after arrows animation
      ease: "power2.out",
    }
  );

  //   gsap.fromTo(navBar, {
  //     y: -100, // Start position off-screen to the left
  //     opacity: 0
  // }, {
  //     y: 0, // End position
  //     opacity: 1,
  //     duration: 0.5,
  //     stagger: 0.1, // Adjust stagger for words,
  //     delay: arrows.length * 0.2 + 1.2, // Delay after arrows animation
  //     ease: "power2.out"
  // });
  gsap.registerPlugin(ScrollTrigger);
  gsap.to(".nxt-featured-speaker-image", {
    scrollTrigger: {
      scrub: 1,
    },
    scale: 1.5,
  });
  gsap.to(".nxt-event-count-down", {
    backgroundPosition: "0% 0%",
    ease: "none",
    scrollTrigger: {
      trigger: ".nxt-event-count-down",
      start: "top bottom",
      end: "bottom top",
      scrub: 2.0,
    },
  });
  //   const background = document.querySelector('.nxt-featured-event');
  //   gsap.to(background, {
  //     y: '10%', // Adjust this value for more or less movement
  //     ease: 'none',
  //     scrollTrigger: {
  //         trigger: background,
  //         start: 'top top',
  //         end: 'bottom top',
  //         scrub: true, // Smooth scrubbing, takes 1 second to "catch up" to the scrollbar
  //     }
  // });

  //  });

  // Ensure that the SplitText plugin is available
  document.addEventListener("DOMContentLoaded", function () {
    // You can initialize or perform actions here if necessary
  });
}

var eventElement = document.querySelector(".nxt-event-banner-strip");
if (typeof eventElement != "undefined" && eventElement != null) {
  // Function to highlight text character by character
  function highlightText(element) {
    // Split the text into characters
    const splitText = new SplitType(element, { types: "chars" });
    const chars = splitText.chars; // Get the split characters

    // Animate characters quickly
    gsap.fromTo(
      chars,
      {
        color: "white",
        autoAlpha: 0, // Start invisible
      },
      {
        color: "#FB4E0B",
        // verticalAlign: "super",
        autoAlpha: 1, // Fade in
        duration: 0.1,
        stagger: 0.02, // Fast stagger effect
      }
    );
  }

  // Register ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // Set up ScrollTrigger for each highlight element
  const highlights = document.querySelectorAll(
    ".nxt-event-banner-strip-text-highlighted"
  );
  highlights.forEach((highlight) => {
    ScrollTrigger.create({
      trigger: highlight,
      start: "top 80%", // Trigger when the top of the element is 80% from the top of the viewport
      onEnter: () => highlightText(highlight), // Call highlightText when the element comes into view
      once: true, // Only trigger once
    });
  });
}

document.querySelectorAll(".ng-gen-ai-custom-placeholder-container").forEach(container => {
  const searchInput = container.querySelector("[data-drupal-selector='edit-keys']");
  const placeholderLabel = container.querySelector("#placeholderLabel");
  const lastWordElement = container.querySelector("#lastWord");

  const words = [
    "Client Stories",
    "Industry solutions",
    "AI capabilities",
    "Generative AI",
    "Data Analytics",
    "Customer Experience",
    "Digital Transformation",
    "Company",
    "Thought Leadership",
  ];
  let currentIndex = 0;

  function updateLastWord() {
    if (lastWordElement) {
      lastWordElement.textContent = words[currentIndex];
      currentIndex = (currentIndex + 1) % words.length;
    }
  }

  function togglePlaceholder() {
    if (searchInput && placeholderLabel) {
      if (searchInput.value) {
        placeholderLabel.classList.add("ng-gen-ai-custom-placeholder-hidden");
      } else {
        placeholderLabel.classList.remove("ng-gen-ai-custom-placeholder-hidden");
      }
    }
  }

  if (searchInput && placeholderLabel) {
    searchInput.addEventListener("focus", () => {
      placeholderLabel.classList.add("ng-gen-ai-custom-placeholder-hidden");
    });

    searchInput.addEventListener("blur", togglePlaceholder);
    searchInput.addEventListener("input", togglePlaceholder);
  }

  setInterval(updateLastWord, 1200);
  updateLastWord(); // Initial call
});


var eventElement = document.querySelector(
  ".nxt-featured-solution-card-container"
);
if (typeof eventElement != "undefined" && eventElement != null) {
  gsap.registerPlugin(ScrollTrigger);

  // Select all cards
  const cards = document.querySelectorAll(".nxt-featured-solution-card");

  // Create a timeline for the fade-in effect
  cards.forEach((card) => {
    const video = card.querySelector(
      ".nxt-featured-solution-card-background-video"
    );

    // Play video on mouse enter
    card.addEventListener("mouseenter", () => {
      video.play();
      video.style.opacity = 1; // Fade in video
    });

    // Pause video on mouse leave
    card.addEventListener("mouseleave", () => {
      video.pause();
      video.currentTime = 0; // Reset video to start
      video.style.opacity = 0; // Fade out video
    });
    gsap.to(".nxt-featured-event-details", {
      backgroundColor: "#2E3643",
      //backgroundImage: "linear-gradient rgba(46, 54, 67, 1), rgba(46, 54, 67, 1)), url(/themes/exl_service/images/darkbg.png)",
      overwrite: "auto",
      immediateRender: false,
      duration: 0.5, // Duration of the animation
      scrollTrigger: {
        trigger: ".nxt-featured-event-details",
        scrub: true,
        start: "top bottom",
        end: "+=100%",
      },
    });
    gsap.fromTo(
      card,
      { opacity: 0, y: 50 }, // Start state
      {
        opacity: 1,
        y: 0,
        duration: 0.5, // Duration of the animation
        scrollTrigger: {
          trigger: card,
          start: "top 80%", // Start when the top of the card hits 80% of the viewport height
          end: "bottom 20%", // End when the bottom of the card hits 20% of the viewport height
          toggleActions: "play none none reverse", // Play on enter, reverse on leave
          markers: false, // Set to true to see markers for debugging
        },
      }
    );
  });
}
var eventElement = document.querySelector(
  ".nxt-section-sub-description-more-content"
);
if (typeof eventElement != "undefined" && eventElement != null) {
  // document.addEventListener('DOMContentLoaded', function() {
  //     document.querySelector('nxt-section-sub-description-toggle-button').addEventListener('click', toggleContent);
  // });
  // function toggleContent() {
  // 	const moreContent = document.querySelectorAll('.nxt-section-sub-description-more-content');
  // 	const button = document.getElementById('nxt-section-sub-description-toggle-button');

  // 	moreContent.forEach(content => {
  // 		if (content.style.display === 'none') {
  // 			content.style.display = 'block';
  // 			button.textContent = 'Read less';
  // 		} else {
  // 			content.style.display = 'none';
  // 			button.textContent = 'Read more...';
  // 		}
  // 	});
  // }
  document.addEventListener("DOMContentLoaded", function () {
    // Select all toggle buttons
    const toggleButtons = document.querySelectorAll(
      ".nxt-section-sub-description-toggle-button"
    );

    // Loop through each toggle button and attach the click event listener
    toggleButtons.forEach((button) => {
      button.addEventListener("click", function () {
        toggleContent(button);
      });
    });
  });

  function toggleContent(button) {
    // Navigate to the closest parent section
    const section = button.closest(".nxt-cus-featured-speaker");

    // Select all corresponding more content within the same section
    const moreContents = section.querySelectorAll(
      ".nxt-section-sub-description-more-content"
    );

    // Iterate over each more content element and toggle its display style
    moreContents.forEach((moreContent) => {
      if (
        moreContent.style.display === "none" ||
        moreContent.style.display === ""
      ) {
        moreContent.style.display = "block";
        button.textContent = "Read less";
      } else {
        moreContent.style.display = "none";
        button.textContent = "Read more...";
      }
    });
  }
}
//nxt-event-landing-banner Code start
var element = document.querySelector(".nxt-event-landing-banner");
if (typeof element != "undefined" && element != null) {
  const nxtHeroHeadingUpcoming = document.querySelector(
    ".nxt-hero-heading-upcoming"
  );
  const arrows = document.querySelectorAll(".arrow");
  const stickyContiner = document.querySelector(
    ".nxt-btn-arrow-link-container"
  );
  const eventTextContiner = document.querySelector(".nxt-hero-event-details");
  const hero = document.querySelector(".hero");
  const heroImg = document.querySelector(".hero .nxt_event_hero_img");
  const heroVideo = document.querySelector(".hero video");

  hero.addEventListener("mouseleave", () => {
    gsap.to(arrows, {
      x: 0,
      y: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  // Animate arrows sliding in from the left
  //  window.addEventListener('load', () => {
  const mainTitle = document.querySelector(".nxt-hero-heading");
  const subTitle = document.querySelector(".nxt-hero-sub-heading");

  // Create SplitText instances
  const splitMainTitle = new SplitType(mainTitle, { type: "words" });
  const splitSubTitle = new SplitType(subTitle, { type: "words" });

  mainTitle.style.opacity = "1";
  subTitle.style.opacity = "1";

  heroImg
    ? (heroImg.style.filter = "blur(0px)")
    : heroVideo
    ? (heroVideo.style.filter = "blur(0px)")
    : (heroVideo.style.filter = "blur(0px)");

  gsap.fromTo(
    nxtHeroHeadingUpcoming,
    {
      y: 100,
      opacity: 0, // Start with opacity 0
    },
    {
      y: 0,
      opacity: 1, // End with opacity 1
      duration: 0.5, // Faster duration for h2
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 0.1, // Delay after arrows animation
      ease: "power2.out", // Smoother easing function
      onComplete: () => {},
    }
  );

  // GSAP animation for h1 (words)
  gsap.fromTo(
    splitMainTitle.words,
    {
      y: 100,
      opacity: 0, // Start with opacity 0
    },
    {
      y: 0,
      opacity: 1, // End with opacity 1
      duration: 0.5, // Faster duration for h2
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 0.3, // Delay after arrows animation
      ease: "power2.out", // Smoother easing function
      onComplete: () => {},
    }
  );

  // GSAP animation for h2 (words) after h1 is done
  gsap.fromTo(
    splitSubTitle.words,
    {
      y: 100,
      opacity: 0, // Start with opacity 0
    },
    {
      y: 0,
      opacity: 1, // End with opacity 1
      duration: 0.5, // Faster duration for h2
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 0.4, // Delay after arrows animation
      ease: "power2.out", // Smoother easing function
    }
  );
  gsap.fromTo(
    eventTextContiner,
    {
      y: 100, // Start position off-screen to the left
      opacity: 0,
    },
    {
      y: 0, // End position
      opacity: 1,
      duration: 0.5,
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 1.1, // Delay after arrows animation
      ease: "power2.out",
    }
  );
  gsap.fromTo(
    stickyContiner,
    {
      y: 100, // Start position off-screen to the left
      opacity: 0,
    },
    {
      y: 0, // End position
      opacity: 1,
      duration: 0.5,
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 1.4, // Delay after arrows animation
      ease: "power2.out",
    }
  );

  // Ensure that the SplitText plugin is available
  document.addEventListener("DOMContentLoaded", function () {
    // You can initialize or perform actions here if necessary
  });
}

var element = document.querySelector(".nxt-landing-banner .hero");
if (typeof element != "undefined" && element != null) {
  // Select the parent and sticky elements
  const parent = document.querySelector(".nxt-landing-banner .hero");
  const sticky = document.querySelector(
    ".nxt-landing-banner .nxt-sticky-continer-fixed"
  );

  // Create an Intersection Observer to observe the parent element
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          // If the hero section is out of the viewport, add the sticky class
          sticky.classList.add("is-sticky");
        } else {
          // If the hero section is visible, remove the sticky class
          sticky.classList.remove("is-sticky");
        }
      });
    },
    {
      threshold: [0.25], // Trigger when any part of the hero section goes out of the viewport
    }
  );

  // Start observing the hero element
  observer.observe(parent);
  // Add scroll event listener

  const arrows = document.querySelectorAll(".arrow");
  const stickyContiner = document.querySelector(
    ".nxt-landing-banner-btn-arrow-parent"
  );
  const hero = document.querySelector(".hero");
  const heroImg = document.querySelector(".hero .nxt_landing_banner_hero_img");
  const heroVideo = document.querySelector(".hero video");
  const dynamicWord = document.getElementById("nxt-dynamic-word");

  hero.addEventListener("mousemove", (e) => {
    const { clientX, clientY } = e;
    const heroRect = hero.getBoundingClientRect();

    arrows.forEach((arrow) => {
      const arrowRect = arrow.getBoundingClientRect();
      const arrowCenterX = arrowRect.left + arrowRect.width / 2;
      const arrowCenterY = arrowRect.top + arrowRect.height / 2;

      const deltaX = arrowCenterX - clientX;
      const deltaY = arrowCenterY - clientY;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      const pushDistance = 50; // Distance to push the arrow away
      const pushFactor = Math.min(pushDistance / distance, 1); // Limit the push factor

      const pushX = (deltaX / distance) * pushFactor * pushDistance;
      const pushY = (deltaY / distance) * pushFactor * pushDistance;

      gsap.to(arrow, {
        x: pushX,
        y: pushY,
        duration: 0.3,
        ease: "power2.out",
      });
    });
  });

  hero.addEventListener("mouseleave", () => {
    gsap.to(arrows, {
      x: 0,
      y: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  // Animate arrows sliding in from the left
  //  window.addEventListener('load', () => {
  const mainTitle = document.querySelector(".nxt-hero-heading");
  const subTitle = document.querySelector(".nxt-hero-sub-heading");

  // Create SplitText instances
  const splitMainTitle = new SplitType(mainTitle, { type: "words" });
  const splitSubTitle = new SplitType(subTitle, { type: "lines" });

  mainTitle.style.opacity = "1";
  subTitle.style.opacity = "1";

  heroImg
    ? (heroImg.style.filter = "blur(0px)")
    : heroVideo
    ? (heroVideo.style.filter = "blur(0px)")
    : (heroVideo.style.filter = "blur(0px)");

  arrows.forEach((arrow, index) => {
    gsap.fromTo(
      arrow,
      {
        x: -100, // Start position off-screen to the left
        opacity: 0,
      },
      {
        x: 0, // End position
        opacity: 1,
        // duration: 0.2,
        duration: 0.1,
        // delay: index * 0.3, // Staggered delay
        delay: 0.1, // Staggered delay
        ease: "power2.out",
      }
    );
  });

  // GSAP animation for h1 (words)
  gsap.fromTo(
    splitMainTitle.words,
    {
      y: 100,
      opacity: 0, // Start with opacity 0
    },
    {
      y: 0,
      opacity: 1, // End with opacity 1
      duration: 0.3, // Faster duration for h2
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 0.1, // Delay after arrows animation
      ease: "power2.out", // Smoother easing function
      onComplete: () => {},
    }
  );

  // GSAP animation for h2 (words) after h1 is done
  gsap.fromTo(
    splitSubTitle.lines,
    {
      y: 100,
      opacity: 0, // Start with opacity 0
    },
    {
      y: 0,
      opacity: 1, // End with opacity 1
      duration: 0.2, // Faster duration for h2
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 1.5, // Delay after arrows animation
      ease: "power2.out", // Smoother easing function
    }
  );

  gsap.fromTo(
    stickyContiner,
    {
      y: 100, // Start position off-screen to the left
      opacity: 0,
    },
    {
      y: 0, // End position
      opacity: 1,
      duration: 0.5,
      stagger: 0.1, // Adjust stagger for words,
      delay: 0 * 0.2 + 1.8, // Delay after arrows animation
      ease: "power2.out",
    }
  );

  gsap.registerPlugin(ScrollTrigger);
  gsap.to(".nxt-featured-speaker-image", {
    scrollTrigger: {
      scrub: 1,
    },
    scale: 1.5,
  });

  // Ensure that the SplitText plugin is available
  document.addEventListener("DOMContentLoaded", function () {
    // You can initialize or perform actions here if necessary
  });
}

var element = document.querySelector(".nxt-custom-paragraph-type-1");
if (typeof element != "undefined" && element != null) {
  gsap.registerPlugin(ScrollTrigger);
  // gsap.fromTo(".nxt-custom-paragraph-type-1-img-gasap",
  //     { scale: 0.5 }, // Initial scale
  //     {
  //       scale: 1,     // Final scale
  //       scrollTrigger: {
  //         scrub: 1,
  //         start: "top bottom", // Adjust these values as needed
  //         end: "bottom top",    // Adjust these values as needed

  //       }
  //     }
  //   );

  const background = document.querySelector(".nxt-custom-paragraph-type-1-bg");

  // Animate the left property
  gsap.to(background, {
    left: "0%", // Move the background from -100% (off-screen left) to 100% (off-screen right)
    ease: "none",
    scrollTrigger: {
      trigger: ".nxt-section-sub-title",
      start: "top bottom",
      end: "bottom top",
      scrub: 2.0, // Smoothly animate the background position
    },
  });
  gsap.to(".nxt-key-hightlight", {
    backgroundColor: "#E6E6E6", // Target color
    scrollTrigger: {
      trigger: ".nxt-custom-paragraph-type-1", // The element that triggers the scroll
      start: "bottom bottom", // Start when the top of the scroll container hits the top of the viewport
      end: "bottom top", // End when the bottom of the scroll container hits the top of the viewport
      scrub: 1, // Smoothly animate the color change
    },
  });

  // Ensure that the SplitText plugin is available
  document.addEventListener("DOMContentLoaded", function () {
    // You can initialize or perform actions here if necessary
  });
}

var element = document.querySelector(".exl-ai-case-study-letter-col");
if (typeof element != "undefined" && element != null) {
  document.addEventListener("DOMContentLoaded", function () {
    function isElementInViewport(el) {
      const rect = el.getBoundingClientRect();
      return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <=
          (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <=
          (window.innerWidth || document.documentElement.clientWidth)
      );
    }

    function checkElementsInViewport() {
      const targetElements = document.querySelectorAll(
        ".exl-ai-case-study-letter"
      );
      targetElements.forEach(function (element) {
        if (isElementInViewport(element)) {
          element.classList.add("exl-ai-case-study-letter-animate");
        } else {
          element.classList.remove("exl-ai-case-study-letter-animate");
        }
      });
    }

    window.addEventListener("scroll", checkElementsInViewport);
    window.addEventListener("resize", checkElementsInViewport);

    // Initial check in case elements are in viewport on page load
    checkElementsInViewport();
  });
}

var element = document.querySelector(".nxt-tabs-jumplinks-parent");
if (typeof element != "undefined" && element != null) {
  // Select the parent and sticky elements
  const landingBanner = document.querySelector('div[class*="nxt-landing-banner"]');
  const eventHeroParent = document.querySelector('.nxt-event-hero-parent-demo');
  const ngBanner = document.querySelector('div[class*="ng-banner"]');
  const ngxtBanner = document.querySelector('div[class*="nxt-ai-hero-content"]');
  const parent = landingBanner ? landingBanner : eventHeroParent ? eventHeroParent: ngBanner ? ngBanner : ngxtBanner ? ngxtBanner : "";
  const sticky = document.querySelector(".nxt-tabs-jumplinks");

  // Create an Intersection Observer to observe the parent element
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          // If the hero section is out of the viewport, add the sticky class
          sticky.classList.add("nxt-tabs-jumplinks-sticky");
        } else {
          // If the hero section is visible, remove the sticky class
          sticky.classList.remove("nxt-tabs-jumplinks-sticky");
        }
      });
    },
    {
      threshold: [0.10], // Trigger when any part of the hero section goes out of the viewport
    }
  );

  // Start observing the hero element
  observer.observe(parent);
  // Add scroll event listener

  document.addEventListener('DOMContentLoaded', function () {
    const jumplinks = document.querySelectorAll('.nxt-tabs-jumplink');
    let isScrolling = false; // Flag to track if scrolling is in progress

    // Function to calculate the dynamic offset
    function calculateOffset() {
       const headerElement = document.querySelector('.ng-site-header, .ng-site-header-old');
       const headerHeight = headerElement ? headerElement.offsetHeight : 0;
        const tabsHeight = document.querySelector('.nxt-tabs-jumplinks') ? document.querySelector('.nxt-tabs-jumplinks').offsetHeight : 0;
        return headerHeight + tabsHeight;
    }

    // Smooth scrolling to section on link click
    jumplinks.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault(); // Prevent default anchor click behavior

            // Get the target class from the href attribute (without the '#')
            const targetClass = this.getAttribute('href').substring(1); // Remove the '#' character
            
            // Get the target element
            const targetElement = document.querySelector('.' + targetClass);
            
            if (targetElement) {
                // Get the top position of the target element relative to the document
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - calculateOffset(); // Subtract dynamic offset
                
                // Scroll to the target section smoothly
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth' // Smooth scroll
                });

                // Remove active class from all links and add to the clicked link
                jumplinks.forEach(link => link.classList.remove('active'));
                this.classList.add('active');

                // Set scrolling flag
                isScrolling = true;

                // Remove the scrolling flag after a short delay
                setTimeout(() => {
                    isScrolling = false;
                }, 1000); // Adjust the timeout duration as needed
            }
        });
    });

    // Remove active class on manual scroll
    window.addEventListener('scroll', function () {
        if (!isScrolling) {
            jumplinks.forEach(link => link.classList.remove('active'));
        }
    });
});
}

var element = document.querySelector(".back-to-top");
if (typeof element != "undefined" && element != null) {
 // Get the button
 const backToTopBtn = document.getElementById("backToTopBtn");

 // Show the button when scrolling down
 window.onscroll = function() {
     if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
         backToTopBtn.style.display = "flex";
     } else {
         backToTopBtn.style.display = "none";
     }
 };

 // Smooth scroll to top when the button is clicked
 backToTopBtn.addEventListener("click", function() {
     window.scrollTo({
         top: 0,
         behavior: "smooth"
     });
 });
}
const waitForShadowRoot = setInterval(() => {
  const widget = document.querySelectorAll('.notranslate')[2];
  
  if (widget && widget.shadowRoot) {
    const container = widget.shadowRoot.querySelector('.container');
    
    if (container) {
      container.style.zIndex = '3';
      clearInterval(waitForShadowRoot); // Stop polling once done
    }
  }
}, 100); // Check every 100 milliseconds

// Code to insert a heading in the Leadership Videos section start
(function ($, Drupal, drupalSettings) {
  Drupal.behaviors.insertHeading = {
    attach: function (context, settings) {
      const $wrapper = $('.nxt-leadership-videos .view-content.row', context);
      if ($wrapper.length && !$('#video-heading').length) {
        // Retrieve dynamic name from drupalSettings with fallback.
        const nameText = drupalSettings.exl_service?.leadership_heading || 'Rohit';
        const heading = `
          <div class="col-12 col-lg-3" id="video-heading">
            <h2 class="nxt-leadership-videos-title" data-aos="fade-up" data-aos-duration="1100" data-aos-once="true">
              Executive insights with<br/> ${nameText}
            </h2>
          </div>
        `;
        $wrapper.prepend(heading);
      }
    }
  };
})(jQuery, Drupal, drupalSettings);
// Code to insert a heading in the Leadership Videos section end

 
document.addEventListener('DOMContentLoaded', () => {
            // Select the container using the class 'nxt-featured-podcast'.
            const listenNowContainer = document.querySelector('.nxt-featured-podcast');
            
            // Only proceed if that container element exists.
            if (listenNowContainer) {
                const listenNowBtn = listenNowContainer.querySelector('.nxt-featured-podcast-listen-now-btn'); // Get the link inside
                const audioPlayer = document.querySelector('.nxt-featured-podcast-listen-now-podcast-player'); // Select the player by its new class

                // Make sure both the button and player are found before adding listeners
                if (listenNowBtn && audioPlayer) {
                    // 1. When the "Listen Now" button is clicked
                    listenNowBtn.addEventListener('click', (e) => {
                        e.preventDefault(); // Prevent the link from navigating

                        // Hide the button and show the player
                        listenNowBtn.classList.add('hidden');
                        audioPlayer.classList.remove('hidden');

                        // Start playing the audio
                        audioPlayer.play();
                    });

                    // 2. When the audio has finished playing
                    audioPlayer.addEventListener('ended', () => {
                        // Hide the player and show the "Listen Now" button again
                        audioPlayer.classList.add('hidden');
                        listenNowBtn.classList.remove('hidden');
                    });
                }
            }
        });
  const listenButtons = document.querySelectorAll('.podcast-listen-btn');
  const audioPlayers = document.querySelectorAll('.audio-player');

  listenButtons.forEach(button => {
    document.addEventListener('click', function(event) {
      const button = event.target.closest('.podcast-listen-btn');
      if (!button) return;
      const cardBody = button.closest('.podcast-body');
      if (!cardBody) return;
      const audioContainer = cardBody.querySelector('.audio-container');
      const audioPlayer = audioContainer?.querySelector('audio');
      if (!audioContainer || !audioPlayer) return;
      button.style.display = 'none';
      audioContainer.style.display = 'block';
      document.querySelectorAll('.audio-player').forEach(player => {
        if (player !== audioPlayer) {
          player.pause();
        }
      });
      audioPlayer.play();
    });
    document.addEventListener('play', function(event) {
      const playingAudio = event.target;
      if (!playingAudio.matches('audio')) return;
      document.querySelectorAll('audio').forEach(audio => {
        if (audio !== playingAudio) {
          audio.pause();
        }
      });
    }, true);
  });

  // Auto-pause others when any audio starts playing
  audioPlayers.forEach(player => {
    player.addEventListener('play', () => {
      audioPlayers.forEach(other => {
        if (other !== player) {
          other.pause();
        }
      });
    });
  });