// Prüft turi-explains-ai.html („Turi erklärt KI“), ai-under-the-hood.html („KI unter der Haube“), ai-engine-room.html
// („Im Maschinenraum“) und die Startseite index.html (GitHub Pages) so, wie es CLAUDE.md und docs/ verlangen.
// Aufruf im Repository-Ordner: node .github/pruefung/pruefen.js [Datei]
// (TURI_SEITEN=turi, haube, maschinenraum oder start prüft nur eine der Seiten; mehrere mit Komma)
// Beendet sich mit Code 1, wenn ein Problem gefunden wurde.
const {chromium, devices} = require('playwright');
const path = require('path');
const fs = require('fs');
const os = require('os');

const DATEI = path.resolve(process.argv[2] || 'turi-explains-ai.html');
const URL = 'file://' + DATEI;
const HAUBE = path.resolve(path.dirname(DATEI), 'ai-under-the-hood.html');
const HAUBE_URL = 'file://' + HAUBE;
const MASCHINE = path.resolve(path.dirname(DATEI), 'ai-engine-room.html');
const SEITEN = (process.env.TURI_SEITEN || 'turi,haube,maschinenraum,start').split(',');
const START = path.resolve(path.dirname(DATEI), 'index.html');
const ALLE = ['de', 'en', 'fr', 'it', 'es', 'nl'];
// Für schnelle Proben vor Ort: TURI_SPRACHEN=de,fr node .github/pruefung/pruefen.js
const SPRACHEN = process.env.TURI_SPRACHEN ? process.env.TURI_SPRACHEN.split(',') : ALLE;
const GERAETE = [
  ['Desktop', {viewport: {width: 1280, height: 900}}],
  ['iPad hoch', devices['iPad (gen 7)']],
  ['iPad quer', devices['iPad Pro 11 landscape']],
  ['Handy', devices['iPhone 13']],
];
// Wörter, die nur in deutschem Text vorkommen (Suche nach deutschen Textresten).
// Nicht aufnehmen: Wörter, die es auch in anderen Sprachen gibt (z. B. „das“ im Spanischen, „die“ im Niederländischen).
const DEUTSCH = /\b(und|nicht|ist|der|mit|auf|für|wird|sind|eine|Weiter|Zurück|Aufgabe|Schnipsel|Landkarte)\b/;
// Ausnahmen bei der Tippflächen-Höhe: Links im Fließtext und Wörter auf der Landkarte
const KLEIN_ERLAUBT = 'a, .mw';


// Sprachpakete gegeneinander prüfen (läuft in der Seite)
function pruefePakete() {
  const errs = [];
  const E = (l, m) => errs.push(l + ': ' + m);
  const ref = TURI_LANG.de;
  function tokenizer(L) {
    function splitWord(w) {
      const k = w.toLowerCase(), sp = L.splits[k];
      if (sp) { let i = 0; return sp.map(p => { const s = w.slice(i, i + p.length); i += p.length; return s; }); }
      if (w.length <= 7) return [w];
      for (const s of L.suffix) if (k.endsWith(s) && w.length - s.length >= 4) return [...splitWord(w.slice(0, -s.length)), w.slice(-s.length)];
      const m = Math.ceil(w.length / 2);
      return [w.slice(0, m), ...splitWord(w.slice(m))];
    }
    return t => {
      const out = [];
      for (const m of t.matchAll(/\s*([\p{L}\p{N}]+|[^\s\p{L}\p{N}])/gu)) (/[\p{L}\p{N}]/u.test(m[1]) ? splitWord(m[1]) : [m[1]]).forEach(p => out.push(p));
      return out;
    };
  }
  function form(a, b, pfad, l) {
    if (typeof a !== typeof b) { E(l, `${pfad}: Typ ${typeof b} statt ${typeof a}`); return; }
    if (Array.isArray(a)) {
      if (!Array.isArray(b)) { E(l, pfad + ': keine Liste'); return; }
      const fest = !/^(presets\.\d+\.(next|gen)|splits|suffix|cheese|feel\.\d+\.n|probes\.\d+\.(c|ctx)|presets\.\d+\.gen\.\d+)/.test(pfad);
      if (fest && a.length !== b.length) E(l, `${pfad}: Länge ${b.length} statt ${a.length}`);
      if (fest) a.forEach((x, i) => { if (b[i] !== undefined && typeof x === 'object' && x) form(x, b[i], pfad + '.' + i, l); });
      return;
    }
    if (a && typeof a === 'object') {
      if (/^(splits|presets\.\d+\.attw|bank\.\d+\.w)$/.test(pfad)) return;
      for (const k of Object.keys(a)) { if (!(k in b)) E(l, (pfad ? pfad + '.' : '') + k + ' fehlt'); else form(a[k], b[k], pfad ? pfad + '.' + k : k, l); }
      for (const k of Object.keys(b)) if (!(k in a)) E(l, (pfad ? pfad + '.' : '') + k + ' zusätzlich');
    }
  }
  for (const [l, L] of Object.entries(TURI_LANG)) {
    if (l !== 'de') form(ref, L, '', l);
    const tok = tokenizer(L);
    L.presets.forEach((p, i) => {
      const t = tok(p.text);
      for (const k of Object.keys(p.attw)) if (!t.includes(k)) E(l, `Anfrage ${i}: Gewicht für „${k}“, Tokens sind ${JSON.stringify(t)}`);
      const g = p.gen;
      if (g[g.length - 1][0][0] !== L.end) E(l, `Anfrage ${i}: letzte Runde endet nicht mit ${L.end}`);
    });
    L.bank.forEach((b, i) => {
      const t = tok(b.t);
      if (t[t.length - 1] !== L.amb) E(l, `bank ${i}: letztes Token „${t[t.length - 1]}“ statt „${L.amb}“`);
      if (b.w) for (const k of Object.keys(b.w)) if (!t.slice(0, -1).includes(k)) E(l, `bank ${i}: Gewicht für „${k}“, Tokens sind ${JSON.stringify(t)}`);
    });
    if (L.st.length !== document.querySelectorAll('.step').length) E(l, 'Anzahl der Stationsnamen (st) passt nicht zu den Stationen');
  }
  // Lernziele, Was glaubst du? und Weißt du noch?: passende Längen und gültige Antworten
  for (const [l, L] of Object.entries(TURI_LANG)) {
    const u = L.ui;
    if (u.goals.length !== L.st.length - 1) E(l, `ui.goals: ${u.goals.length} statt ${L.st.length - 1}`);
    if (u.recall.length !== L.st.length) E(l, `ui.recall: ${u.recall.length} statt ${L.st.length}`);
    u.recall.forEach((r, i) => { if (r && !(r.a >= 0 && r.a < r.opts.length)) E(l, `ui.recall.${i}: Antwort ${r.a} fehlt`); });
    if (u.pro.length !== L.st.length) E(l, `ui.pro: ${u.pro.length} statt ${L.st.length}`);
    u.myth.forEach((m, i) => { if (typeof m[1] !== 'boolean') E(l, `ui.myth.${i}: wahr oder falsch fehlt`); });
    if (u.story.length !== L.st.length) E(l, `ui.story: ${u.story.length} statt ${L.st.length}`);
  }
  return {sprachen: Object.keys(TURI_LANG), errs};
}

// Alle Knöpfe, Regler und Eingabefelder der aktuellen Station einmal bedienen
async function bediene(p) {
  await p.evaluate(() => {
    for (const r of document.querySelectorAll('#content input[type=range]')) {
      r.value = r.max; r.dispatchEvent(new Event('input', {bubbles: true})); r.dispatchEvent(new Event('change', {bubbles: true}));
    }
    for (const t of document.querySelectorAll('#content input[type=text], #content input:not([type]), #content textarea')) {
      t.value = 'Hallo Turi 123'; t.dispatchEvent(new Event('input', {bubbles: true}));
    }
  });
  for (let i = 0; i < 120; i++) {
    const weiter = await p.evaluate(i => {
      const b = [...document.querySelectorAll('#content button')].filter(b => b.offsetParent && !b.disabled)[i];
      if (!b) return false;
      b.click();
      return true;
    }, i);
    if (!weiter) break;
  }
  await p.keyboard.press('Escape');
  await p.waitForTimeout(150);
}

// Gleichrangige Knöpfe einer Gruppe sind auf dem Handy gleich breit, damit keiner wichtiger wirkt (siehe docs/gestaltung.md)
const GRUPPEN = '.seg, .row, .parts, .langbar, .presets, .probes, .amp';
async function gleichBreit(p) {
  return p.evaluate(sel => [...document.querySelectorAll(sel)].flatMap(g => {
    const k = [...g.children].filter(x => x.matches('button') && x.getClientRects().length);
    if (k.length < 2) return [];
    const w = k.map(x => Math.round(x.getBoundingClientRect().width));
    return Math.max(...w) - Math.min(...w) > 2 ? [`Knöpfe einer Gruppe unterschiedlich breit: ${k.map((x, i) => `„${x.textContent.trim().slice(0, 20)}“ ${w[i]} px`).join(', ')}`] : [];
  }), GRUPPEN);
}

// Geht zu Station i. Beim Tippen kommt der Klick leicht verzögert an, und unter hoher Last (viele Prüfungen
// gleichzeitig) geht ein Tippen manchmal ganz verloren oder trifft das Fenster „Moment mal!“, bevor es bereit ist.
// Deshalb wird in einer Schleife nachgesehen: Ist die Station erreicht, ist es gut; ist der Hinweis offen, wird
// „Trotzdem weiter“ getippt; passiert zwei Sekunden lang nichts, wird noch einmal getippt. Nach 30 Sekunden gilt die
// Station als nicht erreichbar, dann schlägt die Prüfung fehl.
async function zuStation(p, i, tippen) {
  const sel = `.step[data-s="${i}"]`;
  const tippe = async s => { try { if (tippen) await p.tap(s, {timeout: 3000}); else await p.click(s, {timeout: 3000}); } catch (e) {} };
  const da = () => p.evaluate(i => document.querySelector('.step[aria-current]')?.dataset.s === String(i), i);
  const ende = Date.now() + 30000;
  let still = 0;
  await tippe(sel);
  while (!(await da())) {
    if (Date.now() > ende) throw new Error(`Station ${i + 1} nicht erreicht`);
    await p.waitForTimeout(250);
    if (await da()) break;
    if (await p.isVisible('#hintGo')) { await tippe('#hintGo'); still = 0; continue; }
    if (++still >= 8) { await tippe(sel); still = 0; }
  }
  await p.waitForTimeout(100);
  await ruhe(p);
}

