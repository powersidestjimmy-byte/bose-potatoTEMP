/* ═══════════════════════════════════════════════════════════════════════════
   1142 LABS — VISUAL INTERACTIONS & JAVASCRIPT EFFECTS
   Interactive animations and scroll effects
   ═══════════════════════════════════════════════════════════════════════════ */

// ─────────────────────────────────────────────────────────────────────────
// SCROLL REVEAL ANIMATIONS
// ───────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function() {
  // Initialize scroll reveal
  initScrollReveal();
  
  // Initialize particle effects
  initParticleEffects();
  
  // Initialize interactive elements
  initInteractiveElements();
  
  // Initialize glitch effects
  initGlitchEffects();
});

function initScrollReveal() {
  const revealElements = document.querySelectorAll('.scroll-fade-in, .scroll-slide-left, .scroll-slide-right');
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  revealElements.forEach(element => {
    observer.observe(element);
  });
}

// ─────────────────────────────────────────────────────────────────────────
// PARTICLE EFFECTS
// ───────────────────────────────────────────────────────────────────────

function initParticleEffects() {
  const particleContainer = document.createElement('div');
  particleContainer.id = 'particle-container';
  particleContainer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 0;
  `;
  document.body.insertBefore(particleContainer, document.body.firstChild);
  
  // Create floating particles
  for (let i = 0; i < 20; i++) {
    createParticle(particleContainer);
  }
  
  // Create new particles periodically
  setInterval(() => {
    if (particleContainer.children.length < 30) {
      createParticle(particleContainer);
    }
  }, 2000);
}

function createParticle(container) {
  const particle = document.createElement('div');
  const size = Math.random() * 3 + 1;
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;
  const duration = Math.random() * 20 + 10;
  
  particle.style.cssText = `
    position: fixed;
    width: ${size}px;
    height: ${size}px;
    background: ${Math.random() > 0.5 ? '#00ffff' : '#ff00ff'};
    border-radius: 50%;
    left: ${x}px;
    top: ${y}px;
    box-shadow: 0 0 ${size * 2}px ${Math.random() > 0.5 ? '#00ffff' : '#ff00ff'};
    animation: float-up ${duration}s ease-in-out forwards;
    opacity: ${Math.random() * 0.5 + 0.3};
  `;
  
  container.appendChild(particle);
  
  // Remove particle after animation
  setTimeout(() => {
    particle.remove();
  }, duration * 1000);
}

// ─────────────────────────────────────────────────────────────────────────
// INTERACTIVE ELEMENTS
// ───────────────────────────────────────────────────────────────────────

function initInteractiveElements() {
  // Add glow effect on mouse move
  document.addEventListener('mousemove', function(e) {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Only apply effect if mouse is near card
      if (x > -100 && x < rect.width + 100 && y > -100 && y < rect.height + 100) {
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      }
    });
  });
  
  // Add click effects to buttons
  const buttons = document.querySelectorAll('.btn-neon');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      createClickEffect(e, this);
    });
  });
}

function createClickEffect(e, element) {
  const ripple = document.createElement('span');
  const rect = element.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;
  
  ripple.style.cssText = `
    position: absolute;
    width: ${size}px;
    height: ${size}px;
    background: radial-gradient(circle, #00ffff, transparent);
    border-radius: 50%;
    left: ${x}px;
    top: ${y}px;
    pointer-events: none;
    animation: pulse-ripple 0.6s ease-out;
  `;
  
  element.style.position = 'relative';
  element.appendChild(ripple);
  
  setTimeout(() => ripple.remove(), 600);
}

// ─────────────────────────────────────────────────────────────────────────
// GLITCH EFFECTS
// ───────────────────────────────────────────────────────────────────────

function initGlitchEffects() {
  const glitchElements = document.querySelectorAll('.text-glitch');
  
  glitchElements.forEach(element => {
    element.addEventListener('mouseenter', function() {
      this.style.animation = 'glitch 0.3s infinite';
    });
    
    element.addEventListener('mouseleave', function() {
      this.style.animation = 'none';
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────
// PARALLAX SCROLLING
// ───────────────────────────────────────────────────────────────────────

window.addEventListener('scroll', function() {
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  
  parallaxElements.forEach(element => {
    const scrollPosition = window.pageYOffset;
    const speed = element.getAttribute('data-parallax') || 0.5;
    element.style.transform = `translateY(${scrollPosition * speed}px)`;
  });
});

// ─────────────────────────────────────────────────────────────────────────
// DYNAMIC BACKGROUND
// ───────────────────────────────────────────────────────────────────────

function initDynamicBackground() {
  const canvas = document.createElement('canvas');
  canvas.id = 'background-canvas';
  canvas.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
    pointer-events: none;
  `;
  
  document.body.appendChild(canvas);
  
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  let time = 0;
  
  function drawBackground() {
    // Clear canvas with dark background
    ctx.fillStyle = 'rgba(10, 14, 39, 0.95)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw animated grid
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    
    const gridSize = 50;
    for (let x = 0; x < canvas.width; x += gridSize) {
      for (let y = 0; y < canvas.height; y += gridSize) {
        const waveX = Math.sin((x + time) * 0.01) * 5;
        const waveY = Math.cos((y + time) * 0.01) * 5;
        
        ctx.beginPath();
        ctx.rect(x + waveX, y + waveY, gridSize, gridSize);
        ctx.stroke();
      }
    }
    
    time += 0.5;
    requestAnimationFrame(drawBackground);
  }
  
  drawBackground();
  
  // Handle window resize
  window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// Initialize dynamic background on load
// Uncomment to enable (may impact performance)
// initDynamicBackground();

// ─────────────────────────────────────────────────────────────────────────
// KEYBOARD SHORTCUTS
// ───────────────────────────────────────────────────────────────────────

document.addEventListener('keydown', function(e) {
  // Alt + G: Toggle glitch effect
  if (e.altKey && e.key === 'g') {
    document.body.style.animation = 'glitch 0.3s infinite';
    setTimeout(() => {
      document.body.style.animation = 'none';
    }, 1000);
  }
  
  // Alt + P: Create particle burst
  if (e.altKey && e.key === 'p') {
    for (let i = 0; i < 10; i++) {
      createParticle(document.getElementById('particle-container'));
    }
  }
});

// ─────────────────────────────────────────────────────────────────────────
// PERFORMANCE OPTIMIZATION
// ───────────────────────────────────────────────────────────────────────

// Debounce function for scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function for frequent events
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// ─────────────────────────────────────────────────────────────────────────
// ACCESSIBILITY
// ───────────────────────────────────────────────────────────────────────

// Respect prefers-reduced-motion
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.style.setProperty('--animation-duration', '0.01ms');
  document.documentElement.style.setProperty('--animation-iteration-count', '1');
}

// ═════════════════════════════════════════════════════════════════════════════
// END OF VISUAL INTERACTIONS
// ═════════════════════════════════════════════════════════════════════════════
