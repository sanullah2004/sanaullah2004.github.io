const GITHUB = 'https://github.com/sanaullah-sajjad';
const LINKEDIN = 'https://www.linkedin.com/in/sanaullah-sajjad';

window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('out'), 800);
});

const cur = document.getElementById('cursor');
const dot = document.getElementById('cursorDot');
let mx = 0, my = 0, cx = 0, cy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px'; dot.style.top = my + 'px';
});

(function loop() {
  cx += (mx - cx) * 0.12; cy += (my - cy) * 0.12;
  cur.style.left = cx + 'px'; cur.style.top = cy + 'px';
  requestAnimationFrame(loop);
})();

document.querySelectorAll('a, button, .pcard, .cert-card, .fcard, .intern-card, .ccard').forEach(el => {
  el.addEventListener('mouseenter', () => cur.classList.add('big'));
  el.addEventListener('mouseleave', () => cur.classList.remove('big'));
});

const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('up', scrollY > 60);
  activeNav();
});

function activeNav() {
  let current = '';
  document.querySelectorAll('section[id]').forEach(s => {
    if (scrollY >= s.offsetTop - 140) current = s.id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.style.color = l.getAttribute('href') === '#' + current ? 'var(--blue)' : '';
  });
}

const hbg = document.getElementById('hamburger');
const nl = document.getElementById('navLinks');

hbg.addEventListener('click', () => {
  hbg.classList.toggle('open');
  nl.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(l =>
  l.addEventListener('click', () => {
    hbg.classList.remove('open');
    nl.classList.remove('open');
  })
);

document.querySelectorAll('a[href^="#"]').forEach(a =>
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  })
);

const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const pts = Array.from({ length: 55 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  vx: (Math.random() - 0.5) * 0.4,
  vy: (Math.random() - 0.5) * 0.4,
  r: Math.random() * 1.5 + 0.5,
  a: Math.random() * 0.35 + 0.08
}));

function drawCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pts.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(37,99,235,${p.a})`;
    ctx.fill();
  });
  pts.forEach((p, i) =>
    pts.slice(i + 1).forEach(q => {
      const d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < 100) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(37,99,235,${0.055 * (1 - d / 100)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    })
  );
  requestAnimationFrame(drawCanvas);
}
drawCanvas();

const ro = new IntersectionObserver(entries =>
  entries.forEach((e, i) => {
    if (e.isIntersecting) setTimeout(() => e.target.classList.add('on'), i * 80);
  }), { threshold: 0.1 }
);

document.querySelectorAll('.pcard, .cert-card, .fcard, .intern-card, .ccard, .about-grid, .skills-layout, .about-stats-row, .future-grid').forEach(el => {
  el.classList.add('js-reveal');
  ro.observe(el);
});

new IntersectionObserver(entries =>
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sbar').forEach(b => {
        setTimeout(() => b.querySelector('.sbar-fill').style.width = b.getAttribute('data-w') + '%', 200);
      });
    }
  }), { threshold: 0.3 }
).observe(document.querySelector('.skills') || document.body);

new IntersectionObserver(entries =>
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.fbar').forEach(b => {
        setTimeout(() => b.querySelector('.fbar-fill').style.width = b.getAttribute('data-w') + '%', 200);
      });
    }
  }), { threshold: 0.3 }
).observe(document.querySelector('.future') || document.body);

document.querySelectorAll('.pcard, .cert-card').forEach(c => {
  c.addEventListener('mousemove', e => {
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / r.width;
    const y = (e.clientY - r.top - r.height / 2) / r.height;
    c.style.transform = `perspective(800px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-8px)`;
  });
  c.addEventListener('mouseleave', () => c.style.transform = '');
});

function submitForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.cf-submit');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    document.getElementById('cfSuccess').style.display = 'block';
    btn.textContent = 'Send Message →';
    btn.disabled = false;
    e.target.reset();
  }, 1500);
}

const MD = {
  proj1: {
    icon: '🌸', tag: 'Full-Stack Web Project', title: 'Sani Perfume', sub: 'HTML · CSS · JavaScript · PHP',
    body: `
      <p><strong>Sani Perfume</strong> is a complete e-commerce website built from scratch for a perfume brand.</p>
      <p><strong>Key Features:</strong></p>
      <ul class="m-list">
        <li>Responsive product catalog with detailed product pages</li>
        <li>Shopping cart with session management</li>
        <li>PHP backend for form handling and data processing</li>
        <li>CSS animations and JavaScript interactivity</li>
        <li>Mobile-responsive design for all screens</li>
      </ul>
      <p><strong>What I Learned:</strong> Full development lifecycle from UI design to server-side PHP logic.</p>
      <div class="m-chips"><span>HTML5</span><span>CSS3</span><span>JavaScript</span><span>PHP</span><span>E-Commerce</span><span>Responsive</span></div>
      <div class="m-links">
        <a href="${GITHUB}/PerfumeWebsite" target="_blank" class="m-link github">🐙 GitHub Repo</a>
        <a href="http://perfumecollection.wuaze.com/" target="_blank" class="m-link">🔗 Live Demo</a>
      </div>`
  },
  proj2: {
    icon: '🧠', tag: 'Java Desktop Application', title: 'Quiz App', sub: 'Java · OOP · Swing',
    body: `
      <p><strong>Quiz App</strong> is an interactive desktop quiz application built in Java with OOP principles.</p>
      <ul class="m-list">
        <li>Multiple-choice questions with dynamic loading</li>
        <li>Real-time score tracking and result display</li>
        <li>Clean Java Swing GUI interface</li>
        <li>Modular OOP architecture</li>
        <li>Timer functionality for timed quizzes</li>
      </ul>
      <p><strong>What I Learned:</strong> Java OOP and Swing GUI development.</p>
      <div class="m-chips"><span>Java</span><span>OOP</span><span>Swing GUI</span><span>Desktop App</span></div>
      <div class="m-links">
        <a href="${GITHUB}/quiz-app" target="_blank" class="m-link github">🐙 GitHub Repo</a>
      </div>`
  },
  cert1: {
    icon: '📊', tag: 'Google · Coursera', title: 'Google Data Analytics', sub: 'Professional Certificate',
    body: `
      <p>Comprehensive program covering foundations of data analytics and the full data lifecycle.</p>
      <ul class="m-list">
        <li>Data preparation and cleaning</li>
        <li>SQL for data analysis</li>
        <li>Data visualization with Tableau</li>
        <li>Statistical analysis and decision making</li>
      </ul>
      <div class="m-chips"><span>SQL</span><span>Tableau</span><span>Data Cleaning</span><span>Statistics</span><span>Google</span></div>
      <div class="m-links">
        <a href="${LINKEDIN}" target="_blank" class="m-link linkedin">🔗 View on LinkedIn</a>
      </div>`
  },
  cert2: {
    icon: '🔐', tag: 'Google · Coursera', title: 'Google Cybersecurity', sub: 'Professional Certificate',
    body: `
      <p>Foundation in cybersecurity concepts and practical security skills.</p>
      <ul class="m-list">
        <li>Network security and architecture</li>
        <li>Linux and command-line tools</li>
        <li>Threat detection and incident response</li>
      </ul>
      <div class="m-chips"><span>Network Security</span><span>Linux</span><span>Python</span><span>Threat Detection</span><span>Google</span></div>
      <div class="m-links">
        <a href="${LINKEDIN}" target="_blank" class="m-link linkedin">🔗 View on LinkedIn</a>
      </div>`
  },
  cert3: {
    icon: '🎓', tag: 'Coursera', title: 'Multiple Certificates', sub: 'Various disciplines',
    body: `
      <p>Completed multiple professional certificates across computer science and development domains.</p>
      <div class="m-chips"><span>Web Dev</span><span>Programming</span><span>Networking</span><span>Software Eng</span><span>Coursera</span></div>
      <div class="m-links">
        <a href="${LINKEDIN}" target="_blank" class="m-link linkedin">🔗 View on LinkedIn</a>
      </div>`
  },
  intern1: {
    icon: '🏢', tag: 'Jan 2026 – Mar 2026 · NSTP, Islamabad', title: 'Quickgen Technologies', sub: 'Backend Dev, QA & System Architecture Intern',
    body: `
      <p>Professional internship at Quickgen Technologies inside National Science & Technology Park (NSTP), Islamabad.</p>
      <ul class="m-list">
        <li>Developed and tested RESTful backend APIs</li>
        <li>Performed structured QA testing</li>
        <li>Contributed to system architecture design</li>
        <li>Gained full SDLC experience in agile environment</li>
      </ul>
      <div class="m-chips"><span>Backend API</span><span>QA Testing</span><span>System Design</span><span>SDLC</span><span>Agile</span></div>
      <div class="m-links">
        <a href="${LINKEDIN}" target="_blank" class="m-link linkedin">🔗 View on LinkedIn</a>
      </div>`
  },
  fut1: {
    icon: '📱', tag: 'App Development', title: 'Mobile & Web App Development', sub: 'React Native, Flutter, Node.js',
    body: `
      <p>Building modern mobile and web applications using latest frameworks.</p>
      <ul class="m-list">
        <li>React Native and Flutter for cross-platform apps</li>
        <li>Node.js backend development</li>
        <li>Firebase integration</li>
        <li>Advanced frontend with React</li>
      </ul>
      <div class="m-chips"><span>React Native</span><span>Flutter</span><span>Node.js</span><span>Firebase</span></div>`
  },
  fut2: {
    icon: '🔐', tag: 'Cybersecurity', title: 'Ethical Hacking & Security', sub: 'Pen Testing, CEH, Network Security',
    body: `
      <p>Advancing skills in ethical hacking and cybersecurity.</p>
      <ul class="m-list">
        <li>Penetration Testing with Kali Linux</li>
        <li>Web application security (OWASP Top 10)</li>
        <li>CEH certification preparation</li>
        <li>Network security and threat detection</li>
      </ul>
      <div class="m-chips"><span>Ethical Hacking</span><span>Kali Linux</span><span>OWASP</span><span>Pen Testing</span></div>`
  },
  fut3: {
    icon: '📊', tag: 'Data Analytics', title: 'Data Analyst & Science', sub: 'Python, SQL, Power BI, ML Basics',
    body: `
      <p>Deepening knowledge in data analytics and data science.</p>
      <ul class="m-list">
        <li>Python for data analysis (Pandas, NumPy)</li>
        <li>SQL and database querying</li>
        <li>Power BI and Tableau dashboards</li>
        <li>Basic Machine Learning concepts</li>
      </ul>
      <div class="m-chips"><span>Python</span><span>SQL</span><span>Power BI</span><span>Data Visualization</span></div>`
  },
  fut4: {
    icon: '☁️', tag: 'Cloud & DevOps', title: 'Cloud Technologies', sub: 'AWS, Docker, CI/CD',
    body: `
      <p>Learning cloud infrastructure and DevOps practices.</p>
      <ul class="m-list">
        <li>AWS core services (EC2, S3, Lambda)</li>
        <li>Docker containerization</li>
        <li>CI/CD pipelines with GitHub Actions</li>
      </ul>
      <div class="m-chips"><span>AWS</span><span>Docker</span><span>CI/CD</span><span>DevOps</span></div>`
  }
};

function openModal(id) {
  const d = MD[id];
  if (!d) return;
  document.getElementById('modalBody').innerHTML = `
    <span class="m-icon">${d.icon}</span>
    <div class="m-tag">${d.tag}</div>
    <div class="m-title">${d.title}</div>
    <span class="m-sub">${d.sub}</span>
    <div class="m-divider"></div>
    <div class="m-text">${d.body}</div>`;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = 'auto';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});