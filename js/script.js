document.addEventListener('contextmenu', function (e) {
  e.preventDefault();
  return false;
});

document.addEventListener('mousedown', function (e) {
  if (e.button === 2) {
    e.preventDefault();
    return false;
  }
});

document.addEventListener('mouseup', function (e) {
  if (e.button === 2) {
    e.preventDefault();
    return false;
  }
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'i') || (e.ctrlKey && e.key.toLowerCase() === 'u')) {
    e.preventDefault();
  }
});

const loadingScreen = document.getElementById('loading-screen');
const themeToggle = document.getElementById('theme-toggle');
const audioToggle = document.getElementById('audio-toggle');
const backgroundToggle = document.getElementById('background-toggle');
const ownerAccessBtn = document.getElementById('owner-access-btn');
const ownerModal = document.getElementById('owner-modal');
const ownerSubmit = document.getElementById('owner-submit');
const ownerCancel = document.getElementById('owner-cancel');
const ownerPasswordInput = document.getElementById('owner-password');
const ownerMessage = document.getElementById('owner-message');
const ownerSave = document.getElementById('owner-save');
const ownerNameInput = document.getElementById('owner-name-input');
const ownerBioInput = document.getElementById('owner-bio-input');
const ownerLogoInput = document.getElementById('owner-logo-input');
const profileLogo = document.getElementById('profile-logo');
const siteOwnerName = document.getElementById('site-owner-name');
const ownerBio = document.getElementById('owner-bio');
const siteTitle = document.getElementById('site-title');
const form = document.querySelector('.register-form');
const formMessage = document.getElementById('form-message');
const visitorCount = document.getElementById('visitor-count');
const cursor = document.querySelector('.custom-cursor');
const particles = document.getElementById('particles');
const downloadBtn = document.getElementById('download-btn');
let cursorRaf = null;
let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;
const aiInputMain = document.getElementById('ai-input-main');
const aiSendMain = document.getElementById('ai-send-main');
const aiChatMain = document.getElementById('ai-chat-main');
const aiInputSidebar = document.getElementById('ai-input-sidebar');
const aiSendSidebar = document.getElementById('ai-send-sidebar');
const aiChatSidebar = document.getElementById('ai-chat-sidebar');

window.addEventListener('load', function () {
  document.body.classList.add('site-loaded');
  setTimeout(function () {
    loadingScreen.classList.add('hidden');
  }, 1200);
});

if (visitorCount) {
  const count = Number(localStorage.getItem('visitor-count') || 0) + 1;
  localStorage.setItem('visitor-count', count);
  visitorCount.textContent = count;
}

if (themeToggle) {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
  }
  themeToggle.addEventListener('click', function () {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    themeToggle.textContent = isLight ? '☀️' : '🌙';
  });
  themeToggle.textContent = document.body.classList.contains('light-theme') ? '☀️' : '🌙';
}

let audioElement = null;
let musicPlaying = false;

function stopMusic() {
  if (audioElement) {
    audioElement.pause();
    audioElement.currentTime = 0;
  }
  musicPlaying = false;
  if (audioToggle) {
    audioToggle.textContent = '🎵';
  }
}

function startMusic() {
  if (!audioElement) {
    audioElement = new Audio('audio/odio.pgf.mp3');
    audioElement.loop = true;
    audioElement.volume = 0.35;
  }

  audioElement.play().catch(function () {});
  musicPlaying = true;
  if (audioToggle) {
    audioToggle.textContent = '🔊';
  }
}

