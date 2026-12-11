// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Year & Scroll Progress
document.getElementById('year').textContent = new Date().getFullYear();

const scrollProgress = document.getElementById('scrollProgress');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;

  let current = '';
  sections.forEach(sec => {
    if (scrollTop >= sec.offsetTop - 160) {
      current = sec.getAttribute('id');
    }
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
});

// Scroll Reveal Observer
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Typing Role Animation
const roles = [
  'BSIS Student',
  'Java Developer',
  'Web Builder',
  'Tech Troubleshooter'
];
const typedRoleEl = document.getElementById('typed-role');
let roleIndex = 0;
let charIndex = roles[0].length;
let isDeleting = true;

function typeEffect() {
  const current = roles[roleIndex];
  charIndex += isDeleting ? -1 : 1;
  typedRoleEl.textContent = current.substring(0, charIndex);

  let speed = isDeleting ? 45 : 80;
  if (!isDeleting && charIndex === current.length) {
    speed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 300;
  }
  setTimeout(typeEffect, speed);
}
setTimeout(typeEffect, 2000);

// Mouse Spotlight & 3D Tilt Cards
document.querySelectorAll('.spotlight-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);

    if (card.classList.contains('tilt-card') && window.innerWidth > 960) {
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -5;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 5;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
    }
  });

  card.addEventListener('mouseleave', () => {
    if (card.classList.contains('tilt-card')) {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
  });
});

// Magnetic Buttons
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    if (window.innerWidth <= 960) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.25}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0, 0)';
  });
});

// Interactive Modal for Projects & PDF Certificates
const modal = document.getElementById('infoModal');
const modalBox = document.querySelector('.modal-box');
const closeModalBtn = document.getElementById('closeModal');

const modalItems = {
  '01': {
    eyebrow: 'PROJECT 01 · JAVA CLI',
    title: 'Java Console Program',
    desc: 'Built using Object-Oriented Programming (OOP) principles in Java—handling structured classes, user input validation, and clean CLI workflows.',
    extra: '',
    tags: ['Java', 'OOP', 'CLI Design']
  },
  '02': {
    eyebrow: 'PROJECT 02 · WEB DEVELOPMENT',
    title: 'Web Design Practice',
    desc: 'A responsive personal portfolio engineered with semantic HTML5, modern CSS Grid/Flexbox layouts, and smooth Vanilla JS animations.',
    extra: '',
    tags: ['HTML5', 'CSS3', 'JavaScript']
  },
  '03': {
    eyebrow: 'PROJECT 03 · JAVA DIGITAL BANK PROTOTYPE',
    title: 'GoSave Digital Bank Simulator',
    desc: 'Inspired by my Java BankAccount prototype: computes 3.0% p.a. GoSave interest minus the standard 20% Philippine withholding tax.',
    extra: `
      <div class="sim-box">
        <strong style="font-size:0.82rem; color:#34d399;">Interactive GoSave 3.0% Interest Calculator</strong>
        <div class="sim-input-row">
          <input type="number" id="depositInput" value="10000" min="100" step="500">
          <button type="button" class="button primary" id="calcInterestBtn">Compute</button>
        </div>
        <div class="sim-stats">
          <div class="sim-stat"><small>Gross (3%)</small><strong id="grossOut">₱300.00</strong></div>
          <div class="sim-stat"><small>20% Tax</small><strong id="taxOut">-₱60.00</strong></div>
          <div class="sim-stat"><small>Net Balance</small><strong id="netOut">₱10,240.00</strong></div>
        </div>
      </div>
    `,
    tags: ['Java OOP', 'GoTyme Bank', 'Maya']
  }
};