// Wartet, bis Einblend-Animationen fertig sind, damit Größen und Abstände nicht mitten in der Bewegung gemessen werden
// (endlose Animationen wie Turis Blinzeln werden nicht abgewartet, höchstens 3 Sekunden)
async function ruhe(p) {
  await p.evaluate(() => Promise.race([
    Promise.all(document.getAnimations()
      .filter(a => a.playState === 'running' && Number.isFinite(a.effect?.getComputedTiming().endTime))
      .map(a => a.finished.catch(() => {}))),
    new Promise(r => setTimeout(r, 3000)),
  ]));
}

// Eine Sprache auf einem Gerät prüfen
// Turi: Anzahl der Sprechblasen „👀 Schau mal“ je Station (Beobachtungsaufträge, siehe docs/gestaltung.md)
const TURI_LOOK = [3, 2, 1, 4, 2, 3, 2, 2, 3, 2, 0];
// Turi: Paare aus Bedienelement und Ergebnis je Station (ab 0 gezählt), die auf dem Handy gemeinsam zwischen oberem Rand
// und Weiter-Leiste passen müssen. Knöpfe werden vorher gedrückt; ein Regler haftet oben, dort zählt der Platz darunter.
const TURI_NAH = {
  0: [['[data-own="2,1"]', '#ownSay'], ...Array(16).fill(['#trOne', '#trRead .kb']), ['[data-pr="0"]', '#trBars']],
  3: [['[data-why="0"]', '#whyDots'], ['[data-why="1"]', '#whyDots'], ...[0, 1, 2].map(k => [`[data-pair="${k}"]`, '#pairDuo .diff:nth-last-child(2)'])],
  5: [['#win', '#chat .ans']],
  6: [['#temp', '#bars'], ['#roll1', '#bars'], ['#roll100', '#bars']],
  7: [...Array(4).fill(['#step1', '#cand']), ['#step1', '#sent'], ['[data-pk="0"]', '#picCv'], ['#picNew', '#picCv']],
  8: [['#calcGuess', '#calcOut .msg'], ['#calcTool', '#calcOut .lkstep:nth-of-type(4)']],
};
async function pruefeSeite(browser, lang, geraet, opt, melde) {
  const wo = `${lang} ${geraet}`;
  const ctx = await browser.newContext({...opt});
  await ctx.route(/^(https?|wss?|ftp):/, r => { melde(wo, 'Anfrage ins Internet: ' + r.request().url()); r.abort(); });
  const p = await ctx.newPage();
  p.on('pageerror', e => melde(wo, 'JavaScript-Fehler: ' + e.message));
  await p.goto(URL + '?lang=' + lang);
  await p.waitForTimeout(300);

  const htmlLang = await p.evaluate(() => document.documentElement.lang);
  if (htmlLang !== lang) melde(wo, `Seite meldet Sprache „${htmlLang}“`);
  if (await p.$('#nojs')) melde(wo, 'Hinweis #nojs wurde nicht entfernt');
  if (!/\d+\.\d+\.\d+/.test(await p.$eval('#ver', e => e.textContent).catch(() => ''))) melde(wo, 'Versionsangabe fehlt in der Fußzeile');

  if (geraet === 'Desktop' && lang === SPRACHEN[0]) {
    const {sprachen, errs} = await p.evaluate(pruefePakete);
    if (sprachen.join() !== ALLE.join()) melde('Sprachpakete', 'vorhanden sind ' + sprachen.join(', '));
    errs.forEach(e => melde('Sprachpakete', e));
  }

  const tippen = geraet !== 'Desktop';
  const breite = await p.evaluate(() => innerWidth);
  const n = await p.$$eval('.step', s => s.length);
  if (n < 1) melde(wo, 'keine Stationen gefunden');
  for (let i = 0; i < n; i++) {
    const st = `Station ${i + 1}`;
    await zuStation(p, i, tippen);
    if (geraet === 'Desktop') await bediene(p);
    await zuStation(p, i, tippen);

    // Station 1: Selbst drehen wirkt; beim Lesen dreht genau der Knopf des gelesenen Wortes auf; „Frag Turi“ ändert sich nur beim Fragen
    if (i === 0 && geraet === 'Desktop') (await p.evaluate(() => {
      const out = [], k = s => document.querySelector(s); k('#trReset').click();
      const quatsch = document.querySelectorAll('#own .kw b')[2].textContent;
      for (let n = 0; n < 6; n++) k('[data-own="2,1"]').click();
      if (!k('#ownSay').textContent.includes(quatsch)) out.push(`„${quatsch}“ ist ganz aufgedreht, Turi sagt aber: ${k('#ownSay').textContent}`);
      k('[data-pr="0"]').click();
      if (!k('#trBars')) out.push('Nach dem Fragen fehlen die Balken');
      let gedreht = 0;
      while (!k('#trOne').disabled) {
        k('#trOne').click();
        if (k('#trBars')) out.push('„Frag Turi“ zeigt beim Lesen weiter Balken, sie würden sich unbemerkt ändern');
        const wort = k('#trRead .exercise div:nth-child(3) b'), neu = [...document.querySelectorAll('#trRead .kw.neu')];
        gedreht++;
        if (neu.length !== 1 || neu[0].querySelector('b').textContent !== wort.textContent) { out.push(`gelb ist ${neu.map(e => e.textContent).join(', ') || 'nichts'}, gelesen wurde ${wort.textContent}`); continue; }
        const b = neu[0].querySelector('.tr>span');
        if (parseFloat(b.dataset.v) * 100 <= parseFloat(b.style.width)) out.push(`Balken für ${wort.textContent} wächst nicht`);
        if (document.querySelectorAll('#trRead .knob.moved').length !== 1) out.push('nicht genau ein Knopf ist gelb');
      }
      if (document.querySelector('.trturn').compareDocumentPosition(k('#trRead .kb')) !== Node.DOCUMENT_POSITION_FOLLOWING) out.push('Der Hinweis, welcher Knopf aufdreht, steht nicht über den Knöpfen');
      if (gedreht !== 16) out.push(`${gedreht} statt 16 Sätze drehen sichtbare Knöpfe`);
      k('[data-pr="0"]').click();
      if (!k('#trBars')) out.push('Nach dem erneuten Fragen fehlen die Balken');
      // Die Klicks halten ihre Übung kräftig, bis man weiterscrollt: einmal ans Ende und zurück, sonst stört das die nächste Prüfung
      for (const y of [document.documentElement.scrollHeight, 0]) { scrollTo({top: y, behavior: 'instant'}); dispatchEvent(new Event('scroll')); }
      return out;
    })).forEach(e => melde(`${wo} ${st}`, e));
    // Aus- und Einblenden: Beim Scrollen ist genau eine Gruppe von Übungen kräftig, jede kommt einmal an die Reihe, keine Gruppe ist
    // niedriger als 60 % des Bildschirms (sonst wechselt es zu schnell), und Antippen macht eine blasse kräftig.
    // Der Wechsel wartet einen Moment; damit die Prüfung nicht wartet, laufen Zeitgeber darin sofort ab.
    (await p.evaluate(() => {
      const out = [], K = [...document.querySelector('#content').children], blass = e => e.classList.contains('fx-dim'), start = scrollY, lauf = [];
      const warten = window.setTimeout; window.setTimeout = f => { f(); return 0; };
      const hin = y => { scrollTo({top: y, behavior: 'instant'}); dispatchEvent(new Event('scroll')); };
      const ende = document.documentElement.scrollHeight - innerHeight;
      for (let y = 0; y < ende + 40; y += 40) {
        hin(Math.min(y, ende));
        const s = K.filter(e => !blass(e));
        if (!s.length) out.push(`bei Scrollstand ${y} ist alles blass`);
        if (s.length < K.length && lauf[lauf.length - 1]?.[0] !== s[0]) lauf.push(s);
      }
      if (lauf.length && lauf.flat().map(e => K.indexOf(e)).join() !== K.map((e, i) => i).join()) out.push('beim Scrollen wird nicht jede Übung genau einmal kräftig');
      for (const g of lauf) { const h = (g[g.length - 1].getBoundingClientRect().bottom - g[0].getBoundingClientRect().top) / innerHeight; if (h < .55) out.push(`Gruppe ab „${g[0].id || g[0].className}“ ist nur ${Math.round(h * 100)} % des Bildschirms hoch`); }
      const b = K.find(blass);
      if (lauf.length && !b) out.push('am Seitenende ist keine Übung blass');
      if (b) { b.dispatchEvent(new Event('click', {bubbles: true})); if (blass(b)) out.push('Antippen macht eine blasse Übung nicht kräftig'); }
      hin(start); window.setTimeout = warten;
      return out;
    })).forEach(e => melde(`${wo} ${st}`, e));
    // Sprechblasen „👀 Schau mal“: richtige Anzahl, direkt über einem Bedienelement (ein Tipp-Hinweis darf dazwischen stehen), kurz
    (await p.evaluate(([soll, max]) => {
      const out = [], B = [...document.querySelectorAll('#content .tlook')];
      if (B.length !== soll) out.push(`${B.length} Sprechblasen „Schau mal“ statt ${soll}`);
      for (const b of B) {
        const t = b.querySelector('.tlb').textContent.trim(); let n = b.nextElementSibling;
        if (n && n.matches('.taphint')) n = n.nextElementSibling;
        if (!n || !n.matches('button, input') && !n.querySelector('button, input, [role=button]')) out.push(`Sprechblase „${t}“ steht nicht direkt über einem Bedienelement`);
        if (!b.getClientRects().length) out.push(`Sprechblase „${t}“ ist nicht sichtbar`);
        const w = t.replace(b.querySelector('b').textContent, '').split(/\s+/).filter(x => /[\p{L}\p{N}]/u.test(x)).length;
        if (w > max) out.push(`Sprechblase „${t}“ hat ${w} Wörter`);
      }
      return out;
    }, [TURI_LOOK[i], lang === 'de' ? 15 : 20])).forEach(e => melde(`${wo} ${st}`, e));
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    if (sw > breite + 1) melde(`${wo} ${st}`, `läuft horizontal über (${sw} px statt ${breite} px)`);
    if (geraet === 'Handy') (await gleichBreit(p)).forEach(e => melde(`${wo} ${st}`, e));
    if (geraet === 'Handy') for (const [k, e] of TURI_NAH[i] || []) {
      const r = await p.evaluate(([k, e]) => {
        const b = document.querySelector(k); if (!b) return 'Bedienelement fehlt';
        const platz = innerHeight - document.querySelector('.navrow').offsetHeight;
        if (b.type !== 'range') b.click();
        const x = document.querySelector(e); if (!x || !x.getClientRects().length) return 'Ergebnis fehlt';
        if (b.type === 'range') { x.scrollIntoView({block: 'end', behavior: 'instant'}); scrollBy({top: innerHeight - platz, behavior: 'instant'}); }
        const B = b.getBoundingClientRect(), X = x.getBoundingClientRect();
        if (b.type === 'range') return B.top >= 0 && B.bottom <= X.top && X.bottom <= platz + 1 ? '' : `Regler ${Math.round(B.top)} bis ${Math.round(B.bottom)}, Ergebnis ${Math.round(X.top)} bis ${Math.round(X.bottom)}`;
        const h = Math.max(B.bottom, X.bottom) - Math.min(B.top, X.top);
        return h <= platz ? '' : `${Math.round(h)} px, Platz ${platz} px`;
      }, [k, e]);
      if (r) melde(`${wo} ${st}`, `Bedienelement ${k} und Ergebnis ${e} sind nicht gemeinsam zu sehen (${r})`);
    }

    // Bedeutungs-Landkarte: Wörter dürfen weder einander noch den Namen einer Gegend überdecken noch über den Rand ragen (auf dem Handy auch bei 320 px Breite)
    if (await p.$('#map')) {
      const groesse = p.viewportSize();
      for (const b of geraet === 'Handy' ? [groesse.width, 320] : [groesse.width]) {
        await p.setViewportSize({...groesse, width: b});
        await p.waitForTimeout(250);
        (await p.evaluate(() => {
          const M = document.querySelector('#map').getBoundingClientRect(), o = [], box = s => [...document.querySelectorAll(s)].map(e => [e.textContent, e.getBoundingClientRect()]);
          const W = box('#map .mw'), G = box('#map .region');
          W.forEach(([w, a], i) => {
            if (a.left < M.left || a.right > M.right || a.top < M.top || a.bottom > M.bottom) o.push(`„${w}“ ragt über den Rand`);
            [...W.slice(i + 1), ...G].forEach(([v, c]) => { if (a.left < c.right - 2 && c.left < a.right - 2 && a.top < c.bottom - 2 && c.top < a.bottom - 2) o.push(`„${w}“ und „${v}“ überdecken sich`); });
          });
          return o;
        })).forEach(e => melde(`${wo} ${st}`, `Landkarte (${b} px breit): ${e}`));
      }
      await p.setViewportSize(groesse);
    }

    if (geraet.startsWith('iPad')) {
      const klein = await p.$$eval('button, input, select, [role=button]', (els, erlaubt) => els
        .filter(e => e.offsetParent && !e.matches(erlaubt) && e.type !== 'hidden')
        .map(e => [e, e.getBoundingClientRect()])
        .filter(([, r]) => r.width > 0 && r.height < 44)
        .map(([e, r]) => `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${e.className ? '.' + String(e.className).trim().split(/\s+/).join('.') : ''} (${Math.round(r.height)} px)`), KLEIN_ERLAUBT);
      [...new Set(klein)].forEach(k => melde(`${wo} ${st}`, 'Tippfläche niedriger als 44 px: ' + k));
    }

    if (lang !== 'de' && geraet === 'Desktop') {
      const text = await p.evaluate(() => document.body.innerText);
      for (const zeile of text.split('\n')) {
        const m = zeile.match(DEUTSCH);
        if (m) melde(`${wo} ${st}`, `deutscher Textrest? „${m[0]}“ in „${zeile.trim().slice(0, 80)}“`);
      }
    }
  }
  await ctx.close();
}

