(function () {
  try {
    fetch("https://lattes-api.extrac.app.br/api/hit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: location.pathname }),
      keepalive: true
    }).catch(function () {});
  } catch (e) {}
})();
