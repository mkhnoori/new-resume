/* ============================================================
   Mohammad Khalid Noori — Portfolio shared interactive layer
   ============================================================ */
(function () {
  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Clock (NYC)
  function updateClock() {
    const el = document.getElementById('clock');
    if (!el) return;
    try {
      const nyc = new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: false });
      el.textContent = nyc + ' EST';
    } catch (e) {}
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Mobile menu
  const menuBtn = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => menu.classList.toggle('hidden'));
    menu.addEventListener('click', (e) => { if (e.target.tagName === 'A') menu.classList.add('hidden'); });
  }

  // Scroll progress
  const progress = document.getElementById('progress');
  if (progress) {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      const pct = total > 0 ? (h.scrollTop / total) * 100 : 0;
      progress.style.width = pct + '%';
    };
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        e.target.querySelectorAll?.('.skill-fill').forEach(el => {
          const v = el.dataset.fill || 0;
          setTimeout(() => el.style.width = v + '%', 200);
        });
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // Count-up stats
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const isDec = String(target).includes('.');
      const dur = 1400;
      const start = performance.now();
      function step(t) {
        const k = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - k, 3);
        const v = target * eased;
        el.textContent = (isDec ? v.toFixed(1) : Math.floor(v)) + suffix;
        if (k < 1) requestAnimationFrame(step);
        else el.textContent = (isDec ? target.toFixed(1) : target) + suffix;
      }
      requestAnimationFrame(step);
      countObs.unobserve(el);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.count-up').forEach(el => countObs.observe(el));

  // Card spotlight follow + tilt
  document.querySelectorAll('.card, .nav-card').forEach((c) => {
    c.addEventListener('mousemove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
      const inner = c.querySelector('.tilt-inner');
      if (inner) {
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -4;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 4;
        inner.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    });
    c.addEventListener('mouseleave', () => {
      const inner = c.querySelector('.tilt-inner');
      if (inner) inner.style.transform = '';
    });
  });

  // Magnetic buttons
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.2}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });

  // Cursor spotlight
  const cursor = document.getElementById('cursorFollow');
  if (cursor) {
    let visible = false;
    window.addEventListener('mousemove', (e) => {
      if (!visible) { cursor.style.opacity = '1'; visible = true; }
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
  }

  // Typed hero commands (if #typed exists)
  const typedEl = document.getElementById('typed');
  if (typedEl) {
    const lines = [
      'terraform apply -auto-approve',
      'aws eks update-kubeconfig --region us-east-1',
      'ansible-playbook patch.yml --limit prod',
      'kubectl rollout status deploy/api',
      'helm upgrade --install api ./chart',
    ];
    let li = 0, ci = 0, deleting = false;
    function tick() {
      const cur = lines[li];
      if (!deleting) {
        typedEl.textContent = cur.slice(0, ++ci);
        if (ci === cur.length) { deleting = true; setTimeout(tick, 1400); return; }
      } else {
        typedEl.textContent = cur.slice(0, --ci);
        if (ci === 0) { deleting = false; li = (li + 1) % lines.length; }
      }
      setTimeout(tick, deleting ? 30 : 55);
    }
    tick();
  }

  // Project filters
  const filterBtns = document.querySelectorAll('.proj-filter');
  const projects = document.querySelectorAll('.proj');
  if (filterBtns.length && projects.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach(b => b.classList.toggle('active', b === btn));
        projects.forEach(p => {
          const match = filter === 'all' || p.dataset.cat === filter;
          p.classList.toggle('hide', !match);
        });
      });
    });
  }

  // Command Palette
  const palette = document.getElementById('palette');
  const paletteInput = document.getElementById('paletteInput');
  const paletteList = document.getElementById('paletteList');
  if (palette && paletteInput && paletteList) {
    const commands = [
      { icon: '🏠', label: 'Home',          hint: 'landing',          href: 'index.html' },
      { icon: '👤', label: 'About',         hint: 'who I am',         href: 'about.html' },
      { icon: '🧰', label: 'Stack',         hint: 'tools & tech',     href: 'stack.html' },
      { icon: '💼', label: 'Experience',    hint: 'work history',     href: 'experience.html' },
      { icon: '🚀', label: 'Projects',      hint: 'case studies',     href: 'projects.html' },
      { icon: '🎓', label: 'Certifications',hint: 'credentials',      href: 'certifications.html' },
      { icon: '✉️', label: 'Contact',       hint: 'get in touch',     href: 'contact.html' },
      { icon: '📧', label: 'Email Mohammad',hint: 'mkh.noori@gmail.com', href: 'mailto:mkh.noori@gmail.com' },
      { icon: '📞', label: 'Call Mohammad', hint: '+1 (516) 817-7406', href: 'tel:+15168177406' },
      { icon: '📄', label: 'Download résumé (PDF)', hint: '.pdf',     href: 'Noori_DevOps_Engineer_Resume.pdf' },
      { icon: '📝', label: 'Download résumé (Word)', hint: '.docx',   href: 'Noori_DevOps_Engineer_Resume.docx' },
    ];
    let activeIdx = 0;
    function renderPalette(filter = '') {
      const f = filter.toLowerCase();
      const filtered = commands.filter(c => !f || c.label.toLowerCase().includes(f) || c.hint.toLowerCase().includes(f));
      if (activeIdx >= filtered.length) activeIdx = 0;
      paletteList.innerHTML = filtered.map((c, i) => `
        <div class="palette-item ${i === activeIdx ? 'active' : ''}" data-href="${c.href}" data-idx="${i}">
          <span class="icon">${c.icon}</span>
          <span>${c.label}</span>
          <small>${c.hint}</small>
        </div>`).join('') || '<div class="palette-item"><span class="icon">✕</span>No matches</div>';
      paletteList.querySelectorAll('.palette-item[data-href]').forEach(el => {
        el.addEventListener('click', () => go(el.dataset.href));
        el.addEventListener('mouseenter', () => { activeIdx = +el.dataset.idx; renderPalette(paletteInput.value); });
      });
    }
    function openPalette() { palette.classList.add('open'); paletteInput.value = ''; activeIdx = 0; renderPalette(); setTimeout(() => paletteInput.focus(), 30); }
    function closePalette() { palette.classList.remove('open'); }
    function go(href) {
      closePalette();
      if (href.startsWith('#')) document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      else window.location.href = href;
    }
    document.getElementById('paletteBtn')?.addEventListener('click', openPalette);
    document.getElementById('paletteBtn2')?.addEventListener('click', openPalette);
    palette.addEventListener('click', (e) => { if (e.target === palette) closePalette(); });
    paletteInput.addEventListener('input', () => { activeIdx = 0; renderPalette(paletteInput.value); });
    paletteInput.addEventListener('keydown', (e) => {
      const items = paletteList.querySelectorAll('.palette-item[data-href]');
      if (e.key === 'ArrowDown') { e.preventDefault(); activeIdx = Math.min(activeIdx + 1, items.length - 1); renderPalette(paletteInput.value); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); activeIdx = Math.max(activeIdx - 1, 0); renderPalette(paletteInput.value); }
      else if (e.key === 'Enter') { e.preventDefault(); items[activeIdx]?.click(); }
      else if (e.key === 'Escape') { closePalette(); }
    });
    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        palette.classList.contains('open') ? closePalette() : openPalette();
      } else if (e.key === 'Escape' && palette.classList.contains('open')) {
        closePalette();
      }
    });
  }

  // Particle constellation canvas (home only — #particles)
  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];
    const count = window.innerWidth < 768 ? 40 : 80;
    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    function init() {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.4,
      }));
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(94,224,255,0.6)';
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            ctx.strokeStyle = `rgba(94,224,255,${0.15 * (1 - d / 130)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(frame);
    }
    resize(); init(); frame();
    window.addEventListener('resize', () => { resize(); init(); });
  }

  // ==========================================================
  // Animated Jenkins-style pipeline (homepage only)
  // ==========================================================
  const plLog    = document.getElementById('pl-log');
  const plStages = document.getElementById('pl-stages');
  const plStatus = document.getElementById('pl-status');
  const plProg   = document.getElementById('pl-progress');
  const plBnum   = document.getElementById('pl-bnum');
  const plSha    = document.getElementById('pl-sha');
  const plTook   = document.getElementById('pl-took');

  if (plLog && plStages) {
    const STAGES = [
      { key: 'checkout', min: 550,  max: 1100, logs: [
        { msg: 'Cloning mkhnoori/platform-api…' },
        { msg: (s) => `Checked out commit ${s}` },
        { msg: 'Resolved 247 files from origin/main', cls: 'dim' },
      ]},
      { key: 'lint', tag: 'lint', min: 500,  max: 1000, logs: [
        { msg: 'eslint .' },
        { msg: '✓ 0 problems (0 errors, 0 warnings)', cls: 'ok' },
      ]},
      { key: 'test', tag: 'test', min: 1400, max: 2400, logs: [
        { msg: 'jest --ci --coverage' },
        { msg: 'PASS  src/api/auth.spec.ts', cls: 'ok' },
        { msg: 'PASS  src/api/billing.spec.ts', cls: 'ok' },
        { msg: 'PASS  src/lib/kafka-consumer.spec.ts', cls: 'ok' },
        { msg: 'Tests: 184 passed, 184 total · Coverage 92.4%', cls: 'ok' },
      ]},
      { key: 'build', tag: 'build', min: 1600, max: 2800, logs: [
        { msg: 'docker buildx build --platform=linux/amd64,linux/arm64 -t ghcr.io/mkhnoori/platform-api:${SHA} .' },
        { msg: 'Step 12/18: COPY --from=builder /app/dist ./dist', cls: 'dim' },
        { msg: 'Step 18/18: CMD ["node","dist/server.js"]', cls: 'dim' },
        { msg: '✓ pushed image 142MB (amd64) · 138MB (arm64)', cls: 'ok' },
      ]},
      { key: 'scan', tag: 'scan', min: 900,  max: 1500, logs: [
        { msg: 'trivy image ghcr.io/mkhnoori/platform-api:${SHA}' },
        { msg: 'Scanned 312 packages · 0 CRITICAL · 0 HIGH', cls: 'ok' },
        { msg: 'SBOM attested via cosign', cls: 'dim' },
      ]},
      { key: 'deploy', tag: 'deploy', min: 1300, max: 2200, logs: [
        { msg: 'helm upgrade --install platform-api ./chart -n prod --atomic' },
        { msg: 'Rolling out deployment.apps/platform-api · 6/6 replicas ready', cls: 'ok' },
        { msg: 'ArgoCD Application synced · healthy', cls: 'ok' },
        { msg: '✓ https://api.mkhnoori.dev · 200 OK in 41ms', cls: 'ok' },
      ]},
    ];

    let buildNum = 247;
    const sleep = (ms) => new Promise(r => setTimeout(r, ms));
    const rand  = (min, max) => Math.floor(min + Math.random() * (max - min));
    const shaPool = '0123456789abcdef';
    const makeSha = () => Array.from({ length: 7 }, () => shaPool[Math.floor(Math.random() * 16)]).join('');

    function setStatus(state) {
      plStatus.setAttribute('data-status', state);
      plStatus.textContent = state;
    }
    function resetStages() {
      plStages.querySelectorAll('.stage').forEach(s => s.setAttribute('data-state', 'pending'));
      plStages.querySelectorAll('.stage-time').forEach(el => { el.textContent = ''; });
      plProg.style.width = '0%';
      plLog.innerHTML = '';
    }
    function addLog(tag, msg, cls) {
      const line = document.createElement('div');
      line.className = 'build-log-line';
      const ts = new Date().toLocaleTimeString('en-US', { hour12: false });
      const tagSpan = tag ? `<span class="tag ${tag}">[${tag}]</span>` : `<span class="tag" style="color:rgba(255,255,255,.35)">[sys]</span>`;
      line.innerHTML = `<span style="color:rgba(255,255,255,.3)">${ts}</span> ${tagSpan} <span class="msg${cls ? ' ' + cls : ''}">${msg}</span>`;
      plLog.appendChild(line);
      // auto-scroll to bottom
      plLog.parentElement.scrollTop = plLog.parentElement.scrollHeight;
    }

    async function runStage(stage, idx, total, sha, startedAt) {
      const el = plStages.querySelector(`.stage[data-stage="${stage.key}"]`);
      if (!el) return;
      el.setAttribute('data-state', 'running');
      const duration = rand(stage.min, stage.max);
      const t0 = performance.now();

      // Stream logs staggered across the stage duration
      const logs = stage.logs || [];
      const stepDelay = duration / (logs.length + 1);
      for (let i = 0; i < logs.length; i++) {
        await sleep(stepDelay * (0.6 + Math.random() * 0.6));
        const msg = typeof logs[i].msg === 'function' ? logs[i].msg(sha) : logs[i].msg.replace('${SHA}', sha);
        addLog(stage.tag || stage.key, msg, logs[i].cls);
      }

      // Finish remaining time
      const spent = performance.now() - t0;
      if (spent < duration) await sleep(duration - spent);

      // Mark done
      el.setAttribute('data-state', 'done');
      const secs = (duration / 1000).toFixed(1);
      const timeEl = el.querySelector('.stage-time');
      if (timeEl) timeEl.textContent = `${secs}s`;

      // Update global progress
      const pct = ((idx + 1) / total) * 100;
      plProg.style.width = pct + '%';

      // Update running total on footer
      if (plTook) plTook.textContent = ((performance.now() - startedAt) / 1000).toFixed(1) + 's';
    }

    async function runPipeline() {
      while (true) {
        resetStages();
        const sha = makeSha();
        if (plSha) plSha.textContent = sha;
        if (plBnum) plBnum.textContent = buildNum;
        setStatus('running');
        addLog('', `Starting build #${buildNum} · commit ${sha} · branch main`);
        const startedAt = performance.now();

        for (let i = 0; i < STAGES.length; i++) {
          await runStage(STAGES[i], i, STAGES.length, sha, startedAt);
        }

        const totalSecs = ((performance.now() - startedAt) / 1000).toFixed(1);
        addLog('', `Pipeline completed in ${totalSecs}s · SUCCESS`, 'ok');
        setStatus('passed');
        if (plTook) plTook.textContent = totalSecs + 's';

        // Hold the "passed" state for a few seconds before looping
        await sleep(5500);
        buildNum += 1;
      }
    }

    // Kick it off once the widget scrolls near the viewport (saves CPU on cold load)
    const kick = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          runPipeline();
          kick.disconnect();
        }
      });
    }, { threshold: 0.15 });
    kick.observe(plStages);
  }
})();
