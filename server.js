'use strict';
/**
 * StreamVerse – serveur de streaming complet
 * Créé par Sabir MGALLES
 * Express + SQLite (better-sqlite3) · comptes (JWT en cookie httpOnly) · upload vidéo (multer)
 * Lecture en streaming avec requêtes Range · statistiques réelles (géolocalisation IP hors ligne)
 */
const express = require('express'), path = require('path'), fs = require('fs'), crypto = require('crypto');
const { DatabaseSync } = require('node:sqlite'), bcrypt = require('bcryptjs'), jwt = require('jsonwebtoken');
const multer = require('multer'), helmet = require('helmet'), { rateLimit } = require('express-rate-limit');
const cookieParser = require('cookie-parser'), geoip = require('geoip-lite');

const PORT = +process.env.PORT || 3000;
const DATA = process.env.DATA_DIR || path.join(__dirname, 'data');
const UP = path.join(DATA, 'uploads');
const MAX_MB = +process.env.MAX_UPLOAD_MB || 2048;
const CATS = ['sci', 'art', 'tech', 'doc', 'oth'];
fs.mkdirSync(UP, { recursive: true });

// Secret JWT : variable d'environnement, sinon généré une fois et conservé dans data/.secret
let SECRET = process.env.JWT_SECRET;
if (!SECRET) {
  const f = path.join(DATA, '.secret');
  if (!fs.existsSync(f)) fs.writeFileSync(f, crypto.randomBytes(32).toString('hex'), { mode: 0o600 });
  SECRET = fs.readFileSync(f, 'utf8');
}

const db = new DatabaseSync(path.join(DATA, 'streamverse.db'));
db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 4000');
db.exec(`
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'user', created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS videos(id INTEGER PRIMARY KEY, title TEXT NOT NULL, descr TEXT DEFAULT '', cat TEXT NOT NULL, country TEXT DEFAULT '', year INTEGER, file TEXT NOT NULL, thumb TEXT, dur REAL DEFAULT 0, size INTEGER DEFAULT 0, owner INTEGER, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY, video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE, user_id INTEGER, cc TEXT DEFAULT '', ts INTEGER NOT NULL, secs REAL DEFAULT 0, view INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS lst(user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE, PRIMARY KEY(user_id, video_id));
CREATE TABLE IF NOT EXISTS rat(user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE, stars INTEGER NOT NULL, PRIMARY KEY(user_id, video_id));
CREATE TABLE IF NOT EXISTS prog(user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, video_id INTEGER NOT NULL REFERENCES videos(id) ON DELETE CASCADE, t REAL NOT NULL, PRIMARY KEY(user_id, video_id));
CREATE INDEX IF NOT EXISTS ev_ts ON events(ts);
CREATE INDEX IF NOT EXISTS ev_v ON events(video_id);
`);
const one = (q, ...a) => db.prepare(q).get(...a), all = (q, ...a) => db.prepare(q).all(...a), run = (q, ...a) => db.prepare(q).run(...a);

const app = express();
app.disable('x-powered-by');
if (process.env.TRUST_PROXY) app.set('trust proxy', process.env.TRUST_PROXY === 'true' ? 1 : process.env.TRUST_PROXY);
app.use(helmet({
  contentSecurityPolicy: { directives: {
    defaultSrc: ["'self'"], scriptSrc: ["'self'"], styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
    fontSrc: ['https://fonts.gstatic.com'], imgSrc: ["'self'", 'data:', 'blob:'], mediaSrc: ["'self'", 'blob:'],
    connectSrc: ["'self'"], objectSrc: ["'none'"], frameAncestors: ["'self'"], upgradeInsecureRequests: null } },
  crossOriginEmbedderPolicy: false
}));
app.use(cookieParser());
app.use(express.json({ limit: '100kb' }));
app.use('/api', rateLimit({ windowMs: 60e3, limit: 600, standardHeaders: true, legacyHeaders: false }));
const authLimit = rateLimit({ windowMs: 15 * 60e3, limit: 30, standardHeaders: true, legacyHeaders: false });

