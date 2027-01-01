// The one command that checks the site. It serves this folder, opens it in a real browser and uses it.
//
//   npm install --no-save playwright@1.63.0 && npx playwright install chromium     (once)
//   node tests/site.test.cjs
//   node tests/site.test.cjs https://amisha-0709.vercel.app/     (the same checks on a site that is already up)
//
// SoundCloud and Google Fonts are not called. A small stand-in plays the songs: it keeps time like a player
// but makes no sound. So this can't tell whether a real song still exists on SoundCloud.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const TYPES = { html: 'text/html', js: 'text/javascript', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml', mp4: 'video/mp4' };

const server = http.createServer((q, s) => {
  const f = path.join(ROOT, decodeURIComponent(q.url.split(/[?#]/)[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(ROOT + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { s.writeHead(404); return s.end(); }
  const size = fs.statSync(f).size, head = { 'content-type': TYPES[f.split('.').pop()] || 'application/octet-stream', 'accept-ranges': 'bytes' };
  const r = /bytes=(\d+)-(\d*)/.exec(q.headers.range || '');
  if (!r) { s.writeHead(200, { ...head, 'content-length': size }); return fs.createReadStream(f).pipe(s); }
  const a = +r[1], b = Math.min(size - 1, r[2] ? +r[2] : size - 1);
  s.writeHead(206, { ...head, 'content-range': `bytes ${a}-${b}/${size}`, 'content-length': b - a + 1 });
  fs.createReadStream(f, { start: a, end: b }).pipe(s);
});

// The parts of SoundCloud's player that the site uses. window.__songs shows what would be heard.
const STANDIN = `window.__songs=[];window.SC={Widget:f=>{const at={},o={song:new URL(new URL(f.src).searchParams.get('url')).pathname.slice(1),on:false,vol:100,pos:0,f},
 say=(e,d)=>(at[e]||[]).forEach(g=>g(d));__songs.push(o);setTimeout(()=>say('ready'),150);let t=performance.now();
 setInterval(()=>{const n=performance.now();if(o.on){o.pos+=n-t;say('progress',{currentPosition:o.pos})}t=n},60);
 return{bind:(e,g)=>(at[e]||=[]).push(g),play(){setTimeout(()=>{if(!o.on){o.on=true;say('play')}},120)},pause(){if(o.on){o.on=false;say('pause')}},
 seekTo(p){o.pos=p},setVolume(v){o.vol=v},getPosition(g){g(o.pos)},isPaused(g){g(!o.on)}}}};
SC.Widget.Events={READY:'ready',PLAY:'play',PAUSE:'pause',FINISH:'finish',PLAY_PROGRESS:'progress'};`;

const failed = new Set();
const say = (ok, what, seen) => { if (!ok) failed.add(what); console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${what}${ok ? '' : `\n       saw: ${JSON.stringify(seen).slice(0, 500)}`}`); };
const wait = ms => new Promise(r => setTimeout(r, ms));
const until = async (f, ms = 12000) => { const end = Date.now() + ms; let v; do { if (v = await f()) return v; await wait(100); } while (Date.now() < end); return v; };

// what a visitor sees and hears right now
const now = p => p.evaluate(() => {
  const t = document.getElementById('now').textContent, r = T.find(r => r.t === t), film = window.film || (0, eval)('film');
  const heard = (window.__songs || []).filter(o => o.on && o.vol > 0 && o.f.isConnected);
  return { title: t, film: +getComputedStyle(document.getElementById('trk')).getPropertyValue('--p') * film(r).dur, next: document.querySelector('#next b').textContent,
    playing: [...document.querySelectorAll('.go')].filter(b => b.getAttribute('aria-pressed') === 'true').length, heard: heard.map(o => o.song), pos: heard[0]?.pos / 1000 };
});

(async () => {
  let url = process.argv[2];
  if (!url) { await new Promise(r => server.listen(0, '127.0.0.1', r)); url = `http://127.0.0.1:${server.address().port}/`; }
  const browser = await chromium.launch(), broken = [], strangers = new Set();
  const open = async (size, hash = '', extra = {}) => {
    const p = await browser.newPage({ viewport: { width: size[0], height: size[1] }, ...extra });
    p.on('pageerror', e => /abort/i.test(e.message) || broken.push(e.message));
    p.on('response', r => r.status() >= 400 && broken.push(`${r.status()} ${r.url()}`));
    await p.route(u => u.origin !== new URL(url).origin, r => {
      const h = new URL(r.request().url()).hostname;
      if (!/(^|\.)(soundcloud\.com|sndcdn\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(h)) strangers.add(h);
      return r.request().url().endsWith('/player/api.js') ? r.fulfill({ contentType: 'text/javascript', body: STANDIN })
        : r.fulfill({ contentType: /googleapis/.test(h) ? 'text/css' : 'text/html', body: '' });
    });
    await p.goto(url + hash); await p.locator('.sleeve').first().waitFor(); return p;
  };
  const parts = {
    async music() {
      const p = await open([1440, 900], '#veltrix');
      await p.locator('#yes').waitFor(); await wait(2500);
      const before = (await now(p)).heard;
      say(!before.length, 'No music before the visitor asks for it', before);
      await p.locator('#yes').click();
      await until(async () => (await now(p)).heard.length); await wait(2500);
      const a = await now(p), base = a.pos - a.film;
      say(a.title === 'Veltrix Co-Pilot' && a.playing === 1 && a.heard.length === 1 && base > 10, 'One project plays, with one song, from its drop', a);
      await p.locator('.pad').nth(2).click(); await wait(2500);
      const b = await now(p);
      say(b.film > a.film + 6 && Math.abs(b.pos - b.film - base) < 0.6, 'A jump in the film moves its song too', { base, ...b });
      const moved = await until(async () => { const n = await now(p); return n.title !== a.title && n.playing === 1 && n.heard.length === 1 && n; }, 20000);
      say(moved && moved.title === a.next && moved.heard[0] !== a.heard[0], 'When a film ends, the next project starts with its own song', { expected: a.next, now: await now(p) });
      await p.locator('.go[aria-pressed=true]').click(); await wait(1000);
      const c = await now(p); await wait(700); const d = await now(p);
      say(!c.heard.length && !c.playing && c.film === d.film, 'Pause stops the film and the song', [c, d]);
    },
    async projects() {
      const p = await open([1440, 900]); await p.locator('#no').click();
      const wrong = [], ids = await p.$$eval('.sleeve', a => a.map(x => x.dataset.id));
      for (const id of ids) {
        await p.evaluate(id => document.querySelector(`.sleeve[data-id="${id}"]`).click(), id); await wait(350);
        const r = await p.evaluate(async id => {
          const want = T.find(r => r.id === id), img = document.querySelector(`.sleeve[data-id="${id}"] img`);
          img.loading = 'eager'; await img.decode().catch(() => {});
          const labels = [...document.querySelectorAll('.lab b')].map(x => x.textContent), real = document.getElementById('real');
          const out = { title: document.getElementById('now').textContent === want.t, label: labels.includes(want.t), cover: img.naturalWidth > 0,
            film: !!document.getElementById('pic').textContent.trim(), song: document.getElementById('song').textContent.trim().length > 3, button: !!real === !!want.clip };
          if (real) { real.click(); const v = document.querySelector('#pic video');
            for (let i = 0; i < 60 && v && !(v.duration > 0) && !v.error; i++) await new Promise(r => setTimeout(r, 100)); out.recording = !!v && v.duration > 4; real.click(); }
          return out;
        }, id);
        const bad = Object.keys(r).filter(k => !r[k]); if (bad.length) wrong.push(`${id}: ${bad}`);
      }
      say(ids.length >= 20 && !wrong.length, 'Every project has its own film, title, label, cover, song and recording', { count: ids.length, wrong });
    },
    async phone() {
      const p = await open([390, 844], '#telecom', { isMobile: true, hasTouch: true }); await p.locator('#no').tap();
      await p.locator('#mcue button').nth(1).tap(); await wait(600);
      // a phone browser zooms out when something is too wide, so measure against the real width, not innerWidth
      const r = await p.evaluate(screen => ({ page: document.documentElement.scrollWidth, screen, hidden: [...document.querySelectorAll('#now,#next,#names li,#contact a')].filter(e => { const b = e.getBoundingClientRect(); return !b.width || b.left < -1 || b.right > screen + 1; }).length }), 390);
      say(r.page <= r.screen && !r.hidden, 'On a phone everything fits and nothing scrolls sideways', r);
    },
  };
  await Promise.all(Object.entries(parts).map(([k, f]) => f().catch(e => say(false, `The ${k} part of the check could run`, e.message))));
  say(!broken.length, 'No errors and no missing files', [...new Set(broken)]);
  say(!strangers.size, 'The page talks only to SoundCloud and Google Fonts', [...strangers]);

  if (!process.argv[2]) {
    const phones = [];
    for (const f of ['index.html', 'data.js', 'films.js', 'films2.js', 'app.js', 'README.md']) {
      const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
      for (const m of t.matchAll(/tel:|wa\.me|(?<![\d.])(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?![\d.])/g)) if (m[0] !== '9876543210') phones.push( // the made-up number in the Pakka Note film
        `${f}, line ${t.slice(0, m.index).split('\n').length}`);
    }
    say(!phones.length, 'No phone number in the site', phones);
  }
  await browser.close(); server.close();
  console.log(failed.size ? `\nFAILED: ${[...failed].join('; ')}` : '\nALL GOOD');
  process.exit(failed.size ? 1 : 0);
})().catch(e => { console.log(`\nFAILED: ${e.message}`); process.exit(1); });
