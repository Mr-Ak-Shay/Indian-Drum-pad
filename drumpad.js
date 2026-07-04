// drumpad.js

// ─────────────────────────
// Audio Context
// ─────────────────────────

let ctx = null;

function getCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
  }

  if (ctx.state === 'suspended') {
    ctx.resume();
  }

  return ctx;
}

// ─────────────────────────
// Unlock Screen
// ─────────────────────────

document
  .getElementById('unlock-btn')
  .addEventListener('click', function () {

    const AC = window.AudioContext || window.webkitAudioContext;

    ctx = new AC();

    const buf = ctx.createBuffer(1, 1, 22050);

    const src = ctx.createBufferSource();

    src.buffer = buf;

    src.connect(ctx.destination);

    src.start(0);

    ctx.resume().then(function () {

      document.getElementById('unlock-screen').style.display = 'none';

      document.getElementById('app').style.display = 'flex';

    });

  });

// ─────────────────────────
// Instruments
// ─────────────────────────

const PADS = [

  {
    abbr: 'MR',
    name: 'Mridangam',
    key: 'Q',
    accent: '#d06c3f',
    freq: 110,
    type: 'mridangam'
  },

  {
    abbr: 'TB',
    name: 'Tabla',
    key: 'W',
    accent: '#7ca0d8',
    freq: 180,
    type: 'tabla'
  },

  {
    abbr: 'DB',
    name: 'Darbuka',
    key: 'E',
    accent: '#d89a45',
    freq: 140,
    type: 'darbuka'
  },

  {
    abbr: 'GH',
    name: 'Ghatam',
    key: 'R',
    accent: '#8c603d',
    freq: 220,
    type: 'ghatam'
  },

  {
    abbr: 'KJ',
    name: 'Kanjira',
    key: 'A',
    accent: '#90a84f',
    freq: 320,
    type: 'kanjira'
  },

  {
    abbr: 'CH',
    name: 'Chenda',
    key: 'S',
    accent: '#d85432',
    freq: 95,
    type: 'chenda'
  },

  {
    abbr: 'TV',
    name: 'Thavil',
    key: 'D',
    accent: '#d06c6c',
    freq: 120,
    type: 'thavil'
  },

  {
    abbr: 'DH',
    name: 'Dhol',
    key: 'F',
    accent: '#d8b04a',
    freq: 80,
    type: 'dhol'
  }

];

// ─────────────────────────

const STEPS = 16;

let seq = PADS.map(() => Array(STEPS).fill(false));

let step = 0;

let playing = false;

let timer = null;

// ─────────────────────────
// Sound Engine
// ─────────────────────────

function noiseBurst(c, duration) {

  const buffer =
    c.createBuffer(
      1,
      c.sampleRate * duration,
      c.sampleRate
    );

  const data = buffer.getChannelData(0);

  for (let i = 0; i < data.length; i++) {
    data[i] =
      (Math.random() * 2 - 1) *
      (1 - i / data.length);
  }

  return buffer;
}

