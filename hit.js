(function () {
  try {
    var src = "";
    try {
      var params = new URLSearchParams(location.search);
      src = params.get("src") || "";
    } catch (e) {}
    if (!src) {
      try { src = sessionStorage.getItem("aal_src") || ""; } catch (e) {}
      if (!src) {
        var ref = (document.referrer || "").toLowerCase();
        if (ref.indexOf("linkedin.") !== -1) src = "linkedin";
        else if (ref.indexOf("wa.me") !== -1 || ref.indexOf("whatsapp") !== -1) src = "whatsapp";
        else if (ref.indexOf("facebook.") !== -1) src = "facebook";
        else if (ref.indexOf("google.") !== -1) src = "google";
        else if (ref.indexOf("twitter.") !== -1 || ref.indexOf("x.com") !== -1) src = "x";
        else if (!ref) src = "direto";
        else {
          try { src = new URL(ref).hostname.replace(/^www\./, ""); } catch (e2) { src = "outro"; }
        }
      }
      try { sessionStorage.setItem("aal_src", src); } catch (e) {}
    }
    fetch("https://lattes-api.extrac.app.br/api/hit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: location.pathname, src: src }),
      keepalive: true
    }).catch(function () {});
  } catch (e) {}
})();
