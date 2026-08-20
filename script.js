/* ═══════════════════════════════════════
   Slide Navigation — ERP Usability PPT
   ═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const navDots = document.getElementById('navDots');
  const counter = document.getElementById('slideCounter');
  const totalSlides = slides.length;
  let currentSlide = 0;

  // Create navigation dots
  function createDots() {
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('div');
      dot.classList.add('nav-dot');
      dot.addEventListener('click', () => goToSlide(i));
      navDots.appendChild(dot);
    }
  }

  // Navigate to a specific slide
  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;

    // Remove active from all slides
    slides.forEach(s => s.classList.remove('active'));

    // Set new active slide
    currentSlide = index;
    slides[currentSlide].classList.add('active');

    // Update dots
    const dots = navDots.querySelectorAll('.nav-dot');
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === currentSlide);
    });

    // Update counter
    const slideNum = String(currentSlide + 1).padStart(2, '0');
    const totalNum = String(totalSlides).padStart(2, '0');
    counter.textContent = `${slideNum} / ${totalNum}`;

    // Update buttons
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Event listeners
  prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      goToSlide(currentSlide - 1);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
      e.preventDefault();
      goToSlide(currentSlide + 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(totalSlides - 1);
    }
  });

  // Touch/Swipe support
  let touchStartX = 0;
  let touchEndX = 0;

  document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 60) {
      if (diff > 0) {
        goToSlide(currentSlide + 1);  // Swipe left = next
      } else {
        goToSlide(currentSlide - 1);  // Swipe right = prev
      }
    }
  }, { passive: true });

  // Initialize
  createDots();
  goToSlide(0);
});
