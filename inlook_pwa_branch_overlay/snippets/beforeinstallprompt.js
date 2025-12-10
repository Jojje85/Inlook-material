
// beforeinstallprompt (lägg denna <script> efter din app-bundle)
let deferredPrompt = null;
const installBtn = document.getElementById('installBtn');
const installBanner = document.getElementById('installBanner');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (installBanner) installBanner.style.display = 'block';
  if (installBtn) installBtn.disabled = false;
});
installBtn && installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  await deferredPrompt.prompt();
  deferredPrompt = null;
  if (installBanner) installBanner.style.display = 'none';
});
window.addEventListener('appinstalled', () => {
  if (installBanner) installBanner.style.display = 'none';
});
