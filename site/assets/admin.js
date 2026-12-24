/* FRAMIQUE admin page.
   Reads FrameFlow's Supabase project. The key below is the public (publishable) key,
   which is safe to show: the database only returns data to signed-in admins.
   Everything shown is written as plain text, never as page code, because reports
   come from the app and anyone could send one. */
'use strict';
const SB = 'https://feqyjlhpyiiyzmyrktnu.supabase.co';
const KEY = 'sb_publishable_b3Sn80nJAFEKhh8uyJdTtA_8mY8CmRN';
const STORE = 'fq-admin-session';
const $ = id => document.getElementById(id);

let session = null, data = {users: [], signins: [], reports: [], deletions: []}, tab = 'users', timer = null;

/* ---------- small helpers ---------- */
function el(tag, props, ...kids) {
  const e = document.createElement(tag);
  if (props) for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v; else if (k === 'on') for (const [ev, fn] of Object.entries(v)) e.addEventListener(ev, fn);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) e.append(k instanceof Node ? k : String(k));
  return e;
}
const fmt = d => d ? new Date(d).toLocaleString(undefined, {dateStyle: 'medium', timeStyle: 'short'}) : '–';
function ago(d) {
  if (!d) return 'never';
  const s = (Date.now() - new Date(d)) / 1000;
  if (s < 60) return 'just now';
  const m = s / 60, h = m / 60, dd = h / 24;
  return m < 60 ? Math.round(m) + ' min ago' : h < 24 ? Math.round(h) + ' h ago' : dd < 30 ? Math.round(dd) + ' days ago' : fmt(d);
}
function device(ua) {
  if (!ua) return '–';
  const os = /Windows/.test(ua) ? 'Windows' : /Mac OS X|Macintosh|Darwin/.test(ua) ? 'Mac' : /iPhone|iPad/.test(ua) ? 'iPhone/iPad' : /Android/.test(ua) ? 'Android' : /Linux/.test(ua) ? 'Linux' : '';
  const app = /tauri|FrameFlow/i.test(ua) ? 'FrameFlow app' : /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : '';
  return [app, os].filter(Boolean).join(' on ') || ua.slice(0, 80);
}