// --- authentification ---
app.use((req, res, next) => {
  req.user = null;
  try {
    const p = req.cookies.sv && jwt.verify(req.cookies.sv, SECRET);
    const row = p && one('SELECT id,name,email,role,hash FROM users WHERE id=?', p.id);
    if (row && row.hash.slice(-12) === p.k) req.user = pub(row); // rôle relu en base à chaque requête
  } catch (e) { /* jeton invalide */ }
  next();
});
const need = role => (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: 'auth' });
  if (role && req.user.role !== role) return res.status(403).json({ error: 'forbidden' });
  next();
};
const setCookie = (res, u) => res.cookie('sv', jwt.sign({ id: u.id, k: one('SELECT hash FROM users WHERE id=?', u.id).hash.slice(-12) }, SECRET, { expiresIn: '30d' }), { httpOnly: true, sameSite: 'lax', secure: process.env.COOKIE_SECURE === 'true', maxAge: 30 * 864e5 });
const pub = u => u && { id: u.id, name: u.name, email: u.email, role: u.role };
const clean = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);

app.post('/api/register', authLimit, (req, res) => {
  const name = clean(req.body.name, 40), email = clean(req.body.email, 120).toLowerCase(), pw = String(req.body.password || '');
  if (name.length < 2) return res.status(400).json({ error: 'name' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'email' });
  if (pw.length < 8 || pw.length > 200) return res.status(400).json({ error: 'weak' });
  if (one('SELECT id FROM users WHERE email=?', email)) return res.status(409).json({ error: 'exists' });
  const role = one('SELECT COUNT(*) n FROM users').n === 0 ? 'admin' : 'user'; // le premier compte est administrateur
  const r = run('INSERT INTO users(name,email,hash,role,created) VALUES(?,?,?,?,?)', name, email, bcrypt.hashSync(pw, 10), role, Date.now());
  const u = one('SELECT id,name,email,role FROM users WHERE id=?', r.lastInsertRowid);
  setCookie(res, u); res.json({ user: pub(u) });
});
app.post('/api/login', authLimit, (req, res) => {
  const email = clean(req.body.email, 120).toLowerCase(), u = one('SELECT * FROM users WHERE email=?', email);
  if (!u || !bcrypt.compareSync(String(req.body.password || ''), u.hash)) return res.status(401).json({ error: 'cred' });
  setCookie(res, u); res.json({ user: pub(u) });
});
app.post('/api/logout', (req, res) => { res.clearCookie('sv'); res.json({ ok: 1 }); });
app.get('/api/me', (req, res) => res.json({ user: pub(req.user), empty: one('SELECT COUNT(*) n FROM users').n === 0 }));

// --- mot de passe oublié (Gmail) ---
const nodemailer = require('nodemailer'), codes = new Map();
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
function mailCfg() {
  let txt = ''; try { txt = fs.readFileSync(path.join(__dirname, 'gmail.txt'), 'utf8'); } catch (e) { /* absent */ }
  const get = k => ((txt.match(new RegExp('^\\s*' + k + '\\s*=(.*)$', 'm')) || [])[1] || '').trim();
  const user = process.env.GMAIL_USER || get('GMAIL_USER'), pass = (process.env.GMAIL_APP_PASSWORD || get('GMAIL_APP_PASSWORD')).replace(/\s/g, '');
  return user && pass ? { user, pass } : null;
}
app.post('/api/forgot', authLimit, async (req, res) => {
  const email = clean(req.body.email, 120).toLowerCase(), cfg = mailCfg();
  if (!cfg) return res.status(503).json({ error: 'nomail' });
  const tr = nodemailer.createTransport({ service: 'gmail', auth: cfg });
  try { await tr.verify(); } catch (e) { console.error(e.message); return res.status(502).json({ error: 'mailfail' }); }
  const u = one('SELECT id FROM users WHERE email=?', email), old = codes.get(email);
  if (u && !(old && Date.now() - old.at < 60e3)) {
    const code = String(crypto.randomInt(0, 1e6)).padStart(6, '0');
    codes.set(email, { h: sha(code), at: Date.now(), tries: 0 });
    tr.sendMail({ from: `StreamVerse <${cfg.user}>`, to: email, subject: 'StreamVerse : code de réinitialisation',
      text: `Votre code : ${code}\nIl expire dans 15 minutes. Si vous n'avez rien demandé, ignorez ce message.` }).catch(e => console.error(e.message));
  }
  res.json({ ok: 1 }); // même réponse que le compte existe ou non
});
app.post('/api/reset', authLimit, (req, res) => {
  const email = clean(req.body.email, 120).toLowerCase(), pw = String(req.body.password || ''), c = codes.get(email);
  if (pw.length < 8 || pw.length > 200) return res.status(400).json({ error: 'weak' });
  if (!c || Date.now() - c.at > 15 * 60e3 || ++c.tries > 5 || sha(clean(req.body.code, 6)) !== c.h) return res.status(400).json({ error: 'code' });
  run('UPDATE users SET hash=? WHERE email=?', bcrypt.hashSync(pw, 10), email);
  codes.delete(email); res.json({ ok: 1 });
});

