const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.textContent = open ? 'Close Menu' : 'Open Menu';
  menuToggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.textContent = 'Open Menu';
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const filters = document.querySelectorAll('.filter');
const rows = document.querySelectorAll('.price-row');
filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    rows.forEach((row) => {
      const visible = filter === 'all' || row.dataset.category === filter;
      row.style.display = visible ? 'grid' : 'none';
    });
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: .15 });

document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

document.querySelector('.booking-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  event.currentTarget.querySelector('.form-note').textContent = 'Demo booking received. Connect this form to your booking provider.';
});