// Hinweis für Vorschaufenster ohne JavaScript prüfen
async function pruefeOhneJs(browser, geraet, opt, melde) {
  const wo = `ohne JavaScript ${geraet}`;
  const ctx = await browser.newContext({...opt, javaScriptEnabled: false});
  await ctx.route(/^(https?|wss?|ftp):/, r => { melde(wo, 'Anfrage ins Internet: ' + r.request().url()); r.abort(); });
  const p = await ctx.newPage();
  await p.goto(URL);
  const r = await p.evaluate(() => {
    const n = document.getElementById('nojs'), w = document.querySelector('.wrap');
    return {
      hinweis: !!n && getComputedStyle(n).display !== 'none' && n.getBoundingClientRect().height > 0,
      seite: !!w && getComputedStyle(w).display !== 'none',
      sw: document.documentElement.scrollWidth, b: innerWidth,
    };
  });
  if (!r.hinweis) melde(wo, 'Hinweis #nojs ist nicht sichtbar');
  if (r.seite) melde(wo, 'die eigentliche Seite ist nicht ausgeblendet');
  if (r.sw > r.b + 1) melde(wo, `läuft horizontal über (${r.sw} px statt ${r.b} px)`);
  await ctx.close();
}

// ---------- KI unter der Haube ----------

// Sprachpakete HAUBE_LANG gegeneinander prüfen (läuft in der Seite). Listen, deren Länge je Sprache abweichen darf:
// Tokenizer-Regeln, Satzpaare, Tokens und Gewichte im Aufmerksamkeits-Labor.
function pruefeHaubePakete() {
  const errs = [], ref = HAUBE_LANG.de;
  const frei = /(^|\.)(rules|rulesOther|splits|suffix)(\.|$)|variants\.\d+\.(toks|focus|note)|sents\.\d+\.(toks|cue)/;
  function form(a, b, pfad, l) {
    if (frei.test(pfad)) return;
    if (typeof a !== typeof b) { errs.push(`${l}: ${pfad}: Typ ${typeof b} statt ${typeof a}`); return; }
    if (Array.isArray(a)) {
      if (!Array.isArray(b)) { errs.push(`${l}: ${pfad}: keine Liste`); return; }
      if (a.length !== b.length) errs.push(`${l}: ${pfad}: Länge ${b.length} statt ${a.length}`);
      a.forEach((x, i) => { if (b[i] !== undefined && typeof x === 'object' && x) form(x, b[i], pfad + '.' + i, l); });
      return;
    }
    if (a && typeof a === 'object') {
      for (const k of Object.keys(a)) { if (!(k in b)) errs.push(`${l}: ${pfad ? pfad + '.' : ''}${k} fehlt`); else form(a[k], b[k], pfad ? pfad + '.' + k : k, l); }
      for (const k of Object.keys(b)) if (!(k in a)) errs.push(`${l}: ${pfad ? pfad + '.' : ''}${k} zusätzlich`);
    }
  }
  for (const [l, L] of Object.entries(HAUBE_LANG)) {
    if (l !== 'de') form(ref, L, '', l);
    // Stationen gleich aufgebaut (gleiche id, gleiche Art von Labor), Wahrscheinlichkeiten ergeben 100 %
    L.stations.forEach((s, i) => {
      if (ref.stations[i] && (s.id !== ref.stations[i].id || s.lab.type !== ref.stations[i].lab.type)) errs.push(`${l}: Station ${i + 1} weicht ab (${s.id})`);
      if (s.lab.type === 'confidence') s.lab.prompts.forEach((p, k) => { const sum = p.opts.reduce((a, o) => a + o[1], 0); if (Math.abs(sum - 1) > .011) errs.push(`${l}: ${s.id} Frage ${k + 1}: Summe ${sum}`); });
      if (s.lab.type === 'bias') s.lab.prompts.forEach((p, k) => [1, 2].forEach(j => { const sum = p.names.reduce((a, n) => a + n[j], 0); if (Math.abs(sum - 1) > .011) errs.push(`${l}: ${s.id} Satz ${k + 1}: Summe ${sum}`); }));
      // Wortkarte: Jedes Rätsel (A − B + C) muss genau auf einem Wort der Karte landen
      if (s.lab.type === 'map') for (const r of s.lab.riddles || []) {
        const g = w => s.lab.words.find(x => x[0] === w), [A, B, C] = r.calc.map(g);
        if (!A || !B || !C) { errs.push(`${l}: Wortkarte: ${r.calc.filter(w => !g(w)).join(', ')} fehlt auf der Karte`); continue; }
        const x = A[1] - B[1] + C[1], y = A[2] - B[2] + C[2], z = A[3] - B[3] + C[3];
        if (!s.lab.words.some(w => w[1] === x && w[2] === y && !r.calc.includes(w[0]))) errs.push(`${l}: Wortkarte: Rätsel ${r.calc.join(', ')} führt auf (${x} | ${y}), dort liegt kein Wort`);
        // auch in der 3D-Ansicht (dritte Koordinate z) muss das Rätsel genau aufgehen
        if (!s.lab.words.some(w => w[1] === x && w[2] === y && w[3] === z && !r.calc.includes(w[0]))) errs.push(`${l}: Wortkarte 3D: Rätsel ${r.calc.join(', ')} führt auf (${x} | ${y} | ${z}), dort liegt kein Wort`);
      }
      if (s.lab.type === 'attention') s.lab.variants.forEach((v, k) => { if (v.hits.length !== 2 || v.hits.filter(h => h[2]).length !== 1 || v.hits.some(h => h[0] >= v.start) || v.start in v.focus) errs.push(`${l}: Aufmerksamkeit Variante ${k + 1}: Treffer auf dem Suchzettel passen nicht`); });
      // Schicht für Schicht: Das mehrdeutige Wort steht am Satzende, die Hinweiswörter stehen davor, die Sätze ziehen in beide Richtungen
      if (s.lab.deep) { const D = s.lab.deep;
        D.sents.forEach((x, k) => { const t = x.toks;
          if (t[t.length - 1].toLowerCase() !== D.word.toLowerCase()) errs.push(`${l}: Schichten Satz ${k + 1}: letztes Wort ist nicht „${D.word}“`);
          if (!x.cue.length || x.cue.some(j => !(j >= 0 && j < t.length - 1))) errs.push(`${l}: Schichten Satz ${k + 1}: Hinweiswörter außerhalb des Satzes`); });
        if (D.sents.map(x => x.side).sort().join() !== '-1,1') errs.push(`${l}: Schichten: die Sätze müssen in beide Richtungen ziehen`); }
      // Bewerten: In jeder Runde ist genau eine der beiden Antworten die schmeichelnde
      if (s.lab.rate) s.lab.rate.rounds.forEach((r, k) => { if (r.a.length !== 2 || ![0, 1].includes(r.flat)) errs.push(`${l}: Bewerten Runde ${k + 1}: zwei Antworten und flat 0 oder 1 nötig`); });
    });
  }
  // Rückfragen zeigen auf eine frühere Station, Mythos-Check auf eine vorhandene Station
  for (const [l, L] of Object.entries(HAUBE_LANG)) {
    const ids = L.stations.map(s => s.id);
    L.stations.forEach((s, i) => { const r = s.recall; if (!r) return;
      if (!(ids.indexOf(r.from) >= 0 && ids.indexOf(r.from) < i)) errs.push(`${l}: ${s.id}: Rückfrage zeigt nicht auf eine frühere Station (${r.from})`);
      if (!(r.a >= 0 && r.a < r.opts.length)) errs.push(`${l}: ${s.id}: Rückfrage ohne gültige Antwort`); });
    // Jede Station beginnt mit einer kurzen Einleitung; „Zum Nachlesen“ zeigt auf eine frühere Station
    L.stations.forEach((s, i) => { if (!s.lead) errs.push(`${l}: ${s.id}: Einleitung (lead) fehlt`);
      if (s.again && (!s.again.t || !(ids.indexOf(s.again.from) >= 0 && ids.indexOf(s.again.from) < i))) errs.push(`${l}: ${s.id}: „Zum Nachlesen“ ohne Text oder nicht auf eine frühere Station (${s.again.from})`); });
    L.stations.forEach(s => { if (!s.pro || !s.pro.q || !s.pro.a) errs.push(`${l}: ${s.id}: Profi-Aufgabe fehlt`); });
    const ki = (L.stations.find(s => s.id === 'ki') || {}).lab || {};
    if (!ki.levels || ki.levels.items.length !== 3) errs.push(`${l}: Was ist KI?: drei Stufen fehlen`);
    const ko = (L.stations.find(s => s.id === 'kontext') || {}).lab || {};
    if (!ko.long || ko.long.ways.some(w => w.length !== 3)) errs.push(`${l}: Kontextfenster: drei Wege unvollständig`);
    L.myth.forEach((m, k) => { if (![0, 1].includes(m.a) || !ids.includes(m.st)) errs.push(`${l}: Mythos-Check ${k + 1}: Antwort oder Station ungültig`); });
    L.parts.forEach(p => { if (!L.story.parts[p.id]) errs.push(`${l}: Fall: Text für Teil ${p.id} fehlt`); });
    L.story.cases.forEach((c, k) => { if (!(c.a >= 0 && c.a < c.opts.length) || !ids.includes(c.st)) errs.push(`${l}: Fall ${k + 1}: Antwort oder Station ungültig`); });
    const wk = (L.stations.find(s => s.id === 'einsatz') || {}).lab;
    if (!wk || !wk.werk) errs.push(`${l}: KI-Werkstatt fehlt`);
    else wk.werk.tasks.forEach((t, k) => { if (!(t.bad >= 0 && t.bad < t.out.length)) errs.push(`${l}: KI-Werkstatt Aufgabe ${k + 1}: Prüfsatz ${t.bad} fehlt`); });
  }
  return {sprachen: Object.keys(HAUBE_LANG), errs};
}

