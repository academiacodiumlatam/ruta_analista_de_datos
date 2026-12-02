/*
 * Píxel de TikTok para la landing "Ruta del Analista de Datos".
 *
 * Este archivo NO forma parte del zip que envía Kevin: vive fuera de site/
 * y el Dockerfile lo inyecta en index.html al construir la imagen, para que
 * reemplazar site/ con un zip nuevo no borre el seguimiento.
 *
 * Para activarlo basta con poner el ID del píxel en TIKTOK_PIXEL_ID.
 * Vacío = no se carga nada.
 */
(function () {
  var TIKTOK_PIXEL_ID = ""; // p. ej. "CXXXXXXXXXXXXXXXXXXX"

  if (!TIKTOK_PIXEL_ID) return;

  // Código base oficial del píxel de TikTok
  !function (w, d, t) {
    w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || [];
    ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent"];
    ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; };
    for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
    ttq.instance = function (t) { for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e; };
    ttq.load = function (e, n) {
      var r = "https://analytics.tiktok.com/i18n/pixel/events.js";
      ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = r; ttq._t = ttq._t || {}; ttq._t[e] = +new Date; ttq._o = ttq._o || {}; ttq._o[e] = n || {};
      n = d.createElement("script"); n.type = "text/javascript"; n.async = !0; n.src = r + "?sdkid=" + e + "&lib=" + t;
      e = d.getElementsByTagName("script")[0]; e.parentNode.insertBefore(n, e);
    };
    ttq.load(TIKTOK_PIXEL_ID);
    ttq.page();
  }(window, document, "ttq");

  function track(evento, props) {
    try { window.ttq.track(evento, props); } catch (e) {}
  }

  // Delegación de eventos: funciona aunque el HTML de Kevin cambie de estructura,
  // mientras mantenga las clases .js-wa y el atributo data-temario-pdf.
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest(".js-wa, [data-temario-pdf]") : null;
    if (!el) return;

    if (el.matches(".js-wa")) {
      // Clic en cualquier botón de WhatsApp = lead
      track("Contact", { content_name: "Ruta Analista", content_id: el.dataset.cta || "sin-cta" });
    } else if (el.matches("[data-temario-pdf]")) {
      track("ViewContent", { content_name: "Temario Ruta" });
    }
  }, true);
})();
