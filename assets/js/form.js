(function () {
  var f = document.getElementById('cf');
  if (!f) return;
  var msg = f.querySelector('.msg'), btn = f.querySelector('button[type=submit]');
  function show(t, err) { msg.textContent = t; msg.classList.toggle('err', !!err); }
  function mailto() {
    var d = new FormData(f), body = '';
    ['name', 'email', 'phone', 'role', 'clients', 'turnover', 'situation', 'start', 'contact_pref', 'message'].forEach(function (k) { body += k + ': ' + (d.get(k) || '') + '\n'; });
    location.href = 'mailto:' + f.dataset.mailto + '?subject=' + encodeURIComponent('Contatto sito / Website contact') + '&body=' + encodeURIComponent(body);
  }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (f.website.value) return; // honeypot
    if (!f.checkValidity()) { f.reportValidity(); return; }
    var pref = f.querySelector('input[name=contact_pref]:checked');
    if (pref && pref.value !== 'email' && !f.phone.value.trim()) { show(f.dataset.phone, true); f.phone.focus(); return; }
    if (!f.dataset.endpoint) { mailto(); return; }
    var data = Object.fromEntries(new FormData(f).entries());
    data.privacy = f.privacy.checked; data.newsletter = f.newsletter.checked;
    data.lang = f.dataset.lang; data.page = location.pathname;
    btn.disabled = true; show(f.dataset.sending);
    fetch(f.dataset.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); show(f.dataset.ok); f.reset(); })
      .catch(function () {
        show(f.dataset.err + ' ', true);
        var a = document.createElement('a'); a.href = 'mailto:' + f.dataset.mailto; a.textContent = f.dataset.mailto; msg.appendChild(a);
      })
      .then(function () { btn.disabled = false; });
  });
})();
