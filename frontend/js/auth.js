
(function () {
  const form = document.getElementById('auth-form');
  const reg = form.dataset.mode === 'register';
  const status = document.getElementById('auth-status');

  const field = id => document.getElementById('auth-' + id);

  function error(id, msg) {
    field(id).setAttribute('aria-invalid', String(Boolean(msg)));
    document.getElementById('error-' + id).textContent = msg;
    return !msg;
  }

  // Show / Hide password buttons
  document.querySelectorAll('.auth-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.target);
      const show = input.type === 'password';

      input.type = show ? 'text' : 'password';
      btn.textContent = show ? 'Hide' : 'Show';

      btn.setAttribute(
        'aria-label',
        (show ? 'Hide ' : 'Show ') +
        (input.id.endsWith('confirm') ? 'confirm password' : 'password')
      );
    });
  });

  // Password hashing
  async function hash(password, salt) {
    if (!(window.crypto && crypto.subtle)) {
      let h = 5381;
      const s = password + salt.join(',');

      for (let i = 0; i < s.length; i++) {
        h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
      }

      return 'basic-' + h.toString(16);
    }

    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(password),
      'PBKDF2',
      false,
      ['deriveBits']
    );

    const bits = await crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: new Uint8Array(salt),
        iterations: 600000,
        hash: 'SHA-256'
      },
      key,
      256
    );

    return Array.from(
      new Uint8Array(bits),
      b => b.toString(16).padStart(2, '0')
    ).join('');
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();

    status.textContent = '';
    let valid = true;

    // Validate all fields
    if (reg) {
      valid = error(
        'name',
        field('name').value.trim().length < 2
          ? 'Enter your full name.'
          : ''
      ) && valid;
    }

    valid = error(
      'email',
      !field('email').value.trim() ||
      field('email').validity.typeMismatch
        ? 'Enter a valid email address.'
        : ''
    ) && valid;

    valid = error(
      'password',
      field('password').value.length < 8
        ? 'Use at least 8 characters.'
        : ''
    ) && valid;

    if (reg) {
      valid = error(
        'confirm',
        !field('confirm').value ||
        field('confirm').value !== field('password').value
          ? 'Passwords must match.'
          : ''
      ) && valid;
    }

    if (!valid) {
      form.querySelector('[aria-invalid=true]').focus();
      return;
    }

    const email = field('email').value.trim().toLowerCase();
    const submit = form.querySelector('[type=submit]');

    submit.disabled = true;

    try {
      const profile = window.foodSession.profile();

      if (reg) {
        // REGISTER
        if (profile && profile.passwordHash) {
          error(
            'email',
            profile.email === email
              ? 'Email already registered.'
              : 'This demo supports one local account. Please sign in.'
          );

          submit.disabled = false;
          return;
        }

        const salt = Array.from(
          crypto.getRandomValues(new Uint8Array(16))
        );

        const passwordHash = await hash(
          field('password').value,
          salt
        );

        localStorage.setItem(
          'foodDemoProfile',
          JSON.stringify({
            name: field('name').value.trim(),
            email,
            salt,
            passwordHash
          })
        );

        localStorage.removeItem('foodDemoSession');

        // Preserve existing cart items after registration.

      } else {
        // LOGIN
        if (!profile || profile.email !== email) {
          error('email', 'Account not found.');
          submit.disabled = false;
          return;
        }

        if (!profile.passwordHash || !profile.salt) {
          status.textContent =
            'Please register again to update your demo account.';

          submit.disabled = false;
          return;
        }

        if (
          (await hash(field('password').value, profile.salt)) !==
          profile.passwordHash
        ) {
          error('password', 'Incorrect password.');
          submit.disabled = false;
          return;
        }

        localStorage.setItem('foodDemoSession', email);
      }

    } catch (err) {
      status.textContent =
        'Unable to verify credentials. Please try again.';

      submit.disabled = false;
      return;
    }

    // Success message
    status.textContent = reg
      ? 'Registration successful. Redirecting to login…'
      : 'Login successful. Redirecting to cart…';

    submit.disabled = true;

    // Redirect to cart after successful login
    setTimeout(
      () => location.replace(reg ? 'login.html' : 'cart.html'),
      700
    );
  });
})();
