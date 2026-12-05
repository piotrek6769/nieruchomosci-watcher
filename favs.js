// "Lubię to" stars. Stored in this browser only (localStorage), keyed by the listing URL.
// Shared by filter.js, map.js and the offer tables; must be loaded before filter.js and map.js.
// The star column in the tables is added here at runtime, so the generated index.html stays unchanged.
(function () {
  var KEY = "offers-favs-v1";
  var set = {};
  var listeners = [];

  function load() {
    set = {};
    try {
      (JSON.parse(localStorage.getItem(KEY) || "[]") || []).forEach(function (u) { set[u] = true; });
    } catch (e) { /* storage blocked or corrupt: start empty */ }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(Object.keys(set))); } catch (e) { /* storage blocked */ }
  }
  function notify(url) {
    updateTables();
    listeners.forEach(function (cb) { try { cb(url); } catch (e) { console.error(e); } });
  }

  load();

  window.offerFavs = {
    has: function (url) { return !!set[url]; },
    toggle: function (url) {
      if (!url) return;
      if (set[url]) delete set[url]; else set[url] = true;
      save();
      notify(url);
    },
    count: function () { return Object.keys(set).length; },
    onChange: function (cb) { listeners.push(cb); },
  };

  // Another tab changed the stars: pick them up here too.
  window.addEventListener("storage", function (e) {
    if (e.key !== KEY) return;
    load();
    notify(null);
  });

  function paint(btn) {
    var on = !!set[btn.getAttribute("data-url")];
    btn.textContent = on ? "★" : "☆";
    btn.className = "fav-btn" + (on ? " fav-on" : "");
    btn.title = on ? "Usuń z ulubionych" : "Lubię to";
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    var tr = btn.closest("tr");
    if (tr) tr.classList.toggle("fav-row", on);
  }
  function updateTables() {
    Array.prototype.forEach.call(document.querySelectorAll("button.fav-btn[data-url]"), paint);
  }

  function initTables() {
    Array.prototype.forEach.call(document.querySelectorAll("table"), function (table) {
      var rows = table.querySelectorAll("tbody tr");
      var hasLinks = Array.prototype.some.call(rows, function (tr) { return tr.querySelector('a[href^="http"]'); });
      if (!hasLinks || table.getAttribute("data-favs")) return;
      table.setAttribute("data-favs", "1");
      var head = table.querySelector("thead tr");
      if (head) {
        var th = document.createElement("th");
        th.className = "fav-cell";
        th.title = "Lubię to";
        th.textContent = "★";
        head.insertBefore(th, head.firstChild);
      }
      Array.prototype.forEach.call(rows, function (tr) {
        var td = document.createElement("td");
        td.className = "fav-cell";
        var a = tr.querySelector('a[href^="http"]');
        if (a) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.setAttribute("data-url", a.getAttribute("href"));
          td.appendChild(btn);
        }
        tr.insertBefore(td, tr.firstChild);
        if (td.firstChild) paint(td.firstChild);
      });
    });
  }

  // One handler for every star button on the page (tables and map popups).
  // Capture phase: Leaflet popups stop click propagation, so a bubbling listener would miss them.
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-fav-url], button.fav-btn[data-url]");
    if (!btn) return;
    e.preventDefault();
    var url = btn.getAttribute("data-fav-url") || btn.getAttribute("data-url");
    // Toggle after the click finishes: repainting replaces the popup's button, and Leaflet would
    // then treat the click as a click on the map and close the popup.
    setTimeout(function () { window.offerFavs.toggle(url); }, 0);
  }, true);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initTables);
  else initTables();
})();
