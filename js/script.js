/* ============================================================
   HARI PRASAD SS — PORTFOLIO JS
   Phase 3: All Interactivity
   ============================================================ */

/* ── 1. LOADER ──────────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = 'auto';
    animateHeroEntrance();
  }, 1200);
});

document.body.style.overflow = 'hidden'; // lock scroll during load


/* ── 2. CUSTOM CURSOR ───────────────────────────────────── */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Smooth follower via RAF
function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Grow cursor on hover over interactive elements
document.querySelectorAll('a, button, .tech-card, .project-card, .filter-btn, .skill-tab').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2)';
    cursorFollower.style.width  = '60px';
    cursorFollower.style.height = '60px';
    cursorFollower.style.borderColor = 'rgba(59,130,246,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorFollower.style.width  = '36px';
    cursorFollower.style.height = '36px';
    cursorFollower.style.borderColor = 'rgba(59,130,246,0.5)';
  });
});

// Hide cursor when mouse leaves window
document.addEventListener('mouseleave', () => {
  cursor.style.opacity = '0';
  cursorFollower.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursor.style.opacity = '1';
  cursorFollower.style.opacity = '1';
});


/* ── 3. NAVBAR — scroll style + active link ─────────────── */
const header  = document.getElementById('header');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Sticky style
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // Active nav link
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 140) {
      current = sec.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });

  // Back to top button
  const topBtn = document.getElementById('topBtn');
  if (window.scrollY > 400) {
    topBtn.classList.add('show');
  } else {
    topBtn.classList.remove('show');
  }

  // Scroll reveal
  handleReveal();

  // Skill bars (animate when skills section is visible)
  animateSkillBars();
});


/* ── 4. HAMBURGER MENU ──────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const nav       = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  nav.classList.toggle('open');
});

// Close menu when a nav link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
  });
});


/* ── 5. TYPING ANIMATION ────────────────────────────────── */
const roles = [
  'Full-Stack Developer',
  'Java Backend Engineer',
  'REST API Builder',
  'AI Enthusiast',
  'Problem Solver',
];

let roleIndex   = 0;
let charIndex   = 0;
let isDeleting  = false;
const typingEl  = document.getElementById('typingText');

function type() {
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typingEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(type, 1800); // pause at full word
      return;
    }
  } else {
    typingEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex  = (roleIndex + 1) % roles.length;
    }
  }

  const speed = isDeleting ? 60 : 100;
  setTimeout(type, speed);
}

// Start typing after loader
setTimeout(type, 1400);


