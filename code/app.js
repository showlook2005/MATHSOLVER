/* ── COUNTER ANIMATION ─────────────────────────────────────── */
function animateCounters() {
  document.querySelectorAll('.hstat-val[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    if (isNaN(target) || target === 0) return;
    let cur = 0;
    const dur = 1600, step = 16, inc = target / (dur / step);
    const id = setInterval(() => {
      cur = Math.min(cur + inc, target);
      el.textContent = Math.floor(cur);
      if (cur >= target) clearInterval(id);
    }, step);
  });
}

/* ── SCROLL REVEAL BARS ─────────────────────────────────────── */
function initScrollReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('.lc-fill[data-w]').forEach(b => { b.style.width = b.dataset.w; });
      e.target.querySelectorAll('.rubric-fill[data-w]').forEach(b => { b.style.width = b.dataset.w; });
      e.target.querySelectorAll('.cc-fill').forEach(b => { b.style.width = '95.3%'; });
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.lc-list, .rubric-list, .cards-4').forEach(el => io.observe(el));
}

/* ── TABS ─────────────────────────────────────────────────────── */
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const id = tab.dataset.tab;
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('panel-' + id).classList.add('active');
  });
});

/* ── PRESETS ──────────────────────────────────────────────────── */
document.querySelectorAll('.preset').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.val !== undefined) {
      const inp = btn.closest('.panel-left').querySelector('textarea, input[type="text"]');
      if (inp) { inp.value = btn.dataset.val; inp.focus(); }
    }
    if (btn.dataset.a !== undefined) {
      document.getElementById('coeff-a').value = btn.dataset.a;
      document.getElementById('coeff-b').value = btn.dataset.b;
      document.getElementById('coeff-c').value = btn.dataset.c;
    }
  });
});

/* ── COPY BUTTON ──────────────────────────────────────────────── */
document.querySelectorAll('.tb-copy').forEach(btn => {
  btn.addEventListener('click', () => {
    navigator.clipboard.writeText(btn.dataset.code || '').then(() => {
      btn.textContent = 'copied!';
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = 'copy'; btn.classList.remove('copied'); }, 1800);
    });
  });
});

/* ── MATH ENGINE ──────────────────────────────────────────────── */
function parseNums(raw) {
  const parts = raw.replace(/,/g, ' ').trim().split(/\s+/).filter(Boolean);
  const nums = parts.map(Number);
  return nums.some(isNaN) ? null : nums;
}
function gcd(a, b) { while (b) [a, b] = [b, a % b]; return a; }
function lcm(a, b) { return a * b / gcd(a, b); }
function mean(a)   { return a.reduce((s, x) => s + x, 0) / a.length; }
function median(a) {
  const s = [...a].sort((x, y) => x - y), m = s.length;
  return m % 2 ? s[Math.floor(m / 2)] : (s[m/2-1] + s[m/2]) / 2;
}
function stdev(a) {
  const mu = mean(a);
  return Math.sqrt(a.reduce((s, x) => s + (x - mu) ** 2, 0) / (a.length - 1));
}
function isPrime(n) {
  if (n < 2) return false; if (n < 4) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6)
    if (n % i === 0 || n % (i+2) === 0) return false;
  return true;
}
function sieve(lo, hi) {
  const arr = new Uint8Array(hi + 1).fill(1); arr[0] = arr[1] = 0;
  for (let i = 2; i*i <= hi; i++) if (arr[i]) for (let j=i*i; j<=hi; j+=i) arr[j]=0;
  return Array.from({length: hi-lo+1}, (_, i) => lo+i).filter(n => n>=2 && arr[n]);
}
function primeFactors(n) {
  const f = {};
  for (let d=2; d*d<=n; d++) while (n%d===0) { f[d]=(f[d]||0)+1; n=Math.floor(n/d); }
  if (n>1) f[n]=(f[n]||0)+1; return f;
}
function fmt(n) { return parseFloat(n.toPrecision(10)).toString(); }

function showResult(id, html) {
  const el = document.getElementById(id);
  el.innerHTML = html; el.classList.add('active-out');
}
function timerLine(ms) {
  const ok = ms < 2000;
  return `<div class="timer-line"><span class="${ok ? 'timer-ok' : 'timer-bad'}">⏱ ${ms.toFixed(3)}ms — ${ok ? '✓ FAST' : '✗ TOO SLOW'}</span></div>`;
}
function errHtml(msg) { return `<div class="out-err">✗ ${msg}</div>`; }

