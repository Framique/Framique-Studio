/* Downloads need a FrameFlow account. Same accounts as the app (Supabase project "Frame Flow").
   The key below is the public (publishable) key: it is meant to be in web pages. */
'use strict';
(() => {
  const URL_ = 'https://feqyjlhpyiiyzmyrktnu.supabase.co';
  const KEY = 'sb_publishable_b3Sn80nJAFEKhh8uyJdTtA_8mY8CmRN';
  const STORE = 'fq-account';
  const $ = id => document.getElementById(id);
  const dlg = $('acct'), msg = $('a-msg');
  if (!dlg) return;

  const MESSAGES = {
    user_already_exists: 'That email already has an account. Sign in instead.',
    email_exists: 'That email already has an account. Sign in instead.',
    invalid_credentials: 'The email or password is wrong.',
    validation_failed: "That email address doesn't look right.",
    email_address_invalid: "That email address doesn't look right.",
    weak_password: 'Use a longer password (at least 6 characters).',
    same_password: "Choose a password you haven't used before.",
    otp_expired: 'That code is wrong or has expired. Ask for a new one.',
    user_banned: 'This account has been turned off.',
    email_not_confirmed: 'Confirm your email first, using the link we sent you.',
    over_request_rate_limit: 'Too many tries. Wait a few minutes and try again.',
    over_email_send_rate_limit: 'Too many emails were requested. Wait a while and try again.',
  };

  let session = null;
  try { session = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch (_) {}
  let access = null, accessUntil = 0, pending = null, mode = 'in', resetToken = '', waitUntil = 0, ticker = 0;

  async function request(path, body, token, method = 'POST') {
    let r, j = {};
    try {
      const headers = {apikey: KEY, 'Content-Type': 'application/json'};
      if (token) headers.Authorization = 'Bearer ' + token;
      r = await fetch(URL_ + path, {method, headers, body: body ? JSON.stringify(body) : undefined, credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: path.startsWith('/rest/')});
      const t = await r.text(); j = t ? JSON.parse(t) : {};
    } catch (_) { throw {offline: true, message: "Couldn't connect. Check your internet connection and try again."}; }
    if (!r.ok) throw {code: j.error_code || j.code || '', status: r.status, message: MESSAGES[j.error_code] || 'Something went wrong. Please try again.'};
    return j;
  }
  const auth = (p, b, t, m) => request('/auth/v1/' + p, b, t, m);

  function remember(j) {
    const u = j.user || {};
    session = {email: u.email, name: (u.user_metadata && u.user_metadata.name) || '', refresh: j.refresh_token};
    access = j.access_token; accessUntil = Date.now() + ((j.expires_in || 3600) - 60) * 1000;
    localStorage.setItem(STORE, JSON.stringify(session));
    show();
  }
  function forget() { session = null; access = null; localStorage.removeItem(STORE); show(); }
  async function token() {
    if (access && Date.now() < accessUntil) return access;
    if (!session || !session.refresh) return null;
    try { remember(await auth('token?grant_type=refresh_token', {refresh_token: session.refresh})); return access; }
    catch (e) { if (!e.offline) forget(); throw e; }
  }

  /* the line under the download buttons */
  function show() {
    const box = $('dl-acct'); if (!box) return;
    if (session) {
      box.replaceChildren('Signed in as ', Object.assign(document.createElement('b'), {textContent: session.name || session.email}), ' · ');
      const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Sign out';
      b.addEventListener('click', async () => { const t = access; forget(); if (t) auth('logout', null, t).catch(() => {}); });
      box.append(b);
    } else box.textContent = 'Downloads need a free FrameFlow account: the same one you use in the app.';
  }

  /* the window */
  const VIEWS = {
    in: {t: 'Sign in to download', go: 'Sign in', sw: 'Create an account', f: ['email', 'pass']},
    up: {t: 'Create your account', go: 'Create account', sw: 'I already have an account', f: ['name', 'email', 'pass']},
    forgot: {t: 'Forgot your password?', go: 'Email me a code', sw: 'Back to sign in', f: ['email']},
    reset: {t: 'Set a new password', go: 'Save new password', sw: 'Back to sign in', f: ['code', 'pass']},
  };
  function setMode(m, note = '', ok = false) {
    mode = m; const v = VIEWS[m];
    $('acct-t').textContent = v.t; $('a-go').textContent = v.go; $('a-switch').textContent = v.sw;
    for (const f of ['name', 'email', 'code', 'pass']) $('l-' + f).hidden = !v.f.includes(f);
    $('a-pass').autocomplete = m === 'in' ? 'current-password' : 'new-password';
    $('l-pass').firstChild.textContent = m === 'reset' ? 'New password' : 'Password';
    $('acct-why').hidden = m !== 'in' && m !== 'up';
    $('a-forgot').hidden = !['in', 'reset'].includes(m);
    tick(); msg.textContent = note; msg.classList.toggle('ok', ok);
  }
  function tick() {
    clearTimeout(ticker);
    const l = $('a-forgot'), left = Math.ceil((waitUntil - Date.now()) / 1000);
    l.disabled = mode === 'reset' && left > 0;
    l.textContent = mode !== 'reset' ? 'Forgot password?' : left > 0 ? `Resend code in ${left}s` : 'Resend code';
    if (l.disabled) ticker = setTimeout(tick, 1000);
  }
  function open() { $('a-pass').value = ''; $('a-code').value = ''; setMode('in'); dlg.showModal(); setTimeout(() => $('a-email').focus(), 0); }
  $('acct-x').addEventListener('click', () => { pending = null; dlg.close(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) { pending = null; dlg.close(); } });
  dlg.addEventListener('cancel', () => { pending = null; });
  $('a-switch').addEventListener('click', () => { resetToken = ''; setMode(mode === 'in' ? 'up' : 'in'); });
  $('a-forgot').addEventListener('click', async () => {
    if (mode !== 'reset') return setMode('forgot', "Enter your email and we'll send you a code.", true);
    waitUntil = Date.now() + 60000; tick();
    try { await auth('recover', {email: $('a-email').value.trim()}); resetToken = ''; setMode('reset', 'A new code is on its way. Use the newest one.', true); }
    catch (e) { msg.textContent = e.message; }
  });

  $('acct-f').addEventListener('submit', async e => {
    e.preventDefault();
    const email = $('a-email').value.trim(), password = $('a-pass').value, name = $('a-name').value.trim(), code = $('a-code').value.trim();
    if (mode === 'up' && !name) { msg.textContent = 'Choose a username.'; return; }
    if (VIEWS[mode].f.includes('email') && !email) { msg.textContent = 'Enter your email.'; return; }
    if (VIEWS[mode].f.includes('pass') && password.length < 6) { msg.textContent = 'Enter your password (at least 6 characters).'; return; }
    if (mode === 'reset' && !code) { msg.textContent = 'Enter the code from the email.'; return; }
    $('a-go').disabled = true; msg.classList.remove('ok'); msg.textContent = 'Please wait…';
    try {
      if (mode === 'forgot') {
        await auth('recover', {email});
        waitUntil = Date.now() + 60000;
        setMode('reset', 'If that email has an account, a code is on its way. Check spam too.', true);
      } else if (mode === 'reset') {
        if (!resetToken) resetToken = (await auth('verify', {type: 'recovery', email, token: code})).access_token;
        const u = await auth('user', {password}, resetToken, 'PUT');
        remember(await auth('token?grant_type=password', {email: u.email, password}));
        resetToken = ''; done();
      } else {
        const j = mode === 'up' ? await auth('signup', {email, password, data: {name}}) : await auth('token?grant_type=password', {email, password});
        if (!j.refresh_token) setMode('in', 'Check your email to confirm your account, then sign in here.', true);
        else { remember(j); done(); }
      }
    } catch (err) { msg.textContent = err.message; }
    $('a-go').disabled = false;
  });

  function done() { $('a-pass').value = ''; dlg.close(); const a = pending; pending = null; if (a) go(a); }

  /* downloads */
  async function go(a) {
    const t = await token().catch(() => null);
    if (!t) { pending = a; open(); return; }
    const file = decodeURIComponent(a.href.split('/').pop()).slice(0, 200);
    // Note the download for the admin list; never hold the download up for it.
    // Note the download for the admin list first (a short wait at most), so starting the download can't cancel it.
    await Promise.race([request('/rest/v1/downloads', {file, platform: (a.dataset.os || 'all').slice(0, 20)}, t).catch(() => {}), new Promise(r => setTimeout(r, 1500))]);
    if (a.target === '_blank') window.open(a.href, '_blank', 'noopener');
    else location.href = a.href;
  }
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[data-dl]');
    if (!a) return;
    e.preventDefault();
    go(a);
  });
  // Middle-click or "open in new tab" also goes through the account check.
  document.addEventListener('auxclick', e => { const a = e.target.closest && e.target.closest('a[data-dl]'); if (a) { e.preventDefault(); go(a); } });

  show();
})();