if (audioToggle) {
  audioToggle.style.display = 'inline-flex';
  audioToggle.addEventListener('click', function () {
    if (musicPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  });
}

if (downloadBtn) {
  downloadBtn.addEventListener('click', function () {
    const link = document.createElement('a');
    link.href = window.location.href;
    link.download = 'mr-uzumaki-abdullah-site.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}

function toggleBackgroundEffects() {
  document.body.classList.toggle('background-effects-off');
  const isOff = document.body.classList.contains('background-effects-off');
  localStorage.setItem('background-effects', isOff ? 'off' : 'on');
  if (backgroundToggle) {
    backgroundToggle.textContent = isOff ? '✨' : '💫';
  }
}

if (backgroundToggle) {
  const savedBg = localStorage.getItem('background-effects');
  if (savedBg === 'off') {
    document.body.classList.add('background-effects-off');
  }
  backgroundToggle.addEventListener('click', toggleBackgroundEffects);
  backgroundToggle.textContent = document.body.classList.contains('background-effects-off') ? '✨' : '💫';
}

function openOwnerModal() {
  if (ownerModal) {
    ownerModal.classList.add('active');
    ownerModal.setAttribute('aria-hidden', 'false');
    ownerPasswordInput.value = '';
    ownerMessage.textContent = '';
  }
}

function closeOwnerModal() {
  if (ownerModal) {
    ownerModal.classList.remove('active');
    ownerModal.setAttribute('aria-hidden', 'true');
  }
}

if (ownerAccessBtn) {
  ownerAccessBtn.addEventListener('click', openOwnerModal);
}

if (ownerCancel) {
  ownerCancel.addEventListener('click', closeOwnerModal);
}

if (ownerSubmit) {
  ownerSubmit.addEventListener('click', function () {
    if (ownerPasswordInput.value === 'abdullah2026') {
      document.body.classList.add('owner-unlocked');
      ownerMessage.textContent = 'Access granted';
      setTimeout(closeOwnerModal, 600);
    } else {
      ownerMessage.textContent = 'Wrong password';
    }
  });
}

if (ownerSave) {
  ownerSave.addEventListener('click', function () {
    if (!document.body.classList.contains('owner-unlocked')) {
      ownerMessage.textContent = 'Unlock first';
      return;
    }
    if (ownerNameInput.value.trim()) {
      siteOwnerName.textContent = ownerNameInput.value.trim();
      siteTitle.textContent = ownerNameInput.value.trim();
      localStorage.setItem('owner-name', ownerNameInput.value.trim());
    }
    if (ownerBioInput.value.trim()) {
      ownerBio.textContent = ownerBioInput.value.trim();
      localStorage.setItem('owner-bio', ownerBioInput.value.trim());
    }
    if (ownerLogoInput.files && ownerLogoInput.files[0]) {
      const reader = new FileReader();
      reader.onload = function (e) {
        profileLogo.src = e.target.result;
        localStorage.setItem('owner-logo', e.target.result);
      };
      reader.readAsDataURL(ownerLogoInput.files[0]);
    }
    ownerNameInput.value = '';
    ownerBioInput.value = '';
    ownerLogoInput.value = '';
  });
}

const savedOwnerName = localStorage.getItem('owner-name');
const savedOwnerBio = localStorage.getItem('owner-bio');
const savedOwnerLogo = localStorage.getItem('owner-logo');
if (savedOwnerName) {
  siteOwnerName.textContent = savedOwnerName;
  siteTitle.textContent = savedOwnerName;
}
if (savedOwnerBio) {
  ownerBio.textContent = savedOwnerBio;
}
if (savedOwnerLogo) {
  profileLogo.src = savedOwnerLogo;
}

function addChatMessage(chatBox, text, type) {
  const msg = document.createElement('div');
  msg.className = 'message ' + type;
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function askAi(question, chatBox) {
  const lower = question.toLowerCase();
  let answer = 'I can help with your gaming site updates, tournament info, and community support.';
  if (lower.includes('game') || lower.includes('free fire')) {
    answer = 'Free Fire Max is ready for action with fast squad matches and tournament support.';
  } else if (lower.includes('tournament') || lower.includes('register')) {
    answer = 'You can register through the tournament section and contact me for support.';
  } else if (lower.includes('gallery') || lower.includes('photo')) {
    answer = 'Your gallery is enhanced with sharper, zoom-friendly cards and a cleaner presentation.';
  } else if (lower.includes('security') || lower.includes('hacked') || lower.includes('protect')) {
    answer = 'The site now uses stronger content protection, password guarded owner controls, and safer links.';
  }
  addChatMessage(chatBox, answer, 'ai');
}

function handleAiSend(input, button, chatBox) {
  if (!input || !chatBox) return;
  const value = input.value.trim();
  if (!value) return;
  addChatMessage(chatBox, value, 'user');
  input.value = '';
  askAi(value, chatBox);
}

if (aiSendMain && aiInputMain && aiChatMain) {
  aiSendMain.addEventListener('click', function () {
    handleAiSend(aiInputMain, aiSendMain, aiChatMain);
  });
  aiInputMain.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAiSend(aiInputMain, aiSendMain, aiChatMain);
    }
  });
}

if (aiSendSidebar && aiInputSidebar && aiChatSidebar) {
  aiSendSidebar.addEventListener('click', function () {
    handleAiSend(aiInputSidebar, aiSendSidebar, aiChatSidebar);
  });
  aiInputSidebar.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAiSend(aiInputSidebar, aiSendSidebar, aiChatSidebar);
    }
  });
}

if (form && formMessage) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    formMessage.textContent = 'Registration received! We will contact you soon.';
    form.reset();
  });
}

if (cursor && !window.matchMedia('(pointer: coarse)').matches) {
  document.body.classList.add('cursor-hidden');
  function moveCursor(e) {
    cursorX = e.clientX;
    cursorY = e.clientY;
    if (!cursorRaf) {
      cursorRaf = requestAnimationFrame(function () {
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        cursorRaf = null;
      });
    }
  }
  document.addEventListener('mousemove', moveCursor);
  document.querySelectorAll('a, button, input, textarea, select, .card, .tour-card, .gallery-item').forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      cursor.classList.add('active');
    });
    el.addEventListener('mouseleave', function () {
      cursor.classList.remove('active');
    });
  });
}

if (particles) {
  for (let i = 0; i < 18; i++) {
    const dot = document.createElement('span');
    dot.className = 'particle';
    dot.style.left = Math.random() * 100 + '%';
    dot.style.top = Math.random() * 100 + '%';
    dot.style.animationDelay = Math.random() * 5 + 's';
    dot.style.opacity = String(0.3 + Math.random() * 0.7);
    particles.appendChild(dot);
  }
}

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach(function (item) {
  revealObserver.observe(item);
});
