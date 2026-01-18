// Animated Background - Floating Particles
function createFloatingParticles() {
  const container = document.getElementById('particles-container');
  if (!container) return;

  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const randomX = Math.random() * window.innerWidth;
    const randomSize = Math.random() * 6 + 2;
    const randomDuration = Math.random() * 15 + 20;
    const randomDelay = Math.random() * 5;
    
    particle.style.left = randomX + 'px';
    particle.style.top = window.innerHeight + 'px';
    particle.style.width = randomSize + 'px';
    particle.style.height = randomSize + 'px';
    particle.style.animationDuration = randomDuration + 's';
    particle.style.animationDelay = randomDelay + 's';
    
    container.appendChild(particle);
  }

  // Regenerate particles every 30 seconds
  setInterval(() => {
    container.innerHTML = '';
    createFloatingParticles();
  }, 30000);
}

// Initialize particles on page load
document.addEventListener('DOMContentLoaded', createFloatingParticles);

// Load section HTML files dynamically
async function loadSections() {
  const sections = [
    { id: 'education-container', file: 'sections/education.html' },
    { id: 'projects-container', file: 'sections/projects.html' },
    { id: 'certificates-container', file: 'sections/certificates.html' },
    { id: 'awards-container', file: 'sections/awards.html' },
    { id: 'youtube-container', file: 'sections/youtube.html' },
    { id: 'contact-container', file: 'sections/contact.html' }
  ];

  for (const section of sections) {
    try {
      const response = await fetch(section.file);
      const html = await response.text();
      const container = document.getElementById(section.id);
      if (container) {
        container.innerHTML = html;
      }
    } catch (error) {
      console.error(`Error loading ${section.file}:`, error);
    }
  }

  // Re-initialize icons after sections load
  if (window.lucide) {
    lucide.createIcons();
  }

  // Re-initialize hero animation after sections load
  if (window.SplitType && window.gsap) {
    const split = new SplitType('.hero', { types: 'chars' });
    gsap.from(split.chars, {
      y: 120,
      opacity: 0,
      stagger: 0.04,
      duration: 1.2,
      ease: "power4.out"
    });
  }

  // Re-initialize Three.js trophy after awards section loads
  initTrophy();
}

// Load sections when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadSections);
} else {
  loadSections();
}

// Initialize Lucide icons
if (window.lucide) {
  lucide.createIcons();
}

// Enhanced custom cursor with scroll effects
const cursorEl = document.getElementById("cursor");
if (cursorEl && window.gsap) {
  gsap.set(cursorEl, { xPercent: -50, yPercent: -50 });
  const setX = gsap.quickSetter(cursorEl, "x", "px");
  const setY = gsap.quickSetter(cursorEl, "y", "px");
  const setScale = gsap.quickSetter(cursorEl, "scale");
  
  let isScrolling = false;
  let scrollTimeout;
  
  window.addEventListener("mousemove", (e) => {
    setX(e.clientX);
    setY(e.clientY);
    
    // Reset scale on mouse move
    if (!isScrolling) {
      setScale(1);
    }
  });
  
  // Enhanced scroll effect
  window.addEventListener("scroll", () => {
    isScrolling = true;
    setScale(1.4);
    cursorEl.style.opacity = "0.8";
    
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      isScrolling = false;
      setScale(1);
      cursorEl.style.opacity = "1";
    }, 300);
  }, { passive: true });
}

// Smooth scroll with Lenis (faster feel)
if (window.Lenis) {
  const lenis = new Lenis({
    lerp: 0.25,        // more responsive than default 0.1
    smoothWheel: true
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

// Hero text animation
if (window.SplitType && window.gsap) {
  const split = new SplitType('.hero', { types: 'chars' });
  gsap.from(split.chars, {
    y: 120,
    opacity: 0,
    stagger: 0.04,
    duration: 1.2,
    ease: "power4.out"
  });
}

// Trophy icon - Simple cup symbol
function initTrophy() {
  // Simply display a cup icon - no complex animation needed
  const container = document.getElementById('trophyContainer');
  if (container) {
    container.innerHTML = '<div class="trophy-cup">🏆</div>';
  }
}
