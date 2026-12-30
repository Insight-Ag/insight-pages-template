// Posts form payload to a Supabase Edge Function.
// The hub injects the real endpoint via a Pages env var exposed at build time (or you
// hardcode it after publishing). No analytics, no third-party domains.
(function () {
  "use strict";
  var ENDPOINT = "/__supabase/collect"; // hub rewrites via _redirects proxy or replaces at build
  var form = document.getElementById("f");
  var status = document.getElementById("status");
  if (!form) return;
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    status.textContent = "Enviando...";
    var fd = new FormData(form);
    var body = {};
    fd.forEach(function (v, k) { body[k] = v; });
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(function (r) {
      status.textContent = r.ok ? "Obrigado!" : "Erro ao enviar.";
      if (r.ok) form.reset();
    }).catch(function () {
      status.textContent = "Erro de rede.";
    });
  });
})();