/* ── STATISTICS ───────────────────────────────────────────────── */
document.getElementById('btn-stats').addEventListener('click', () => {
  const t0 = performance.now();
  const nums = parseNums(document.getElementById('stats-input').value);
  if (!nums || nums.length < 2) { showResult('out-stats', errHtml('Need at least 2 valid numbers')); return; }
  const srt = [...nums].sort((a,b) => a-b), n = nums.length;
  const mu = mean(nums), med = median(nums), sd = stdev(nums);
  const q1 = median(srt.slice(0, Math.floor(n/2)));
  const q3 = median(srt.slice(Math.ceil(n/2)));
  const rows = [
    ['Count', n], ['Sum', fmt(nums.reduce((s,x)=>s+x,0))],
    ['Mean', fmt(mu)], ['Median', fmt(med)], ['Std Dev', fmt(sd)],
    ['Variance', fmt(sd*sd)], ['Min', fmt(Math.min(...nums))],
    ['Max', fmt(Math.max(...nums))], ['Range', fmt(Math.max(...nums)-Math.min(...nums))],
    ['Q1', fmt(q1)], ['Q3', fmt(q3)], ['IQR', fmt(q3-q1)]
  ];
  const ms = performance.now() - t0;
  showResult('out-stats', `
    <div class="out-title">📊 Statistics — ${n} values</div>
    ${rows.map(([k,v]) => `<div class="out-row"><span class="out-key">${k}</span><span class="out-val">${v}</span></div>`).join('')}
    ${timerLine(ms)}`);
});

/* ── PRIME BULK CHECK ─────────────────────────────────────────── */
document.getElementById('btn-prime').addEventListener('click', () => {
  const t0 = performance.now();
  const raw = document.getElementById('prime-input').value.trim();
  if (!raw) { showResult('out-primes', errHtml('Enter at least one number')); return; }
  const parts = raw.replace(/,/g,' ').split(/\s+/).filter(Boolean);
  const nums  = parts.map(p => parseInt(p, 10));
  if (nums.some(isNaN) || nums.some(n => n < 0)) {
    showResult('out-primes', errHtml('Enter whole non-negative integers only')); return;
  }
  const results = nums.map(n => {
    const prime = isPrime(n);
    let divs = [];
    if (!prime && n >= 2) for (let i=2; i<=Math.min(n,200); i++) if (n%i===0) divs.push(i);
    return { n, prime, divs: divs.slice(0, 8) };
  });
  const pc = results.filter(r => r.prime).length, cc = results.length - pc;
  const ms = performance.now() - t0;
  const rows = results.map(r => `
    <div class="bulk-row ${r.prime ? 'is-prime' : 'is-comp'}">
      <span class="bulk-num">${r.n}</span>
      <span class="${r.prime ? 'bulk-res-ok' : 'bulk-res-no'}">${r.prime ? '✓ PRIME' : '✗ COMPOSITE'}</span>
      ${!r.prime && r.divs.length ? `<span class="bulk-divs">÷ ${r.divs.join(', ')}${r.divs.length===8?'…':''}</span>` : ''}
    </div>`).join('');
  showResult('out-primes', `
    <div class="out-title">🔢 Bulk Prime Check — ${nums.length} number${nums.length>1?'s':''}</div>
    ${rows}
    <div class="bulk-summary">
      <span class="timer-ok">✓ ${pc} prime${pc!==1?'s':''}</span>
      <span class="timer-bad">✗ ${cc} composite${cc!==1?'s':''}</span>
    </div>
    ${timerLine(ms)}`);
});

/* ── SIEVE ────────────────────────────────────────────────────── */
document.getElementById('btn-sieve').addEventListener('click', () => {
  const t0 = performance.now();
  const lo = parseInt(document.getElementById('sieve-lo').value) || 1;
  const hi = parseInt(document.getElementById('sieve-hi').value);
  if (isNaN(hi) || hi < 2) { showResult('out-primes', errHtml('Upper bound must be ≥ 2')); return; }
  if (hi - lo > 10000) { showResult('out-primes', errHtml('Max range is 10,000 for safety')); return; }
  const primes = sieve(Math.max(lo, 0), hi);
  const ms = performance.now() - t0;
  const chips = primes.slice(0, 80).map(p => `<span class="chip">${p}</span>`).join('');
  showResult('out-primes', `
    <div class="out-title">🔍 Sieve [${lo}, ${hi}]</div>
    <div class="out-row"><span class="out-key">Count</span><span class="out-val">${primes.length}</span></div>
    <div class="out-row"><span class="out-key">Largest</span><span class="out-val">${primes.at(-1) ?? '—'}</span></div>
    <div class="chips-wrap">${chips}${primes.length>80?`<span style="color:var(--fg-3);font-size:.72rem"> +${primes.length-80} more</span>`:''}</div>
    ${timerLine(ms)}`);
});