// --- catalogue ---
const vrow = v => ({ id: v.id, title: v.title, desc: v.descr, cat: v.cat, country: v.country, year: v.year, dur: v.dur, created: v.created,
  src: '/media/' + v.file, thumb: v.thumb ? '/media/' + v.thumb : '', views: v.views || 0, rating: v.rating ? +v.rating.toFixed(2) : 0, nrat: v.nrat || 0 });
const SEL = `SELECT v.*, (SELECT COALESCE(SUM(view),0) FROM events WHERE video_id=v.id) views, (SELECT AVG(stars) FROM rat WHERE video_id=v.id) rating, (SELECT COUNT(*) FROM rat WHERE video_id=v.id) nrat FROM videos v`;
app.get('/api/videos', (req, res) => res.json(all(SEL + ' ORDER BY v.created').map(vrow)));
app.get('/api/me/state', need(), (req, res) => {
  const id = req.user.id;
  res.json({ list: all('SELECT video_id FROM lst WHERE user_id=?', id).map(r => r.video_id),
    rat: Object.fromEntries(all('SELECT video_id,stars FROM rat WHERE user_id=?', id).map(r => [r.video_id, r.stars])),
    prog: Object.fromEntries(all('SELECT video_id,t FROM prog WHERE user_id=?', id).map(r => [r.video_id, r.t])) });
});

// Fichiers : noms aléatoires (32 hex + extension) → pas de traversée de chemin
const EXT = { 'video/mp4': '.mp4', 'video/webm': '.webm', 'video/ogg': '.ogv', 'video/quicktime': '.mov', 'video/x-matroska': '.mkv', 'image/jpeg': '.jpg' };
const upload = multer({
  storage: multer.diskStorage({ destination: UP, filename: (req, f, cb) => cb(null, crypto.randomBytes(16).toString('hex') + (EXT[f.mimetype] || '.bin')) }),
  limits: { fileSize: MAX_MB * 1048576, files: 2 },
  fileFilter: (req, f, cb) => cb(null, (f.fieldname === 'video' && f.mimetype.startsWith('video/') && EXT[f.mimetype]) || (f.fieldname === 'thumb' && f.mimetype === 'image/jpeg'))
});
const rm = f => { if (f) fs.unlink(path.join(UP, f), () => {}); };
const fields = b => ({ title: clean(b.title, 80), descr: clean(b.desc, 400), cat: CATS.includes(b.cat) ? b.cat : 'oth', country: clean(b.country, 60), year: Math.min(2100, Math.max(1900, parseInt(b.year) || new Date().getFullYear())) });

