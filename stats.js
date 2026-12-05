// Monthly price averages per region, computed live from offers.json.
// Month = month of first_seen (when the offer was first found).
// Region = gmina / district, matched from the free-text "adres" field (rules below).
(function () {
  // Ordered: first matching rule wins, so more specific places go before the towns
  // they are often written together with (e.g. "Łajski, Legionowo" -> Wieliszew).
  var REGIONS = [
    ["Nieporęt", ["Nieporęt", "Stanisławów Pierwszy", "Stanisławów Drugi", "Józefów", "Wola Aleksandra",
      "Michałów-Grabina", "Rynia", "Rembelszczyzna"]],
    ["Wieliszew", ["Wieliszew", "Skrzeszew", "Krubin", "Olszewnica", "Łajski", "Janówek", "Poddębie",
      "Topolina", "Michałów-Reginów", "Kałuszyn", "Komornica"]],
    ["Serock", ["Serock", "Dosin", "Izbica", "Jachranka", "Stasi Las", "Wierzbica", "Wola Smolana"]],
    ["Czosnów", ["Czosnów", "Izabelin-Dziekanówek", "Kaliszki", "Cybulice", "Łomna", "Łosia Wólka", "Dębina"]],
    ["Nowy Dwór Maz. / Pomiechówek", ["Nowy Dwór", "Modlin", "Pomiechówek", "Czarnowo"]],
    ["Łomianki", ["Łomianki", "Kiełpin", "Dziekanów", "Kępa Kiełpińska"]],
    ["Warszawa Białołęka", ["Białołęka", "Choszczówka", "Szamocin", "Nowodwory", "Żerań"]],
    ["Warszawa (inne dzielnice)", ["Wawer", "Rembertów", "Wesoła"]],
    ["Radzymin", ["Radzymin", "Słupno", "Załubice", "Arciechów"]],
    ["Marki / Kobyłka / Ząbki / Zielonka", ["Marki", "Kobyłka", "Ząbki", "Zielonka"]],
    ["Jabłonna", ["Jabłonna", "Chotomów", "Skierdy", "Trzciany", "Rajszew", "Boża Wola"]],
    ["Legionowo", ["Legionowo", "Bukowiec", "Przystanek", "Ludwisin"]],
  ];
  var OTHER = "Inne";

  var LETTER = "A-Za-zÀ-žĄąĆćĘęŁłŃńÓóŚśŹźŻż";
  var RULES = REGIONS.map(function (r) {
    return [r[0], r[1].map(function (name) {
      return new RegExp("(^|[^" + LETTER + "])" + name + "(?![" + LETTER + "])", "i");
    })];
  });

  function region(adres) {
    var a = String(adres || "")
      .replace(/\(.*?\)/g, " ")
      .replace(/^\s*(ul\.|al\.|aleja|ulica)[^,]*,/i, " "); // drop a leading street name
    for (var i = 0; i < RULES.length; i++) {
      if (RULES[i][1].some(function (re) { return re.test(a); })) return RULES[i][0];
    }
    return OTHER;
  }

  function price(s) {
    s = String(s || "").replace(/[\s ]/g, "").replace(/[.,]\d{1,2}(?!\d)/, "").replace(/\./g, "");
    var m = s.match(/\d+/);
    var v = m ? Number(m[0]) : NaN;
    return v >= 50000 && v <= 10000000 ? v : NaN;
  }

  function area(s) {
    s = String(s || "").trim().replace(",", ".");
    if (!/^\d+(\.\d+)?$/.test(s)) return NaN; // skips "-", ranges like "72-120"
    var v = Number(s);
    return v >= 20 && v <= 1500 ? v : NaN;
  }

  var MONTHS = ["sty", "lut", "mar", "kwi", "maj", "cze", "lip", "sie", "wrz", "paź", "lis", "gru"];
  function monthLabel(ym) { return MONTHS[Number(ym.slice(5, 7)) - 1] + " " + ym.slice(0, 4); }
  function plural(n) {
    if (n === 1) return " oferta";
    var d = n % 10, t = n % 100;
    return d >= 2 && d <= 4 && (t < 12 || t > 14) ? " oferty" : " ofert";
  }
  function fmt(n) { return Math.round(n).toLocaleString("pl-PL"); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  window.offersRegion = region; // handy for checking the rules in the browser console

  var box = document.getElementById("offers-stats");
  if (!box) return;
  if (location.protocol === "file:") {
    box.textContent = "Statystyki dzialaja tylko przez http (GitHub Pages albo python3 -m http.server).";
    return;
  }

  fetch("offers.json?v=" + Date.now()).then(function (r) { return r.json(); }).then(function (offers) {
    var filter = window.offerFilter;

    function render() {
    var cells = {}, months = {}, regionTotals = {};
    function add(key, o) {
      var c = cells[key] = cells[key] || { n: 0, sumP: 0, nP: 0, sumM2: 0, nM2: 0 };
      c.n++;
      if (!isNaN(o.p)) { c.sumP += o.p; c.nP++; }
      if (!isNaN(o.p) && !isNaN(o.a)) { c.sumM2 += o.p / o.a; c.nM2++; }
    }
    Object.keys(offers).forEach(function (src) {
      (offers[src] || []).forEach(function (raw) {
        var ym = String(raw.first_seen || "").slice(0, 7);
        if (!/^\d{4}-\d{2}$/.test(ym)) return;
        if (filter && !filter.test(raw)) return;
        var o = { p: price(raw.cena), a: area(raw.dom_m2) };
        var reg = region(raw.adres);
        months[ym] = true;
        regionTotals[reg] = (regionTotals[reg] || 0) + 1;
        add(reg + "|" + ym, o);
        add("*|" + ym, o);
      });
    });

    var ms = Object.keys(months).sort();
    var regs = Object.keys(regionTotals).sort(function (a, b) {
      if (a === OTHER) return 1;
      if (b === OTHER) return -1;
      return regionTotals[b] - regionTotals[a];
    });

    function cell(key) {
      var c = cells[key];
      if (!c) return '<td class="st-empty">&ndash;</td>';
      return "<td>" +
        (c.nM2 ? "<b>" + fmt(c.sumM2 / c.nM2) + " zł/m²</b>" : "<b>&ndash;</b>") +
        '<br><span class="st-sub">' + (c.nP ? fmt(c.sumP / c.nP / 1000) + " tys. zł" : "&ndash;") +
        " &middot; " + c.n + plural(c.n) + "</span></td>";
    }

    var html = '<div class="table-wrap"><table class="st-table"><thead><tr><th>Rejon</th>' +
      ms.map(function (m) { return "<th>" + monthLabel(m) + "</th>"; }).join("") + "</tr></thead><tbody>";
    regs.forEach(function (r) {
      html += "<tr><td>" + esc(r) + "</td>" + ms.map(function (m) { return cell(r + "|" + m); }).join("") + "</tr>";
    });
    html += '<tr class="st-total"><td><b>Wszystkie</b></td>' +
      ms.map(function (m) { return cell("*|" + m); }).join("") + "</tr></tbody></table></div>";
    if (!ms.length) html = "Brak ofert pasujacych do filtra.";
    box.innerHTML = html;
    drawChart(ms, cells);
    }

    // ---- Line chart: average zł/m² per month, one line per region + "Wszystkie" ----
    // Colour follows the region (ranked once by offer count on the unfiltered data),
    // so changing the filter never repaints a line. Max 7 coloured regions; the rest
    // stay in the table (and in "Wszystkie").
    var chartBox = document.getElementById("offers-stats-chart");
    var PAL = {
      light: ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17", "#6a4ce2"],
      dark: ["#338ced", "#e76624", "#00a888", "#d28e05", "#e24d8b", "#0aac23", "#9887ef"],
    };
    var colorRegions = (function () {
      var t = {};
      Object.keys(offers).forEach(function (src) {
        (offers[src] || []).forEach(function (raw) { var r = region(raw.adres); if (r !== OTHER) t[r] = (t[r] || 0) + 1; });
      });
      return Object.keys(t).sort(function (a, b) { return t[b] - t[a]; }).slice(0, PAL.light.length);
    })();
    var hidden = {};
    var last = null;
    var darkMq = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
    if (darkMq && darkMq.addEventListener) darkMq.addEventListener("change", function () { if (last) drawChart(last[0], last[1]); });
    var resizeT;
    window.addEventListener("resize", function () {
      clearTimeout(resizeT);
      resizeT = setTimeout(function () { if (last) drawChart(last[0], last[1]); }, 150);
    });

    function drawChart(ms, cells) {
      if (!chartBox) return;
      last = [ms, cells];
      var dark = !!(darkMq && darkMq.matches);
      var pal = dark ? PAL.dark : PAL.light;
      var ink = dark ? "#efefef" : "#1a1a1a", ink2 = dark ? "#9c9c9c" : "#6b6b6b";
      var grid = dark ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.08)";
      var surface = dark ? "#191919" : "#ffffff";

      var series = colorRegions.map(function (r, i) { return { name: r, key: r, color: pal[i], w: 2 }; });
      series.push({ name: "Wszystkie", key: "*", color: ink, w: 3, dash: "6 4" });
      series.forEach(function (s) {
        s.vals = ms.map(function (m) {
          var c = cells[s.key + "|" + m];
          return c && c.nM2 ? { v: c.sumM2 / c.nM2, n: c.nM2, p: c.nP ? c.sumP / c.nP : NaN } : null;
        });
      });
      series = series.filter(function (s) { return s.vals.some(Boolean); });
      if (ms.length < 1 || !series.length) { chartBox.innerHTML = ""; return; }
      var shown = series.filter(function (s) { return !hidden[s.key]; });

      var W = Math.max(320, chartBox.clientWidth || 700), H = 300;
      var M = { l: 64, r: 16, t: 12, b: 28 };
      var pw = W - M.l - M.r, ph = H - M.t - M.b;
      var lo = Infinity, hi = -Infinity;
      shown.forEach(function (s) { s.vals.forEach(function (d) { if (d) { lo = Math.min(lo, d.v); hi = Math.max(hi, d.v); } }); });
      if (!isFinite(lo)) { lo = 0; hi = 1; }
      var pad = Math.max((hi - lo) * 0.1, 200);
      lo = Math.max(0, lo - pad); hi = hi + pad;
      var step = niceStep((hi - lo) / 5);
      lo = Math.floor(lo / step) * step; hi = Math.ceil(hi / step) * step;
      function x(i) { return M.l + (ms.length === 1 ? pw / 2 : (i * pw) / (ms.length - 1)); }
      function y(v) { return M.t + ph - ((v - lo) / (hi - lo)) * ph; }

      var svg = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H +
        '" role="img" aria-label="Srednia cena za m2 domu wg miesiaca i rejonu" style="display:block;font:12px system-ui,sans-serif">';
      for (var g = lo; g <= hi + 1e-6; g += step) {
        svg += '<line x1="' + M.l + '" x2="' + (W - M.r) + '" y1="' + y(g) + '" y2="' + y(g) + '" stroke="' + grid + '"/>' +
          '<text x="' + (M.l - 8) + '" y="' + (y(g) + 4) + '" text-anchor="end" fill="' + ink2 + '">' + fmt(g) + "</text>";
      }
      ms.forEach(function (m, i) {
        var anchor = ms.length > 1 && i === 0 ? "start" : ms.length > 1 && i === ms.length - 1 ? "end" : "middle";
        svg += '<text x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="' + anchor + '" fill="' + ink2 + '">' + monthLabel(m) + "</text>";
      });
      svg += '<text x="4" y="' + (M.t + 4) + '" fill="' + ink2 + '" transform="rotate(-90 4 ' + (M.t + 4) + ')" text-anchor="end" dy="0.8em">zł/m²</text>';
      svg += '<line class="sc-cross" y1="' + M.t + '" y2="' + (M.t + ph) + '" stroke="' + ink2 + '" stroke-width="1" visibility="hidden"/>';
      shown.forEach(function (s) {
        var d = "", pen = false;
        s.vals.forEach(function (p, i) {
          if (!p) { pen = false; return; }
          d += (pen ? "L" : "M") + x(i).toFixed(1) + " " + y(p.v).toFixed(1);
          pen = true;
        });
        svg += '<path d="' + d + '" fill="none" stroke="' + s.color + '" stroke-width="' + s.w + '" stroke-linejoin="round" stroke-linecap="round"' +
          (s.dash ? ' stroke-dasharray="' + s.dash + '"' : "") + "/>";
        s.vals.forEach(function (p, i) {
          if (p) svg += '<circle cx="' + x(i) + '" cy="' + y(p.v) + '" r="4" fill="' + s.color + '" stroke="' + surface + '" stroke-width="2"/>';
        });
      });
      svg += '<rect class="sc-hit" x="' + M.l + '" y="' + M.t + '" width="' + pw + '" height="' + ph + '" fill="transparent"/></svg>';

      var legend = '<div class="sc-legend">' + series.map(function (s) {
        return '<button type="button" data-key="' + esc(s.key) + '" class="' + (hidden[s.key] ? "sc-off" : "") + '">' +
          '<svg width="18" height="10"><line x1="1" x2="17" y1="5" y2="5" stroke="' + s.color + '" stroke-width="' + s.w + '"' +
          (s.dash ? ' stroke-dasharray="4 3"' : "") + "/></svg>" + esc(s.name) + "</button>";
      }).join("") + "</div>";

      chartBox.innerHTML = legend + '<div class="sc-plot" style="position:relative">' + svg +
        '<div class="sc-tip" style="display:none"></div></div>';

      chartBox.querySelectorAll(".sc-legend button").forEach(function (b) {
        b.addEventListener("click", function () {
          var k = b.getAttribute("data-key");
          hidden[k] = !hidden[k];
          drawChart(ms, cells);
        });
      });

      var plot = chartBox.querySelector(".sc-plot"), tip = chartBox.querySelector(".sc-tip");
      var cross = chartBox.querySelector(".sc-cross"), hit = chartBox.querySelector(".sc-hit");
      function move(ev) {
        var r = plot.getBoundingClientRect();
        var px = (ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left;
        var i = ms.length === 1 ? 0 : Math.round(((px - M.l) / pw) * (ms.length - 1));
        i = Math.max(0, Math.min(ms.length - 1, i));
        cross.setAttribute("x1", x(i)); cross.setAttribute("x2", x(i)); cross.setAttribute("visibility", "visible");
        var rows = shown.filter(function (s) { return s.vals[i]; })
          .sort(function (a, b) { return b.vals[i].v - a.vals[i].v; })
          .map(function (s) {
            var p = s.vals[i];
            return '<div><span class="sc-sw" style="background:' + s.color + '"></span>' + esc(s.name) +
              ": <b>" + fmt(p.v) + " zł/m²</b> <span class=\"sc-n\">(" + p.n + plural(p.n) + ")</span></div>";
          });
        tip.innerHTML = "<div class=\"sc-th\">" + monthLabel(ms[i]) + "</div>" + (rows.join("") || "brak danych");
        tip.style.display = "block";
        var left = x(i) + 12;
        if (left + tip.offsetWidth > W) left = x(i) - 12 - tip.offsetWidth;
        tip.style.left = Math.max(0, left) + "px";
        tip.style.top = M.t + "px";
      }
      function leave() { tip.style.display = "none"; cross.setAttribute("visibility", "hidden"); }
      hit.addEventListener("mousemove", move);
      hit.addEventListener("touchstart", move, { passive: true });
      hit.addEventListener("mouseleave", leave);
    }

    function niceStep(raw) {
      var p = Math.pow(10, Math.floor(Math.log10(raw || 1))), f = raw / p;
      return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
    }

    render();
    if (filter) filter.onChange(render);
  }).catch(function (e) {
    box.textContent = "Nie udalo sie policzyc statystyk: " + e;
  });
})();