function openProjectModal(key) {
  const item = modalItems[key];
  if (!item) return;

  modalBox.classList.remove('wide-modal');
  document.getElementById('modalEyebrow').textContent = item.eyebrow;
  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalInteractiveArea').innerHTML = item.extra;
  document.getElementById('modalTags').innerHTML = item.tags
    .map(t => `<span class="tech-pill">${t}</span>`)
    .join('');

  const calcBtn = document.getElementById('calcInterestBtn');
  if (calcBtn) {
    const compute = () => {
      const p = Math.max(0, parseFloat(document.getElementById('depositInput').value) || 0);
      const gross = p * 0.03;
      const tax = gross * 0.20;
      const net = p + (gross - tax);
      document.getElementById('grossOut').textContent = `₱${gross.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      document.getElementById('taxOut').textContent = `-₱${tax.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      document.getElementById('netOut').textContent = `₱${net.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };
    calcBtn.addEventListener('click', compute);
    document.getElementById('depositInput').addEventListener('input', compute);
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

document.querySelectorAll('.clickable-project').forEach(el => {
  el.addEventListener('click', () => openProjectModal(el.getAttribute('data-project')));
});

// PDF Certificate Preview Modal
document.querySelectorAll('[data-pdf]').forEach(btn => {
  btn.addEventListener('click', () => {
    const pdfPath = btn.getAttribute('data-pdf');
    const title = btn.getAttribute('data-cert-title');
    const verifyUrl = btn.getAttribute('data-verify');

    modalBox.classList.add('wide-modal');
    document.getElementById('modalEyebrow').textContent = 'CISCO NETWORKING ACADEMY CREDENTIAL';
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalDesc').textContent = '';
    document.getElementById('modalInteractiveArea').innerHTML = `
      <iframe src="${pdfPath}#toolbar=0" class="pdf-viewer-frame" title="${title}"></iframe>
      <div style="display:flex; gap:10px; justify-content:flex-end; flex-wrap:wrap;">
        <a href="${verifyUrl}" target="_blank" rel="noopener noreferrer" class="button secondary">Verify on LinkedIn ↗</a>
        <a href="${pdfPath}" download class="button primary">⬇ Download Certificate</a>
      </div>
    `;
    document.getElementById('modalTags').innerHTML = '';

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

closeModalBtn.addEventListener('click', () => {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
});

// Contact Form Mailto Composer
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const subject = document.getElementById('senderSubject').value.trim() || `Portfolio Inquiry from ${name}`;
  const message = document.getElementById('senderMessage').value.trim();

  const body = `Hi Fred,\n\n${message}\n\nFrom: ${name} (${email})`;
  window.location.href = `mailto:fredrojo272@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// =========================================================
// INTERACTIVE DUAL CURSOR + NETWORK PARTICLE CONSTELLATION
// =========================================================
(() => {
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  const glow = document.getElementById('cursorGlow');
  const canvas = document.getElementById('networkCanvas');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  if (!isTouchDevice && dot && ring && glow) {
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
      glow.style.left = `${mouseX}px`;
      glow.style.top = `${mouseY}px`;
    });

    // Smooth spring follow para sa outer ring
    const animateCursor = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Hover scale effect sa lahat ng interactive items
    const interactiveSelectors = 'a, button, input, textarea, .clickable-project, .tech-pill, .stat-item';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSelectors)) {
        document.body.classList.add('cursor-hover');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelectors)) {
        document.body.classList.remove('cursor-hover');
      }
    });

    window.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
    window.addEventListener('mouseup', () => document.body.classList.remove('cursor-click'));
  }

  // Interactive IT Network Particle Constellation
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particleCount = width < 768 ? 28 : 55;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1
    }));

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(52, 211, 153, 0.55)';
        ctx.fill();

        // Connect particles to each other
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 125) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - dist / 125) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Connect particles interactively to mouse cursor
        if (!isTouchDevice) {
          const mouseDist = Math.hypot(p.x - mouseX, p.y - mouseY);
          if (mouseDist < 165) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.strokeStyle = `rgba(52, 211, 153, ${(1 - mouseDist / 165) * 0.42})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(drawParticles);
    };

    drawParticles();
  }
})();
