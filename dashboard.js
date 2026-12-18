// ── LIVE DATA ENGINE ──
const LiveEngine = {
  listeners: {},
  on(event, cb) { (this.listeners[event] = this.listeners[event] || []).push(cb); },
  emit(event, data) { (this.listeners[event] || []).forEach(cb => cb(data)); },
  rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; },
  randFloat(min, max) { return (Math.random() * (max - min) + min).toFixed(2); },
  fmt(n) { return n >= 1000 ? (n / 1000).toFixed(1) + 'k' : n; },
  fmtCur(n) { return '₹' + n.toLocaleString('en-IN'); },
  timeAgo(sec) {
    if (sec < 60) return `${sec}s ago`;
    if (sec < 3600) return `${Math.floor(sec/60)}m ago`;
    return `${Math.floor(sec/3600)}h ago`;
  }
};

// ── COUNTER ANIMATION ──
function animateCounter(el, target, prefix = '', suffix = '') {
  if (!el) return;
  const start = parseInt(el.dataset.val || 0);
  const diff = target - start;
  const steps = 20;
  let step = 0;
  const timer = setInterval(() => {
    step++;
    const val = Math.round(start + (diff * step / steps));
    el.textContent = prefix + val.toLocaleString('en-IN') + suffix;
    if (step >= steps) { clearInterval(timer); el.dataset.val = target; }
  }, 30);
}

// ── UPDATE ELEMENT ──
function setEl(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }
function setHTML(id, val) { const el = document.getElementById(id); if (el) el.innerHTML = val; }
function setBadge(id, cls) {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = 'badge badge-' + cls;
}

// ── MINI BAR CHART ──
function renderMiniChart(containerId, data, color) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const max = Math.max(...data);
  el.innerHTML = data.map((v, i) => `
    <div class="bar" style="height:${(v/max*100)}%;background:${color};opacity:${i===data.length-1?1:0.5}"></div>
  `).join('');
}

// ── SPARKLINE ──
function renderSparkline(containerId, data) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const max = Math.max(...data);
  el.innerHTML = data.map((v, i) => `
    <div class="spark-bar ${i===data.length-1?'active':''}" style="height:${(v/max*100)}%"></div>
  `).join('');
}

// ── STOCK BAR ──
function renderStockBar(pct, color) {
  return `<div class="stock-bar">
    <div class="stock-fill"><div class="stock-fill-inner" style="width:${pct}%;background:${color}"></div></div>
    <span class="stock-num" style="color:${color}">${pct}%</span>
  </div>`;
}

// ── ORDER STATUS COLORS ──
const statusMap = {
  'Delivered': 'green', 'Pending': 'yellow', 'Processing': 'blue',
  'Cancelled': 'red', 'On the way': 'cyan', 'Packed': 'purple',
  'New': 'blue', 'Accepted': 'green', 'Rejected': 'red'
};
function statusBadge(s) { return `<span class="badge badge-${statusMap[s]||'gray'}">${s}</span>`; }

// ── TOAST NOTIFICATION ──
function showToast(msg, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px;';
    document.body.appendChild(container);
  }
  const colors = { success: '#22c55e', error: '#ef4444', warning: '#f59e0b', info: '#3b82f6' };
  const toast = document.createElement('div');
  toast.style.cssText = `background:#ffffff;border:1.5px solid ${colors[type]};color:#1a202c;padding:12px 18px;border-radius:10px;font-size:0.82rem;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.12);display:flex;align-items:center;gap:10px;animation:slideInRight 0.3s ease;max-width:320px;`;
  toast.innerHTML = `<span style="color:${colors[type]};font-size:1rem">${type==='success'?'✓':type==='error'?'✕':type==='warning'?'⚠':'ℹ'}</span>${msg}`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(20px)'; toast.style.transition = '0.3s'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// ── CONFIRM DIALOG ──
function confirmAction(msg, cb) {
  if (confirm(msg)) cb();
}

// ── TABS ──
function initTabs(containerSelector) {
  document.querySelectorAll(containerSelector + ' .tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll(containerSelector + ' .tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
}

// ── SIDEBAR NAVIGATION ──
function initSidebar() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const page = item.dataset.page;
      if (page) {
        document.querySelectorAll('.dash-page').forEach(p => p.style.display = 'none');
        const target = document.getElementById('page-' + page);
        if (target) target.style.display = 'block';
      }
    });
  });
}

// ── LIVE CLOCK ──
function startClock(id) {
  const el = document.getElementById(id);
  if (!el) return;
  setInterval(() => {
    el.textContent = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }, 1000);
}

// CSS animation for toast
const style = document.createElement('style');
style.textContent = `@keyframes slideInRight{from{transform:translateX(20px);opacity:0}to{transform:translateX(0);opacity:1}}`;
document.head.appendChild(style);
