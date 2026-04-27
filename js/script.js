// Theme toggle
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('themeToggle');
  if (btn) btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('hc-theme', next);
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    if (!localStorage.getItem('hc-theme')) {
      root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
  });
})();

// Hero compare slider
(function () {
  var hero = document.getElementById('heroCompareSlider');
  var after = document.getElementById('heroCompareAfter');
  var handle = document.getElementById('heroCompareHandle');
  if (!hero || !after || !handle) return;
  var dragging = false;

  function setPos(clientX) {
    var rect = hero.getBoundingClientRect();
    var pct = Math.max(0.02, Math.min(0.98, (clientX - rect.left) / rect.width));
    var p = pct * 100;
    after.style.clipPath = 'inset(0 0 0 ' + p + '%)';
    handle.style.left = p + '%';
  }

  hero.addEventListener('mousedown', function (e) {
    dragging = true; setPos(e.clientX); e.preventDefault();
  });
  window.addEventListener('mousemove', function (e) { if (dragging) setPos(e.clientX); });
  window.addEventListener('mouseup', function () { dragging = false; });
  hero.addEventListener('touchstart', function (e) {
    dragging = true; setPos(e.touches[0].clientX);
  }, { passive: true });
  window.addEventListener('touchmove', function (e) {
    if (dragging) { setPos(e.touches[0].clientX); e.preventDefault(); }
  }, { passive: false });
  window.addEventListener('touchend', function () { dragging = false; });

  setTimeout(function () {
    var pts = [50, 28, 72, 50], i = 0;
    (function tick() {
      if (i >= pts.length) return;
      var p = pts[i++];
      after.style.transition = handle.style.transition = 'clip-path 0.55s ease, left 0.55s ease';
      after.style.clipPath = 'inset(0 0 0 ' + p + '%)';
      handle.style.left = p + '%';
      setTimeout(function () { after.style.transition = handle.style.transition = ''; tick(); }, 650);
    })();
  }, 800);
})();

// Our Work compare slider
(function () {
  var slider = document.getElementById('compareSlider');
  var after = document.getElementById('compareAfter');
  var handle = document.getElementById('compareHandle');
  if (!slider) return;
  var dragging = false;

  function setPos(clientX) {
    var rect = slider.getBoundingClientRect();
    var pct = Math.max(0.03, Math.min(0.97, (clientX - rect.left) / rect.width));
    var p = pct * 100;
    after.style.clipPath = 'inset(0 0 0 ' + p + '%)';
    handle.style.left = p + '%';
  }

  slider.addEventListener('mousedown', function (e) { dragging = true; setPos(e.clientX); e.preventDefault(); });
  window.addEventListener('mousemove', function (e) { if (dragging) setPos(e.clientX); });
  window.addEventListener('mouseup', function () { dragging = false; });
  slider.addEventListener('touchstart', function (e) { dragging = true; setPos(e.touches[0].clientX); }, { passive: true });
  window.addEventListener('touchmove', function (e) { if (dragging) { setPos(e.touches[0].clientX); e.preventDefault(); } }, { passive: false });
  window.addEventListener('touchend', function () { dragging = false; });

  setTimeout(function () {
    var steps = [{ p: 50 }, { p: 35 }, { p: 65 }, { p: 50 }], i = 0;
    (function step() {
      if (i >= steps.length) return;
      var p = steps[i++].p;
      after.style.transition = handle.style.transition = 'clip-path 0.45s ease, left 0.45s ease';
      after.style.clipPath = 'inset(0 0 0 ' + p + '%)';
      handle.style.left = p + '%';
      setTimeout(function () {
        after.style.transition = handle.style.transition = '';
        step();
      }, 500);
    })();
  }, 900);
})();

// Photo upload simulation
var photoCount = 0;
function simulateUpload() {
  if (photoCount >= 6) return;
  photoCount++;
  var previews = document.getElementById('previews');
  var chip = document.createElement('div');
  chip.className = 'photo-preview';
  chip.textContent = 'IMG ' + photoCount;
  previews.appendChild(chip);
}

// Consultation form submit
function handleSubmit(e) {
  e.preventDefault();
  var btn = e.target.querySelector('.form-submit');
  var original = btn.innerHTML;
  btn.innerHTML = '✓ Sent — we\'ll be in touch within 2 hours';
  btn.style.background = 'var(--green)';
  setTimeout(function () {
    btn.innerHTML = original;
    btn.style.background = '';
    e.target.reset();
    document.getElementById('previews').innerHTML = '';
    photoCount = 0;
  }, 3500);
}

// Chat widget
function toggleChat() {
  document.getElementById('chatPanel').classList.toggle('open');
}

var botScript = [
  "Got it. Tell me a bit more — what's the address, and what timeline are you working with?",
  "Thanks. Any photos, recent quotes, or inspection reports we should see ahead of time?",
  "Perfect. What's the best phone number to reach you? We'll have someone follow up within the hour to schedule your free consultation."
];
var botStep = 0;

function sendChat() {
  var input = document.getElementById('chatInput');
  var body = document.getElementById('chatBody');
  if (!input.value.trim()) return;
  var userMsg = document.createElement('div');
  userMsg.className = 'chat-msg user';
  userMsg.textContent = input.value;
  body.appendChild(userMsg);
  input.value = '';
  body.scrollTop = body.scrollHeight;
  setTimeout(function () {
    var botMsg = document.createElement('div');
    botMsg.className = 'chat-msg bot';
    botMsg.textContent = botScript[botStep] || "Got it — we'll have someone reach out shortly to set up your consultation.";
    body.appendChild(botMsg);
    botStep = Math.min(botStep + 1, botScript.length);
    body.scrollTop = body.scrollHeight;
  }, 700);
}
