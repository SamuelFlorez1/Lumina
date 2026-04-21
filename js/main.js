document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // Menú móvil
  // ============================================
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  // ============================================
  // Reveal on scroll
  // ============================================
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));

  // ============================================
  // Carrusel de testimonios
  // ============================================
  const track = document.getElementById('testimonialsTrack');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  const dotsContainer = document.getElementById('testimonialDots');

  if (track && prevBtn && nextBtn) {
    const slides = track.querySelectorAll('.testimonial');
    const totalSlides = slides.length;
    let currentIndex = 0;
    let autoplayTimer = null;

    function getVisibleCount() {
      if (window.innerWidth <= 560) return 1;
      if (window.innerWidth <= 960) return 2;
      return 3;
    }

    function getMaxIndex() {
      return Math.max(0, totalSlides - getVisibleCount());
    }

    function updateCarousel() {
      const slideWidth = slides[0].getBoundingClientRect().width;
      const gap = 24;
      const offset = currentIndex * (slideWidth + gap);
      track.style.transform = `translateX(-${offset}px)`;
      updateDots();
    }

    function goTo(index) {
      const max = getMaxIndex();
      currentIndex = Math.max(0, Math.min(index, max));
      updateCarousel();
    }

    function next() {
      const max = getMaxIndex();
      currentIndex = currentIndex >= max ? 0 : currentIndex + 1;
      updateCarousel();
    }

    function prev() {
      const max = getMaxIndex();
      currentIndex = currentIndex <= 0 ? max : currentIndex - 1;
      updateCarousel();
    }

    function createDots() {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = '';
      const count = getMaxIndex() + 1;
      for (let i = 0; i < count; i++) {
        const dot = document.createElement('button');
        dot.className = 'testimonials-dot' + (i === currentIndex ? ' active' : '');
        dot.setAttribute('aria-label', `Ir a reseña ${i + 1}`);
        dot.addEventListener('click', () => {
          stopAutoplay();
          goTo(i);
          startAutoplay();
        });
        dotsContainer.appendChild(dot);
      }
    }

    function updateDots() {
      if (!dotsContainer) return;
      dotsContainer.querySelectorAll('.testimonials-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    function startAutoplay() {
      stopAutoplay();
      autoplayTimer = setInterval(next, 5500);
    }
    function stopAutoplay() {
      if (autoplayTimer) { clearInterval(autoplayTimer); autoplayTimer = null; }
    }

    prevBtn.addEventListener('click', () => { stopAutoplay(); prev(); startAutoplay(); });
    nextBtn.addEventListener('click', () => { stopAutoplay(); next(); startAutoplay(); });

    // Swipe en móvil
    let touchStartX = 0;
    let touchEndX = 0;
    track.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; stopAutoplay(); }, { passive: true });
    track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) next(); else prev();
      }
      startAutoplay();
    }, { passive: true });

    // Pausar autoplay cuando el mouse está encima
    track.addEventListener('mouseenter', stopAutoplay);
    track.addEventListener('mouseleave', startAutoplay);

    // Resize handler
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        currentIndex = Math.min(currentIndex, getMaxIndex());
        createDots();
        updateCarousel();
      }, 150);
    });

    // Init
    createDots();
    updateCarousel();
    startAutoplay();
  }
});