/* ---------- talking to Supabase ---------- */
async function api(path, opts = {}) {
  const headers = {apikey: KEY, 'Content-Type': 'application/json', ...(opts.headers || {})};
  if (session && !opts.noAuth) headers.Authorization = 'Bearer ' + session.access_token;
  const r = await fetch(SB + path, {method: opts.method || 'GET', headers, body: opts.body ? JSON.stringify(opts.body) : undefined, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store'});
  const txt = await r.text();
  let j = null; try { j = txt ? JSON.parse(txt) : null; } catch (_) {}
  if (!r.ok) { const e = new Error((j && (j.msg || j.message || j.error_description || j.error)) || ('Error ' + r.status)); e.status = r.status; throw e; }
  return j;
}
function keep(s) {
  session = {access_token: s.access_token, refresh_token: s.refresh_token, expires_at: s.expires_at || Math.floor(Date.now() / 1000) + (s.expires_in || 3600), email: s.user ? s.user.email : session && session.email};
  sessionStorage.setItem(STORE, JSON.stringify(session));
}
async function fresh() {
  if (!session) throw new Error('signed out');
  if (session.expires_at - 60 > Date.now() / 1000) return;
  const s = await api('/auth/v1/token?grant_type=refresh_token', {method: 'POST', noAuth: true, body: {refresh_token: session.refresh_token}});
  keep(s);
}
async function call(path, opts) {
  await fresh();
  try { return await api(path, opts); }
  catch (e) { if (e.status === 401) { signedOut('Your session ended. Please sign in again.'); } throw e; }
}

/* ---------- sign in / out ---------- */
$('lf').addEventListener('submit', async ev => {
  ev.preventDefault();
  const email = $('em').value.trim(), password = $('pw').value;
  if (!email || !password) { $('lm').textContent = 'Enter your email and password.'; return; }
  $('lb').disabled = true; $('lm').textContent = '';
  try {
    const s = await api('/auth/v1/token?grant_type=password', {method: 'POST', noAuth: true, body: {email, password}});
    keep(s);
    const ok = await api('/rest/v1/rpc/is_admin', {method: 'POST', body: {}});
    if (ok !== true) { await signOut(); $('lm').textContent = 'This account is not an admin.'; return; }
    $('pw').value = '';
    start();
  } catch (e) {
    $('lm').textContent = /invalid/i.test(e.message) ? 'Wrong email or password.' : 'Could not sign in: ' + e.message;
  } finally { $('lb').disabled = false; }
});
async function signOut() {
  try { if (session) await api('/auth/v1/logout', {method: 'POST'}); } catch (_) {}
  signedOut('');
}
function signedOut(msg) {
  session = null; sessionStorage.removeItem(STORE); clearInterval(timer);
  data = {users: [], signins: [], reports: [], deletions: []};
  for (const v of ['users', 'signins', 'reports', 'deletions']) $('v-' + v).replaceChildren();
  $('dash').hidden = true; $('login').hidden = false; $('lm').textContent = msg || '';
}
$('out').addEventListener('click', signOut);

/* ---------- loading ---------- */
async function load() {
  $('rl').disabled = true;
  try {
    const [users, signins, reports, deletions] = await Promise.all([
      call('/rest/v1/rpc/admin_users', {method: 'POST', body: {}}),
      call('/rest/v1/rpc/admin_signins', {method: 'POST', body: {}}),
      call('/rest/v1/reports?select=*&order=created_at.desc&limit=500'),
      call('/rest/v1/account_deletions?select=*&order=created_at.desc&limit=500')
    ]);
    data = {users: users || [], signins: signins || [], reports: reports || [], deletions: deletions || []};
    $('up').textContent = 'Updated ' + new Date().toLocaleTimeString();
    render();
  } catch (e) { if (session) $('up').textContent = 'Could not update: ' + e.message; }
  finally { $('rl').disabled = false; }
}
function start() {
  $('login').hidden = true; $('dash').hidden = false; $('me').textContent = session.email || '';
  load(); clearInterval(timer); timer = setInterval(() => { if (!document.hidden) load(); }, 60000);
}
$('rl').addEventListener('click', load);

/* ---------- drawing ---------- */
const match = (q, ...vals) => !q || vals.some(v => v != null && String(v).toLowerCase().includes(q));
function table(cols, rows) {
  if (!rows.length) return el('div', {class: 'empty'}, 'Nothing here yet.');
  return el('table', null, el('thead', null, el('tr', null, cols.map(c => el('th', {scope: 'col'}, c)))), el('tbody', null, rows));
}
function render() {
  const q = $('q').value.trim().toLowerCase();
  const week = Date.now() - 7 * 864e5;
  $('s-users').textContent = data.users.length;
  $('s-week').textContent = data.users.filter(u => u.last_seen && new Date(u.last_seen) > week).length;
  $('s-open').textContent = data.reports.filter(r => !r.resolved).length;
  $('s-del').textContent = data.deletions.length;
  $('n-users').textContent = data.users.length; $('n-signins').textContent = data.signins.length;
  $('n-reports').textContent = data.reports.filter(r => !r.resolved).length + ' open'; $('n-deletions').textContent = data.deletions.length;

  $('v-users').replaceChildren(table(['Name', 'Email', 'Joined', 'Last sign-in'],
    data.users.filter(u => match(q, u.name, u.email)).map(u => el('tr', null,
      el('td', null, u.name || '–'), el('td', null, u.email || '–'), el('td', {class: 't'}, fmt(u.joined)),
      el('td', {class: 't', title: fmt(u.last_seen)}, ago(u.last_seen))))));

  $('v-signins').replaceChildren(table(['Email', 'Signed in', 'Last active', 'Device', 'IP address', 'Status'],
    data.signins.filter(s => match(q, s.email, s.ip, s.device)).map(s => el('tr', null,
      el('td', null, s.email || '–'), el('td', {class: 't'}, fmt(s.signed_in)), el('td', {class: 't', title: fmt(s.last_active)}, ago(s.last_active)),
      el('td', {class: 'dev', title: s.device || ''}, device(s.device)), el('td', {class: 't'}, s.ip || '–'),
      el('td', null, el('span', {class: 'pill ' + (s.ended ? 'off' : 'on')}, s.ended ? 'Ended' : 'Active'))))));

  const rf = $('rf').value;
  const reps = data.reports.filter(r => (rf === 'all' || (rf === 'open' ? !r.resolved : r.resolved)) && match(q, r.type, r.error, r.details, r.email, r.version, r.system, r.app, r.install_id));
  $('v-reports').replaceChildren(reps.length ? el('div', null, reps.map(report)) : el('div', {class: 'empty'}, rf === 'open' ? 'No open reports. 🎉' : 'Nothing here yet.'));

  $('v-deletions').replaceChildren(table(['Deleted', 'Reason given'],
    data.deletions.filter(d => match(q, d.reason)).map(d => el('tr', null, el('td', {class: 't'}, fmt(d.created_at)), el('td', null, d.reason || '–')))));
}
function report(r) {
  const extra = [['Details', r.details], ['Settings', r.settings], ['System', r.system], ['Install ID', r.install_id]].filter(([, v]) => v);
  const btn = el('button', {class: 'btn ghost', type: 'button'}, r.resolved ? 'Reopen' : 'Mark resolved');
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    try { await call('/rest/v1/reports?id=eq.' + encodeURIComponent(r.id), {method: 'PATCH', headers: {Prefer: 'return=minimal'}, body: {resolved: !r.resolved}}); r.resolved = !r.resolved; render(); }
    catch (e) { btn.disabled = false; $('up').textContent = 'Could not change the report: ' + e.message; }
  });
  return el('article', {class: 'rep' + (r.resolved ? ' done' : '')},
    el('div', {class: 'top'},
      el('span', {class: 'pill ' + (r.resolved ? 'off' : 'err')}, r.resolved ? 'Resolved' : 'Open'),
      r.type && el('span', {class: 'pill'}, r.type), r.app && el('span', {class: 'pill'}, r.app), r.version && el('span', {class: 'pill'}, 'v' + r.version),
      el('span', {class: 'sp'}), btn),
    el('h3', null, r.error || '(no error text)'),
    el('div', {class: 'meta'}, fmt(r.created_at) + (r.email ? ' · ' + r.email : '')),
    extra.length ? el('details', null, el('summary', null, 'Show details'), extra.map(([k, v]) => el('div', null, el('div', {class: 'meta'}, k), el('pre', null, v)))) : null);
}
$('q').addEventListener('input', render);
$('rf').addEventListener('change', render);
for (const b of document.querySelectorAll('.tabs button')) b.addEventListener('click', () => {
  tab = b.dataset.tab;
  for (const x of document.querySelectorAll('.tabs button')) x.setAttribute('aria-selected', String(x === b));
  for (const v of ['users', 'signins', 'reports', 'deletions']) $('v-' + v).hidden = v !== tab;
  $('rf').hidden = tab !== 'reports';
});

/* ---------- resume a session in this tab ---------- */
try { const s = JSON.parse(sessionStorage.getItem(STORE) || 'null'); if (s && s.refresh_token) { session = s; start(); } } catch (_) {}
