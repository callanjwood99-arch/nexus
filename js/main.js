/* ============================================
   NEXUS // TERMINAL INTERFACE v2.0
   Premium Interaction System
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  
  // ===== BOOT SEQUENCE =====
  const bootScreen = document.getElementById('boot-screen');
  const bootText = document.getElementById('boot-text');
  const bootBarFill = document.getElementById('boot-bar-fill');
  
  if (bootScreen && bootText) {
    const bootLines = [
      { text: 'NEXUS SYSTEMS v2.0.1' },
      { text: 'INITIALIZING CORE MODULES...' },
      { text: 'LOADING NEURAL SUBSTRATE...' },
      { text: 'ESTABLISHING SECURE CONNECTION...' },
      { text: 'SYSTEM READY_', isLast: true }
    ];
    
    // Typewriter effect function - FAST
    function typeWriter(element, text, speed = 8) {
      return new Promise(resolve => {
        let i = 0;
        element.textContent = '';
        
        function type() {
          if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
          } else {
            resolve();
          }
        }
        type();
      });
    }
    
    // Run boot sequence
    async function runBootSequence() {
      for (const line of bootLines) {
        const span = document.createElement('span');
        bootText.appendChild(span);
        
        await typeWriter(span, line.text, 12);
        
        if (!line.isLast) {
          span.classList.add('complete');
          await new Promise(r => setTimeout(r, 80)); // Short pause between lines
        }
      }
      
      // Wait a moment after all text is done, then start progress bar
      await new Promise(r => setTimeout(r, 200));
      
      // Start progress bar after all text is typed
      if (bootBarFill) {
        bootBarFill.style.animation = 'boot-fill 0.5s ease-out forwards';
      }
      
      // Hide boot screen after progress bar completes
      setTimeout(() => {
        bootScreen.classList.add('hidden');
        setTimeout(() => bootScreen.remove(), 500);
      }, 800); // Wait for progress bar animation (500ms) + transition
    }
    
    runBootSequence();
  }
  
  // ===== CURSOR TRAIL =====
  const cursorTrail = document.getElementById('cursor-trail');
  
  if (cursorTrail && window.innerWidth > 768) {
    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    
    function animateTrail() {
      // Smooth follow with easing
      trailX += (mouseX - trailX) * 0.08;
      trailY += (mouseY - trailY) * 0.08;
      
      cursorTrail.style.left = trailX + 'px';
      cursorTrail.style.top = trailY + 'px';
      
      requestAnimationFrame(animateTrail);
    }
    
    animateTrail();
    
    // Intensify on interactive elements
    document.querySelectorAll('a, button, .service-card, .testimonial-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorTrail.style.opacity = '0.15';
        cursorTrail.style.transform = 'translate(-50%, -50%) scale(1.2)';
      });
      el.addEventListener('mouseleave', () => {
        cursorTrail.style.opacity = '0.08';
        cursorTrail.style.transform = 'translate(-50%, -50%) scale(1)';
      });
    });
  }
  
  // ===== NAVBAR =====
  const navbar = document.getElementById('navbar');
  
  function handleScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
  
  // ===== MOBILE MENU =====
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');
  
  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', function() {
      this.classList.toggle('active');
      navMenu.classList.toggle('active');
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
  
  // ===== TERMINAL TYPING ANIMATION =====
  const terminalBody = document.getElementById('terminal-body');
  
  if (terminalBody) {
    const lines = terminalBody.querySelectorAll('.terminal-line');
    let delay = 3500; // Start after boot
    
    lines.forEach((line, index) => {
      setTimeout(() => {
        line.classList.add('visible');
      }, delay);
      
      // Vary delay based on content type
      const isOutput = line.querySelector('.terminal-output');
      delay += isOutput ? 200 : 400;
    });
    
    // Re-run animation when terminal comes into view again
    const terminalObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          let reDelay = 0;
          lines.forEach((line, index) => {
            line.classList.remove('visible');
            setTimeout(() => {
              line.classList.add('visible');
            }, reDelay);
            const isOutput = line.querySelector('.terminal-output');
            reDelay += isOutput ? 150 : 300;
          });
        }
      });
    }, { threshold: 0.5 });
    
    terminalObserver.observe(terminalBody);
  }
  
  // ===== STAT COUNTER ANIMATION =====
  function animateValue(element, end, duration, prefix = '', suffix = '') {
    const start = 0;
    const range = end - start;
    const startTime = performance.now();
    element.dataset.animating = 'true';
    
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function
      const easeOut = 1 - Math.pow(1 - progress, 4);
      let current = start + range * easeOut;
      
      // Handle decimals
      if (end % 1 !== 0) {
        current = current.toFixed(1);
      } else {
        current = Math.floor(current);
      }
      
      element.textContent = prefix + current + suffix;
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = prefix + end + suffix;
        element.dataset.animating = 'false';
      }
    }
    
    requestAnimationFrame(update);
  }
  
  const statValues = document.querySelectorAll('.stat-value, .stat-box-value, .metric-value');
  
  // Store original values and parse them
  statValues.forEach(el => {
    const text = el.textContent.trim();
    el.dataset.originalText = text;
    
    // Parse different formats: "500+", "99.9%", "24/7", "$2.1M", "80%", "3mo", "12x"
    const match = text.match(/^(\$)?([0-9.]+)(.*)$/);
    if (match) {
      el.dataset.prefix = match[1] || '';
      el.dataset.number = match[2];
      el.dataset.suffix = match[3] || '';
    }
  });
  
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const el = entry.target;
      const number = parseFloat(el.dataset.number);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      
      if (entry.isIntersecting && el.dataset.animating !== 'true' && !isNaN(number)) {
        animateValue(el, number, 1500, prefix, suffix);
      }
    });
  }, { threshold: 0.3 });
  
  statValues.forEach(el => statObserver.observe(el));
  
  // ===== SCROLL ANIMATIONS =====
  const animatedElements = document.querySelectorAll('[data-aos]');
  
  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.aosDelay || 0;
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, parseInt(delay));
      }
    });
  }, { 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    animationObserver.observe(el);
  });
  
  // Add animation class styles
  const animStyles = document.createElement('style');
  animStyles.textContent = `
    [data-aos].aos-animate {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(animStyles);
  
  // ===== PROCESS ITEMS =====
  const processItems = document.querySelectorAll('.process-item');
  
  const processObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        processItems.forEach(item => item.classList.remove('active'));
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.6 });
  
  processItems.forEach(item => processObserver.observe(item));
  
  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = navbar ? navbar.offsetHeight : 0;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 40;
        
        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // ===== ACTIVE NAV LINK =====
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
  
  // ===== BUDGET SLIDER =====
  const budgetSlider = document.getElementById('budget-slider');
  const budgetValue = document.getElementById('budget-value');
  
  if (budgetSlider && budgetValue) {
    function updateBudgetDisplay(value) {
      const num = parseInt(value);
      let display;
      
      if (num >= 10000) {
        display = '$10K+';
      } else if (num >= 1000) {
        display = '$' + (num / 1000).toFixed(num % 1000 === 0 ? 0 : 1) + 'K';
      } else {
        display = '$' + num.toLocaleString();
      }
      
      budgetValue.textContent = display;
      
      // Update slider track fill
      const percent = ((num - 100) / (10000 - 100)) * 100;
      budgetSlider.style.background = `linear-gradient(90deg, var(--neon) ${percent}%, var(--border) ${percent}%)`;
    }
    
    budgetSlider.addEventListener('input', (e) => {
      updateBudgetDisplay(e.target.value);
      
      // Add pulse animation on change
      budgetValue.style.transform = 'scale(1.1)';
      setTimeout(() => {
        budgetValue.style.transform = 'scale(1)';
      }, 100);
    });
    
    // Initial display
    updateBudgetDisplay(budgetSlider.value);
  }

  // ===== FORM HANDLING =====
  const contactForm = document.getElementById('contact-form');
  const DISCORD_WEBHOOK = 'https://discord.com/api/webhooks/1446492697878593566/cqHH7WJ8kJhnHtrMiu1e12N8fK1ysp28BDeu-9Me0DhiK7CHvauaM4c4cJzwjt5REmkW';
  
  if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);
      
      // Validation
      if (!data.name || data.name.trim().length < 2) {
        showNotification('[ERROR] Name required', 'error');
        return;
      }
      
      if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        showNotification('[ERROR] Valid email required', 'error');
        return;
      }
      
      if (!data.message || data.message.trim().length < 10) {
        showNotification('[ERROR] Message too short', 'error');
        return;
      }
      
      // Show sending state
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>_transmitting...</span>';
      submitBtn.disabled = true;
      
      // Build Discord embed
      const embed = {
        content: '<@1133124292549279844> New lead incoming!',
        embeds: [{
          title: '🚀 New Contact Form Submission',
          color: 0x00ff9d,
          fields: [
            { name: '👤 Name', value: data.name, inline: true },
            { name: '📧 Email', value: data.email, inline: true },
            { name: '🏢 Company', value: data.company || 'Not provided', inline: true },
            { name: '⚙️ System Type', value: data.service || 'Not specified', inline: true },
            { name: '💰 Budget', value: budgetValue ? budgetValue.textContent : (data.budget || 'Not specified'), inline: true },
            { name: '📝 Message', value: data.message }
          ],
          timestamp: new Date().toISOString(),
          footer: { text: 'NEXUS Contact Form' }
        }]
      };
      
      try {
        const response = await fetch(DISCORD_WEBHOOK, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(embed)
        });
        
        if (response.ok) {
          showNotification('[SUCCESS] Transmission received. Awaiting response...', 'success');
          this.reset();
        } else {
          throw new Error('Webhook failed');
        }
      } catch (error) {
        console.error('Discord webhook error:', error);
        showNotification('[ERROR] Transmission failed. Try again.', 'error');
      } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    });
  }
  
  function showNotification(message, type) {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <span>${message}</span>
      <button onclick="this.parentElement.remove()">×</button>
    `;
    document.body.appendChild(notification);
    
    requestAnimationFrame(() => notification.classList.add('show'));
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 5000);
  }
  
  // Notification styles
  const notifStyles = document.createElement('style');
  notifStyles.textContent = `
    .notification {
      position: fixed;
      bottom: 32px;
      right: 32px;
      padding: 20px 28px;
      background: var(--panel);
      border: 1px solid var(--border);
      font-family: var(--mono);
      font-size: 12px;
      letter-spacing: 0.05em;
      color: var(--text);
      display: flex;
      align-items: center;
      gap: 20px;
      transform: translateX(120%);
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      z-index: 10001;
    }
    .notification.show { transform: translateX(0); }
    .notification-success { border-color: var(--neon); box-shadow: 0 0 30px rgba(0, 255, 157, 0.2); }
    .notification-error { border-color: var(--magenta); box-shadow: 0 0 30px rgba(255, 0, 110, 0.2); }
    .notification button {
      background: none;
      border: none;
      color: var(--text-dim);
      font-size: 18px;
      cursor: pointer;
    }
    .notification button:hover { color: var(--white); }
  `;
  document.head.appendChild(notifStyles);
  
  // ===== TEXT SCRAMBLE/DECODE ANIMATION =====
  class TextScramble {
    constructor(el) {
      this.el = el;
      this.chars = '!<>-_\\/[]{}—=+*^?#_01';
      this.update = this.update.bind(this);
    }
    
    setText(newText) {
      const oldText = this.el.innerText;
      const length = Math.max(oldText.length, newText.length);
      const promise = new Promise(resolve => this.resolve = resolve);
      this.queue = [];
      
      // More consistent timing for smoother animation
      const baseDelay = 5;
      const scrambleDuration = 15;
      
      for (let i = 0; i < length; i++) {
        const from = oldText[i] || '';
        const to = newText[i] || '';
        // Stagger start times more smoothly
        const start = baseDelay + (i * 2);
        const end = start + scrambleDuration;
        this.queue.push({ from, to, start, end });
      }
      
      cancelAnimationFrame(this.frameRequest);
      this.frame = 0;
      this.update();
      return promise;
    }
    
    update() {
      let output = '';
      let complete = 0;
      
      for (let i = 0; i < this.queue.length; i++) {
        let { from, to, start, end, char } = this.queue[i];
        
        if (this.frame >= end) {
          complete++;
          output += to;
        } else if (this.frame >= start) {
          // Lower threshold for smoother character transitions
          if (!char || Math.random() < 0.15) {
            char = this.randomChar();
            this.queue[i].char = char;
          }
          output += `<span class="scramble-char">${char}</span>`;
        } else {
          output += from;
        }
      }
      
      this.el.innerHTML = output;
      
      if (complete === this.queue.length) {
        this.resolve();
      } else {
        this.frameRequest = requestAnimationFrame(this.update);
        this.frame++;
      }
    }
    
    randomChar() {
      return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
  }
  
  // Animate hero title lines on load
  const heroLines = document.querySelectorAll('.hero-title .line');
  
  if (heroLines.length > 0) {
    // Add scramble char styles
    const scrambleStyles = document.createElement('style');
    scrambleStyles.textContent = `
      .scramble-char {
        color: var(--neon);
        text-shadow: 0 0 10px var(--neon-glow);
      }
    `;
    document.head.appendChild(scrambleStyles);
    
    // Scramble animation sequence
    setTimeout(() => {
      heroLines.forEach((line, index) => {
        const textEl = line.querySelector('[data-text]') || line;
        const finalText = textEl.dataset.text || textEl.innerText;
        const scrambler = new TextScramble(textEl);
        
        // Stagger each line with smoother timing
        setTimeout(() => {
          textEl.innerText = '';
          scrambler.setText(finalText);
        }, index * 250); // Reduced from 300ms for smoother flow
      });
    }, 3000); // After boot sequence
  }
  
  // ===== GLITCH EFFECT =====
  function triggerGlitch() {
    const elements = document.querySelectorAll('.hero-title .accent, .section-title, .cta-title .accent');
    const target = elements[Math.floor(Math.random() * elements.length)];
    
    if (target) {
      target.style.animation = 'glitch 0.3s linear';
      setTimeout(() => {
        target.style.animation = '';
      }, 300);
    }
    
    // Random interval 8-20 seconds
    setTimeout(triggerGlitch, 8000 + Math.random() * 12000);
  }
  
  // Add glitch keyframes
  const glitchStyles = document.createElement('style');
  glitchStyles.textContent = `
    @keyframes glitch {
      0%, 100% { transform: translate(0); filter: none; }
      10% { transform: translate(-3px, 1px); filter: hue-rotate(90deg); }
      20% { transform: translate(3px, -2px); clip-path: inset(20% 0 30% 0); }
      30% { transform: translate(-2px, 2px); filter: hue-rotate(-90deg); }
      40% { transform: translate(2px, -1px); clip-path: inset(50% 0 20% 0); }
      50% { transform: translate(-3px, -2px); filter: hue-rotate(180deg); }
      60% { transform: translate(3px, 1px); clip-path: inset(10% 0 60% 0); }
      70% { transform: translate(-1px, -2px); filter: hue-rotate(-180deg); }
      80% { transform: translate(2px, 2px); clip-path: inset(40% 0 10% 0); }
      90% { transform: translate(-2px, -1px); filter: none; clip-path: none; }
    }
  `;
  document.head.appendChild(glitchStyles);
  
  // Start glitch after boot
  setTimeout(triggerGlitch, 6000);
  
  // ===== KEYBOARD SHORTCUTS =====
  document.addEventListener('keydown', (e) => {
    // Escape closes mobile menu
    if (e.key === 'Escape' && navMenu?.classList.contains('active')) {
      mobileMenuBtn.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
  
  // ===== PARALLAX ON SCROLL =====
  const heroGradient = document.querySelector('.hero-gradient');
  
  if (heroGradient && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const scroll = window.scrollY;
      heroGradient.style.transform = `translate(${scroll * 0.02}px, ${scroll * 0.05}px)`;
    }, { passive: true });
  }
  
  // ===== SERVICE CARD TITLE TYPEWRITER ON HOVER =====
  const serviceCards = document.querySelectorAll('.service-card');
  
  serviceCards.forEach(card => {
    const title = card.querySelector('.service-title[data-title]');
    if (!title) return;
    
    const originalText = title.dataset.title;
    let typeTimeout = null;
    let isTyping = false;
    
    card.addEventListener('mouseenter', () => {
      if (isTyping) return;
      
      isTyping = true;
      title.textContent = '';
      let i = 0;
      
      function type() {
        if (i < originalText.length) {
          title.textContent += originalText.charAt(i);
          i++;
          typeTimeout = setTimeout(type, 20); // Fast typing - 20ms per character
        } else {
          isTyping = false;
        }
      }
      
      type();
    });
    
    card.addEventListener('mouseleave', () => {
      if (typeTimeout) {
        clearTimeout(typeTimeout);
      }
      title.textContent = originalText;
      isTyping = false;
    });
  });
  
  // Console signature
  console.log('%c[NEXUS] System initialized successfully', 'color: #00ff9d; font-family: monospace; font-size: 12px;');
  console.log('%c[NEXUS] All modules loaded', 'color: #00ff9d; font-family: monospace; font-size: 12px;');
});
