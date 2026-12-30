'use strict';
/* StreamVerse – interface (FR / EN / AR) · Créé par Sabir MGALLES */
const T = {
fr:{home:'Accueil',list:'Ma liste',dash:'Tableau de bord',add:'Ajouter',search:'Rechercher…',play:'▶ Lecture',cont:'Reprendre la lecture',all:'Tous les titres',addl:'+ Ma liste',rml:'✓ Dans ma liste',rate:'Votre note',emptyList:'Votre liste est vide.',noRes:'Aucun résultat.',c_sci:'Science',c_art:'Art et motifs',c_tech:'Technologie',c_doc:'Documentaire',c_oth:'Autre',featured:'À la une',similar:'À voir aussi',next:'Titre suivant',kViews:'Vues totales',kTime:'Temps de visionnage',kUsers:'Utilisateurs',kRate:'Note moyenne',last7:'Activité des 7 derniers jours',vw:'Vues',mn:'Minutes',byCat:'Vues par catégorie',top:'Titres les plus regardés',storage:'Stockage vidéo',map:'Carte du monde',lyr1:'Catalogue (pays d’origine)',lyr2:'Audience (pays des spectateurs)',titlesN:'titres',viewsN:'vues',manage:'Catalogue',users:'Utilisateurs',del:'Supprimer',edit:'Modifier',conf:'Confirmer ?',addT:'Ajouter une vidéo',editT:'Modifier la vidéo',file:'Fichier vidéo',title:'Titre',desc:'Description',cat:'Catégorie',origin:'Pays d’origine',year:'Année',save:'Enregistrer',saved:'Enregistré ✔',uploading:'Envoi en cours…',h:'h',m:'min',fsErr:'Plein écran indisponible ici.',speed:'Vitesse',login:'Connexion',register:'Créer un compte',logout:'Déconnexion',name:'Nom',email:'E-mail',pass:'Mot de passe (8 caractères min.)',firstAdmin:'Le premier compte créé devient administrateur.',role:'Rôle',admin:'Administrateur',user:'Utilisateur',emptyCat:'Le catalogue est vide.',needLogin:'Connectez-vous pour utiliser cette fonction.',err:'Une erreur est survenue.',e_cred:'E-mail ou mot de passe incorrect.',e_exists:'Cette adresse est déjà utilisée.',e_weak:'Mot de passe trop court (8 caractères min.).',e_email:'Adresse e-mail invalide.',e_name:'Nom trop court.',e_toobig:'Fichier trop volumineux.',e_nofile:'Choisissez un fichier vidéo.',e_upload:'Format vidéo non accepté (mp4, webm, ogg, mov, mkv).',e_lastadmin:'Impossible : dernier administrateur.',made:'Créé par',disk:'Disque',last24:'dernières 24 h',noData:'Aucune donnée pour le moment.',joined:'Inscrit le'},
en:{home:'Home',list:'My list',dash:'Dashboard',add:'Add',search:'Search…',play:'▶ Play',cont:'Continue watching',all:'All titles',addl:'+ My list',rml:'✓ In my list',rate:'Your rating',emptyList:'Your list is empty.',noRes:'No results.',c_sci:'Science',c_art:'Art & patterns',c_tech:'Technology',c_doc:'Documentary',c_oth:'Other',featured:'Featured',similar:'More to watch',next:'Next title',kViews:'Total views',kTime:'Watch time',kUsers:'Users',kRate:'Average rating',last7:'Last 7 days activity',vw:'Views',mn:'Minutes',byCat:'Views by category',top:'Most watched',storage:'Video storage',map:'World map',lyr1:'Catalogue (origin country)',lyr2:'Audience (viewers’ country)',titlesN:'titles',viewsN:'views',manage:'Catalogue',users:'Users',del:'Delete',edit:'Edit',conf:'Confirm?',addT:'Add a video',editT:'Edit video',file:'Video file',title:'Title',desc:'Description',cat:'Category',origin:'Origin country',year:'Year',save:'Save',saved:'Saved ✔',uploading:'Uploading…',h:'h',m:'min',fsErr:'Fullscreen unavailable here.',speed:'Speed',login:'Login',register:'Create account',logout:'Logout',name:'Name',email:'Email',pass:'Password (min. 8 characters)',firstAdmin:'The first account created becomes administrator.',role:'Role',admin:'Administrator',user:'User',emptyCat:'The catalogue is empty.',needLogin:'Log in to use this feature.',err:'An error occurred.',e_cred:'Incorrect email or password.',e_exists:'This email is already in use.',e_weak:'Password too short (min. 8 characters).',e_email:'Invalid email address.',e_name:'Name too short.',e_toobig:'File too large.',e_nofile:'Choose a video file.',e_upload:'Video format not accepted (mp4, webm, ogg, mov, mkv).',e_lastadmin:'Not possible: last administrator.',made:'Created by',disk:'Disk',last24:'last 24 h',noData:'No data yet.',joined:'Joined'},
ar:{home:'الرئيسية',list:'قائمتي',dash:'لوحة التحكم',add:'إضافة',search:'بحث…',play:'▶ تشغيل',cont:'متابعة المشاهدة',all:'كل العناوين',addl:'+ قائمتي',rml:'✓ في قائمتي',rate:'تقييمك',emptyList:'قائمتك فارغة.',noRes:'لا توجد نتائج.',c_sci:'علوم',c_art:'فن وأنماط',c_tech:'تكنولوجيا',c_doc:'وثائقي',c_oth:'أخرى',featured:'مميّز',similar:'شاهد أيضًا',next:'العنوان التالي',kViews:'إجمالي المشاهدات',kTime:'وقت المشاهدة',kUsers:'المستخدمون',kRate:'متوسط التقييم',last7:'نشاط آخر 7 أيام',vw:'المشاهدات',mn:'الدقائق',byCat:'المشاهدات حسب الفئة',top:'الأكثر مشاهدة',storage:'تخزين الفيديو',map:'خريطة العالم',lyr1:'الكتالوج (بلد المنشأ)',lyr2:'الجمهور (بلد المشاهدين)',titlesN:'عناوين',viewsN:'مشاهدات',manage:'الكتالوج',users:'المستخدمون',del:'حذف',edit:'تعديل',conf:'تأكيد؟',addT:'إضافة فيديو',editT:'تعديل الفيديو',file:'ملف الفيديو',title:'العنوان',desc:'الوصف',cat:'الفئة',origin:'بلد المنشأ',year:'السنة',save:'حفظ',saved:'تم الحفظ ✔',uploading:'جارٍ الرفع…',h:'س',m:'د',fsErr:'ملء الشاشة غير متاح هنا.',speed:'السرعة',login:'تسجيل الدخول',register:'إنشاء حساب',logout:'تسجيل الخروج',name:'الاسم',email:'البريد الإلكتروني',pass:'كلمة المرور (8 أحرف على الأقل)',firstAdmin:'أول حساب يتم إنشاؤه يصبح مديرًا.',role:'الدور',admin:'مدير',user:'مستخدم',emptyCat:'الكتالوج فارغ.',needLogin:'سجّل الدخول لاستخدام هذه الميزة.',err:'حدث خطأ.',e_cred:'البريد الإلكتروني أو كلمة المرور غير صحيحة.',e_exists:'هذا البريد مستخدم بالفعل.',e_weak:'كلمة المرور قصيرة جدًا (8 أحرف على الأقل).',e_email:'عنوان بريد إلكتروني غير صالح.',e_name:'الاسم قصير جدًا.',e_toobig:'الملف كبير جدًا.',e_nofile:'اختر ملف فيديو.',e_upload:'صيغة الفيديو غير مقبولة (mp4, webm, ogg, mov, mkv).',e_lastadmin:'غير ممكن: آخر مدير.',made:'من إنشاء',disk:'القرص',last24:'آخر 24 ساعة',noData:'لا توجد بيانات بعد.',joined:'تاريخ التسجيل'}};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sum = a => a.reduce((x, y) => x + y, 0), mx = a => Math.max(1, ...a);
let L = (() => { try { return localStorage.getItem('sv_l') } catch (e) { return null } })() || (navigator.language || 'fr').slice(0, 2);
if (!T[L]) L = 'fr';
const t = k => T[L][k] || T.fr[k] || k;
const CATS = ['sci', 'art', 'tech', 'doc', 'oth'], CCOL = ['#6d7bff', '#ff4d8d', '#5ee6c0', '#ffd166', '#ff9f43'];
let ME = null, VIDS = [], S = { list: [], rat: {}, prog: {} }, Q = '', cleanup = null, MAPD = null, FIRST = false;

