/**
 * Tunas Toyota Kiara Condong - Full-Width Hero Banner Slider (Toyota Astra Style)
 * Edge-to-Edge Canvas, 100% Unclipped Posters, Progress Line, Chevrons, Dynamic PDF & WhatsApp CTAs.
 */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const viewport = document.getElementById("heroSliderViewport");
    const track = document.getElementById("heroTrack");
    const prevBtn = document.getElementById("heroPrevBtn");
    const nextBtn = document.getElementById("heroNextBtn");
    const progressBar = document.getElementById("heroProgressBar");

    if (!track || !viewport) return;

    // Load custom posters from localStorage if customized in Admin
    try {
      const saved = localStorage.getItem("tunas_hero_posters");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          track.innerHTML = parsed.map((p, idx) => `
            <div class="hero-slide" data-index="${idx}" data-name="${p.name}" data-category="${p.category || ''}" data-pdf="${p.pdf || ''}" data-wa="Halo%20Pak%20Dery%2C%20saya%20melihat%20promo%20%26%20brosur%20resmi%20${encodeURIComponent(p.name)}%20di%20website%20dan%20ingin%20konsultasi%20harga%20OTR%20serta%20diskon%20terbarunya.">
              <img src="${p.img}" class="hero-slide-img" alt="Promo & Brosur Resmi ${p.name}" onerror="this.src='brosur/posters/zenix-hv.jpg'" />
            </div>
          `).join('');
        }
      }
    } catch (e) {}

    const slides = Array.from(track.querySelectorAll(".hero-slide"));
    if (slides.length === 0) return;

    let currentIndex = 0;
    let isPlaying = true;
    let isPaused = false;
    let progressStartTime = performance.now();
    let progressAnimFrame = null;
    const SLIDE_DURATION = 4500; // 4.5 seconds per slide

    function updateSlide() {
      if (currentIndex >= slides.length) currentIndex = 0;
      if (currentIndex < 0) currentIndex = slides.length - 1;

      // Shift track
      track.style.transform = "translateX(-" + (currentIndex * 100) + "%)";

      // Sync viewport height smoothly to the exact active slide height (zero gap, 100% edge-to-edge)
      const activeSlide = slides[currentIndex];
      if (activeSlide) {
        const activeImg = activeSlide.querySelector(".hero-slide-img");
        if (activeImg) {
          if (activeImg.complete && activeImg.clientHeight > 0) {
            viewport.style.height = activeImg.clientHeight + "px";
          } else {
            activeImg.addEventListener("load", () => {
              if (slides[currentIndex] === activeSlide) {
                viewport.style.height = activeImg.clientHeight + "px";
              }
            }, { once: true });
          }
        }
      }
    }

    function goToSlide(index) {
      currentIndex = (index + slides.length) % slides.length;
      updateSlide();
      resetProgress();
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    function resetProgress() {
      progressStartTime = performance.now();
      if (progressBar) progressBar.style.width = "0%";
    }

    function autoSlideLoop(now) {
      if (isPlaying && !isPaused) {
        const elapsed = now - progressStartTime;
        const pct = Math.min(100, (elapsed / SLIDE_DURATION) * 100);
        if (progressBar) progressBar.style.width = pct + "%";

        if (elapsed >= SLIDE_DURATION) {
          nextSlide();
        }
      }
      progressAnimFrame = requestAnimationFrame(autoSlideLoop);
    }

    resetProgress();
    progressAnimFrame = requestAnimationFrame(autoSlideLoop);

    // Pause on Hover & Touch
    viewport.addEventListener("mouseenter", () => { isPaused = true; });
    viewport.addEventListener("mouseleave", () => {
      isPaused = false;
      resetProgress();
    });

    // Touch Swipe Support
    let touchStartX = 0;
    viewport.addEventListener("touchstart", (e) => {
      isPaused = true;
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    viewport.addEventListener("touchend", (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) nextSlide();
        else prevSlide();
      }
      setTimeout(() => {
        isPaused = false;
        resetProgress();
      }, 800);
    });

    // Nav chevrons
    if (nextBtn) nextBtn.addEventListener("click", nextSlide);
    if (prevBtn) prevBtn.addEventListener("click", prevSlide);

    // Dynamic resize sync
    window.addEventListener("resize", () => {
      const activeSlide = slides[currentIndex];
      if (activeSlide) {
        const activeImg = activeSlide.querySelector(".hero-slide-img");
        if (activeImg && activeImg.clientHeight > 0) {
          viewport.style.height = activeImg.clientHeight + "px";
        }
      }
    });

    // Initial positioning
    updateSlide();
  });
})();
