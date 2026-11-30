function openEXLTab(evt, exltabName) {
  var i, tabcontent, tablinks;
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }
  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }
  document.getElementById(exltabName).style.display = "block";
  evt.currentTarget.className += " active";
}

function reveal() {
  var reveals = document.querySelectorAll(".exl-reveal");

  for (var i = 0; i < reveals.length; i++) {
    var windowHeight = window.innerHeight;
    var elementTop = reveals[i].getBoundingClientRect().top;
    var elementVisible = 250;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    } else {
      reveals[i].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", reveal);

function initImpactSectionAnimation() {
  const section = document.getElementById('impact-section');
  const video = document.getElementById('bgVideo');

  function animateCount(el, targetStr, duration = 1000) {
    const numeric = parseFloat(targetStr.replace(/[^\d.]/g, '')) || 0;
    const suffix = targetStr.replace(/[\d.,]/g, ''); 
    let start = 0;
    const increment = numeric / (duration / 16);

    const update = () => {
      start += increment;
      if (start < numeric) {
        el.textContent = Math.floor(start) + suffix;
        requestAnimationFrame(update);
      } else {
        el.textContent = numeric + suffix;
      }
    };

    update();
  }

  if (!section) return; 

  const elements = [
    document.getElementById('title'),
    document.getElementById('heading'),
    document.getElementById('description'),
    ...Array.from(section.querySelectorAll('[id^="card"]'))
  ].filter(Boolean);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (video) {
          video.currentTime = 0; 
          video.play().catch(() => {});
        }

        elements.forEach((el, index) => {
          el.classList.remove('visible'); 
          setTimeout(() => {
            el.classList.add('visible');
            const number = el.querySelector('.impact-number');
            if (number) {
              const targetStr = number.getAttribute('data-target');
              if (targetStr) {
                animateCount(number, targetStr);
              }
            }
          }, 300 * index);
        });
      } else {
        if (video) {
          video.pause();
          video.currentTime = 0;
        }
        elements.forEach(el => el.classList.remove('visible'));
      }
    });
  }, { threshold: 0.4 });

  observer.observe(section);
}

document.addEventListener('DOMContentLoaded', initImpactSectionAnimation);
