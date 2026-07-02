export const toast = {
  success: (message) => showToast(message, 'success'),
  error: (message) => showToast(message, 'error'),
  info: (message) => showToast(message, 'info'),
};

const showToast = (message, type) => {
  const existing = document.getElementById('sx-toast-container');
  const container = existing || (() => {
    const el = document.createElement('div');
    el.id = 'sx-toast-container';
    el.style.cssText = 'position:fixed;top:80px;right:20px;z-index:10000;display:flex;flex-direction:column;gap:8px;';
    document.body.appendChild(el);
    return el;
  })();

  const toast = document.createElement('div');
  const colors = { success: '#00ff88', error: '#ff3366', info: '#00d4ff' };
  toast.style.cssText = `
    padding: 12px 20px;
    background: rgba(13, 33, 55, 0.95);
    border: 1px solid ${colors[type]};
    border-left: 4px solid ${colors[type]};
    border-radius: 8px;
    color: #e8f4f8;
    font-family: Rajdhani, sans-serif;
    font-weight: 600;
    font-size: 0.95rem;
    box-shadow: 0 4px 20px rgba(0,0,0,0.4);
    animation: fadeInUp 0.3s ease;
    max-width: 360px;
  `;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
};
