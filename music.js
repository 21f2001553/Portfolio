/* Optional ambient soundtrack: a soft synth pad with a light flute line,
   generated live with the Web Audio API. Muted until the visitor turns it on. */
(() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  const theme = document.getElementById('theme');
  if (!AC || !theme) return;

  const OFF = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';
  const ON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.5a8 8 0 0 1 0 11"/></svg>';
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'ib'; btn.id = 'snd';
  btn.setAttribute('aria-pressed', 'false');
  btn.setAttribute('aria-label', 'Play background music');
  btn.title = 'Background music';
  btn.innerHTML = OFF;
  theme.before(btn);
  const st = document.createElement('style');
  st.textContent = '#snd[aria-pressed=true]{color:var(--orgd);border-color:color-mix(in srgb,var(--org) 45%,var(--line))}#snd[aria-pressed=true] svg{animation:sndp 2.4s ease-in-out infinite}@keyframes sndp{50%{transform:scale(1.08)}}@media(prefers-reduced-motion:reduce){#snd svg{animation:none!important}}';
  document.head.appendChild(st);

  let ctx, master, padBus, fluteBus, timer, playing = false;
  const VOL = 0.28;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  function reverb(c, secs) {
    const len = c.sampleRate * secs, buf = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    const cv = c.createConvolver(); cv.buffer = buf; return cv;
  }

  function setup() {
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp); comp.connect(ctx.destination);
    const rv = reverb(ctx, 4.5), wet = ctx.createGain(); wet.gain.value = 0.55;
    rv.connect(wet); wet.connect(master);
    padBus = ctx.createGain(); padBus.gain.value = 0.5;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = 0.4;
    const lfo = ctx.createOscillator(), lfoG = ctx.createGain();
    lfo.frequency.value = 0.05; lfoG.gain.value = 350; lfo.connect(lfoG); lfoG.connect(lp.frequency); lfo.start();
    padBus.connect(lp); lp.connect(master); lp.connect(rv);
    fluteBus = ctx.createGain(); fluteBus.gain.value = 0.32;
    fluteBus.connect(master); fluteBus.connect(rv);
  }

  // D major-ish calm progression: Dmaj9, Bm7, Gmaj7, Aadd9 (MIDI notes)
  const CHORDS = [[50, 57, 64, 66, 69], [47, 54, 62, 66, 69], [43, 55, 59, 62, 66], [45, 52, 59, 64, 69]];
  const SCALE = [74, 76, 78, 81, 83, 86, 88]; // D major pentatonic, flute range
  const BAR = 8; // seconds per chord
  let step = 0, nextT = 0;

  function padChord(notes, t) {
    notes.forEach((m, i) => {
      [-6, 6].forEach(det => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = i === 0 ? 'sine' : 'triangle';
        o.frequency.value = hz(m); o.detune.value = det;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(i === 0 ? 0.11 : 0.05, t + 3);
        g.gain.setValueAtTime(i === 0 ? 0.11 : 0.05, t + BAR - 0.5);
        g.gain.linearRampToValueAtTime(0, t + BAR + 3);
        o.connect(g); g.connect(padBus); o.start(t); o.stop(t + BAR + 3.2);
      });
    });
  }

  function fluteNote(m, t, dur) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = hz(m);
    const vib = ctx.createOscillator(), vg = ctx.createGain();
    vib.frequency.value = 5.2; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(hz(m) * 0.006, t + dur * 0.5);
    vib.connect(vg); vg.connect(o.frequency);
    const h = ctx.createOscillator(), hg = ctx.createGain();
    h.type = 'sine'; h.frequency.value = hz(m) * 2; hg.gain.value = 0.12; h.connect(hg); hg.connect(g);
    // breath
    const nb = ctx.createBuffer(1, ctx.sampleRate * 0.4, ctx.sampleRate), nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = (Math.random() * 2 - 1) * (1 - i / nd.length);
    const ns = ctx.createBufferSource(), nf = ctx.createBiquadFilter(), ng = ctx.createGain();
    ns.buffer = nb; nf.type = 'bandpass'; nf.frequency.value = hz(m) * 2; nf.Q.value = 1.2; ng.gain.value = 0.05;
    ns.connect(nf); nf.connect(ng); ng.connect(fluteBus);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.22, t + 0.18);
    g.gain.setValueAtTime(0.2, t + dur * 0.7);
    g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(g); g.connect(fluteBus);
    [o, vib, h].forEach(x => { x.start(t); x.stop(t + dur + 0.1); }); ns.start(t);
  }

  function phrase(t) {
    // a short, unhurried pentatonic phrase that drifts by step
    let idx = 1 + Math.floor(Math.random() * 4), time = t + 0.6 + Math.random() * 1.2;
    const n = 3 + Math.floor(Math.random() * 3);
    for (let k = 0; k < n; k++) {
      const dur = k === n - 1 ? 2.4 : [0.8, 1.2, 1.6][Math.floor(Math.random() * 3)];
      fluteNote(SCALE[idx], time, dur);
      time += dur * 0.95;
      idx = Math.max(0, Math.min(SCALE.length - 1, idx + [-2, -1, 1, 1, 2][Math.floor(Math.random() * 5)]));
    }
  }

  function schedule() {
    while (nextT < ctx.currentTime + 4) {
      padChord(CHORDS[step % CHORDS.length], nextT);
      if (step % 2 === 1 || Math.random() < 0.35) phrase(nextT);
      nextT += BAR; step++;
    }
  }

  async function toggle() {
    if (!ctx) setup();
    playing = !playing;
    btn.setAttribute('aria-pressed', String(playing));
    btn.setAttribute('aria-label', playing ? 'Mute background music' : 'Play background music');
    btn.innerHTML = playing ? ON : OFF;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    if (playing) {
      await ctx.resume();
      if (nextT < ctx.currentTime) nextT = ctx.currentTime + 0.05;
      schedule(); timer = setInterval(schedule, 1000);
      master.gain.linearRampToValueAtTime(VOL, ctx.currentTime + 2.5);
    } else {
      master.gain.linearRampToValueAtTime(0, now + 1.2);
      clearInterval(timer);
      setTimeout(() => { if (!playing) ctx.suspend(); }, 1400);
    }
  }
  btn.addEventListener('click', toggle);
  document.addEventListener('visibilitychange', () => {
    if (!ctx || !playing) return;
    document.hidden ? ctx.suspend() : ctx.resume();
  });
})();
