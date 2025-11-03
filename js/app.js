// Why: handle overlay open/close and submenu toggles for accessibility
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('overlay');
  const closeBtn = document.getElementById('closeOverlay');

  // Open overlay
  hamburger.addEventListener('click', () => {
    const open = hamburger.getAttribute('aria-expanded') === 'true';
    if (!open) {
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      hamburger.setAttribute('aria-expanded', 'true');
      // focus first menu item for keyboard users
      const first = overlay.querySelector('.overlay-list a, .overlay-list button');
      first && first.focus();
      document.body.style.overflow = 'hidden'; // prevent background scroll
    }
  });

  // Close overlay
  function closeOverlay() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.focus();
    document.body.style.overflow = '';
  }
  closeBtn.addEventListener('click', closeOverlay);

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      closeOverlay();
    }
  });

  // Clicking a nav item closes the overlay (and scrolls to anchor)
  overlay.querySelectorAll('.overlay-list a').forEach(a => {
    a.addEventListener('click', () => {
      closeOverlay();
    });
  });

  // Toggle services submenu inside overlay
  const overlaySubToggle = document.querySelector('.overlay-sub-toggle');
  if (overlaySubToggle) {
    overlaySubToggle.addEventListener('click', () => {
      const expanded = overlaySubToggle.getAttribute('aria-expanded') === 'true';
      overlaySubToggle.setAttribute('aria-expanded', String(!expanded));
    });
  }
});


// === Hero Banner Auto Slider ===
document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.hero-slider .slide');
  let current = 0;

  function showNextSlide() {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }

  // Auto change every 5 seconds
  setInterval(showNextSlide, 5000);
});




// Home page video Section

/* ========================
  JS: append to end of js/app.js
  ======================== */

/* Video modal behaviour */
(function () {
  // Selectors
  const playBtns = document.querySelectorAll('.play-btn[data-video]');
  const modal = document.getElementById('videoModal');
  const backdrop = document.getElementById('videoBackdrop');
  const closeBtn = document.getElementById('videoClose');
  const frameContainer = document.getElementById('videoFrame');

  if (!modal) return;

  function openVideo(url) {
    // ensure URL includes autoplay param
    const sep = url.includes('?') ? '&' : '?';
    const autoplayUrl = url + sep + 'autoplay=1&rel=0';
    // create iframe
    const iframe = document.createElement('iframe');
    iframe.setAttribute('src', autoplayUrl);
    iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
    iframe.setAttribute('allowfullscreen', '');
    frameContainer.appendChild(iframe);

    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    // focus close button for accessibility
    closeBtn && closeBtn.focus();
  }

  function closeVideo() {
    modal.setAttribute('aria-hidden', 'true');
    // remove iframe to stop playback
    frameContainer.innerHTML = '';
    document.body.style.overflow = '';
  }

  // Attach click handlers to all play buttons
  playBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const url = btn.dataset.video;
      if (!url) return;
      openVideo(url);
    });
  });

  // Close handlers
  closeBtn && closeBtn.addEventListener('click', closeVideo);
  backdrop && backdrop.addEventListener('click', closeVideo);

  // Close on Escape
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
      closeVideo();
    }
  });

  // Prevent clicks inside modal-inner from closing
  const inner = modal.querySelector('.video-modal-inner');
  if (inner) {
    inner.addEventListener('click', (e) => e.stopPropagation());
  }
})();


// gallery Section

document.addEventListener("DOMContentLoaded", function () {
  const faders = document.querySelectorAll('.fade-up');
  const options = {
    threshold: 0.3
  };

  const appearOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, options);

  faders.forEach(fader => {
    appearOnScroll.observe(fader);
  });
});


// gallery image carosal


document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector('.carousel-track');
  track.addEventListener('mouseenter', () => {
    track.style.animationPlayState = 'paused';
  });
  track.addEventListener('mouseleave', () => {
    track.style.animationPlayState = 'running';
  });
});


// testimonial Section

const slides = document.querySelectorAll('.testimonial-slide');
const prev = document.querySelector('.carousel-arrow.prev');
const next = document.querySelector('.carousel-arrow.next');
let index = 0;

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[i].classList.add('active');
}

prev.addEventListener('click', () => {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
});

next.addEventListener('click', () => {
  index = (index + 1) % slides.length;
  showSlide(index);
});

// auto-scroll every 7 seconds
setInterval(() => {
  index = (index + 1) % slides.length;
  showSlide(index);
}, 7000);