/* ---- API ---- */
async function api(u, o = {}) {
  const init = { method: o.method || 'GET', credentials: 'same-origin', headers: {} };
  if (o.body instanceof FormData) init.body = o.body;
  else if (o.body) { init.body = JSON.stringify(o.body); init.headers['Content-Type'] = 'application/json'; }
  if (o.keepalive) init.keepalive = true;
  const r = await fetch(u, init), j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || r.status), { code: j.error, status: r.status });
  return j;
}
const em = e => t('e_' + (e && e.code)) === 'e_' + (e && e.code) ? t('err') : t('e_' + e.code);
function toast(m) { const e = $('#ts'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2400); }
const fmt = s => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
const dur = s => s >= 3600 ? (s / 3600).toFixed(1) + ' ' + t('h') : Math.round(s / 60) + ' ' + t('m');
const size = b => b >= 1073741824 ? (b / 1073741824).toFixed(1) + ' Go' : (b / 1048576).toFixed(1) + ' Mo';
async function loadAll() {
  try { const m = await api('/api/me'); ME = m.user; FIRST = m.empty; } catch (e) { ME = null; }
  try { VIDS = await api('/api/videos'); } catch (e) { VIDS = []; }
  S = { list: [], rat: {}, prog: {} };
  if (ME) try { S = await api('/api/me/state'); } catch (e) { /* ignoré */ }
}
async function mapData() { if (!MAPD) MAPD = await (await fetch('/map.json')).json(); return MAPD; }
/* ISO → nom de pays de la carte */
const AL = { 'United States': 'United States of America', 'Congo - Kinshasa': 'Dem. Rep. Congo', 'Congo - Brazzaville': 'Congo', 'Bosnia & Herzegovina': 'Bosnia and Herz.', 'Dominican Republic': 'Dominican Rep.', 'Central African Republic': 'Central African Rep.', 'Equatorial Guinea': 'Eq. Guinea', 'South Sudan': 'S. Sudan', 'Western Sahara': 'W. Sahara', 'Côte d’Ivoire': 'Côte d\'Ivoire', 'Myanmar (Burma)': 'Myanmar', 'Falkland Islands': 'Falkland Is.', 'Solomon Islands': 'Solomon Is.', 'Türkiye': 'Turkey' };
const isoName = cc => { try { const n = new Intl.DisplayNames(['en'], { type: 'region' }).of(cc); return AL[n] || n; } catch (e) { return cc; } };

