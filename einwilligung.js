/* Einwilligung für die Live-Karte: ohne Zustimmung wird nichts von Google geladen. */
(function () {
  "use strict";
  var KEY = "kartenEinwilligung";
  var isBg = (document.documentElement.lang || "").toLowerCase().indexOf("bg") === 0;
  var t = isBg ? {
    label: "Настройки за поверителност", title: "Бисквитки и външно съдържание",
    text: "С „Приемам“ зареждате картата на Google Maps. При това данни като Вашия IP адрес отиват при Google, включително в САЩ, и Google може да използва бисквитки. Можете да промените избора си най-долу.",
    privacy: "Поверителност", imprint: "Правна информация", no: "Отказвам", need: "Само необходимите", yes: "Приемам",
    frame: "Местоположение на кантората в Google Maps"
  } : {
    label: "Datenschutz-Einstellungen", title: "Cookies und externe Inhalte",
    text: "Mit „Akzeptieren“ laden Sie bei Kontakt die Karte von Google Maps. Dabei gehen Daten wie Ihre IP-Adresse an Google, auch in die USA, und Google kann Cookies setzen. Änderbar am Seitenende.",
    privacy: "Datenschutzerklärung", imprint: "Impressum", no: "Ablehnen", need: "Nur erforderliche", yes: "Akzeptieren",
    frame: "Standort der Kanzlei auf Google Maps"
  };
  var read = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  var write = function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} };

  var map = document.querySelector(".kontakt-map[data-karte]");
  var setLive = function (live) {
    if (!map) { return; }
    var f = map.querySelector("iframe");
    if (live && !f) {
      f = document.createElement("iframe");
      f.className = "kontakt-map-frame";
      f.title = t.frame;
      f.loading = "lazy";
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.src = map.getAttribute("data-karte");
      map.insertBefore(f, map.firstChild);
    } else if (!live && f) {
      f.parentNode.removeChild(f);
    }
    map.classList.toggle("ist-live", live);
  };

  var banner = null;
  var decide = function (yes) {
    write(yes ? "ja" : "nein");
    setLive(yes);
    if (banner) { banner.parentNode.removeChild(banner); banner = null; }
  };
  var open = function (focus) {
    if (!banner) {
      banner = document.createElement("section");
      banner.className = "consent";
      banner.setAttribute("aria-label", t.label);
      banner.innerHTML =
        '<div class="wrap consent-inner"><div class="consent-text"><strong>' + t.title + "</strong><p>" + t.text + "</p>" +
        '<p class="consent-links"><a href="datenschutz.html">' + t.privacy + '</a><a href="impressum.html">' + t.imprint + "</a></p></div>" +
        '<div class="consent-actions"><button type="button" data-w="nein">' + t.no + '</button><button type="button" data-w="nein">' + t.need +
        '</button><button type="button" data-w="ja">' + t.yes + "</button></div></div>";
      banner.addEventListener("click", function (e) {
        var w = e.target.getAttribute("data-w");
        if (w) { decide(w === "ja"); }
      });
      document.body.insertBefore(banner, document.body.firstChild);
    }
    if (focus) { banner.querySelector("button").focus(); }
  };
  document.querySelectorAll(".consent-open").forEach(function (b) {
    b.addEventListener("click", function () { open(true); });
  });

  var state = read();
  if (state === "ja") { setLive(true); }
  else if (state !== "nein" && map) { open(false); }
})();
