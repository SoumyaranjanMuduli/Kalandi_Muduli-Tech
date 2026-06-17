// ============================================================
// KM TECH — App Controller
// ============================================================

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
let currentTheme = localStorage.getItem('km-theme') || 'dark';
document.documentElement.setAttribute('data-theme', currentTheme);

function toggleTheme() {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem('km-theme', currentTheme);
}

const PAGES = {
  home: renderHome,
  services: renderServices,
  about: renderAbout,
  projects: renderProjects,
  technologies: renderTechnologies,
  contact: renderContact,
};

let currentPage = null;

function navigate(pageId) {
  if (!PAGES[pageId]) return;
  document.querySelectorAll('.nav-link').forEach(el => {
    el.classList.toggle('active', el.dataset.page === pageId);
  });
  const app = document.getElementById('app');
  app.innerHTML = '';
  app.style.opacity = '0';
  app.style.transform = 'translateY(12px)';
  PAGES[pageId](app);
  requestAnimationFrame(() => {
    app.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    app.style.opacity = '1';
    app.style.transform = 'translateY(0)';
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
  currentPage = pageId;
  document.getElementById('mobileNav').classList.remove('open');
}

/* ============================================================ NAV ============================================================ */
function renderNav() {
  const nav = document.getElementById('nav');
  nav.innerHTML = `
    <nav class="navbar">
      <div class="container">
        <a class="logo" href="#" data-page="home">
          <img src="KMTech.png" alt="KM Tech" class="logo-img">
        </a>
        <div class="nav-links">
          <a class="nav-link" data-page="home" href="#">Home</a>
          <a class="nav-link" data-page="services" href="#">Services</a>
          <a class="nav-link" data-page="about" href="#">About</a>
          <a class="nav-link" data-page="projects" href="#">Projects</a>
          <a class="nav-link" data-page="technologies" href="#">Technologies</a>
          <a class="nav-link" data-page="contact" href="#">Contact</a>
        </div>
        <div class="nav-actions">
          <button class="theme-toggle" id="themeBtn" aria-label="Toggle theme">
            <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
            <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          </button>
          <a class="btn btn-primary" data-page="contact" href="#">Get in Touch</a>
        </div>
        <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
      <div class="mobile-nav" id="mobileNav">
        <a class="nav-link" data-page="home" href="#">Home</a>
        <a class="nav-link" data-page="services" href="#">Services</a>
        <a class="nav-link" data-page="about" href="#">About</a>
        <a class="nav-link" data-page="projects" href="#">Projects</a>
        <a class="nav-link" data-page="technologies" href="#">Technologies</a>
        <a class="nav-link" data-page="contact" href="#">Contact</a>
        <a class="btn btn-primary" data-page="contact" href="#">Get in Touch</a>
      </div>
    </nav>`;

  document.getElementById('themeBtn').addEventListener('click', toggleTheme);
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('mobileNav').classList.toggle('open');
  });
  nav.addEventListener('click', e => {
    const link = e.target.closest('[data-page]');
    if (link) { e.preventDefault(); navigate(link.dataset.page); }
  });
}

