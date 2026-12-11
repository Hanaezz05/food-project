(function () {
  const inner = location.pathname.includes('/pages/');
  const base = inner ? '../' : '';
  const auth = /\/(login|register)\.html$/.test(location.pathname);
  const needsLogin = /\/cart\.html$/.test(location.pathname);

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
  }

  const profile = () => {
    const p = read('foodDemoProfile');
    return p && p.passwordHash && Array.isArray(p.salt) ? p : null;
  };

  const user = () => {
    const p = profile();
    return p && localStorage.getItem('foodDemoSession') === p.email ? p : null;
  };

  function logout() {
    localStorage.removeItem('foodDemoSession');
    localStorage.removeItem('foodCart');
    location.replace(base + 'index.html');
  }

  window.foodSession = { profile, user, logout };

  // Only the cart needs a login. Everything else is public.
  function guard() {
    if (auth && user()) {
      location.replace(base + 'index.html');
    } else if (needsLogin && !user()) {
      location.replace(base + 'pages/' + (profile() ? 'login.html' : 'register.html'));
    }
  }
  guard();
  window.addEventListener('pageshow', guard);
  window.addEventListener('storage', guard);

  document.addEventListener('DOMContentLoaded', () => {
    const u = user();
    if (!u) return;
    const name = document.getElementById('customer-name');
    if (name && !name.value) name.value = u.name;
    const home = document.getElementById('home-account');
    if (home) {
      home.querySelector('span').textContent = 'Hi, ' + u.name;
      home.querySelector('button').addEventListener('click', logout);
    }
  });
})();