/* ---- composants ---- */
function card(v) {
  const p = S.prog[v.id] || 0, w = v.dur ? Math.min(100, p / v.dur * 100) : 0;
  return `<a class="cd" href="#w-${v.id}"><span class="th">${v.thumb ? `<img src="${v.thumb}" alt="" loading="lazy">` : '<span class="ph0">▶</span>'}${w > 1 ? `<span class="pr"><i style="width:${w}%"></i></span>` : ''}</span><div><b>${esc(v.title)}</b><small>${t('c_' + v.cat)} · ${v.year || ''} · ${fmt(v.dur)}</small></div></a>`;
}
const row = (h, a) => `<section class="rw"><h3>${h}</h3><div class="sc">${a.map(card).join('')}</div></section>`;

/* ---- recherche intelligente et recommandations ---- */
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g, '').replace(/[أإآ]/g, 'ا');
const near = (a, b) => { // au plus une faute de frappe
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
};
const match = (v, q) => { const h = norm([v.title, v.desc, v.country, v.year, t('c_' + v.cat)].join(' ')), w = h.split(/\s+/);
  return norm(q).split(/\s+/).filter(Boolean).every(k => h.includes(k) || (k.length > 3 && w.some(x => near(k, x)))); };
function recommend() {
  const like = {};
  VIDS.forEach(v => { const s = (S.list.includes(v.id) ? 2 : 0) + (S.rat[v.id] ? S.rat[v.id] - 3 : 0) + (S.prog[v.id] > 5 ? 1 : 0); like[v.cat] = (like[v.cat] || 0) + s; });
  return VIDS.filter(v => !S.prog[v.id] && !S.rat[v.id] && like[v.cat] > 0)
    .sort((a, b) => (like[b.cat] * 3 + b.rating + Math.log1p(b.views)) - (like[a.cat] * 3 + a.rating + Math.log1p(a.views))).slice(0, 12);
}

