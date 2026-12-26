const menu = document.querySelector('.menu');
const mobile = document.querySelector('.mobile-links');

if (menu && mobile) {
  menu.addEventListener('click', () => {
    const isOpen = mobile.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    menu.textContent = isOpen ? '×' : '☰';
  });
  mobile.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mobile.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation menu');
    menu.textContent = '☰';
  }));
}

document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = new Date().getFullYear();
});

function sendInquiry(event) {
  event.preventDefault();
  const form = new FormData(event.target);
  const subject = encodeURIComponent(form.get('subject') || 'Website Inquiry');
  const body = encodeURIComponent(
    `Name: ${form.get('name')}\nEmail: ${form.get('email')}\nPhone: ${form.get('phone') || ''}\n\n${form.get('message')}`
  );
  window.location.href = `mailto:azhar.inspireventures@gmail.com?subject=${subject}&body=${body}`;
}

// The homepage uses .top-bar; inner pages use .topbar. Handle both safely.
const topBar = document.querySelector('.top-bar, .topbar');
const mainHeader = document.querySelector('.header');
let lastScrollTop = 0;
if (topBar && mainHeader) {
  window.addEventListener('scroll', () => {
    const current = window.pageYOffset || document.documentElement.scrollTop;
    if (current <= 10) {
      topBar.classList.remove('hide');
      mainHeader.classList.remove('header-up');
    } else if (current > lastScrollTop) {
      topBar.classList.add('hide');
      mainHeader.classList.add('header-up');
    } else {
      topBar.classList.remove('hide');
      mainHeader.classList.remove('header-up');
    }
    lastScrollTop = current;
  }, { passive: true });
}
