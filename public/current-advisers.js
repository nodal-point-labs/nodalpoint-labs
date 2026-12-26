
function setupTheme() {
  const btn = document.getElementById('themeBtn'), html = document.documentElement;
  const sync = () => {
    const l = html.classList.contains('light'), t = l ? 'Switch to dark mode' : 'Switch to light mode';
    document.querySelectorAll('#themeBtn,#themeBtnM').forEach((b) => { b.setAttribute('aria-label', t); b.title = t; });
    document.querySelectorAll('[data-theme-lbl]').forEach((el) => { el.textContent = l ? 'Dark mode' : 'Light mode'; });
  };
  document.querySelectorAll('#themeBtn,#themeBtnM').forEach((b) => b.addEventListener('click', () => { const l = html.classList.toggle('light'); try { localStorage.setItem('np-theme', l ? 'light' : 'dark'); } catch (e) {} sync(); }));
  sync();
}
setupTheme();
document.querySelectorAll('[data-spot]').forEach((el) => el.addEventListener('mousemove', (e) => { const b = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - b.left) + 'px'); el.style.setProperty('--my', (e.clientY - b.top) + 'px'); }));

