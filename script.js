// Portfolio configuration: replace these placeholders before publishing.
const CONFIG = {
  email: '', // e.g. 'hello@example.com' — leave empty until configured
  githubUrl: '' // e.g. 'https://github.com/your-username'
};

document.getElementById('year').textContent = new Date().getFullYear();
const menu = document.querySelector('.menu');
const nav = document.getElementById('navigation');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));
if (CONFIG.githubUrl) {
  document.querySelectorAll('[data-placeholder-link]').forEach(link => {
    link.href = CONFIG.githubUrl;
    link.removeAttribute('data-placeholder-link');
  });
}
const emailButton = document.getElementById('copy-email');
if (CONFIG.email) {
  emailButton.textContent = 'Copy email';
  emailButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.email);
      emailButton.textContent = 'Email copied ✓';
    } catch {
      emailButton.textContent = CONFIG.email;
    }
  });
} else {
  emailButton.disabled = true;
  emailButton.title = 'Set your email in script.js first';
}