app.post('/api/videos', need('admin'), (req, res) => {
  upload.fields([{ name: 'video', maxCount: 1 }, { name: 'thumb', maxCount: 1 }])(req, res, err => {
    const vf = req.files && req.files.video && req.files.video[0], tf = req.files && req.files.thumb && req.files.thumb[0];
    const fail = (code, e) => { rm(vf && vf.filename); rm(tf && tf.filename); res.status(code).json({ error: e }); };
    if (err) return fail(err.code === 'LIMIT_FILE_SIZE' ? 413 : 400, err.code === 'LIMIT_FILE_SIZE' ? 'toobig' : 'upload');
    if (!vf) return fail(400, 'nofile');
    const f = fields(req.body);
    if (!f.title) f.title = clean(path.parse(vf.originalname).name, 80) || 'Sans titre';
    const r = run('INSERT INTO videos(title,descr,cat,country,year,file,thumb,dur,size,owner,created) VALUES(?,?,?,?,?,?,?,?,?,?,?)',
      f.title, f.descr, f.cat, f.country, f.year, vf.filename, tf ? tf.filename : null, Math.max(0, +req.body.dur || 0), vf.size, req.user.id, Date.now());
    res.json(vrow(one(SEL + ' WHERE v.id=?', r.lastInsertRowid)));
  });
});
app.put('/api/videos/:id', need('admin'), (req, res) => {
  const f = fields(req.body), id = +req.params.id;
  if (!one('SELECT id FROM videos WHERE id=?', id)) return res.status(404).json({ error: 'nf' });
  if (!f.title) return res.status(400).json({ error: 'title' });
  run('UPDATE videos SET title=?,descr=?,cat=?,country=?,year=? WHERE id=?', f.title, f.descr, f.cat, f.country, f.year, id);
  res.json(vrow(one(SEL + ' WHERE v.id=?', id)));
});
app.delete('/api/videos/:id', need('admin'), (req, res) => {
  const v = one('SELECT * FROM videos WHERE id=?', +req.params.id);
  if (!v) return res.status(404).json({ error: 'nf' });
  run('DELETE FROM videos WHERE id=?', v.id); rm(v.file); rm(v.thumb); res.json({ ok: 1 });
});

// Médias : sendFile gère les requêtes Range (lecture progressive, avance rapide)
app.get('/media/:f', (req, res) => {
  if (!/^[a-f0-9]{32}\.[a-z0-9]{2,5}$/.test(req.params.f)) return res.sendStatus(404);
  res.sendFile(path.join(UP, req.params.f), { acceptRanges: true, dotfiles: 'deny', maxAge: '1h', headers: { 'X-Content-Type-Options': 'nosniff' } }, e => { if (e && !res.headersSent) res.sendStatus(404); });
});

// --- interactions ---
const vid = (req, res) => { const v = one('SELECT id FROM videos WHERE id=?', +req.params.id || +req.body.id); if (!v) res.status(404).json({ error: 'nf' }); return v; };
app.post('/api/list/:id', need(), (req, res) => {
  const v = vid(req, res); if (!v) return;
  const has = one('SELECT 1 x FROM lst WHERE user_id=? AND video_id=?', req.user.id, v.id);
  has ? run('DELETE FROM lst WHERE user_id=? AND video_id=?', req.user.id, v.id) : run('INSERT INTO lst VALUES(?,?)', req.user.id, v.id);
  res.json({ in: !has });
});
app.post('/api/rate/:id', need(), (req, res) => {
  const v = vid(req, res); if (!v) return;
  const s = Math.round(+req.body.stars); if (!(s >= 1 && s <= 5)) return res.status(400).json({ error: 'stars' });
  run('INSERT INTO rat VALUES(?,?,?) ON CONFLICT(user_id,video_id) DO UPDATE SET stars=excluded.stars', req.user.id, v.id, s); res.json({ ok: 1 });
});
app.put('/api/progress', need(), (req, res) => {
  const v = vid(req, res); if (!v) return;
  run('INSERT INTO prog VALUES(?,?,?) ON CONFLICT(user_id,video_id) DO UPDATE SET t=excluded.t', req.user.id, v.id, Math.max(0, +req.body.t || 0)); res.json({ ok: 1 });
});
const country = req => { const g = geoip.lookup((req.ip || '').replace('::ffff:', '')); return g ? g.country : (process.env.DEV_COUNTRY || ''); };
app.post('/api/view', (req, res) => {
  const v = vid(req, res); if (!v) return;
  res.json({ e: run('INSERT INTO events(video_id,user_id,cc,ts,view) VALUES(?,?,?,?,1)', v.id, req.user ? req.user.id : null, country(req), Date.now()).lastInsertRowid });
});
app.post('/api/ping', (req, res) => {
  run('UPDATE events SET secs=secs+? WHERE id=?', Math.min(30, Math.max(0, +req.body.s || 0)), +req.body.e || 0); res.json({ ok: 1 });
});

