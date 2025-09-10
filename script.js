// Initialize AOS (Animate On Scroll)
AOS.init({
  duration: 800,
  once: true,
  easing: 'ease-out-cubic'
});

// Wait for page to fully load
window.addEventListener('load', () => {
  // Hide loader
  document.querySelector('.loader').classList.add('hidden');
  
  // Initialize particles
  particlesJS('particles-js', {
    particles: {
      number: { value: 80, density: { enable: true, value_area: 800 } },
      color: { value: "#7c3aed" },
      shape: { type: "circle" },
      opacity: { value: 0.5, random: true },
      size: { value: 3, random: true },
      line_linked: {
        enable: true,
        distance: 150,
        color: "#7c3aed",
        opacity: 0.4,
        width: 1
      },
      move: {
        enable: true,
        speed: 2,
        direction: "none",
        random: true,
        straight: false,
        out_mode: "out",
        bounce: false
      }
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: { enable: true, mode: "grab" },
        onclick: { enable: true, mode: "push" },
        resize: true
      },
      modes: {
        grab: { distance: 140, line_linked: { opacity: 1 } },
        push: { particles_nb: 4 }
      }
    },
    retina_detect: true
  });

  // Initialize custom cursor
  const cursor = document.querySelector('.cursor');
  const cursorFollower = document.querySelector('.cursor-follower');
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
      cursorFollower.style.left = e.clientX + 'px';
      cursorFollower.style.top = e.clientY + 'px';
    }, 100);
  });
  
  // Add active class on click
  document.addEventListener('mousedown', () => {
    cursor.classList.add('active');
    cursorFollower.classList.add('active');
  });
  
  document.addEventListener('mouseup', () => {
    cursor.classList.remove('active');
    cursorFollower.classList.remove('active');
  });
  
  // Hide cursor when not on screen
  document.addEventListener('mouseleave', () => {
    cursor.classList.add('hidden');
    cursorFollower.classList.add('hidden');
  });
  
  document.addEventListener('mouseenter', () => {
    cursor.classList.remove('hidden');
    cursorFollower.classList.remove('hidden');
  });
  
  // Add hover effects to interactive elements
  const interactiveElements = document.querySelectorAll('a, button, .project-card, .card-3d');
  
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('active');
      cursorFollower.classList.add('active');
    });
    
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('active');
      cursorFollower.classList.remove('active');
    });
  });

  // Nav scroll effect
  const nav = document.querySelector('.nav-wrap');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // Parallax effect for hero background
  const layers = document.querySelectorAll('.bg-layer');
  
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    layers.forEach((el, i) => {
      const speed = (i + 1) * 0.08;
      el.style.transform = `translateY(${scrolled * speed * -1}px)`;
    });
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      } else {
        if (window.innerWidth > 680) return;
        entry.target.classList.remove('active');
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(r => revealObserver.observe(r));

  // Tilt effect for cards
  function bindTilt(node, opts = {}) {
    const el = node;
    const rect = () => el.getBoundingClientRect();

    function onMove(e) {
      const r = rect();
      const x = ((e.clientX - r.left) / r.width) - 0.5;
      const y = ((e.clientY - r.top) / r.height) - 0.5;
      const rotateX = (opts.maxRotateX || 10) * (-y);
      const rotateY = (opts.maxRotateY || 14) * (x);
      const translateZ = (opts.translateZ || 12);
      el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${translateZ}px)`;
      
      if (opts.sheen) {
        el.style.setProperty('--sheen-x', `${x * 100}%`);
        el.style.setProperty('--sheen-y', `${y * 100}%`);
      }
    }
    
    function onLeave() {
      el.style.transform = 'none';
      el.style.removeProperty('--sheen-x');
      el.style.removeProperty('--sheen-y');
    }
    
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('pointerdown', onLeave);
  }

  // Apply tilt to all elements with data-tilt
  document.querySelectorAll('[data-tilt]').forEach(node => {
    bindTilt(node, { maxRotateX: 8, maxRotateY: 12, translateZ: 8, sheen: true });
  });

  // Contact form handling
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const msg = form.querySelector('.msg');
      const originalText = btn.innerHTML;
      
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      msg.textContent = '';
      msg.classList.remove('visible');
      
      // Simulate form submission
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = originalText;
        msg.textContent = 'Message sent successfully! We\'ll get back to you soon.';
        msg.style.color = '#9ef0c3';
        msg.classList.add('visible');
        form.reset();
        
        setTimeout(() => {
          msg.classList.remove('visible');
        }, 5000);
      }, 2000);
    });
  }

  // Add smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});