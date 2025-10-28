// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('primary-menu');
if (toggle && menu){
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Smooth scroll for in-page anchors
document.addEventListener('click', (e) => {
  const target = e.target;
  if (target instanceof Element && target.matches('a[href^="#"]')){
    const href = target.getAttribute('href');
    if (href && href.length > 1){
      const el = document.querySelector(href);
      if (el){
        e.preventDefault();
        el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    }
  }
});

// Footer year
const yearEl = document.getElementById('year');
if (yearEl){
  yearEl.textContent = String(new Date().getFullYear());
}

// Lightweight form validation + fake submit
const form = document.querySelector('.contact-form');
const note = document.querySelector('.form-note');
if (form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    if (!name){
      note.textContent = '이름을 입력해 주세요.';
      note.style.color = '#fca5a5';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      note.textContent = '올바른 이메일 주소를 입력해 주세요.';
      note.style.color = '#fca5a5';
      return;
    }
    note.textContent = '요청이 전송되었습니다. 곧 연락드리겠습니다!';
    note.style.color = '#a7f3d0';
    form.reset();
  });
}