/* ── 6. HERO ENTRANCE ANIMATION ────────────────────────── */
function animateHeroEntrance() {
  const elements = [
    '.hero-greeting',
    '.hero-name',
    '.hero-role',
    '.hero-bio',
    '.hero-tags',
    '.hero-cta',
    '.hero-socials',
    '.hero-avatar',
  ];
  elements.forEach((sel, i) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el.style.opacity   = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.7s ease ${i * 0.1}s, transform 0.7s ease ${i * 0.1}s`;
    setTimeout(() => {
      el.style.opacity   = '1';
      el.style.transform = 'none';
    }, 50);
  });
}


/* ── 7. SCROLL REVEAL ───────────────────────────────────── */
function handleReveal() {
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('show');
    }
  });
}
handleReveal(); // run once on load


/* ── 8. ANIMATED COUNTER (About Stats) ─────────────────── */
let countersStarted = false;

function startCounters() {
  if (countersStarted) return;
  const aboutSection = document.getElementById('about');
  if (!aboutSection) return;
  const rect = aboutSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    countersStarted = true;
    document.querySelectorAll('.stat-num').forEach(el => {
      const target   = parseFloat(el.getAttribute('data-target'));
      const isFloat  = target % 1 !== 0;
      const duration = 1800;
      const start    = performance.now();

      function update(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased    = 1 - Math.pow(1 - progress, 3);
        const current  = eased * target;
        el.textContent = isFloat ? current.toFixed(1) : Math.floor(current);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = isFloat ? target.toFixed(1) : target;
      }
      requestAnimationFrame(update);
    });
  }
}

window.addEventListener('scroll', startCounters);
startCounters();


/* ── 9. SKILL TABS ──────────────────────────────────────── */
const skillTabs = document.querySelectorAll('.skill-tab');
skillTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Update active tab
    skillTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    // Show correct panel
    const target = tab.getAttribute('data-tab');
    document.querySelectorAll('.skill-panel').forEach(panel => {
      panel.classList.remove('active');
    });
    document.getElementById('tab-' + target).classList.add('active');

    // Re-trigger skill bar animations for the new tab
    skillBarsAnimated = false;
    animateSkillBars();
  });
});


/* ── 10. SKILL BAR ANIMATION ────────────────────────────── */
let skillBarsAnimated = false;

function animateSkillBars() {
  const skillsSection = document.getElementById('skills');
  if (!skillsSection) return;
  const rect = skillsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100 && !skillBarsAnimated) {
    skillBarsAnimated = true;
    document.querySelectorAll('.skill-fill').forEach(bar => {
      // Small timeout so CSS transition kicks in after display
      setTimeout(() => bar.classList.add('animated'), 100);
    });
  }
}


/* ── 11. PROJECT FILTER ─────────────────────────────────── */
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    document.querySelectorAll('.project-card').forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeIn 0.4s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});


/* ── 12. RESUME VIEWER TOGGLE ───────────────────────────── */
const viewResumeBtn  = document.getElementById('viewResumeBtn');
const closeResumeBtn = document.getElementById('closeResumeBtn');
const resumeViewer   = document.getElementById('resumeViewer');

if (viewResumeBtn) {
  viewResumeBtn.addEventListener('click', () => {
    const isOpen = resumeViewer.style.display !== 'none';
    if (isOpen) {
      resumeViewer.style.display = 'none';
      viewResumeBtn.innerHTML = '<i class="fas fa-eye"></i> View Resume';
    } else {
      resumeViewer.style.display = 'block';
      viewResumeBtn.innerHTML = '<i class="fas fa-eye-slash"></i> Hide Resume';
      resumeViewer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

if (closeResumeBtn) {
  closeResumeBtn.addEventListener('click', () => {
    resumeViewer.style.display = 'none';
    viewResumeBtn.innerHTML = '<i class="fas fa-eye"></i> View Resume';
  });
}


/* ── 13. CONTACT FORM VALIDATION & SUBMIT ───────────────── */
const contactForm = document.getElementById('contactForm');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setError(inputId, errorId, msg) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input)  input.classList.add('error');
  if (error)  error.textContent = msg;
}

function clearError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input)  input.classList.remove('error');
  if (error)  error.textContent = '';
}

// Live validation on blur
['name', 'email', 'message'].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('blur', () => {
    validateField(id);
  });
  el.addEventListener('input', () => {
    clearError(id, id + 'Error');
  });
});

function validateField(id) {
  const el = document.getElementById(id);
  if (!el) return true;
  const val = el.value.trim();

  if (id === 'name') {
    if (!val) { setError('name', 'nameError', 'Name is required.'); return false; }
    if (val.length < 2) { setError('name', 'nameError', 'Name must be at least 2 characters.'); return false; }
  }
  if (id === 'email') {
    if (!val) { setError('email', 'emailError', 'Email is required.'); return false; }
    if (!validateEmail(val)) { setError('email', 'emailError', 'Please enter a valid email.'); return false; }
  }
  if (id === 'message') {
    if (!val) { setError('message', 'messageError', 'Message is required.'); return false; }
    if (val.length < 10) { setError('message', 'messageError', 'Message must be at least 10 characters.'); return false; }
  }
  clearError(id, id + 'Error');
  return true;
}

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const nameOk    = validateField('name');
    const emailOk   = validateField('email');
    const messageOk = validateField('message');

    if (!nameOk || !emailOk || !messageOk) return;

    // Simulate sending
    const btnText    = document.getElementById('btnText');
    const btnLoading = document.getElementById('btnLoading');
    const submitBtn  = document.getElementById('submitBtn');
    const formSuccess = document.getElementById('formSuccess');

    btnText.style.display    = 'none';
    btnLoading.style.display = 'inline-flex';
    submitBtn.disabled       = true;

    setTimeout(() => {
      btnText.style.display    = 'inline-flex';
      btnLoading.style.display = 'none';
      submitBtn.disabled       = false;
      formSuccess.style.display = 'block';
      contactForm.reset();

      // Build mailto link with form data
      const name    = document.getElementById('name').value || '';
      const email   = document.getElementById('email').value || '';
      const subject = document.getElementById('subject').value || 'Portfolio Contact';
      const message = document.getElementById('message').value || '';

      const mailto = `mailto:hariprasad200329@gmail.com`
        + `?subject=${encodeURIComponent(subject)}`
        + `&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

      window.location.href = mailto;

      setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
    }, 1500);
  });
}


/* ── 14. BACK TO TOP ────────────────────────────────────── */
document.getElementById('topBtn').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ── 15. SMOOTH SCROLL for all anchor links ─────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ── 16. SECTION ENTRANCE — stagger child cards ─────────── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const children = entry.target.querySelectorAll(
        '.about-card, .tech-card, .project-card, .timeline-item, .contact-link'
      );
      children.forEach((child, i) => {
        child.style.opacity   = '0';
        child.style.transform = 'translateY(30px)';
        child.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
        setTimeout(() => {
          child.style.opacity   = '1';
          child.style.transform = 'none';
        }, 50);
      });
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(sec => observer.observe(sec));


/* ── 17. KEYBOARD ACCESSIBILITY ─────────────────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    // Close mobile nav
    hamburger.classList.remove('open');
    nav.classList.remove('open');
    // Close resume viewer
    if (resumeViewer && resumeViewer.style.display !== 'none') {
      resumeViewer.style.display = 'none';
      if (viewResumeBtn) viewResumeBtn.innerHTML = '<i class="fas fa-eye"></i> View Resume';
    }
  }
});


/* ── 18. ACTIVE TAB on page load ────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  handleReveal();
  startCounters();
});