/* ---- pages ---- */
function home() {
  const q = Q.trim(), vs = VIDS.filter(v => !q || match(v, q));
  if (!VIDS.length) { $('#app').innerHTML = `<p class="na">${t('emptyCat')}${ME && ME.role == 'admin' ? `<br><br><a class="btn" href="#add">${t('addT')}</a>` : ''}</p>`; return; }
  if (!vs.length) { $('#app').innerHTML = `<p class="na">${t('noRes')}</p>`; return; }
  let h = '';
  if (!q) {
    const f = vs[vs.length - 1];
    h += `<div class="hero" style="${f.thumb ? `background-image:url('${f.thumb}')` : 'background-image:linear-gradient(135deg,#6d7bff,#ff4d8d)'}"><div><span class="tag">${t('featured')}</span><h1>${esc(f.title)}</h1><p>${esc(f.desc)}</p><a class="btn" href="#w-${f.id}">${t('play')}</a></div></div>`;
    const c = vs.filter(v => S.prog[v.id] > 5 && S.prog[v.id] < v.dur * .95); if (c.length) h += row(t('cont'), c);
    const r = recommend(); if (r.length) h += row({ fr: 'Recommandé pour vous', en: 'Recommended for you', ar: 'مقترحة لك' }[L] || 'Recommandé pour vous', r);
  }
  const rev = vs.slice().reverse();
  h += q ? `<div class="gr">${rev.map(card).join('')}</div>` : row(t('all'), rev);
  if (!q) CATS.forEach(c => { const x = rev.filter(v => v.cat == c); if (x.length) h += row(t('c_' + c), x); });
  $('#app').innerHTML = h;
}
function listV() {
  if (!ME) { location.hash = 'login'; return; }
  const a = S.list.map(i => VIDS.find(v => v.id == i)).filter(Boolean);
  $('#app').innerHTML = a.length ? `<h2>${t('list')}</h2><div class="gr">${a.map(card).join('')}</div>` : `<p class="na">${t('emptyList')}</p>`;
}
const F = () => ({
  fr: ['Mot de passe oublié ?', 'Envoyer le code', 'Si un compte existe, un code a été envoyé par e-mail (vérifiez les spams).', 'Code reçu', 'Nouveau mot de passe', 'Changer le mot de passe', 'Mot de passe changé. Connectez-vous.', 'Code incorrect ou expiré.', 'Envoi Gmail non configuré (fichier gmail.txt).', 'Gmail a refusé la connexion. Vérifiez gmail.txt et Internet.'],
  en: ['Forgot password?', 'Send code', 'If an account exists, a code was sent by email (check spam).', 'Code received', 'New password', 'Change password', 'Password changed. Please sign in.', 'Wrong or expired code.', 'Gmail sending is not set up (gmail.txt file).', 'Gmail refused the connection. Check gmail.txt and your Internet.'],
  ar: ['نسيت كلمة السر؟', 'إرسال الرمز', 'إذا كان الحساب موجوداً فقد أُرسل رمز بالبريد (تحقق من البريد المزعج).', 'الرمز', 'كلمة السر الجديدة', 'تغيير كلمة السر', 'تم تغيير كلمة السر. سجّل الدخول.', 'الرمز خاطئ أو منتهي الصلاحية.', 'إرسال Gmail غير مضبوط (ملف gmail.txt).', 'رفض Gmail الاتصال. تحقق من gmail.txt ومن الإنترنت.']
}[L] || []);
function forgotV() {
  const x = F(), why = e => ({ code: x[7], nomail: x[8], mailfail: x[9] })[e.code] || em(e);
  $('#app').innerHTML = `<div class="au dc"><div class="fm"><h2>${x[0]}</h2><label>${t('email')}<input class="in" id="fe" type="email" autocomplete="email"></label><button class="btn" id="fs">${x[1]}</button><div class="msg" id="fm"></div>
    <label>${x[3]}<input class="in" id="fc" inputmode="numeric" maxlength="6"></label><label>${x[4]}<input class="in" id="fp" type="password" autocomplete="new-password"></label><button class="btn" id="fr">${x[5]}</button><div class="er" id="er"></div></div></div>`;
  const send = async (u, body, ok) => { $('#er').textContent = ''; try { await api(u, { method: 'POST', body }); ok(); } catch (e) { $('#er').textContent = why(e); } };
  $('#fs').onclick = () => send('/api/forgot', { email: $('#fe').value }, () => $('#fm').textContent = x[2]);
  $('#fr').onclick = () => send('/api/reset', { email: $('#fe').value, code: $('#fc').value.trim(), password: $('#fp').value }, async () => { toast(x[6]); await loadAll(); lang(); location.hash = 'login'; });
}
function authV() {
  if (ME) { location.hash = 'home'; return; }
  let mode = 'login';
  const draw = () => {
    $('#app').innerHTML = `<div class="au dc"><div class="tabs2"><button class="btn ${mode == 'login' ? '' : 'g'}" data-m="login">${t('login')}</button><button class="btn ${mode == 'register' ? '' : 'g'}" data-m="register">${t('register')}</button></div><div class="fm">
      ${mode == 'register' ? `<label>${t('name')}<input class="in" id="an" autocomplete="name" maxlength="40"></label>` : ''}<label>${t('email')}<input class="in" id="ae" type="email" autocomplete="email"></label><label>${t('pass')}<input class="in" id="ap" type="password" autocomplete="${mode == 'login' ? 'current-password' : 'new-password'}"></label>
      ${mode == 'register' && FIRST ? `<div class="msg">${t('firstAdmin')}</div>` : ''}<div class="er" id="er"></div><button class="btn" id="go">${t(mode)}</button>${mode == 'login' ? `<a href="#forgot">${F()[0]}</a>` : ''}</div></div>`;
    $$('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; draw(); });
    const go = async () => {
      try { await api('/api/' + mode, { method: 'POST', body: { name: mode == 'register' ? $('#an').value : undefined, email: $('#ae').value, password: $('#ap').value } }); await loadAll(); lang(); location.hash = 'home'; }
      catch (e) { $('#er').textContent = em(e); }
    };
    $('#go').onclick = go; $$('.au input').forEach(i => i.onkeydown = e => { if (e.key == 'Enter') go(); });
  };
  draw();
}
function watch(id) {
  const v = VIDS.find(x => x.id == id); if (!v) { location.hash = 'home'; return; }
  const i = VIDS.indexOf(v), nx = VIDS[(i + 1) % VIDS.length], sim = VIDS.filter(x => x.id != v.id).slice(-8).reverse();
  $('#app').innerHTML = `<div class="pw" id="pw"><video id="vd" playsinline preload="metadata" ${v.thumb ? `poster="${v.thumb}"` : ''}></video><div class="nx" id="nx"><b>${t('next')} : ${esc(nx.title)}</b><a class="btn" href="#w-${nx.id}">${t('play')}</a></div><div class="ctl"><input class="sk" id="sk" type="range" min="0" max="1000" value="0" aria-label="Progression"><button id="pp">▶</button><span id="tm">0:00 / ${fmt(v.dur)}</span><button id="mu">🔊</button><input id="vo" type="range" min="0" max="100" value="80" style="width:80px" aria-label="Volume"><label>${t('speed')} <select id="sd">${[.5, 1, 1.25, 1.5, 2].map(x => `<option${x == 1 ? ' selected' : ''}>${x}</option>`).join('')}</select></label><button id="pi" title="PiP">⧉</button><button id="fs" title="Plein écran">⛶</button></div></div>
  <div class="wi"><h1>${esc(v.title)}</h1><div class="mu">${t('c_' + v.cat)} · ${v.year || ''} · ${esc(v.country)} · ${v.views} ${t('viewsN')}${v.nrat ? ` · ★ ${v.rating} (${v.nrat})` : ''}</div><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0"><button class="btn g" id="bl"></button><span class="mu">${t('rate')}</span><span class="st" id="st"></span></div><p>${esc(v.desc)}</p></div>${sim.length ? `<div class="wi">${row(t('similar'), sim)}</div>` : ''}`;
  const vd = $('#vd'), sk = $('#sk'); vd.src = v.src; vd.volume = .8;
  let last = 0, ev = 0, acc = 0, lastPing = Date.now(), lastSave = 0, started = 0;
  const bl = () => $('#bl').textContent = S.list.includes(v.id) ? t('rml') : t('addl');
  const stars = () => { $('#st').innerHTML = [1, 2, 3, 4, 5].map(n => `<button class="${(S.rat[v.id] || 0) >= n ? 'on' : ''}" data-n="${n}" aria-label="${n}">★</button>`).join(''); };
  bl(); stars();
  $('#bl').onclick = async () => { if (!ME) { toast(t('needLogin')); return; } try { const r = await api('/api/list/' + v.id, { method: 'POST' }); S.list = r.in ? [...S.list, v.id] : S.list.filter(x => x != v.id); bl(); } catch (e) { toast(em(e)); } };
  $('#st').onclick = async e => { const n = +e.target.dataset.n; if (!n) return; if (!ME) { toast(t('needLogin')); return; } try { await api('/api/rate/' + v.id, { method: 'POST', body: { stars: n } }); S.rat[v.id] = n; stars(); } catch (er) { toast(em(er)); } };
  const flush = (ka) => { if (ev && acc > 0) { api('/api/ping', { method: 'POST', body: { e: ev, s: acc }, keepalive: ka }).catch(() => {}); acc = 0; } };
  const saveProg = (ka) => { if (ME && vd.currentTime > 0) { S.prog[v.id] = vd.currentTime; api('/api/progress', { method: 'PUT', body: { id: v.id, t: vd.currentTime }, keepalive: ka }).catch(() => {}); } };
  vd.onloadedmetadata = () => { const p = S.prog[v.id]; if (p > 3 && p < vd.duration - 3) vd.currentTime = p; };
  vd.onplay = () => { $('#pp').textContent = '⏸'; $('#nx').classList.remove('on'); if (!started) { started = 1; api('/api/view', { method: 'POST', body: { id: v.id } }).then(r => { ev = r.e; }).catch(() => {}); } };
  vd.onpause = () => { $('#pp').textContent = '▶'; flush(); saveProg(); };
  vd.ontimeupdate = () => {
    const d = vd.currentTime - last; if (d > 0 && d < 1.5 && !vd.paused) acc += d; last = vd.currentTime;
    if (vd.duration) sk.value = vd.currentTime / vd.duration * 1000;
    $('#tm').textContent = fmt(vd.currentTime) + ' / ' + fmt(vd.duration || v.dur);
    if (Date.now() - lastPing > 10000) { lastPing = Date.now(); flush(); }
    if (Date.now() - lastSave > 5000) { lastSave = Date.now(); saveProg(); }
  };
  vd.onended = () => { flush(); if (ME) { S.prog[v.id] = 0; api('/api/progress', { method: 'PUT', body: { id: v.id, t: 0 } }).catch(() => {}); } $('#nx').classList.add('on'); };
  const tg = () => vd.paused ? vd.play().catch(() => {}) : vd.pause(); $('#pp').onclick = tg; vd.onclick = tg;
  sk.oninput = () => { if (vd.duration) vd.currentTime = sk.value / 1000 * vd.duration; };
  $('#vo').oninput = e => { vd.volume = e.target.value / 100; vd.muted = false; $('#mu').textContent = vd.volume ? '🔊' : '🔇'; };
  $('#mu').onclick = () => { vd.muted = !vd.muted; $('#mu').textContent = vd.muted ? '🔇' : '🔊'; };
  $('#sd').onchange = e => vd.playbackRate = +e.target.value;
  $('#pi').onclick = () => { vd.requestPictureInPicture ? vd.requestPictureInPicture().catch(() => toast(t('fsErr'))) : toast(t('fsErr')); };
  const fs = () => { const e = $('#pw'); if (document.fullscreenElement) document.exitFullscreen(); else if (e.requestFullscreen) e.requestFullscreen().catch(() => toast(t('fsErr'))); else toast(t('fsErr')); }; $('#fs').onclick = fs;
  const kd = e => { if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (e.key == ' ') { e.preventDefault(); tg(); } else if (e.key == 'ArrowRight') vd.currentTime += 5; else if (e.key == 'ArrowLeft') vd.currentTime -= 5; else if (e.key == 'f') fs(); else if (e.key == 'm') $('#mu').click(); };
  document.addEventListener('keydown', kd);
  const unload = () => { flush(true); saveProg(true); }; addEventListener('pagehide', unload);
  cleanup = () => { document.removeEventListener('keydown', kd); removeEventListener('pagehide', unload); unload(); vd.pause(); vd.removeAttribute('src'); vd.load(); };
}
async function addV(editId) {
  if (!ME || ME.role != 'admin') { location.hash = ME ? 'home' : 'login'; return; }
  const ev = editId ? VIDS.find(x => x.id == editId) : null, md = await mapData(), names = md.c.map(c => c[0]).sort();
  $('#app').innerHTML = `<h2>${ev ? t('editT') : t('addT')}</h2><div class="fm">${ev ? '' : `<label>${t('file')}<input class="in" id="fl" type="file" accept="video/mp4,video/webm,video/ogg,video/quicktime,video/x-matroska"></label>`}<label>${t('title')}<input class="in" id="ti" maxlength="80" value="${esc(ev ? ev.title : '')}"></label><label>${t('desc')}<textarea class="in" id="de" maxlength="400">${esc(ev ? ev.desc : '')}</textarea></label><label>${t('cat')}<select class="sel" id="ca">${CATS.map(c => `<option value="${c}"${ev && ev.cat == c ? ' selected' : ''}>${t('c_' + c)}</option>`).join('')}</select></label><label>${t('origin')}<select class="sel" id="co"><option value=""></option>${names.map(n => `<option${ev && ev.country == n ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label><label>${t('year')}<input class="in" id="ye" type="number" min="1900" max="2100" value="${ev ? ev.year : new Date().getFullYear()}"></label><div class="pg" id="pgw" hidden><i id="pgi"></i></div><div class="er" id="er"></div><button class="btn" id="sv">${t('save')}</button></div>`;
  const body = () => { const f = new FormData(); f.append('title', $('#ti').value); f.append('desc', $('#de').value); f.append('cat', $('#ca').value); f.append('country', $('#co').value); f.append('year', $('#ye').value); return f; };
  $('#sv').onclick = async () => {
    $('#er').textContent = '';
    if (ev) { try { await api('/api/videos/' + ev.id, { method: 'PUT', body: { title: $('#ti').value, desc: $('#de').value, cat: $('#ca').value, country: $('#co').value, year: $('#ye').value } }); await loadAll(); toast(t('saved')); location.hash = 'dash'; } catch (e) { $('#er').textContent = em(e); } return; }
    const file = $('#fl').files[0]; if (!file) { $('#er').textContent = t('e_nofile'); return; }
    $('#sv').disabled = true; $('#er').textContent = t('uploading');
    const f = body(), url = URL.createObjectURL(file), vd = document.createElement('video'); vd.muted = true; vd.preload = 'metadata'; vd.src = url; let thumb = null, d = 0;
    try { // durée + miniature générées dans le navigateur
      await new Promise((ok, ko) => { vd.onloadedmetadata = ok; vd.onerror = ko; setTimeout(ko, 8000); }); d = vd.duration || 0;
      vd.currentTime = Math.min(2, d / 2); await new Promise(ok => { vd.onseeked = ok; setTimeout(ok, 4000); });
      const c = document.createElement('canvas'); c.width = 480; c.height = 270; c.getContext('2d').drawImage(vd, 0, 0, 480, 270);
      thumb = await new Promise(ok => c.toBlob(ok, 'image/jpeg', .75));
    } catch (e) { /* miniature facultative (codec non lisible par le navigateur) */ }
    URL.revokeObjectURL(url); f.append('dur', d); f.append('video', file); if (thumb) f.append('thumb', thumb, 'thumb.jpg');
    const x = new XMLHttpRequest(); x.open('POST', '/api/videos'); $('#pgw').hidden = false;
    x.upload.onprogress = e => { if (e.lengthComputable) $('#pgi').style.width = (e.loaded / e.total * 100) + '%'; };
    x.onload = async () => { if (x.status == 200) { await loadAll(); toast(t('saved')); location.hash = 'home'; } else { let c = ''; try { c = JSON.parse(x.responseText).error; } catch (e) { /* ignoré */ } $('#er').textContent = em({ code: c }); $('#sv').disabled = false; $('#pgw').hidden = true; } };
    x.onerror = () => { $('#er').textContent = t('err'); $('#sv').disabled = false; };
    x.send(f);
  };
}
/* ---- tableau de bord ---- */
const spark = (a, c) => { const m = mx(a), p = a.map((v, i) => (i / (a.length - 1) * 100).toFixed(1) + ',' + (28 - v / m * 24).toFixed(1)).join(' '); return `<svg viewBox="0 0 100 30" preserveAspectRatio="none" height="46"><polygon points="0,30 ${p} 100,30" fill="${c}" opacity=".2"/><polyline points="${p}" fill="none" stroke="${c}" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>`; };
const twice = (b, label, fn) => { b.onclick = () => { if (!b.dataset.c) { b.dataset.c = 1; const o = b.textContent; b.textContent = t('conf'); setTimeout(() => { b.dataset.c = ''; b.textContent = o; }, 3000); return; } fn(); }; };
async function dash() {
  if (!ME || ME.role != 'admin') { location.hash = ME ? 'home' : 'login'; return; }
  let st, us, md; try { [st, us, md] = await Promise.all([api('/api/admin/stats'), api('/api/admin/users'), mapData()]); } catch (e) { $('#app').innerHTML = `<p class="na">${t('err')}</p>`; return; }
  const days = [...Array(14)].map((_, i) => new Date(Date.now() - (13 - i) * 864e5).toISOString().slice(0, 10)), dm = Object.fromEntries(st.days.map(d => [d.d, d])),
    dv = days.map(k => (dm[k] || {}).views || 0), ds = days.map(k => ((dm[k] || {}).secs || 0) / 60);
  const kp = (l, v, u, a, c, sub) => `<div class="dc"><h4>${l}</h4><div class="k">${v} <small>${u}</small></div>${sub ? `<small class="mu">${sub}</small>` : ''}${spark(a, c)}</div>`;
  const cv = CATS.map(c => (st.byCat.find(x => x.cat == c) || {}).views || 0);
  $('#app').innerHTML = `<div class="hd" style="margin-bottom:14px"><h2 style="margin:0">${t('dash')}</h2><a class="btn" href="#add">+ ${t('addT')}</a></div>
<div class="dg">${kp(t('kViews'), st.views, '', dv, '#6d7bff', st.day24 + ' ' + t('viewsN') + ' · ' + t('last24'))}${kp(t('kTime'), st.secs >= 3600 ? (st.secs / 3600).toFixed(1) : Math.round(st.secs / 60), st.secs >= 3600 ? t('h') : t('m'), ds, '#5ee6c0')}${kp(t('kUsers'), st.users, '', days.map(() => st.users), '#ffd166', st.videos + ' ' + t('titlesN'))}${kp(t('kRate'), st.rating ? st.rating.toFixed(1) : '–', '/ 5', days.map(() => st.rating), '#ff4d8d', st.nrat + ' ★')}</div>
<div class="d2"><div class="dc"><h4>${t('last7')}</h4><svg id="bc" viewBox="0 0 560 200"></svg><div class="lg2"><span><i style="background:#6d7bff"></i>${t('vw')}</span><span><i style="background:#ff9f43"></i>${t('mn')}</span></div></div><div class="dc"><h4>${t('storage')}</h4><svg id="gz" viewBox="0 0 200 120" height="150"></svg><div class="mu" id="gs" style="text-align:center;font-size:13px"></div></div></div>
<div class="d3"><div class="dc"><h4>${t('byCat')}</h4><svg id="dn" viewBox="0 0 120 120" height="150"></svg><div class="lg2" id="dl"></div></div><div class="dc" style="grid-column:span 2"><h4>${t('top')}</h4>${st.top.length ? st.top.map((v, i) => `<div class="tr"><span>${i + 1}. <a href="#w-${v.id}">${esc(v.title)}</a></span><span class="mu">${v.views} ${t('viewsN')} · ${dur(v.secs)}</span></div>`).join('') : `<p class="mu">${t('noData')}</p>`}</div></div>
<div class="dc" style="margin-top:14px"><div class="hd"><h4>${t('map')}</h4><select class="sel" id="ly"><option value="1">${t('lyr1')}</option><option value="2">${t('lyr2')}</option></select></div><div class="mw" id="mw"><div class="zb"><button id="zp" aria-label="+">+</button><button id="zm" aria-label="−">−</button></div><div id="tt"></div><div id="mp"></div></div></div>
<div class="dc" style="margin-top:14px"><h4>${t('manage')}</h4><div style="overflow:auto"><table class="tb2"><tr><th>${t('title')}</th><th>${t('cat')}</th><th>${t('origin')}</th><th>${t('vw')}</th><th></th></tr>${VIDS.map(v => `<tr><td><a href="#w-${v.id}">${esc(v.title)}</a></td><td>${t('c_' + v.cat)}</td><td>${esc(v.country)}</td><td>${v.views}</td><td><a class="btn g sm" href="#edit-${v.id}">${t('edit')}</a><button class="btn r sm" data-dv="${v.id}">${t('del')}</button></td></tr>`).join('')}</table></div></div>
<div class="dc" style="margin-top:14px"><h4>${t('users')}</h4><div style="overflow:auto"><table class="tb2"><tr><th>${t('name')}</th><th>${t('email')}</th><th>${t('role')}</th><th>${t('joined')}</th><th></th></tr>${us.map(u => `<tr><td>${esc(u.name)}</td><td>${esc(u.email)}</td><td>${t(u.role)}</td><td>${new Date(u.created).toLocaleDateString(L)}</td><td>${u.id == ME.id ? '' : `<button class="btn g sm" data-ur="${u.id}" data-r="${u.role == 'admin' ? 'user' : 'admin'}">${t(u.role == 'admin' ? 'user' : 'admin')}</button><button class="btn r sm" data-du="${u.id}">${t('del')}</button>`}</td></tr>`).join('')}</table></div></div>`;
  const d7 = days.slice(7), v7 = dv.slice(7), m7 = ds.slice(7), M1 = mx(v7), M2 = mx(m7);
  $('#bc').innerHTML = d7.map((k, i) => { const x = 30 + i * 76, h1 = v7[i] / M1 * 140, h2 = m7[i] / M2 * 140; return `<rect x="${x}" y="${170 - h1}" width="26" height="${h1}" rx="5" fill="#6d7bff"><title>${v7[i]} ${t('viewsN')}</title></rect><rect x="${x + 30}" y="${170 - h2}" width="26" height="${h2}" rx="5" fill="#ff9f43"><title>${m7[i].toFixed(1)} ${t('m')}</title></rect><text x="${x + 28}" y="192" fill="#9aa6d8" font-size="11" text-anchor="middle">${new Date(k + 'T12:00').toLocaleDateString(L, { weekday: 'short' })}</text>`; }).join('');
  const cc = sum(cv) ? cv : CATS.map(c => VIDS.filter(v => v.cat == c).length), tot = sum(cc) || 1; let off = 0, o = '<circle cx="60" cy="60" r="40" fill="none" stroke="#2a3380" stroke-width="16" opacity=".4"/>';
  cc.forEach((v, i) => { const f = v / tot * 251.3; o += `<circle cx="60" cy="60" r="40" fill="none" stroke="${CCOL[i]}" stroke-width="16" stroke-dasharray="${f} ${251.3 - f}" stroke-dashoffset="${-off}" transform="rotate(-90 60 60)"/>`; off += f; });
  $('#dn').innerHTML = o; $('#dl').innerHTML = CATS.map((c, i) => `<span><i style="background:${CCOL[i]}"></i>${t('c_' + c)} ${cc[i]}</span>`).join('');
  const p = st.disk ? st.storage / (st.storage + st.disk.free) : 0, a = Math.PI * (1 - Math.min(1, p)), gx = 100 + 80 * Math.cos(a), gy = 100 - 80 * Math.sin(a);
  $('#gz').innerHTML = `<path d="M20 100A80 80 0 0 1 180 100" fill="none" stroke="#2a3380" stroke-width="16" stroke-linecap="round" opacity=".5"/><path d="M20 100A80 80 0 0 1 ${gx.toFixed(1)} ${gy.toFixed(1)}" fill="none" stroke="${p > .8 ? '#ff6b6b' : '#5ee6c0'}" stroke-width="16" stroke-linecap="round"/><text x="100" y="92" fill="currentColor" font-size="24" font-weight="800" text-anchor="middle">${size(st.storage)}</text>`;
  $('#gs').textContent = st.disk ? t('disk') + ' : ' + size(st.disk.free) + ' / ' + size(st.disk.total) : '';
  /* carte du monde réelle (Natural Earth) */
  let z = 1, layer = 1;
  const draw = () => {
    const val = {}; if (layer == 1) st.catalog.forEach(c => val[c.country] = c.n); else st.countries.forEach(c => { const n = isoName(c.cc); val[n] = (val[n] || 0) + c.views; });
    const M = mx(Object.values(val)), u = layer == 1 ? t('titlesN') : t('viewsN');
    $('#mp').innerHTML = `<svg viewBox="0 0 960 500"><path d="${md.s}" fill="#0e1448"/><g transform="translate(480 250) scale(${z}) translate(-480 -250)">${md.c.map(c => { const n = val[c[0]] || 0; return `<path data-n="${esc(c[0])}" data-v="${n} ${u}" d="${c[1]}" style="fill:${n ? `rgba(109,123,255,${.3 + .7 * n / M})` : '#2b3585'}"/>`; }).join('')}</g></svg>`;
  };
  draw(); $('#ly').onchange = e => { layer = +e.target.value; draw(); }; $('#zp').onclick = () => { z = Math.min(4, z + .5); draw(); }; $('#zm').onclick = () => { z = Math.max(1, z - .5); draw(); };
  const mw = $('#mw'), tt = $('#tt');
  mw.onmousemove = e => { const q = e.target.closest && e.target.closest('path[data-n]'); if (!q) { tt.style.display = 'none'; return; } const r = mw.getBoundingClientRect(); tt.textContent = q.dataset.n + ' — ' + q.dataset.v; tt.style.display = 'block'; tt.style.left = Math.min(r.width - 170, e.clientX - r.left + 12) + 'px'; tt.style.top = (e.clientY - r.top + 12) + 'px'; };
  mw.onmouseleave = () => tt.style.display = 'none';
  $$('[data-dv]').forEach(b => twice(b, 0, async () => { try { await api('/api/videos/' + b.dataset.dv, { method: 'DELETE' }); await loadAll(); dash(); } catch (e) { toast(em(e)); } }));
  $$('[data-du]').forEach(b => twice(b, 0, async () => { try { await api('/api/admin/users/' + b.dataset.du, { method: 'DELETE' }); dash(); } catch (e) { toast(em(e)); } }));
  $$('[data-ur]').forEach(b => b.onclick = async () => { try { await api('/api/admin/users/' + b.dataset.ur + '/role', { method: 'PUT', body: { role: b.dataset.r } }); dash(); } catch (e) { toast(em(e)); } });
}
/* ---- routeur & langues ---- */
function route() {
  if (cleanup) { cleanup(); cleanup = null; }
  const h = location.hash.slice(1) || 'home';
  $$('#nv a').forEach(a => a.classList.toggle('on', a.dataset.r == h || (h[0] == 'w' && a.dataset.r == 'home')));
  if (h.startsWith('w-')) watch(h.slice(2)); else if (h.startsWith('edit-')) addV(h.slice(5));
  else ({ home, list: listV, dash, add: () => addV(), login: authV, forgot: forgotV }[h] || home)();
  scrollTo(0, 0);
}
function lang() {
  document.documentElement.lang = L; document.documentElement.dir = L == 'ar' ? 'rtl' : 'ltr'; $('#lg').value = L; $('#q').placeholder = t('search');
  const nav = [['home', 'home']]; if (ME) nav.push(['list', 'list']); if (ME && ME.role == 'admin') nav.push(['dash', 'dash'], ['add', 'add']);
  $('#nv').innerHTML = nav.map(n => `<a href="#${n[0]}" data-r="${n[0]}">${t(n[1])}</a>`).join('');
  $('#us').innerHTML = ME ? `<span class="mu">${esc(ME.name)}</span><button class="btn g sm" id="lo">${t('logout')}</button>` : `<a class="btn sm" href="#login">${t('login')}</a>`;
  if (ME) $('#lo').onclick = async () => { await api('/api/logout', { method: 'POST' }).catch(() => {}); await loadAll(); lang(); location.hash = 'home'; };
  $('#ft').innerHTML = `© ${new Date().getFullYear()} StreamVerse · ${t('made')} <b>Sabir MGALLES</b>`; route();
}
$('#lg').onchange = e => { L = e.target.value; try { localStorage.setItem('sv_l', L); } catch (er) { /* ignoré */ } lang(); };
$('#q').oninput = e => { Q = e.target.value; if ((location.hash.slice(1) || 'home') != 'home') location.hash = 'home'; else home(); };
addEventListener('hashchange', route);
loadAll().then(lang);