/* ============================================================ FOOTER ============================================================ */
function renderFooter() {
  const footer = document.getElementById('footer');
  footer.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="logo" style="cursor:pointer" data-page="home">
             <img src="KMTech.png" alt="KM Tech" class="logo-img"> 
            </div>
            <p>${SITE.description}</p>
            <div class="social-links">
              <a class="social-link" href="${SITE.social.linkedin}" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></a>
              <a class="social-link" href="${SITE.social.github}" aria-label="GitHub"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg></a>
              <a class="social-link" href="${SITE.social.twitter}" aria-label="Twitter / X"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
            </div>
          </div>
          <div class="footer-col">
            <h4>Services</h4>
            <ul>${SERVICES.slice(0,5).map(s=>`<li><a href="#" data-page="services">${s.title}</a></li>`).join('')}</ul>
          </div>
          <div class="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#" data-page="about">About Us</a></li>
              <li><a href="#" data-page="projects">Projects</a></li>
              <li><a href="#" data-page="technologies">Technologies</a></li>
              <li><a href="#" data-page="contact">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
              <li><a href="tel:${SITE.phone.replace(/\D/g,'')}">${SITE.phone}</a></li>
              <li style="color:var(--text-secondary);font-size:13px;line-height:1.6">${SITE.address}</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</span>
          <span>Built with precision · Kakatpur, Odisha</span>
        </div>
      </div>
    </footer>`;

  footer.addEventListener('click', e => {
    const link = e.target.closest('[data-page]');
    if (link) { e.preventDefault(); navigate(link.dataset.page); }
  });
}

/* ============================================================ HOME ============================================================ */
function renderHome(el) {
  const allTechs = TECH_CATS.flatMap(c => c.items);
  const doubled = [...allTechs, ...allTechs];
  const pills = doubled.map(t => `<span class="strip-pill">${t}</span>`).join('');

  el.innerHTML = `
    <!-- HERO -->
    <section class="hero">
      <canvas class="hero-canvas" id="heroCanvas"></canvas>
      <div class="hero-particles" id="heroParticles"></div>
      <div class="container hero-inner">
        <div class="hero-content">
          <p class="hero-eyebrow"><span></span> Data & Cloud Engineering <span></span></p>
          <h1>We build the infrastructure that turns <em>data into decisions</em></h1>
          <p class="hero-sub">${SITE.description}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#" data-page="services">Explore Our Services</a>
            <a class="btn btn-outline" href="#" data-page="projects">See Our Work</a>
          </div>
        </div>
        <div class="hero-animation-wrap">
          <div class="data-flow-scene">
            <!-- Person giving data -->
            <div class="scene-person scene-left">
              <div class="person-icon">
                <svg viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="30" cy="18" r="14" fill="#2563EB" opacity="0.9"/>
                  <path d="M6 70c0-13.255 10.745-24 24-24s24 10.745 24 24" fill="#2563EB" opacity="0.7"/>
                  <circle cx="30" cy="18" r="10" fill="#93C5FD"/>
                </svg>
              </div>
              <div class="person-label">Data Source</div>
              <div class="data-packets" id="packetsLeft"></div>
            </div>
            <!-- Pipeline center -->
            <div class="scene-pipeline">
              <div class="pipeline-box">
                <div class="pipeline-inner">
                  <div class="pipeline-icon">
                    <svg viewBox="0 0 48 48" fill="none"><ellipse cx="24" cy="10" rx="18" ry="6" stroke="#60A5FA" stroke-width="2"/><path d="M6 10v8c0 3.314 8.059 6 18 6s18-2.686 18-6v-8" stroke="#60A5FA" stroke-width="2"/><path d="M6 18v8c0 3.314 8.059 6 18 6s18-2.686 18-6v-8" stroke="#60A5FA" stroke-width="2"/><path d="M6 26v8c0 3.314 8.059 6 18 6s18-2.686 18-6v-8" stroke="#60A5FA" stroke-width="2"/></svg>
                  </div>
                  <span class="pipeline-label">KM Tech<br>Pipeline</span>
                  <div class="pipeline-pulse"></div>
                </div>
              </div>
            </div>
            <!-- Person receiving decisions -->
            <div class="scene-person scene-right">
              <div class="person-icon">
                <svg viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="30" cy="18" r="14" fill="#7C3AED" opacity="0.9"/>
                  <path d="M6 70c0-13.255 10.745-24 24-24s24 10.745 24 24" fill="#7C3AED" opacity="0.7"/>
                  <circle cx="30" cy="18" r="10" fill="#C4B5FD"/>
                </svg>
              </div>
              <div class="person-label">Decisions</div>
              <div class="data-packets" id="packetsRight"></div>
            </div>
            <!-- Flowing data arrows -->
            <div class="flow-arrows">
              <div class="flow-arrow fa1"></div>
              <div class="flow-arrow fa2"></div>
              <div class="flow-arrow fa3"></div>
            </div>
          </div>
        </div>
      </div>
      <div class="hero-stats">
        <div class="container">
          <div class="stats-row-hero">
            ${STATS.map(s=>`<div class="hero-stat"><div class="value">${s.value}</div><div class="label">${s.label}</div></div>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- SERVICES PREVIEW -->
    <section class="services-preview">
      <div class="container">
        <div class="section-header">
          <span class="tag">What We Do</span>
          <h2>End-to-end data & cloud services</h2>
          <p>From raw ingestion to executive dashboards — we cover every layer of the modern data stack.</p>
        </div>
        <div class="services-grid">
          ${SERVICES.map((s,i)=>`
            <div class="service-card reveal-card" data-page="services" role="button" tabindex="0" style="--delay:${i*80}ms">
              <div class="service-img"><img src="${s.image}" alt="${s.title}" loading="lazy"></div>
              <div class="service-icon">${s.icon}</div>
              <h3>${s.title}</h3>
              <p>${s.short}</p>
            </div>`).join('')}
        </div>
      </div>
    </section>

    <!-- TECH STRIP -->
    <section class="tech-strip">
      <div class="container"><p class="tech-strip-label">Technologies we work with every day</p></div>
      <div class="strip-track-wrap"><div class="strip-track">${pills}</div></div>
    </section>

    <!-- CTA BAND -->
    <section class="cta-band">
      <div class="cta-bg-anim"></div>
      <div class="container cta-inner">
        <div class="cta-orb cta-orb-1"></div>
        <div class="cta-orb cta-orb-2"></div>
        <h2>Ready to get more from your data?</h2>
        <p>Talk to an engineer this week — no sales deck, no long intake form. Just a conversation.</p>
        <a class="btn btn-cta" href="#" data-page="contact">Schedule a Free Discovery Call</a>
      </div>
    </section>`;

  el.querySelectorAll('.service-card[data-page]').forEach(card => {
    card.addEventListener('click', () => navigate(card.dataset.page));
    card.addEventListener('keydown', e => { if (e.key === 'Enter') navigate(card.dataset.page); });
  });
  el.querySelectorAll('a[data-page]').forEach(link => {
    link.addEventListener('click', e => { e.preventDefault(); navigate(link.dataset.page); });
  });

  initDataFlowAnimation();
  initRevealCards();
  initParticles();
}

function initParticles() {
  const wrap = document.getElementById('heroParticles');
  if (!wrap) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*6}s;animation-duration:${6+Math.random()*6}s;width:${2+Math.random()*4}px;height:${2+Math.random()*4}px;opacity:${0.1+Math.random()*0.4}`;
    wrap.appendChild(p);
  }
}

function initDataFlowAnimation() {
  function spawnPacket(containerId, color) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const pkt = document.createElement('div');
    pkt.className = 'data-pkt';
    pkt.style.background = color;
    container.appendChild(pkt);
    setTimeout(() => pkt.remove(), 1200);
  }
  setInterval(() => spawnPacket('packetsLeft', '#60A5FA'), 800);
  setInterval(() => spawnPacket('packetsRight', '#A78BFA'), 900);
}

function initRevealCards() {
  const cards = document.querySelectorAll('.reveal-card');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), parseInt(e.target.style.getPropertyValue('--delay')) || 0);
      }
    });
  }, { threshold: 0.1 });
  cards.forEach(c => obs.observe(c));
}

/* ============================================================ SERVICES ============================================================ */
function renderServices(el) {
  el.innerHTML = `
    <div class="page-header">
      <div class="container">
        <span class="tag">Services</span>
        <h1>What we build</h1>
        <p>Six practice areas, one team. Pick the engagement that fits your stage.</p>
      </div>
    </div>
    <section>
      <div class="container">
        <div class="services-full-grid">
          ${SERVICES.map(s=>`
            <div class="service-full-card" id="${s.id}">
              <div class="sfc-left">
                <div class="sfc-header">
                  <div class="sfc-icon">${s.icon}</div>
                  <h2 class="sfc-title">${s.title}</h2>
                </div>
                <p class="sfc-desc">${s.description}</p>
                <div class="sfc-highlights">${s.highlights.map(h=>`<span class="sfc-highlight">${h}</span>`).join('')}</div>
              </div>
              <div class="sfc-visual">
                <img src="${s.image}" alt="${s.title}" loading="lazy" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius)">
              </div>
            </div>`).join('')}
        </div>
      </div>
    </section>
    <section class="cta-band">
      <div class="cta-bg-anim"></div>
      <div class="container cta-inner">
        <div class="cta-orb cta-orb-1"></div>
        <div class="cta-orb cta-orb-2"></div>
        <h2>Not sure which service fits?</h2>
        <p>We'll do a free 30-minute assessment and recommend the right engagement for your needs.</p>
        <a class="btn btn-cta" href="#" data-page="contact">Book a Free Assessment</a>
      </div>
    </section>`;

  el.querySelectorAll('a[data-page]').forEach(link => {
    link.addEventListener('click', e => { e.preventDefault(); navigate(link.dataset.page); });
  });
}

/* ============================================================ ABOUT ============================================================ */
function renderAbout(el) {
  el.innerHTML = `
    <section class="about-hero">
      <div class="container">
        <div class="about-intro">
          <div>
            <span class="tag" style="margin-bottom:16px;display:inline-flex">Our Story</span>
            <h2>Built by engineers,<br>for engineers who need results</h2>
            <p>KM Tech was founded with one conviction: most data problems are engineering problems, not analytics problems. Fix the foundation — pipelines, modelling, governance — and the insights follow naturally.</p>
            <p>Today we're a growing team of engineers across data, cloud, ML, and analytics, with clients across fintech, healthcare, retail, and SaaS. Every engagement is led by a senior engineer, not a project manager.</p>
          </div>
          <div class="about-img-wrap">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80" alt="Team working" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius-lg)">
          </div>
        </div>
        <div class="stats-row">
          ${STATS.map(s=>`<div class="stat-cell"><div class="v">${s.value}</div><div class="l">${s.label}</div></div>`).join('')}
        </div>
        <div class="section-header" style="margin-top:80px">
          <span class="tag">The Team</span>
          <h2>The people behind the pipelines</h2>
          <p>Senior engineers with real production experience, not recent bootcamp graduates.</p>
        </div>
        <div class="team-grid">
          ${TEAM.map(m=>`
            <div class="team-card">
              <div class="team-avatar-wrap">
                <img src="${m.image}" alt="${m.name}" class="team-photo" loading="lazy">
                <div class="team-avatar-ring" style="border-color:${m.color}"></div>
              </div>
              <div class="team-name">${m.name}</div>
              <div class="team-role" style="color:${m.color}">${m.role}</div>
              <div class="team-bio">${m.bio}</div>
            </div>`).join('')}
        </div>
      </div>
    </section>`;
}

/* ============================================================ PROJECTS ============================================================ */
function renderProjects(el) {
  el.innerHTML = `
    <div class="page-header">
      <div class="container">
        <span class="tag">Projects</span>
        <h1>Work we're proud of</h1>
        <p>Real outcomes for real clients — with the numbers to back them up.</p>
      </div>
    </div>
    <section>
      <div class="container">
        <div class="projects-grid">
          ${PROJECTS.map(p=>`
            <div class="project-card reveal-card" style="--delay:100ms">
              <div class="project-img">
                <img src="${p.image}" alt="${p.title}" loading="lazy">
                <div class="project-img-overlay" style="background:${p.color}22"></div>
              </div>
              <div class="project-body">
                <span class="tag">${p.tag}</span>
                <h3>${p.title}</h3>
                <p>${p.description}</p>
                <div class="project-metrics">
                  ${p.metrics.map(m=>`<div class="pm-item"><div class="pm-value" style="color:${p.color}">${m.value}</div><div class="pm-label">${m.label}</div></div>`).join('')}
                </div>
                <div class="project-stack">
                  ${p.stack.map(t=>`<span class="stack-pill">${t}</span>`).join('')}
                </div>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </section>`;

  initRevealCards();
}

/* ============================================================ TECHNOLOGIES ============================================================ */
function renderTechnologies(el) {
  const allTechs = TECH_CATS.flatMap(c => c.items);
  const doubled = [...allTechs, ...allTechs];
  const pills = doubled.map(t => `<span class="strip-pill">${t}</span>`).join('');

  el.innerHTML = `
    <div class="page-header">
      <div class="container">
        <span class="tag">Technologies</span>
        <h1>Our stack</h1>
        <p>We're tool-agnostic but opinionated — we'll tell you which tool is right for your situation.</p>
      </div>
    </div>
    <section class="tech-strip" style="padding:48px 0 0">
      <div class="container"><p class="tech-strip-label">Everything we work with</p></div>
      <div class="strip-track-wrap"><div class="strip-track">${pills}</div></div>
    </section>
    <section>
      <div class="container">
        <div class="section-header">
          <span class="tag">By Category</span>
          <h2>Organised by practice area</h2>
          <p>Grouped so you can see at a glance whether we cover your current stack.</p>
        </div>
        <div class="tech-cats-grid">
          ${TECH_CATS.map(cat=>`
            <div class="tech-cat-card">
              <div class="tcc-header">
                <div class="tcc-icon" style="color:${cat.color};background:${cat.color}22">${cat.icon}</div>
                <h3>${cat.category}</h3>
              </div>
              <div class="tech-items">
                ${cat.items.map(item=>`
                  <div class="tech-item-row">
                    <div class="tech-logo-wrap">
                      <img src="${TECH_LOGOS[item] || ''}" alt="${item}" class="tech-logo-img" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
                      <div class="tech-logo-fallback" style="display:none;background:${cat.color}22;color:${cat.color}">${item.charAt(0)}</div>
                    </div>
                    <span class="tech-item-name">${item}</span>
                  </div>`).join('')}
              </div>
            </div>`).join('')}
        </div>
      </div>
    </section>`;
}

/* ============================================================ CONTACT ============================================================ */
function renderContact(el) {
  el.innerHTML = `
    <div class="page-header">
      <div class="container">
        <span class="tag">Contact</span>
        <h1>Let's talk about your data</h1>
        <p>No sales calls. Your first conversation is with an engineer.</p>
      </div>
    </div>
    <section>
      <div class="container">
        <div class="contact-layout">
          <div class="contact-info">
            <h2>Get in touch — we reply within one business day</h2>
            <p>Whether you have a specific project in mind or just want to understand what's possible, we're happy to have an honest conversation about your situation.</p>
            <div class="contact-details">
              <div class="contact-detail">
                <div class="cd-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></div>
                <div><div class="cd-label">Email</div><a class="cd-value" href="mailto:${SITE.email}">${SITE.email}</a></div>
              </div>
              <div class="contact-detail">
                <div class="cd-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.64 3.4 2 2 0 0 1 3.61 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div>
                <div><div class="cd-label">Phone</div><a class="cd-value" href="tel:${SITE.phone.replace(/\D/g,'')}">${SITE.phone}</a></div>
              </div>
              <div class="contact-detail">
                <div class="cd-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
                <div><div class="cd-label">Office</div><span class="cd-value">${SITE.address}</span></div>
              </div>
            </div>
          </div>
          <div class="contact-form-wrap">
            <h3>Send us a message</h3>
            <div id="contactForm">
              <div class="form-grid">
                <div class="form-group">
                  <label for="fname">First Name</label>
                  <input type="text" id="fname" placeholder="Jane">
                </div>
                <div class="form-group">
                  <label for="lname">Last Name</label>
                  <input type="text" id="lname" placeholder="Smith">
                </div>
                <div class="form-group full">
                  <label for="email">Work Email</label>
                  <input type="email" id="email" placeholder="jane@company.com">
                </div>
                <div class="form-group full">
                  <label for="company">Company</label>
                  <input type="text" id="company" placeholder="Acme Inc.">
                </div>
                <div class="form-group full">
                  <label for="service">Service of Interest</label>
                  <select id="service">
                    <option value="">Select a service…</option>
                    ${SERVICES.map(s=>`<option value="${s.id}">${s.title}</option>`).join('')}
                    <option value="general">General Enquiry</option>
                  </select>
                </div>
                <div class="form-group full">
                  <label for="message">Tell us about your project</label>
                  <textarea id="message" placeholder="Describe your data challenge, current stack, and timeline — even rough notes help…"></textarea>
                </div>
              </div>
              <button class="btn btn-primary form-submit" id="submitBtn" type="button">
                Send Message
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
              </button>
            </div>
            <div class="form-success" id="formSuccess" style="display:none">
              <div class="check">✅</div>
              <h4>Message sent!</h4>
              <p>We'll get back to you within one business day.</p>
            </div>
          </div>
        </div>
      </div>
    </section>`;

document.getElementById('submitBtn').addEventListener('click', async () => {

  const required = ['fname', 'lname', 'email', 'message'];
  let valid = true;

  required.forEach(id => {
    const input = document.getElementById(id);

    if (!input.value.trim()) {
      input.classList.add('error');
      valid = false;
    } else {
      input.classList.remove('error');
    }
  });

  if (!valid) return;

  const btn = document.getElementById('submitBtn');

  btn.textContent = 'Sending...';
  btn.disabled = true;

  try {

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name:
          document.getElementById('fname').value +
          ' ' +
          document.getElementById('lname').value,

        email: document.getElementById('email').value,
        company: document.getElementById('company').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value
      })
    });

    if (!res.ok) throw new Error('Failed');

    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('formSuccess').style.display = 'block';

  } catch (err) {

    alert('Failed to send message');

    btn.innerHTML = 'Send Message <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
    btn.disabled = false;
  }

});

}

/* ============================================================ BOOT ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderFooter();
  navigate('home');
});