// --- administration ---
app.get('/api/admin/stats', need('admin'), (req, res) => {
  const t = one('SELECT COALESCE(SUM(view),0) views, COALESCE(SUM(secs),0) secs FROM events'), r = one('SELECT AVG(stars) a, COUNT(*) n FROM rat');
  let disk = null; try { const s = fs.statfsSync(UP); disk = { total: s.blocks * s.bsize, free: s.bavail * s.bsize }; } catch (e) { /* non disponible */ }
  res.json({ views: t.views, secs: t.secs, users: one('SELECT COUNT(*) n FROM users').n, videos: one('SELECT COUNT(*) n FROM videos').n, rating: r.a || 0, nrat: r.n,
    day24: one('SELECT COALESCE(SUM(view),0) n FROM events WHERE ts>?', Date.now() - 864e5).n,
    days: all(`SELECT date(ts/1000,'unixepoch') d, SUM(view) views, SUM(secs) secs FROM events WHERE ts>? GROUP BY d`, Date.now() - 15 * 864e5),
    byCat: all('SELECT v.cat, SUM(e.view) views FROM events e JOIN videos v ON v.id=e.video_id GROUP BY v.cat'),
    top: all('SELECT v.id, v.title, COALESCE(SUM(e.view),0) views, COALESCE(SUM(e.secs),0) secs FROM videos v LEFT JOIN events e ON e.video_id=v.id GROUP BY v.id ORDER BY views DESC LIMIT 5'),
    countries: all("SELECT cc, SUM(view) views FROM events WHERE cc!='' GROUP BY cc"),
    catalog: all("SELECT country, COUNT(*) n FROM videos WHERE country!='' GROUP BY country"),
    storage: one('SELECT COALESCE(SUM(size),0) s FROM videos').s, disk });
});
app.get('/api/admin/users', need('admin'), (req, res) => res.json(all('SELECT id,name,email,role,created FROM users ORDER BY id')));
const lastAdmin = id => one("SELECT role FROM users WHERE id=?", id).role === 'admin' && one("SELECT COUNT(*) n FROM users WHERE role='admin'").n <= 1;
app.put('/api/admin/users/:id/role', need('admin'), (req, res) => {
  const id = +req.params.id, role = req.body.role === 'admin' ? 'admin' : 'user';
  if (!one('SELECT id FROM users WHERE id=?', id)) return res.status(404).json({ error: 'nf' });
  if (role === 'user' && lastAdmin(id)) return res.status(400).json({ error: 'lastadmin' });
  run('UPDATE users SET role=? WHERE id=?', role, id); res.json({ ok: 1 });
});
app.delete('/api/admin/users/:id', need('admin'), (req, res) => {
  const id = +req.params.id;
  if (!one('SELECT id FROM users WHERE id=?', id)) return res.status(404).json({ error: 'nf' });
  if (id === req.user.id || lastAdmin(id)) return res.status(400).json({ error: 'lastadmin' });
  run('DELETE FROM users WHERE id=?', id); res.json({ ok: 1 });
});

app.use('/api', (req, res) => res.status(404).json({ error: 'nf' }));
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '1h' }));
app.use((err, req, res, next) => { console.error(err); res.status(500).json({ error: 'server' }); });
app.listen(PORT, process.env.HOST || '0.0.0.0', err => {
  if (err) { console.error(err.message); process.exit(1); }
  fs.writeFileSync(path.join(DATA, 'server.pid'), String(process.pid));
  console.log(`StreamVerse (par Sabir MGALLES) → http://localhost:${PORT}`);
});