/* ── QUADRATIC ────────────────────────────────────────────────── */
document.getElementById('btn-quad').addEventListener('click', () => {
  const t0 = performance.now();
  const a = parseFloat(document.getElementById('coeff-a').value);
  const b = parseFloat(document.getElementById('coeff-b').value);
  const c = parseFloat(document.getElementById('coeff-c').value);
  if ([a,b,c].some(isNaN)) { showResult('out-quad', errHtml('Enter valid numbers for a, b, c')); return; }
  if (a === 0)              { showResult('out-quad', errHtml('a = 0 makes this linear, not quadratic')); return; }
  const disc = b*b - 4*a*c;
  let rootsHtml, type;
  if (disc > 0) {
    const r1 = (-b + Math.sqrt(disc))/(2*a), r2 = (-b - Math.sqrt(disc))/(2*a);
    rootsHtml = `<div class="out-roots">x₁ = ${fmt(r1)}</div><div class="out-roots">x₂ = ${fmt(r2)}</div>`;
    type = 'Two distinct real roots';
  } else if (disc === 0) {
    rootsHtml = `<div class="out-repeated">x = ${fmt(-b/(2*a))}  (repeated root)</div>`;
    type = 'One repeated real root';
  } else {
    const re = -b/(2*a), im = Math.sqrt(-disc)/(2*a);
    rootsHtml = `<div class="out-complex">${fmt(re)} + ${fmt(im)}i</div><div class="out-complex">${fmt(re)} − ${fmt(im)}i</div>`;
    type = 'Complex conjugate pair';
  }
  const ms = performance.now() - t0;
  showResult('out-quad', `
    <div class="out-title">📐 ${a}x² + ${b}x + ${c} = 0</div>
    <div class="out-row"><span class="out-key">Discriminant</span><span class="out-val">${fmt(disc)}</span></div>
    <div class="out-row"><span class="out-key">Root type</span><span class="out-val">${type}</span></div>
    <div style="margin-top:.6rem">${rootsHtml}</div>
    ${timerLine(ms)}`);
});

/* ── NUMBER THEORY ────────────────────────────────────────────── */
document.getElementById('btn-theory').addEventListener('click', () => {
  const t0 = performance.now();
  const nums = parseNums(document.getElementById('theory-input').value);
  if (!nums || nums.length < 2) { showResult('out-theory', errHtml('Need at least 2 numbers')); return; }
  for (const n of nums)
    if (!Number.isInteger(n) || n <= 0) { showResult('out-theory', errHtml(`${n} is not a positive integer`)); return; }
  let g = nums[0], l = nums[0];
  for (let i=1; i<nums.length; i++) { g = gcd(g, nums[i]); l = lcm(l, nums[i]); }
  const factRows = nums.slice(0, 6).map(n => {
    const f = primeFactors(n);
    const expr = Object.entries(f).map(([p,e]) => e>1 ? `${p}^${e}` : p).join(' × ') || String(n);
    return `<div class="out-row"><span class="out-key">${n}</span><span class="out-val">${expr}</span></div>`;
  }).join('');
  const ms = performance.now() - t0;
  showResult('out-theory', `
    <div class="out-title">🧮 Number Theory — [${nums.join(', ')}]</div>
    <div class="out-row"><span class="out-key">GCD</span><span class="out-ok">${g}</span></div>
    <div class="out-row"><span class="out-key">LCM</span><span class="out-ok">${l}</span></div>
    <div class="out-row" style="margin-top:.4rem;border-top:1px solid rgba(255,255,255,.06);padding-top:.5rem">
      <span class="out-key" style="color:var(--fg-3);font-size:.75rem">PRIME FACTORIZATION</span>
    </div>
    ${factRows}
    ${timerLine(ms)}`);
});

/* ── INIT ─────────────────────────────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  animateCounters();
  initScrollReveal();
});