// Anzahl der „Achte auf“-Zeilen je Station (Beobachtungsaufträge, siehe docs/gestaltung.md)
const LOOK = {training: 8, ki: 1, bilder: 1, tokens: 1, wortkarte: 2, aufmerksamkeit: 3, kontext: 2, zufall: 1, erfunden: 1, nachschlagen: 3, fragen: 1,
  zustimmung: 2, freund: 1, lernen: 1, erkennen: 1, vorurteile: 1, energie: 2, leitplanken: 1, team: 1};
// Paare aus Knopf und Ergebnis, die auf dem Handy gemeinsam sichtbar sein müssen
const NAH = {
  training: [['#training-g1', '#training-gt'], ['#training-g1', '#training-gm'], ['#training-rw', '#training-rp'], ['#training-r1', '#training-rv'], ['#training-r1', '#training-rm'], ['#training-rt', '#training-ro'],
    ['#training-cr', '#training-cv'], ['#training-cr', '#training-cm'], ['#training-dw', '#training-dp'], ['#training-dw', '#training-dm']],
  ki: [['#ki-opts [data-o="1"]', '#ki-fb']],
  kontext: [['#kontext-mt', '#kontext-mo'], ['#kontext-r', '#kontext-live']],
  aufmerksamkeit: [['#aufmerksamkeit-off', '#aufmerksamkeit-out'], ['#aufmerksamkeit-cb', '#aufmerksamkeit-cv'], ['#aufmerksamkeit-cb', '#aufmerksamkeit-cm'], ['#aufmerksamkeit-dn', '#aufmerksamkeit-df']],
  wortkarte: [['#wortkarte-w1', '#wortkarte-wl'], ['#wortkarte-w1', '#wortkarte-wm'], ['#wortkarte-wl', '#wortkarte-wm'], ['#wortkarte-wo', '#wortkarte-wm']],
  energie: [['#energie-cn', '#energie-cr']],
};
async function pruefeHaube(browser, lang, geraet, opt, melde) {
  const wo = `Haube ${lang} ${geraet}`;
  const ctx = await browser.newContext({...opt, acceptDownloads: true});
  await ctx.route(/^(https?|wss?|ftp):/, r => { melde(wo, 'Anfrage ins Internet: ' + r.request().url()); r.abort(); });
  const p = await ctx.newPage();
  p.on('pageerror', e => melde(wo, 'JavaScript-Fehler: ' + e.message));
  await p.goto(HAUBE_URL + '?lang=' + lang);
  await p.addStyleTag({content: 'html{scroll-behavior:auto!important}'});
  await p.waitForTimeout(300);
  const htmlLang = await p.evaluate(() => document.documentElement.lang);
  if (htmlLang !== lang) { melde(wo, `Sprache ${lang} fehlt (Seite zeigt „${htmlLang}“)`); await ctx.close(); return; }
  if (await p.$('#nojs')) melde(wo, 'Hinweis #nojs wurde nicht entfernt');
  if (geraet === 'Desktop' && lang === SPRACHEN[0]) {
    const {sprachen, errs} = await p.evaluate(pruefeHaubePakete);
    if (sprachen.join() !== ALLE.join()) melde('Haube Sprachpakete', 'vorhanden sind nur ' + sprachen.join(', '));
    errs.forEach(e => melde('Haube Sprachpakete', e));
  }
  // Die Seite hat mehrere Ansichten in einer Datei: Übersicht, je Station eine eigene Ansicht, Abschluss (Quiz und PDF).
  // Jede Ansicht wird über ihre Adresse (#id) aufgerufen und geprüft.
  const karten = await p.$$eval('.card', c => c.length);
  if (karten < 14) melde(wo, `Übersicht zeigt nur ${karten} Karten`);
  const ansichten = ['', 'vorab', ...await p.evaluate(() => HAUBE_LANG.de.stations.map(s => s.id)), 'abschluss'];
  for (const v of ansichten) {
    const wo2 = `${wo} ${v ? '#' + v : 'Übersicht'}`;
    if (v) {
      await p.evaluate(v => { location.hash = v; }, v);
      try { await p.waitForFunction(v => !!document.querySelector(v === 'abschluss' ? '#quiz' : v === 'vorab' ? '#myth-pre' : '#' + v), v, {timeout: 5000}); }
      catch (e) { melde(wo2, 'Ansicht erscheint nicht'); continue; }
    }
    // Knopf und Ergebnis passen gemeinsam auf den Handy-Bildschirm (Ursache und Wirkung im selben Blickfeld)
    if (geraet === 'Handy' && NAH[v]) for (const [k, e] of NAH[v]) {
      const r = await p.evaluate(([k, e]) => { const b = document.querySelector(k), x = document.querySelector(e); if (!b || !x) return 'fehlt';
        const d = b.closest('details'); if (d) d.open = true;
        b.scrollIntoView({block: 'start'}); scrollBy(0, -12); b.click(); const B = b.getBoundingClientRect(), X = x.getBoundingClientRect(),
        h = Math.max(B.bottom, X.bottom) - Math.min(B.top, X.top); return h <= innerHeight ? '' : Math.round(h) + ' px'; }, [k, e]);
      if (r) melde(wo2, `Knopf ${k} und Ergebnis ${e} passen nicht gemeinsam auf den Bildschirm (${r})`);
    }
    // Regler im Training: erst die Ansage, dann Bewegung und Rechnung; gezählt werden die fünf Sätze, nicht die Klicks;
    // ein Testergebnis verfällt beim Weiterlesen, statt sich unbemerkt zu ändern
    if (geraet === 'Handy' && v === 'training') {
      const r = await p.evaluate(async () => {
        const $ = k => document.querySelector('#training-' + k), R = HAUBE_LANG[document.documentElement.lang].stations.find(s => s.id === 'training').lab.land.rg,
          ansage = (k, mal) => $('rm').firstChild.textContent.startsWith(R.pre(k, 5, mal, '§', '', true).split('§')[0]),
          rechnung = () => getComputedStyle($('rm').lastChild).visibility === 'visible';
        $('rn').click(); const vor = $('rx').textContent, f = [];
        $('r1').click();
        if (!ansage(1, 1) || rechnung() || $('rx').textContent !== vor) f.push('Ansage steht nicht vor der Bewegung');
        const hoch = $('rm').parentNode.getBoundingClientRect().bottom - $('rv').getBoundingClientRect().top, platz = innerHeight - document.querySelector('.crumb').offsetHeight;
        if (hoch > platz) f.push(`Bild, Knopf und Rechnung passen nicht zusammen auf den Bildschirm (${Math.round(hoch)} px, Platz ${platz} px)`);
        // Test: erst nach allen fünf Sätzen und einer Vermutung möglich, dann mit zwei Ergebnissen und einem Fazit
        const tipp = document.querySelector('#training [data-tg="0"]');
        tipp.click(); if (!$('rt').disabled) f.push('Test startet, bevor alle fünf Sätze gelesen sind');
        for (let i = 0; i < 4; i++) $('r1').click();
        $('rt').click();
        if ($('ro').querySelectorAll('.tcard').length !== 2 || !$('ro').textContent.includes(R.test.ok)) f.push('Test zeigt nicht beide Ergebnisse und das Fazit');
        $('r1').click();
        if ($('rv').querySelector('.gap')) f.push('Bild zeigt neben der neuen Ansage noch den Schritt davor');
        if (!ansage(1, 2)) f.push('Zähler beginnt nach fünf Sätzen nicht wieder bei Satz 1');
        if ($('ro').textContent !== R.tStale) f.push('Test zeigt nach dem Weiterlesen noch das alte Ergebnis');
        await new Promise(z => setTimeout(z, 2600));
        if (!rechnung() || $('rx').textContent === vor) f.push('Bewegung oder Rechnung bleibt aus');
        return f;
      });
      r.forEach(e => melde(wo2, 'Regler im Training: ' + e));
    }
    if (geraet === 'Handy') (await gleichBreit(p)).forEach(e => melde(wo2, e));
    // Mehrere Übungen: Beim Durchscrollen wechselt das Kräftige direkt von Gruppe zu Gruppe, jede ist genau einmal dran, in den Lücken
    // leuchten nicht alle auf. Der Wechsel wartet einen Moment; damit die Prüfung nicht wartet, laufen Zeitgeber darin sofort ab.
    if (geraet === 'Handy') (await p.evaluate(() => {
      const P = [...document.querySelectorAll('.fx-part')], start = scrollY; if (P.length < 2) return [];
      const warten = window.setTimeout; window.setTimeout = f => { f(); return 0; };
      const lauf = [];
      for (let y = 0; y <= document.documentElement.scrollHeight - innerHeight; y += 6) {
        scrollTo({top: y, behavior: 'instant'}); dispatchEvent(new Event('scroll'));
        const k = P.map((e, i) => e.classList.contains('fx-dim') ? '' : i + 1).filter(Boolean).join('+');
        if (lauf[lauf.length - 1] !== k) lauf.push(k);
      }
      scrollTo({top: start, behavior: 'instant'}); window.setTimeout = warten;
      const alle = P.map((e, i) => i + 1).join('+'), mitte = lauf.slice(1, -1);
      return lauf.length === 1 || lauf[0] === alle && lauf[lauf.length - 1] === alle && mitte.join('+') === alle ? [] : [`Übungen werden beim Scrollen falsch eingeblendet: ${lauf.join(' > ')}`];
    })).forEach(e => melde(wo2, e));
    // Beobachtungsaufträge („Achte auf“-Zeilen): richtige Anzahl, direkt über einem Bedienelement, sichtbar, kurz
    if (v) {
      const r = await p.evaluate(([v, soll, lang]) => {
        const out = [], L = [...document.querySelectorAll('#' + v + ' .look')];
        if (L.length !== (soll || 0)) out.push(`${L.length} „Achte auf“-Zeilen statt ${soll || 0}`);
        for (const l of L) {
          const n = l.nextElementSibling;
          if (!n || !n.matches('button, input, .seg, .slider, .row') && !n.querySelector('button, input')) out.push(`„Achte auf“-Zeile ${l.id} steht nicht direkt über einem Bedienelement`);
          if (!l.closest('details:not([open])') && !l.getClientRects().length) out.push(`„Achte auf“-Zeile ${l.id} ist nicht sichtbar`);
          const wz = t => t.trim().split(/\s+/).filter(x => /[\p{L}\p{N}]/u.test(x)).length, w = wz(l.textContent) - (l.querySelector('b') ? wz(l.querySelector('b').textContent) : 0);
          if (w > (lang === 'de' ? 15 : 20)) out.push(`„Achte auf“-Zeile ${l.id} hat ${w} Wörter`);
        }
        return out;
      }, [v, LOOK[v], lang]);
      r.forEach(e => melde(wo2, e));
    }
    // Abschluss: Adressen wie #quiz klappen ihren Teil auf
    if (v === 'abschluss') for (const t of ['quiz', 'fall', 'spickzettel', 'bescheinigung']) {
      await p.evaluate(t => { location.hash = t; }, t);
      const auf = await p.waitForFunction(t => document.getElementById(t)?.closest('details')?.open, t, {timeout: 3000}).catch(() => null);
      if (!auf) melde(wo2, `#${t} klappt den Teil nicht auf`);
    }
    // Alle Regler bewegen, Text eingeben und jeden Knopf in Labor und Quiz einmal drücken
    await p.evaluate(() => {
      for (const r of document.querySelectorAll('.lab input[type=range]')) { r.value = r.min; r.dispatchEvent(new Event('input')); }
      for (const t of document.querySelectorAll('.lab textarea')) { t.value = 'Hallo 123'; t.dispatchEvent(new Event('input')); }
    });
    const anzahl = await p.$$eval('.lab button, .quiz button', b => b.length);
    for (let i = 0; i < anzahl; i++) await p.evaluate(i => { const b = [...document.querySelectorAll('.lab button, .quiz button')][i]; if (b && !b.disabled && !b.hidden) b.click(); }, i);
    await p.evaluate(() => document.querySelectorAll('details').forEach(d => d.open = true));
    await p.waitForTimeout(250);
    const breite = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
    if (breite[0] > breite[1] + 1) melde(wo2, `läuft horizontal über (${breite[0]} px statt ${breite[1]} px)`);
    if (geraet.startsWith('iPad')) {
      const klein = await p.$$eval('button, a, input, select, summary, textarea', els => els
        .filter(e => e.offsetParent && !e.matches('.mw') && !e.closest('p, footer, li, dd'))
        .map(e => [e, e.getBoundingClientRect()]).filter(([, r]) => r.width > 0 && r.height < 44)
        .map(([e, r]) => `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}.${String(e.className).trim().split(/\s+/).join('.')} (${Math.round(r.height)} px)`));
      [...new Set(klein)].forEach(k => melde(wo2, 'Tippfläche niedriger als 44 px: ' + k));
      // Wörter auf der Wortkarte dürfen sich nicht überlappen und nicht über den Rand ragen (dafür die 2D-Ansicht zeigen)
      await p.evaluate(() => { const t = document.querySelector('.lab [id$="-3d"][aria-pressed="true"]'); if (t) t.click(); });
      const lap = await p.$$eval('.map .mw', bs => { if (!bs.length) return []; const M = bs[0].closest('.map').getBoundingClientRect(), r = bs.map(b => [b.textContent, b.getBoundingClientRect()]), o = [];
        r.forEach(([w, a], i) => { if (a.left < M.left || a.right > M.right) o.push('Rand ' + w); r.slice(i + 1).forEach(([v, c]) => { if (a.left < c.right - 2 && c.left < a.right - 2 && a.top < c.bottom - 2 && c.top < a.bottom - 2) o.push(w + '/' + v); }); }); return o; });
      lap.forEach(x => melde(wo2, 'Wortkarte überlappt: ' + x));
    }
    if (lang !== 'de' && geraet === 'Desktop') {
      const text = await p.evaluate(() => { const c = document.querySelector('#app').cloneNode(true); c.querySelectorAll('.pair, footer, .langbar').forEach(e => e.remove()); return c.innerText; });
      for (const zeile of text.split('\n')) { const m = zeile.match(DEUTSCH); if (m) melde(wo2, `deutscher Textrest? „${m[0]}“ in „${zeile.trim().slice(0, 80)}“`); }
    }
    if (v === 'abschluss' && geraet === 'Desktop') {
      // Spickzettel als PDF: Datei entsteht, beginnt mit %PDF, eine Seite
      const [dl] = await Promise.all([p.waitForEvent('download', {timeout: 10000}), p.click('#pdf')]);
      const pfad = path.join(os.tmpdir(), `haube-${lang}-${process.pid}.pdf`); await dl.saveAs(pfad);
      const pdf = fs.readFileSync(pfad, 'latin1'); fs.unlinkSync(pfad);
      if (!pdf.startsWith('%PDF-') || !pdf.includes('%%EOF')) melde(wo2, 'Spickzettel-PDF ist kaputt');
      if ((pdf.match(/\/Type \/Page\b/g) || []).length !== 1) melde(wo2, 'Spickzettel-PDF hat nicht genau eine Seite');
    }
  }
  await ctx.close();
}