function sound(type, freq, vol) {

  const c = getCtx();

  const g = c.createGain();

  g.gain.setValueAtTime(vol, c.currentTime);

  // ─────────────────────
  // Mridangam
  // ─────────────────────

  if (type === 'mridangam') {

    const o = c.createOscillator();

    o.type = 'sine';

    o.frequency.setValueAtTime(freq, c.currentTime);

    o.frequency.exponentialRampToValueAtTime(
      45,
      c.currentTime + 0.22
    );

    g.gain.exponentialRampToValueAtTime(
      0.001,
      c.currentTime + 0.24
    );

    o.connect(g);
    g.connect(c.destination);

    o.start();
    o.stop(c.currentTime + 0.25);

  }

  // ─────────────────────
  // Tabla
  // ─────────────────────

  else if (type === 'tabla') {

    const o = c.createOscillator();

    o.type = 'triangle';

    o.frequency.setValueAtTime(freq, c.currentTime);

    o.frequency.exponentialRampToValueAtTime(
      70,
      c.currentTime + 0.14
    );

    g.gain.exponentialRampToValueAtTime(
      0.001,
      c.currentTime + 0.18
    );

    o.connect(g);
    g.connect(c.destination);

    o.start();
    o.stop(c.currentTime + 0.18);

  }

  // ─────────────────────
  // Darbuka
  // ─────────────────────

  else if (type === 'darbuka') {

    const o = c.createOscillator();

    o.type = 'square';

    o.frequency.setValueAtTime(freq, c.currentTime);

    o.frequency.exponentialRampToValueAtTime(
      55,
      c.currentTime + 0.12
    );

    g.gain.exponentialRampToValueAtTime(
      0.001,
      c.currentTime + 0.14
    );

    o.connect(g);
    g.connect(c.destination);

    o.start();
    o.stop(c.currentTime + 0.14);

  }

  // ─────────────────────
  // Ghatam
  // ─────────────────────

  else if (type === 'ghatam') {

    const o = c.createOscillator();

    o.type = 'triangle';

    o.frequency.setValueAtTime(freq, c.currentTime);

    o.frequency.exponentialRampToValueAtTime(
      100,
      c.currentTime + 0.12
    );

    g.gain.exponentialRampToValueAtTime(
      0.001,
      c.currentTime + 0.14
    );

    o.connect(g);
    g.connect(c.destination);

    o.start();
    o.stop(c.currentTime + 0.15);

  }

  // ─────────────────────
  // Kanjira
  // ─────────────────────

  else if (type === 'kanjira') {

    const s = c.createBufferSource();

    s.buffer = noiseBurst(c, 0.08);

    const f = c.createBiquadFilter();

    f.type = 'highpass';

    f.frequency.value = 4000;

    s.connect(f);

    f.connect(g);

    g.connect(c.destination);

    g.gain.exponentialRampToValueAtTime(
      0.001,
      c.currentTime + 0.08
    );

    s.start();

  }

  // ─────────────────────
  // Chenda
  // ─────────────────────

  else if (type === 'chenda') {

    const o = c.createOscillator();

    o.type = 'square';

    o.frequency.setValueAtTime(freq, c.currentTime);

    o.frequency.exponentialRampToValueAtTime(
      40,
      c.currentTime + 0.1
    );

    g.gain.exponentialRampToValueAtTime(
      0.001,
      c.currentTime + 0.12
    );

    o.connect(g);

    g.connect(c.destination);

    o.start();

    o.stop(c.currentTime + 0.12);

  }

  // ─────────────────────
  // Thavil
  // ─────────────────────

  else if (type === 'thavil') {

    const o = c.createOscillator();

    o.type = 'sawtooth';

    o.frequency.setValueAtTime(freq, c.currentTime);

    o.frequency.exponentialRampToValueAtTime(
      45,
      c.currentTime + 0.18
    );

    g.gain.exponentialRampToValueAtTime(
      0.001,
      c.currentTime + 0.2
    );

    o.connect(g);

    g.connect(c.destination);

    o.start();

    o.stop(c.currentTime + 0.2);

  }

  // ─────────────────────
  // Dhol
  // ─────────────────────

  else if (type === 'dhol') {

    const o = c.createOscillator();

    o.type = 'sine';

    o.frequency.setValueAtTime(freq, c.currentTime);

    o.frequency.exponentialRampToValueAtTime(
      30,
      c.currentTime + 0.25
    );

    g.gain.exponentialRampToValueAtTime(
      0.001,
      c.currentTime + 0.28
    );

    o.connect(g);

    g.connect(c.destination);

    o.start();

    o.stop(c.currentTime + 0.28);

  }

}

// ─────────────────────────
// Helpers
// ─────────────────────────

const getVol = () =>
  parseFloat(document.getElementById('vol').value);

const getBPM = () =>
  parseInt(document.getElementById('bpm').value);

// ─────────────────────────
// Pad Hit
// ─────────────────────────

function hit(i) {

  sound(
    PADS[i].type,
    PADS[i].freq,
    getVol()
  );

  const el =
    document.querySelectorAll('.pad')[i];

  if (!el) return;

  el.classList.add('hit');

  setTimeout(() => {
    el.classList.remove('hit');
  }, 110);

}

