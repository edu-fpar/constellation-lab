/* Constellation Lab · voix et sous-titres du mode cinéma.
   Voice : les voix du navigateur (Web Speech API, rien n'est envoyé par l'appli).
   Narrator : lit un texte phrase par phrase et le tape en sous-titre au rythme de la voix ;
   sans voix, le tape à vitesse de lecture. start() renvoie une promesse résolue à la fin
   (true) ou à l'arrêt (false). */
(function (G) {
  'use strict';
  const synth = G.speechSynthesis, ok = !!(synth && G.SpeechSynthesisUtterance);
  const LOCALE = { fr: 'fr-FR', en: 'en-GB', es: 'es-ES' };

  const Voice = {
    ok,
    all() { return ok ? synth.getVoices() : []; },
    list(lang) {
      const v = Voice.all().filter(x => x.lang.toLowerCase().startsWith(lang));
      const score = x => (/natural|online|neural/i.test(x.name) ? 0 : /google|premium|enhanced/i.test(x.name) ? 1 : 2);
      return v.sort((a, b) => score(a) - score(b) || a.name.localeCompare(b.name));
    },
    pick(uri, lang) { const l = Voice.list(lang); return l.find(x => x.voiceURI === uri) || l[0] || null; },
    onChange(fn) { if (ok) synth.addEventListener ? synth.addEventListener('voiceschanged', fn) : (synth.onvoiceschanged = fn); },
    /** Lit une phrase ; cb.word(fin du mot lu), cb.end(). Renvoie l'énoncé. */
    say(text, o, cb) {
      const u = new SpeechSynthesisUtterance(text), v = Voice.pick(o.uri, o.lang);
      if (v) u.voice = v; u.lang = v ? v.lang : (LOCALE[o.lang] || o.lang); u.rate = o.rate || 1;
      u.onboundary = e => { if (cb.word && e.name !== 'sentence') { const m = text.slice(e.charIndex).match(/^\S+/); cb.word(e.charIndex + (m ? m[0].length : 0)); } };
      u.onend = () => cb.end && cb.end(true);
      u.onerror = e => cb.end && cb.end(e.error !== 'interrupted' && e.error !== 'canceled' ? 'erreur' : false);
      Voice.keep = u; synth.resume(); synth.speak(u); return u;
    },
    stop() { if (ok) synth.cancel(); }
  };
  if (ok) synth.getVoices();

  const split = t => (String(t).match(/[^.!?…]+(?:[.!?…]+[»"”)]*|$)/g) || []).map(s => s.trim()).filter(Boolean);
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

  class Narrator {
    constructor(el) { this.el = el; this.tok = 0; this.raf = 0; }
    stop() { this.tok++; Voice.stop(); cancelAnimationFrame(this.raf); clearTimeout(this.t); if (this.res) { const r = this.res; this.res = null; r(false); } }
    hide() { this.el.classList.remove('show'); }
    /** o : { voice, subs, uri, rate, lang } */
    start(text, o) {
      this.stop(); const tok = this.tok, sents = split(text);
      if (!sents.length || (!o.voice && !o.subs)) { this.hide(); return Promise.resolve(true); }
      let useVoice = o.voice && ok;
      return new Promise(res => {
        this.res = res;
        const finish = () => { if (tok !== this.tok) return; this.res = null; this.t = setTimeout(() => { if (tok === this.tok) this.hide(); }, 4000); res(true); };
        const next = k => {
          if (tok !== this.tok) return;
          if (k >= sents.length) return finish();
          const s = sents[k]; let cur = 0, done = false, last = performance.now();
          const cps = (useVoice ? 15 : 22) * (o.rate || 1), voiced = useVoice;
          const draw = () => {
            if (o.subs) { this.el.innerHTML = esc(s.slice(0, Math.floor(cur))) + '<span class="caret"></span>'; this.el.classList.add('show'); }
          };
          const after = () => { // phrase lue (ou tapée) : courte pause, puis la suivante
            if (done) return; done = true; cur = s.length; draw(); cancelAnimationFrame(this.raf);
            this.t = setTimeout(() => next(k + 1), voiced ? 250 : 900 + s.length * 28 / (o.rate || 1));
          };
          const loop = now => {
            if (tok !== this.tok) return;
            cur = Math.min(s.length, cur + (now - last) / 1000 * cps); last = now; draw();
            if (!voiced && cur >= s.length) return after();
            this.raf = requestAnimationFrame(loop);
          };
          if (voiced) {
            Voice.say(s, o, {
              word: i => { cur = Math.max(cur, i); },
              end: r => { if (tok !== this.tok) return; if (r === 'erreur') { useVoice = false; this.onError && this.onError(); } after(); }
            });
            // Filet de sécurité : certaines voix ne signalent pas la fin.
            const guard = () => setTimeout(() => { if (tok !== this.tok || done) return; if (synth.speaking) guard(); else after(); }, 1500);
            setTimeout(guard, s.length / cps * 1000 + 800);
          }
          if (o.subs) this.raf = requestAnimationFrame(loop);
        };
        next(0);
      });
    }
  }
  G.Voice = Voice; G.Narrator = Narrator;
})(window);