async function pruefeHaubeOhneJs(browser, geraet, opt, melde, url = HAUBE_URL, name = 'Haube') {
  const wo = `${name} ohne JavaScript ${geraet}`;
  const ctx = await browser.newContext({...opt, javaScriptEnabled: false});
  await ctx.route(/^(https?|wss?|ftp):/, r => { melde(wo, 'Anfrage ins Internet: ' + r.request().url()); r.abort(); });
  const p = await ctx.newPage(); await p.goto(url);
  const r = await p.evaluate(() => { const n = document.getElementById('nojs'), a = document.getElementById('app');
    return {hinweis: !!n && getComputedStyle(n).display !== 'none', seite: !!a && getComputedStyle(a).display !== 'none', sw: document.documentElement.scrollWidth, b: innerWidth}; });
  if (!r.hinweis) melde(wo, 'Hinweis #nojs ist nicht sichtbar');
  if (r.seite) melde(wo, 'die eigentliche Seite ist nicht ausgeblendet');
  if (r.sw > r.b + 1) melde(wo, `läuft horizontal über (${r.sw} px statt ${r.b} px)`);
  await ctx.close();
}

// „Im Maschinenraum“: alle sieben Stationen mit allen Schritten, Stufen und Knöpfen
async function pruefeMaschine(browser, lang, geraet, opt, melde) {
  const wo = `Maschinenraum ${lang} ${geraet}`;
  const ctx = await browser.newContext({...opt, reducedMotion: 'reduce'});
  await ctx.route(/^(https?|wss?|ftp):/, r => { melde(wo, 'Anfrage ins Internet: ' + r.request().url()); r.abort(); });
  const p = await ctx.newPage();
  p.on('pageerror', e => melde(wo, 'JavaScript-Fehler: ' + e.message));
  await p.goto('file://' + MASCHINE + '?lang=' + lang);
  await p.evaluate(() => document.fonts.ready);
  // Sprachpaket genauso aufgebaut wie das deutsche
  for (const x of await p.evaluate(l => {
    const e = [], form = (a, b, pfad) => {
      if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b)) { e.push(`${pfad}: anderer Typ`); return; }
      if (typeof a === 'string') { const z = s => [...new Set(s.match(/\{\w+\}/g))].sort().join(); if (z(a) !== z(b)) e.push(`${pfad}: andere Platzhalter`); return; }
      for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { if (!(k in b)) e.push(`${pfad}.${k} fehlt`); else if (!(k in a)) e.push(`${pfad}.${k} zusätzlich`); else form(a[k], b[k], `${pfad}.${k}`); }
    };
    form(ENGINE_LANG.de, ENGINE_LANG[l], 'Sprachpaket'); return e;
  }, lang)) melde(wo, x);
  const handy = geraet === 'Handy', stationen = new Set([...fs.readFileSync(HAUBE, 'utf8').matchAll(/^\s*\{?id:'(\w+)'/gm)].map(m => m[1]));
  const schau = async name => {
    const r = await p.evaluate(() => {
      const sicht = x => x.getClientRects().length, t = document.getElementById('app').innerText;
      return {t, sw: document.documentElement.scrollWidth, b: innerWidth,
        klein: [...document.querySelectorAll('button, select, textarea, .site a, .sts a, .again a')].filter(x => sicht(x) && x.getBoundingClientRect().height < 43.5).map(x => x.textContent.slice(0, 20)),
        look: [...document.querySelectorAll('.look')].map(x => ({n: x.textContent.trim().split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length, t: x.textContent,
          knopf: !!(x.nextElementSibling && !x.nextElementSibling.matches('.take') ? x.nextElementSibling.querySelector('button') : x.parentElement.nextElementSibling?.querySelector('button'))})),
        bild: [...document.querySelectorAll('#s text')].filter(x => /undefined|NaN/.test(x.textContent)).length,
        zahlen: document.querySelectorAll('#s .num').length,
        raus: (() => { const s = document.getElementById('s').getBoundingClientRect(); return [...document.querySelectorAll('#s g[data-b] text')].filter(x => { const o = x.closest('g[data-b]').getAttribute('opacity'), q = x.getBoundingClientRect(); return +o > .5 && (q.left < s.left - 1 || q.right > s.right + 1 || q.top < s.top - 1 || q.bottom > s.bottom + 1); }).map(x => x.textContent); })(),
        ziel: [...document.querySelectorAll('.again a')].map(a => a.hash.slice(1))};
    });
    if (r.sw > r.b + 1) melde(wo, `${name}: läuft horizontal über (${r.sw} px statt ${r.b} px)`);
    r.klein.forEach(k => melde(wo, `${name}: Tippfläche unter 44 px: „${k}“`));
    if (/\{\w+\}|undefined|NaN/.test(r.t) || r.bild) melde(wo, `${name}: Platzhalter oder Rechenwert fehlt`);
    const rest = lang !== 'de' && r.t.match(DEUTSCH); if (rest) melde(wo, `${name}: deutscher Textrest „${rest[0]}“`);
    // Die Einleitung „Achte auf:“ zählt nicht mit
    r.look.forEach(l => { const max = lang === 'de' ? 15 : 20; if (l.n - 2 > max) melde(wo, `${name}: „Achte auf“ hat mehr als ${max} Wörter: ${l.t}`); if (!l.knopf) melde(wo, `${name}: „Achte auf“ steht nicht direkt über den Knöpfen`); });
    if (/Stufe 2/.test(name)) { if (!r.zahlen) melde(wo, `${name}: Die Zahlen aus der Rechnung stehen nicht im Bild`); r.raus.forEach(t => melde(wo, `${name}: „${t}“ ist im Bild abgeschnitten`)); }
    r.ziel.forEach(z => { if (!stationen.has(z)) melde(wo, `${name}: Station „${z}“ gibt es in „KI unter der Haube“ nicht`); });
    if (handy) (await gleichBreit(p)).forEach(x => melde(wo, `${name}: ${x}`));
  };
  for (let s = 0; s < 8; s++) {
    if (s < 1 || s > 4) await schau(`Schritt ${s}`);
    // Runde 2 und 3: Block für Block, das Ergebnis steht erst nach dem letzten Block da
    if (s > 5) for (let k = 1; k < 5; k++) {
      await p.click('#rn'); await schau(`Schritt ${s} Block ${k}`);
      if (await p.evaluate(() => document.getElementById('ra').disabled) !== (k === 4)) melde(wo, `Schritt ${s}: Runde endet nicht nach vier Blöcken`);
    }
    if (s > 0 && s < 5) for (const d of [0, 1, 2]) {
      await p.click('#d' + d); await schau(`Schritt ${s} Stufe ${d}`);
      for (const k of await p.evaluate(() => [...document.querySelectorAll('[data-n],[data-w]')].map(x => x.id))) {
        await p.click('#' + k); await schau(`Schritt ${s} Stufe ${d} Knopf ${k}`);
        // Knopf und Ergebnis müssen zusammen zu sehen sein, zwischen Bild und unterer Leiste
        const ok = await p.evaluate(k => {
          const a = document.getElementById(k).getBoundingClientRect(), e = (document.getElementById('ans') || document.querySelector('.calc')).getBoundingClientRect();
          const st = document.querySelector('.stage'), sr = st.getBoundingClientRect(), nr = document.querySelector('.nav').getBoundingClientRect();
          const oben = innerWidth <= 760 ? Math.max(0, sr.bottom) : 0;
          return Math.max(a.bottom, e.bottom) - Math.min(a.top, e.top) <= nr.top - oben;
        }, k);
        if (!ok) melde(wo, `Schritt ${s} Stufe ${d}: Knopf ${k} und Ergebnis passen nicht zusammen auf den Bildschirm`);
      }
    }
    // Erklärungen zu den Elementen im Bild: jede hat einen Text ohne fehlende Werte und bleibt im Bild
    if (s > 0 && s < 5) for (const x of await p.evaluate(() => { const o = document.querySelector('.stage').getBoundingClientRect();
      return [...document.querySelectorAll('#s [data-t]')].flatMap(el => { tip(el); const b = document.getElementById('tip'), r = b.getBoundingClientRect(), t = b.textContent;
        return b.hidden || !t || /\{|undefined|NaN/.test(t) || r.left < o.left || r.right > o.right || r.top < o.top || r.bottom > o.bottom ? [el.dataset.t + ': ' + t] : []; }); })) melde(wo, `Schritt ${s}: Erklärung im Bild fehlerhaft: ${x}`);
    // … und ist mit Maus und Finger erreichbar: Kein ausgeblendeter Block und keine Vorderfläche liegt darüber
    if (s > 0 && s < 5) for (const x of await p.evaluate(() => { tip(null); scrollTo(0, 0);
      const trifft = e => { const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !h || !h.closest('#s') || h.closest('[data-t]'); };
      return [...document.querySelectorAll('#s [data-t]:not([data-t^="arc"])')].filter(el => getComputedStyle(el).pointerEvents !== 'none' && ![el, ...el.querySelectorAll('*')].some(trifft)).map(el => el.dataset.t); })) melde(wo, `Schritt ${s}: Element im Bild nicht erreichbar: ${x}`);
    if (s < 7) await p.click('#next');
  }
  // Stationen 2 bis 7: „Weiter“ führt am Ende in die nächste Station, am Ende der letzten zurück in die erste
  const folge = await p.evaluate(() => ORDER);
  for (const st of folge.slice(1)) {
    await p.click('#next');
    if (await p.evaluate(() => document.querySelector('main').id + location.hash) !== `${st}#${st}`) { melde(wo, `„Weiter“ führt nicht zur Station „${st}“`); break; }
    await pruefeSchritte(p, st, wo, handy, melde, schau);
  }
  await p.click('#next'); if (await p.evaluate(() => cs + step) !== 'antwort0') melde(wo, 'Nach der letzten Station geht es nicht zur ersten zurück');
  // Direktlink auf eine Station, bei einer unbekannten bleibt die Seite, wo sie ist
  for (const [h, soll] of [['schicht', 'schicht'], ['gibtesnicht', 'schicht']]) { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(50); if (await p.evaluate(() => cs) !== soll) melde(wo, `#${h} zeigt nicht die Station „${soll}“`); }
  await p.selectOption('#lang', lang === 'en' ? 'de' : 'en');
  if (await p.evaluate(() => document.documentElement.lang) !== (lang === 'en' ? 'de' : 'en')) melde(wo, 'Sprachwahl wirkt nicht');
  await ctx.close();
  // Einmal mit Bewegung: schnell durchklicken, am Ende muss das Bild zum Schritt passen
  if (geraet === 'Desktop' && lang === 'de') {
    const c2 = await browser.newContext(opt), q = await c2.newPage();
    q.on('pageerror', e => melde(wo, 'JavaScript-Fehler (mit Bewegung): ' + e.message));
    await q.goto('file://' + MASCHINE + '?lang=de');
    for (let i = 0; i < 4; i++) { await q.waitForTimeout(120); await q.click('#next'); }
    await q.waitForTimeout(1700);
    if (!await q.evaluate(() => document.getElementById('s').textContent.includes('Paris 97'))) melde(wo, 'Bild zeigt nach schnellem Weiterklicken nicht den letzten Schritt');
    await c2.close();
  }
}

// Stationen 2 bis 7 von „Im Maschinenraum“: jeder Schritt in jeder Stufe, jeder Knopf einmal
async function pruefeSchritte(p, st, wo, handy, melde, schau) {
  const bild = async name => {
    // Texte im Bild liegen in der Fläche und nicht aufeinander und bleiben lesbar groß
    for (const x of await p.evaluate(() => {
      const s = document.getElementById('s').getBoundingClientRect(), k = s.width / 420, e = [];
      const t = [...document.querySelectorAll('#s text')].map(x => { const q = x.getBoundingClientRect(), h = q.height * .22; return {t: x.textContent, g: +x.getAttribute('font-size'), l: q.left, r: q.right, o: q.top + h, u: q.bottom - h}; });
      t.forEach((a, i) => {
        if (a.l < s.left || a.r > s.right || a.o < s.top || a.u > s.bottom) e.push(`„${a.t}“ ist abgeschnitten`);
        if (a.g < 9.5) e.push(`„${a.t}“ ist zu klein (${a.g})`);
        t.slice(i + 1).forEach(b => { if (Math.min(a.r, b.r) - Math.max(a.l, b.l) > 1.5 * k && Math.min(a.u, b.u) - Math.max(a.o, b.o) > 1.5 * k) e.push(`„${a.t}“ und „${b.t}“ überlappen`); });
      });
      // Schrift passt in ihr Feld
      document.querySelectorAll('#s g > rect + text:last-child').forEach(x => { const a = x.getBoundingClientRect(), b = x.previousElementSibling.getBoundingClientRect(); if (a.left < b.left || a.right > b.right) e.push(`„${x.textContent}“ ragt aus dem Feld`); });
      return e;
    })) melde(wo, `${name} Bild: ${x}`);
  };
  const erklaert = async name => {
    for (const x of await p.evaluate(() => { const o = document.querySelector('.stage').getBoundingClientRect();
      const e = [...document.querySelectorAll('#s [data-t]')].flatMap(el => { tip(el); const b = document.getElementById('tip'), r = b.getBoundingClientRect(), t = b.textContent;
        return b.hidden || !t || /\{|undefined|NaN/.test(t) || r.left < o.left || r.right > o.right || r.top < o.top || r.bottom > o.bottom ? [t] : []; }); tip(null); return e; })) melde(wo, `${name}: Erklärung im Bild fehlerhaft: ${x}`);
  };
  const n = await p.evaluate(k => X[k].length, st);
  for (let s = 0; s < n; s++) {
    const stufen = await p.$$eval('[data-d]', e => e.map(x => x.id)), fragen = await p.evaluate(() => (ST(cs).steps[step].qs || []).length);
    for (const d of stufen.length ? stufen : ['']) {
      if (d) await p.click('#' + d);
      const name = `${st} Schritt ${s} ${d}`;
      await schau(name); await bild(name); await erklaert(name);
      // Beim Versuch ist der Startknopf gesperrt, bis eine Vermutung gewählt ist
      if (await p.$('.tools .go.wide') && await p.$('#g0') && !await p.$eval('#go', x => x.disabled)) melde(wo, `${name}: Versuch startet ohne Vermutung`);
      const knoepfe = fragen ? Array(fragen).fill(['o0', 'qn']).flat().slice(0, -1) : await p.$$eval('.tools [data-a]', e => { const a = e.map(x => x.id).filter(x => x !== 'au'), z = x => /^(un|qn)$/.test(x) ? 2 : x === 'go' || x === 'ne' ? 1 : 0; return a.sort((x, y) => z(x) - z(y)).flatMap(x => x === 'ne' ? Array(6).fill(x) : x === 'go' && a.includes('un') ? [x, x, x] : [x]); });
      for (const k of knoepfe) {
        if (!await p.$eval('#' + k, x => !x.disabled).catch(() => false)) continue;
        await p.click('#' + k);
        const wie = `${name} Knopf ${k}`; await schau(wie); await bild(wie);
        if (k !== 'un' && !await p.evaluate(([k, h]) => {
          const a = document.getElementById(k), e = document.getElementById('ans'); if (!a || !e) return true;
          const x = a.getBoundingClientRect(), y = e.getBoundingClientRect(), oben = h && getComputedStyle(document.querySelector('.stage')).position === 'sticky' ? document.querySelector('.stage').offsetHeight : 0;
          return Math.max(x.bottom, y.bottom) - Math.min(x.top, y.top) <= innerHeight - document.querySelector('.nav').offsetHeight - oben;
        }, [k, handy])) melde(wo, `${wie}: Knopf und Ergebnis passen nicht zusammen auf den Bildschirm`);
      }
      if (fragen && await p.$$eval('.opts .ok', e => e.length) !== 1) melde(wo, `${name}: nicht genau eine richtige Lösung`);
    }
    if (st === 'minimodell' && s === 0) {
      // Eigene Sätze: zu wenige werden erklärt, Zeichen wie < bleiben Text
      await p.fill('#area', 'Hallo Welt'); if (await p.evaluate(() => mini.ok)) melde(wo, 'Mini-Modell nimmt zu wenige Sätze an'); await schau(`${st} zu wenige Sätze`);
      await p.fill('#area', '<img/src=x> <b>a</b> c\n<img/src=x> d <b>a</b>\n<img/src=x> c d'); await schau(`${st} eigene Sätze`);
      for (let i = 0; i < 3; i++) { await p.click('#next'); if (i === 2) { await p.click('#g1'); await p.click('#go'); } if (i === 0) await p.evaluate(() => { train(ROUNDS); paint(); }); if (await p.$('#app img, #txt .have b b')) melde(wo, 'Eigene Sätze werden als HTML ausgeführt'); }
      for (let i = 0; i < 3; i++) await p.click('#back');
      await p.click('#n0');
    }
    if (st === 'minimodell' && s === 3) for (const x of await p.evaluate(() => { const e = [], a = mini.curve[0], b = mini.curve[mini.curve.length - 1]; if (a > .15 || b < .55) e.push(`Training wirkt nicht: ${a} bis ${b}`); if (count(...unseen())) e.push('vorgeschlagenes Wortpaar kommt doch vor'); return e; })) melde(wo, 'Mini-Modell: ' + x);
    if (s < n - 1) await p.click('#next');
  }
}

// Startseite (index.html): beide Seiten verlinkt, Sprachpakete vollständig, kein Überlauf, keine Anfragen ins Internet
async function pruefeStart(browser, lang, geraet, opt, melde) {
  const wo = `Startseite ${lang} ${geraet}`;
  const ctx = await browser.newContext({...opt});
  await ctx.route(/^(https?|wss?|ftp):/, r => { melde(wo, 'Anfrage ins Internet: ' + r.request().url()); r.abort(); });
  const p = await ctx.newPage();
  p.on('pageerror', e => melde(wo, 'JavaScript-Fehler: ' + e.message));
  await p.goto('file://' + START + '?lang=' + lang);
  await p.waitForTimeout(200);
  const r = await p.evaluate(() => {
    const ref = Object.keys(INDEX_LANG.de).sort().join();
    return {lang: document.documentElement.lang, sw: document.documentElement.scrollWidth, b: innerWidth,
      pakete: Object.entries(INDEX_LANG).filter(([, L]) => Object.keys(L).sort().join() !== ref).map(([l]) => l),
      ziele: [...document.querySelectorAll('a.go')].map(a => a.getAttribute('href')).filter(h => !/^https?:/.test(h)),
      text: [...document.querySelectorAll('[data-k]')].map(e => e.textContent).join(' ')};
  });
  if (r.lang !== lang) melde(wo, `Seite meldet Sprache „${r.lang}“`);
  if (r.pakete.length) melde(wo, 'Sprachpakete mit anderen Schlüsseln als Deutsch: ' + r.pakete.join(', '));
  if (r.sw > r.b + 1) melde(wo, `läuft horizontal über (${r.sw} px statt ${r.b} px)`);
  for (const h of ['turi-explains-ai.html', 'ai-under-the-hood.html'])
    if (!r.ziele.includes(h + '?lang=' + lang)) melde(wo, `kein Link auf ${h}?lang=${lang}`);
  for (const h of r.ziele) if (!fs.existsSync(path.resolve(path.dirname(START), h.split('?')[0]))) melde(wo, 'Link auf fehlende Datei: ' + h);
  if (lang !== 'de') { const m = r.text.match(DEUTSCH); if (m) melde(wo, `deutscher Textrest „${m[0]}“`); }
  if (geraet.startsWith('iPad')) {
    const klein = await p.$$eval('button, a', els => els.filter(e => e.offsetParent && !e.closest('p, footer, li'))
      .map(e => [e, e.getBoundingClientRect()]).filter(([, b]) => b.width > 0 && b.height < 44)
      .map(([e, b]) => `${e.tagName.toLowerCase()} „${e.textContent.trim()}“ (${Math.round(b.height)} px)`));
    [...new Set(klein)].forEach(k => melde(wo, 'Tippfläche niedriger als 44 px: ' + k));
  }
  await ctx.close();
}

// Seite für Lehrkräfte (teachers.html): Sprachen, Links, Überlauf, Tippflächen, keine Anfragen ins Internet
async function pruefeLehrer(browser, lang, geraet, opt, melde) {
  const wo = `Lehrkräfte ${lang} ${geraet}`, datei = path.resolve(path.dirname(START), 'teachers.html');
  const ctx = await browser.newContext({...opt});
  await ctx.route(/^(https?|wss?|ftp):/, r => { melde(wo, 'Anfrage ins Internet: ' + r.request().url()); r.abort(); });
  const p = await ctx.newPage();
  p.on('pageerror', e => melde(wo, 'JavaScript-Fehler: ' + e.message));
  await p.goto('file://' + datei + '?lang=' + lang);
  await p.waitForTimeout(200);
  const r = await p.evaluate(() => ({lang: document.documentElement.lang, sw: document.documentElement.scrollWidth, b: innerWidth,
    sprachen: Object.keys(TEACH_LANG).join(), ziele: [...document.querySelectorAll('#page a')].map(a => a.getAttribute('href')).filter(h => !/^https?:/.test(h)),
    text: document.getElementById('page').innerText, blaetter: document.querySelectorAll('.sheet').length}));
  if (r.lang !== lang) melde(wo, `Seite meldet Sprache „${r.lang}“`);
  if (r.sprachen !== ALLE.join()) melde(wo, 'Sprachen fehlen: ' + r.sprachen);
  if (r.sw > r.b + 1) melde(wo, `läuft horizontal über (${r.sw} px statt ${r.b} px)`);
  if (r.blaetter !== 2) melde(wo, 'Arbeitsblätter fehlen');
  for (const h of ['index.html', 'turi-explains-ai.html', 'ai-under-the-hood.html'])
    if (!r.ziele.includes(h + '?lang=' + lang)) melde(wo, `kein Link auf ${h}?lang=${lang}`);
  for (const h of r.ziele) if (!fs.existsSync(path.resolve(path.dirname(START), h.split('?')[0]))) melde(wo, 'Link auf fehlende Datei: ' + h);
  if (lang !== 'de') for (const zeile of r.text.split('\n')) { const m = zeile.match(DEUTSCH); if (m) melde(wo, `deutscher Textrest? „${m[0]}“ in „${zeile.trim().slice(0, 80)}“`); }
  if (geraet.startsWith('iPad')) {
    const klein = await p.$$eval('button, a', els => els.filter(e => e.offsetParent && !e.closest('p, footer, li'))
      .map(e => [e, e.getBoundingClientRect()]).filter(([, b]) => b.width > 0 && b.height < 44)
      .map(([e, b]) => `${e.tagName.toLowerCase()} „${e.textContent.trim()}“ (${Math.round(b.height)} px)`));
    [...new Set(klein)].forEach(k => melde(wo, 'Tippfläche niedriger als 44 px: ' + k));
  }
  await ctx.close();
}

// Startseite ohne JavaScript: Der deutsche Text steht fest im HTML, die Links funktionieren auch so
async function pruefeStartOhneJs(browser, geraet, opt, melde) {
  const wo = `Startseite ohne JavaScript ${geraet}`;
  const ctx = await browser.newContext({...opt, javaScriptEnabled: false});
  await ctx.route(/^(https?|wss?|ftp):/, r => { melde(wo, 'Anfrage ins Internet: ' + r.request().url()); r.abort(); });
  const p = await ctx.newPage(); await p.goto('file://' + START);
  const r = await p.evaluate(() => ({links: document.querySelectorAll('a.go[href$=".html"]').length, h1: document.querySelector('h1')?.textContent || '',
    sw: document.documentElement.scrollWidth, b: innerWidth}));
  if (r.links < 2) melde(wo, 'Links auf die beiden Seiten fehlen');
  if (!r.h1.trim()) melde(wo, 'Überschrift fehlt');
  if (r.sw > r.b + 1) melde(wo, `läuft horizontal über (${r.sw} px statt ${r.b} px)`);
  await ctx.close();
}

(async () => {
  // Volles Font-Hinting wie auf dem GitHub-Rechner: Kleine Schrift wird dort breiter gezeichnet, so fällt das schon lokal auf
  const browser = await chromium.launch({args: ['--font-render-hinting=full']});

  // Alle Prüfungen laufen gleichzeitig in mehreren Browser-Fenstern (so viele wie Prozessorkerne,
  // änderbar mit TURI_PARALLEL). Jede Prüfung sammelt ihre Probleme getrennt; ausgegeben wird in fester Reihenfolge.
  const turi = SEITEN.includes('turi'), haube = SEITEN.includes('haube') && fs.existsSync(HAUBE), maschine = SEITEN.includes('maschinenraum') && fs.existsSync(MASCHINE), start = SEITEN.includes('start') && fs.existsSync(START);
  const auftraege = [
    ...(turi ? SPRACHEN.flatMap(lang => GERAETE.map(([geraet, opt]) => ({name: `${lang} ${geraet}`, schwer: geraet === 'Desktop', los: melde => pruefeSeite(browser, lang, geraet, opt, melde)}))) : []),
    ...(turi ? GERAETE.map(([geraet, opt]) => ({name: `ohne JavaScript ${geraet}`, schwer: false, los: melde => pruefeOhneJs(browser, geraet, opt, melde)})) : []),
    ...(haube ? SPRACHEN.flatMap(lang => GERAETE.map(([geraet, opt]) => ({name: `Haube ${lang} ${geraet}`, schwer: geraet === 'Desktop', los: melde => pruefeHaube(browser, lang, geraet, opt, melde)}))) : []),
    ...(haube ? GERAETE.map(([geraet, opt]) => ({name: `Haube ohne JavaScript ${geraet}`, schwer: false, los: melde => pruefeHaubeOhneJs(browser, geraet, opt, melde)})) : []),
    ...(maschine ? SPRACHEN.flatMap(lang => GERAETE.map(([geraet, opt]) => ({name: `Maschinenraum ${lang} ${geraet}`, schwer: false, los: melde => pruefeMaschine(browser, lang, geraet, opt, melde)}))) : []),
    ...(maschine ? GERAETE.map(([geraet, opt]) => ({name: `Maschinenraum ohne JavaScript ${geraet}`, schwer: false, los: melde => pruefeHaubeOhneJs(browser, geraet, opt, melde, 'file://' + MASCHINE, 'Maschinenraum')})) : []),
    ...(start ? SPRACHEN.flatMap(lang => GERAETE.map(([geraet, opt]) => ({name: `Startseite ${lang} ${geraet}`, schwer: false, los: melde => pruefeStart(browser, lang, geraet, opt, melde)}))) : []),
    ...(start ? GERAETE.map(([geraet, opt]) => ({name: `Startseite ohne JavaScript ${geraet}`, schwer: false, los: melde => pruefeStartOhneJs(browser, geraet, opt, melde)})) : []),
    ...(start ? SPRACHEN.flatMap(lang => GERAETE.map(([geraet, opt]) => ({name: `Lehrkräfte ${lang} ${geraet}`, schwer: false, los: melde => pruefeLehrer(browser, lang, geraet, opt, melde)}))) : []),
  ];
  const ergebnisse = auftraege.map(() => []);
  // Die aufwendigen Desktop-Prüfungen (alle Knöpfe bedienen) zuerst starten, damit am Ende keine allein übrig bleibt
  const reihenfolge = auftraege.map((a, i) => i).sort((a, b) => auftraege[b].schwer - auftraege[a].schwer);
  const parallel = Math.max(1, Number(process.env.TURI_PARALLEL) || os.cpus().length);
  let naechster = 0;
  await Promise.all(Array.from({length: Math.min(parallel, auftraege.length)}, async () => {
    while (naechster < reihenfolge.length) {
      const i = reihenfolge[naechster++];
      const melde = (wo, was) => ergebnisse[i].push(`${wo}: ${was}`);
      // Bleibt eine Prüfung hängen, wird das gemeldet und die anderen laufen weiter
      try { await auftraege[i].los(melde); } catch (e) { melde(auftraege[i].name, 'Prüfung abgebrochen: ' + String(e.message).split('\n')[0]); }
    }
  }));
  await browser.close();
  const probleme = ergebnisse.flat();
  // Versionsangabe: auf allen Seiten vorhanden und gleich (Format 1.2.3)
  const versionen = [DATEI, HAUBE, START].filter(f => fs.existsSync(f)).map(f => [path.basename(f), (fs.readFileSync(f, 'utf8').match(/const VERSION='(\d+\.\d+\.\d+)'/) || [])[1]]);
  versionen.forEach(([f, v]) => { if (!v) probleme.push(`${f}: Versionsangabe VERSION fehlt`); });
  if (new Set(versionen.map(x => x[1])).size > 1) probleme.push('Versionsangabe unterscheidet sich: ' + versionen.map(x => x.join(' ')).join(', '));
  // Auffindbarkeit: Beschreibung, Sprachfassungen (hreflang), Vorschau für geteilte Links, Lernmaterial-Angaben, Sitemap
  const BASIS = 'https://anotherkarsten.github.io/turi-explains-ai/', ORDNER = path.dirname(START);
  const sitemap = fs.existsSync(path.join(ORDNER, 'sitemap.xml')) ? fs.readFileSync(path.join(ORDNER, 'sitemap.xml'), 'utf8') : '';
  if (!sitemap) probleme.push('sitemap.xml fehlt');
  for (const f of [DATEI, HAUBE, MASCHINE, START, path.join(ORDNER, 'teachers.html')].filter(f => fs.existsSync(f))) {
    const h = fs.readFileSync(f, 'utf8'), wo = path.basename(f), seite = wo === 'index.html' ? '' : wo;
    if (!/<meta name="description" content="[^"]{50,}">/.test(h)) probleme.push(`${wo}: Beschreibung (meta description) fehlt oder ist zu kurz`);
    for (const l of [...ALLE, 'x-default']) if (!h.includes(`hreflang="${l}" href="${BASIS}${seite}${l === 'x-default' ? '' : '?lang=' + l}"`)) probleme.push(`${wo}: Sprachfassung ${l} (hreflang) fehlt`);
    for (const t of ['og:title', 'og:description', 'og:url', 'og:image']) if (!h.includes(`property="${t}"`)) probleme.push(`${wo}: Vorschau-Angabe ${t} fehlt`);
    const bild = (h.match(/property="og:image" content="([^"]+)"/) || [])[1];
    if (bild && !fs.existsSync(path.join(ORDNER, bild.replace(BASIS, '')))) probleme.push(`${wo}: Vorschaubild ${bild} fehlt im Repository`);
    try { JSON.parse((h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1]); } catch (e) { probleme.push(`${wo}: Lernmaterial-Angaben (JSON-LD) fehlen oder sind fehlerhaft`); }
    // Eine noch nicht verlinkte Seite (noindex) steht noch nicht in der Sitemap
    if (sitemap && !/name="robots" content="noindex"/.test(h) && !sitemap.includes(`<loc>${BASIS}${seite}</loc>`)) probleme.push(`sitemap.xml: Eintrag für ${wo} fehlt`);
  }

  const ergebnis = probleme.length
    ? `❌ ${probleme.length} Problem(e) gefunden:\n\n` + probleme.map(x => '- ' + x).join('\n')
    : `✅ Alles in Ordnung: ${[turi && '„Turi erklärt KI“', haube && '„KI unter der Haube“', maschine && '„Im Maschinenraum“', start && 'die Startseite und die Seite für Lehrkräfte'].filter(Boolean).join(', ')} in ${SPRACHEN.length} Sprachen auf ${GERAETE.length} Geräten, alle Stationen, ohne JavaScript-Fehler, ohne Anfragen ins Internet, ohne Überlauf; Hinweis ohne JavaScript sichtbar.`;
  console.log(ergebnis);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, '## Prüfung der Lernseiten\n\n' + ergebnis + '\n');
  process.exit(probleme.length ? 1 : 0);
})().catch(e => { console.error('Die Prüfung ist abgebrochen:', e); process.exit(1); });
