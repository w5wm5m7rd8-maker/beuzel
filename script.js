// Mobiel menu
document.querySelectorAll('.nav-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.toggle('open');
  });
});

// Dropdown-menu's: aria-expanded bijhouden voor schermlezers
document.querySelectorAll('.nav-dropdown').forEach((dropdown) => {
  const toggle = dropdown.querySelector('.nav-dropdown-toggle');
  if (!toggle) return;
  toggle.setAttribute('aria-expanded', 'false');
  const open = () => toggle.setAttribute('aria-expanded', 'true');
  const close = () => toggle.setAttribute('aria-expanded', 'false');
  dropdown.addEventListener('mouseenter', open);
  dropdown.addEventListener('mouseleave', close);
  dropdown.addEventListener('focusin', open);
  dropdown.addEventListener('focusout', (e) => {
    if (!dropdown.contains(e.relatedTarget)) close();
  });
});

// Nav wordt steviger zodra je voorbij de hero scrollt
const navEl = document.querySelector('.nav');
if (navEl) {
  const setScrolled = () => navEl.classList.toggle('scrolled', window.scrollY > 40);
  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });
}

// Fade-in bij scrollen, gestaffeld per groep zodat kaarten na elkaar in beeld komen
const revealGroups = new Map();
document.querySelectorAll('.reveal').forEach((el) => {
  const group = revealGroups.get(el.parentElement) || [];
  group.push(el);
  revealGroups.set(el.parentElement, group);
});
revealGroups.forEach((group) => {
  group.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i * 90, 360)}ms`;
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// FAQ accordeon
document.querySelectorAll('.faq-item').forEach((item) => {
  const question = item.querySelector('.faq-question') || item;
  const answer = item.querySelector('.faq-answer');
  question.setAttribute('role', 'button');
  question.setAttribute('tabindex', '0');
  question.setAttribute('aria-expanded', 'false');

  const toggle = () => {
    const plus = item.querySelector('.plus');
    if (!answer) return;
    const open = answer.classList.contains('open');
    answer.classList.toggle('open', !open);
    question.setAttribute('aria-expanded', String(!open));
    if (plus) plus.textContent = open ? '+' : '−';
  };

  question.addEventListener('click', toggle);
  question.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });
});

// Blog-zoekbalk
const blogSearch = document.getElementById('blog-search');
if (blogSearch) {
  const posts = Array.from(document.querySelectorAll('.post-row'));
  const empty = document.getElementById('blog-empty');
  blogSearch.addEventListener('input', () => {
    const q = blogSearch.value.trim().toLowerCase();
    let visible = 0;
    posts.forEach((post) => {
      const text = post.textContent.toLowerCase();
      const match = text.includes(q);
      post.style.display = match ? '' : 'none';
      if (match) visible += 1;
    });
    if (empty) empty.style.display = visible === 0 ? 'block' : 'none';
  });
}

// Audiospeler (visualisaties)
const audioPlayer = document.getElementById('audio-player');
if (audioPlayer) {
  const audio = document.getElementById('audio-el');
  const playBtn = document.getElementById('audio-play-btn');
  const track = document.getElementById('audio-track');
  const fill = document.getElementById('audio-fill');
  const currentEl = document.getElementById('audio-current');
  const durationEl = document.getElementById('audio-duration');

  const formatTime = (s) => {
    if (!Number.isFinite(s)) return '0:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  };

  playBtn.addEventListener('click', () => {
    if (audio.paused) audio.play(); else audio.pause();
  });
  audio.addEventListener('play', () => audioPlayer.classList.add('playing'));
  audio.addEventListener('pause', () => audioPlayer.classList.remove('playing'));
  audio.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audio.duration);
  });
  audio.addEventListener('timeupdate', () => {
    currentEl.textContent = formatTime(audio.currentTime);
    fill.style.width = `${(audio.currentTime / audio.duration) * 100 || 0}%`;
  });
  audio.addEventListener('ended', () => audioPlayer.classList.remove('playing'));
  track.addEventListener('click', (e) => {
    const rect = track.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    if (Number.isFinite(audio.duration)) audio.currentTime = ratio * audio.duration;
  });
}

// Formulieren zonder backend: bevestig lokaal in plaats van in het niets te verdwijnen
document.querySelectorAll('.newsletter-form, .form-panel form').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const wrap = form.parentElement;
    const note = wrap.querySelector('.newsletter-note, .form-note');
    form.style.display = 'none';
    if (note) note.style.display = 'none';
    if (!wrap.querySelector('.form-success')) {
      const success = document.createElement('p');
      success.className = 'form-success';
      success.textContent = form.classList.contains('newsletter-form')
        ? 'Bedankt voor je aanmelding! Check je inbox om te bevestigen.'
        : 'Bedankt! Check je mail voor de kijklink en je cadeau.';
      wrap.appendChild(success);
    }
  });
});