// ─────────────────────────
// Build Pads
// ─────────────────────────

const grid =
  document.getElementById('pad-grid');

PADS.forEach((p, i) => {

  const el =
    document.createElement('div');

  el.className = 'pad';

  el.style.setProperty(
    '--accent',
    p.accent
  );

  el.innerHTML = `
    <span class="pad-abbr">${p.abbr}</span>
    <span class="pad-name">${p.name}</span>
    <span class="pad-key">${p.key}</span>
  `;

  el.addEventListener(
    'mousedown',
    () => hit(i)
  );

  el.addEventListener(
    'touchstart',
    e => {
      e.preventDefault();
      hit(i);
    },
    { passive: false }
  );

  grid.appendChild(el);

});

// ─────────────────────────
// Build Sequencer
// ─────────────────────────

const seqEl =
  document.getElementById('sequencer');

PADS.forEach((p, i) => {

  const row =
    document.createElement('div');

  row.className = 'seq-row';

  const lbl =
    document.createElement('span');

  lbl.className = 'seq-lbl';

  lbl.textContent = p.abbr;

  row.appendChild(lbl);

  for (let s = 0; s < STEPS; s++) {

    if (s === 4 || s === 8 || s === 12) {

      const div =
        document.createElement('div');

      div.className = 'divider';

      row.appendChild(div);

    }

    const b =
      document.createElement('div');

    b.className = 'beat';

    b.dataset.r = i;
    b.dataset.s = s;

    b.addEventListener('click', () => {

      seq[i][s] = !seq[i][s];

      b.classList.toggle(
        'on',
        seq[i][s]
      );

    });

    row.appendChild(b);

  }

  seqEl.appendChild(row);

});

// ─────────────────────────
// Sequencer Playback
// ─────────────────────────

function tick() {

  const prev =
    (step - 1 + STEPS) % STEPS;

  document
    .querySelectorAll('.beat')
    .forEach(b => {

      const r = +b.dataset.r;
      const s = +b.dataset.s;

      if (s === prev) {

        b.classList.toggle(
          'on',
          seq[r][s]
        );

        b.classList.remove('playing');

      }

      if (s === step) {
        b.classList.add('playing');
      }

    });

  PADS.forEach((_, i) => {

    if (seq[i][step]) {
      hit(i);
    }

  });

  step = (step + 1) % STEPS;

}

function startSeq() {

  timer = setInterval(
    tick,
    Math.round(60000 / getBPM() / 4)
  );

}

function stopSeq() {

  clearInterval(timer);

  timer = null;

  step = 0;

  document
    .querySelectorAll('.beat')
    .forEach(b => {
      b.classList.remove('playing');
    });

}

// ─────────────────────────
// Buttons
// ─────────────────────────

document
  .getElementById('play-btn')
  .addEventListener('click', () => {

    playing = !playing;

    const btn =
      document.getElementById('play-btn');

    btn.textContent =
      playing ? 'Stop' : 'Play';

    btn.classList.toggle(
      'active',
      playing
    );

    playing
      ? startSeq()
      : stopSeq();

  });

document
  .getElementById('clear-btn')
  .addEventListener('click', () => {

    seq =
      PADS.map(() =>
        Array(STEPS).fill(false)
      );

    document
      .querySelectorAll('.beat')
      .forEach(b => {
        b.classList.remove('on');
      });

  });

document
  .getElementById('bpm')
  .addEventListener('input', e => {

    document
      .getElementById('bpm-out')
      .textContent = e.target.value;

    if (playing) {

      stopSeq();

      startSeq();

    }

  });

// ─────────────────────────
// Keyboard
// ─────────────────────────

const km = {};

PADS.forEach((p, i) => {
  km[p.key.toLowerCase()] = i;
});

document.addEventListener('keydown', e => {

  if (e.repeat) return;

  const i =
    km[e.key.toLowerCase()];

  if (i !== undefined) {
    hit(i);
  }

});