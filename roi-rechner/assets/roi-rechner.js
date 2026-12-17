(function () {
  // ===== KONFIGURATION – hier eigene Produkte, Preise und Finanzierungsfaktoren pflegen =====
  // price = UVP netto (€) laut Preisliste 06.07.2026 – NIEMALS Reseller-Preise eintragen, die Datei ist öffentlich lesbar.
  // maint = Wartungsvertrag (€/Monat): 249 € pauschal wie bei Terra Robotics (Stand 10.12.2026).
  // ideal/max = empfohlene bzw. maximale Fläche je Roboter in m², Richtwerte von Terra Robotics; null = keine Angabe.
  // speed = praktische Flächenleistung in m²/h (Richtwert: etwa die Hälfte der theoretischen Herstellerangabe,
  //         beim Phantas die von Gausium genannte Praxisleistung). Dient der Prüfung, ob das Zeitfenster reicht.
  // floors = geeignete Bodenarten: "hart" (Fliesen, PVC, Linoleum), "teppich" (Teppich/gemischt), "industrie" (Beton, Halle).
  //          Richtwerte aus den Herstellerangaben zu den Reinigungsarten (Scheuern, Saugen, Kehren) – bitte bei Bedarf anpassen.
  // Sortiment laut terra-robotics.de, Preise netto (UVP), Stand 17.12.2026. Ikitbot nicht mehr im Programm.
  // speed = praktische Flächenleistung (m²/h), etwa 50 % der Herstellerangabe bzw. die angegebene Praxisleistung.
  // ET1: Pudu-Datenblatt 300–720 m²/h, Laufzeit 2,5–4 h. Vacuum 40: Praxisleistung 350–600 m²/h (Terra).
  // MT1: Herstellerangabe Standard 1.800, Vac 1.400, Max 2.200 m²/h.
  var ROBOTS = [
    { name: "Pudu CC1 2025", price: 18900, maint: 249, ideal: 3000, max: 8000, speed: 350, floors: ["hart", "teppich"], group: "cc1" },
    { name: "Pudu CC1 Pro (grau/gelb)", price: 20000, maint: 249, ideal: 3000, max: 8000, speed: 400, floors: ["hart", "teppich"], group: "cc1" },
    { name: "Pudu CC1 Pro (schwarz)", price: 21000, maint: 249, ideal: 3000, max: 8000, speed: 400, floors: ["hart", "teppich"], group: "cc1" },
    { name: "Pudu CC1 Pro Disc (grün)", price: 20000, maint: 249, ideal: 3000, max: 8000, speed: 400, floors: ["hart"], group: "cc1" },
    { name: "Pudu CC1 Pro Disc (schwarz)", price: 21000, maint: 249, ideal: 3000, max: 8000, speed: 400, floors: ["hart"], group: "cc1" },
    { name: "Pudu ET1", price: 12000, maint: 249, ideal: 1500, max: 3000, speed: 300, floors: ["hart"], group: "et1" },
    { name: "Pudu MT1", price: 17900, maint: 249, ideal: 10000, max: 20000, speed: 900, floors: ["industrie"], group: "mt1" },
    { name: "Pudu MT1 Vac", price: 17900, maint: 249, ideal: 8000, max: 16000, speed: 700, floors: ["industrie", "hart"], group: "mt1" },
    { name: "Pudu MT1 Max", price: 23000, maint: 249, ideal: 12000, max: 25000, speed: 1100, floors: ["industrie"], group: "mt1" },
    { name: "Pudu BG1 Pro", price: 29500, maint: 249, ideal: 10000, max: 20000, speed: 1000, floors: ["hart", "industrie"], group: "bg1" },
    { name: "Gausium Phantas", price: 12999, maint: 249, ideal: 1500, max: 4000, speed: 500, floors: ["hart", "teppich"], group: "phantas" },
    { name: "Gausium Vacuum 40", price: 24999, maint: 249, ideal: 3000, max: 8000, speed: 450, floors: ["teppich", "hart"], group: "vc40" },
    { name: "Gausium Beetle Pro", price: 15999, maint: 249, ideal: 12000, max: 30000, speed: 1500, floors: ["hart"], group: "beetle" },
    { name: "Gausium Beetle V2.0", price: 19999, maint: 249, ideal: 12000, max: 30000, speed: 1500, floors: ["hart"], group: "beetle" },
    { name: "Gausium Mira", price: 17999, maint: 249, ideal: 3000, max: 8000, speed: 1000, floors: ["hart"], group: "mira" },
    { name: "Gausium Scrubber 50 Pro – Scheibenbürste", price: 29000, maint: 249, ideal: 5000, max: 12000, speed: 600, floors: ["hart", "industrie"], group: "s50" },
    { name: "Gausium Scrubber 50 Pro – Walzenbürste", price: 29000, maint: 249, ideal: 5000, max: 12000, speed: 600, floors: ["hart", "industrie"], group: "s50" },
    { name: "Gausium Omnie – Scheibenbürste", price: 29000, maint: 249, ideal: 5000, max: 12000, speed: 600, floors: ["hart", "industrie"], group: "s50" },
    { name: "Gausium Omnie – Walzenbürste", price: 29000, maint: 249, ideal: 5000, max: 12000, speed: 600, floors: ["hart", "industrie"], group: "s50" },
    { name: "Gausium Marvel", price: 32999, maint: 249, ideal: 12000, max: 30000, speed: 1500, floors: ["hart", "industrie"], group: "marvel" },
    { name: "Gausium Marvel (IEC-Version)", price: 33999, maint: 249, ideal: 12000, max: 30000, speed: 1500, floors: ["hart", "industrie"], group: "marvel" },
    { name: "Gausium Scrubber 75", price: 48999, maint: 249, ideal: 15000, max: 30000, speed: 1200, floors: ["hart", "industrie"], group: "s75" }
  ];
  // groups = für welche Roboter-Gruppen die Station passt
  var STATIONS = [
    { name: "Ohne Service-Station", price: 0, groups: null },
    { name: "Pudu CC1 Ladestation", price: 878, groups: ["cc1"] },
    { name: "Pudu CC1 Docking Station", price: 1460, groups: ["cc1"] },
    { name: "Pudu CC1 selbstreinigende Docking Station", price: 2500, groups: ["cc1"] },
    { name: "Pudu MT1 Ladestation", price: 878, groups: ["mt1"] },
    { name: "Pudu MT1 Station mit automatischer Entleerung", price: 2467, groups: ["mt1"] },
    { name: "Pudu BG1 Docking Station", price: 2398, groups: ["bg1"] },
    { name: "Gausium Ladedock CD-04 (Phantas)", price: 1000, groups: ["phantas", "beetle"] },
    { name: "Gausium Workstation WS-03 (Phantas)", price: 2000, groups: ["phantas"] },
    { name: "Gausium Workstation Mira", price: 3000, groups: ["mira"] },
    { name: "Gausium Ladestation CD-01 (Scrubber 50/Omnie)", price: 2000, groups: ["s50"] },
    { name: "Gausium Workstation WS-01 (Scrubber 50/Omnie)", price: 3000, groups: ["s50"] },
    { name: "Gausium Workstation Marvel", price: 4000, groups: ["marvel"] },
    { name: "Gausium Workstation WS-02 (Scrubber 75)", price: 6000, groups: ["s75"] },
    { name: "Gausium mobiler Wassertank MS-01", price: 1000, groups: ["phantas", "beetle", "mira", "s50", "marvel", "s75"] }
  ];
  // Leasing: Mietsätze in % pro Monat laut Mercator-Leasing, Stand 10.12.2026, monatlich im Voraus.
  // Der Satz hängt vom gesamten Objektwert (netto) ab: Spalte i gilt ab TIERS[i] €.
  // Mietkauf ist dort nicht gelistet ("im Partner Portal kalkulieren") und fehlt deshalb bewusst.
  var TIERS = [400, 2501, 5001, 12501, 25001, 50001];
  var FINANCING = [
    { name: "Leasing 24 Monate", months: 24, rates: [4.78, 4.56, 4.53, 4.50, 4.47, 4.46] },
    { name: "Leasing 36 Monate", months: 36, rates: [3.30, 3.14, 3.12, 3.11, 3.09, 3.07] },
    { name: "Leasing 48 Monate", months: 48, rates: [2.63, 2.45, 2.42, 2.39, 2.38, 2.36] },
    { name: "Leasing 60 Monate", months: 60, rates: [2.19, 2.06, 1.98, 1.97, 1.96, 1.93] },
    { name: "Leasing 72 Monate", months: 72, rates: [1.91, 1.81, 1.73, 1.73, 1.71, 1.68] },
    { name: "Kauf (5 Jahre Nutzung)", months: 60, rates: null }
  ];
  // Laufende Kosten je Roboter und Monat für Strom, Pads, Bürsten, Filter und Verschleißteile (Richtwert, bitte prüfen).
  var RUN_COST = 50;
  // Branchen-Voreinstellungen (Richtwerte): Fläche, Reinigungstage pro Woche, Reinigungen pro Tag,
  // manuelle Reinigungsleistung in m²/h und typische Bodenart.
  var PRESETS = [
    { name: "Eigene Werte" },
    { name: "Büro / Verwaltung", area: 1500, days: 5, perday: 1, perf: 250, floor: "teppich" },
    { name: "Supermarkt / Einzelhandel", area: 2500, days: 6, perday: 1, perf: 500, floor: "hart" },
    { name: "Lager / Logistik", area: 8000, days: 5, perday: 1, perf: 1000, floor: "industrie" },
    { name: "Produktion / Industrie", area: 5000, days: 5, perday: 1, perf: 800, floor: "industrie" },
    { name: "Hotel / Gastronomie", area: 1200, days: 7, perday: 1, perf: 250, floor: "teppich" },
    { name: "Klinik / Pflege", area: 3000, days: 7, perday: 2, perf: 250, floor: "hart" },
    { name: "Schule / Bildung", area: 3000, days: 5, perday: 1, perf: 300, floor: "hart" },
    { name: "Flughafen / Bahnhof / Einkaufszentrum", area: 10000, days: 7, perday: 2, perf: 800, floor: "hart" }
  ];
  var FLOORS = { hart: "Hartboden", teppich: "Teppich / gemischt", industrie: "Industrieboden" };
  var CONTACT = "t.krueger@reese-gmbh.de"; // Empfänger, falls das Anfrageformular nicht erreichbar ist (mailto)
  var DEFAULTS = { area: 1000, days: 5, perday: 1, perf: 400, rate: 23, opex: 300, rest: 100, auto: 70, window: 8,
                   floor: "hart", count: 1, robot: 0, fin: 2, zins: 5, rv: 10 };
  // ==========================================================================================

  var root = document.getElementById("roi-calc");
  if (!root) return;
  var CFG = window.ROI_RECHNER || {}; // von WordPress: REST-URL für Anfrage und Statistik
  var $ = function (id) { return document.getElementById(id); };
  var eur = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  var num = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 });
  var m2 = function (v) { return num.format(v) + " m²"; };
  var WEEKS = 52 / 12; // Wochen pro Monat
  var SLIDERS = ["area", "perf", "rate", "opex", "rest", "auto", "window", "zins", "rv"];
  var last = null; // letztes Rechenergebnis (für PDF, Vergleich, Anfrage)

  // ---------- Statistik (ohne Cookies, ohne personenbezogene Daten) ----------
  var sent = {};
  function track(name, once) {
    if (once && sent[name]) return;
    sent[name] = true;
    try {
      if (window.dataLayer && window.dataLayer.push) window.dataLayer.push({ event: "roi_" + name });
      if (window._paq && window._paq.push) window._paq.push(["trackEvent", "ROI-Rechner", name]);
      if (CFG.rest && navigator.sendBeacon) {
        navigator.sendBeacon(CFG.rest + "event", new Blob([JSON.stringify({ event: name })], { type: "application/json" }));
      }
    } catch (e) { /* Statistik darf den Rechner nie stören */ }
  }

  // ---------- Auswahllisten ----------
  function options(list, label, keep) {
    return list.map(function (x, i) { return keep && !keep(x) ? "" : '<option value="' + i + '">' + label(x) + "</option>"; }).join("");
  }
  $("preset").innerHTML = options(PRESETS, function (p) { return p.name; });
  $("floor").innerHTML = Object.keys(FLOORS).map(function (k) { return '<option value="' + k + '">' + FLOORS[k] + "</option>"; }).join("");
  $("robot").innerHTML = options(ROBOTS, function (r) { return r.name; });
  $("fin").innerHTML = options(FINANCING, function (f) { return f.name; });
  // Nur Stationen anbieten, die zum gewählten Roboter passen
  function fillStations(keepIndex) {
    var g = ROBOTS[$("robot").value].group;
    $("station").innerHTML = options(STATIONS, function (s) { return s.name + (s.price ? " (+" + eur.format(s.price) + ")" : ""); },
      function (s) { return !s.groups || s.groups.indexOf(g) >= 0; });
    if (keepIndex != null && $("station").querySelector('option[value="' + keepIndex + '"]')) $("station").value = keepIndex;
  }

  // ---------- Werte lesen und setzen ----------
  // Eingaben auf die min/max-Grenzen des Felds begrenzen (leer oder ungültig → Minimum bzw. 0)
  function val(id) {
    var el = $(id), v = parseFloat(String(el.value).replace(",", ".")), lo = parseFloat(el.min), hi = parseFloat(el.max);
    if (!isFinite(v)) v = 0;
    if (isFinite(lo)) v = Math.max(lo, v); else v = Math.max(0, v);
    return isFinite(hi) ? Math.min(hi, v) : v;
  }
  function paint(k) {
    var r = $(k + "-r");
    if (r) r.style.setProperty("--p", Math.max(0, Math.min(100, (r.value - r.min) / (r.max - r.min) * 100)) + "%");
  }
  function set(k, v) {
    if (!$(k)) return;
    $(k).value = v;
    if ($(k + "-r")) { $(k + "-r").value = v; paint(k); }
  }

  SLIDERS.forEach(function (k) {
    var n = $(k), r = $(k + "-r");
    set(k, DEFAULTS[k]);
    r.addEventListener("input", function () { n.value = r.value; paint(k); changed(); });
    n.addEventListener("input", function () { r.value = n.value; paint(k); changed(); });
    n.addEventListener("change", function () { n.value = val(k); r.value = n.value; paint(k); });
  });
  ["days", "count"].forEach(function (k) { set(k, DEFAULTS[k]); });
  $("perday").value = DEFAULTS.perday;
  $("floor").value = DEFAULTS.floor;
  $("robot").value = DEFAULTS.robot;
  $("fin").value = DEFAULTS.fin;
  fillStations();

  document.querySelectorAll("#roi-calc .stepper button").forEach(function (b) {
    b.addEventListener("click", function () {
      var input = b.parentNode.querySelector("input");
      input.value = Math.min(+input.max, Math.max(+input.min, (+input.value || +input.min) + +b.dataset.step));
      if (input.id === "days") $("preset").value = 0;
      changed();
    });
  });
  ["days", "count"].forEach(function (k) {
    $(k).addEventListener("change", function () { $(k).value = Math.round(val(k)); changed(); });
  });
  ["area", "perf", "days", "perday", "floor"].forEach(function (k) {
    // Wer Branchenwerte von Hand ändert, rechnet mit eigenen Werten
    $(k).addEventListener("input", function () { $("preset").value = 0; });
    if ($(k + "-r")) $(k + "-r").addEventListener("input", function () { $("preset").value = 0; });
  });
  $("robot").addEventListener("change", function () { fillStations(); changed(); });
  ["station", "fin", "count", "perday", "floor"].forEach(function (k) { $(k).addEventListener("input", changed); });
  $("preset").addEventListener("change", function () {
    var p = PRESETS[$("preset").value];
    if (!p.area) return;
    set("area", p.area); set("days", p.days); set("perf", p.perf);
    $("perday").value = p.perday; $("floor").value = p.floor;
    track("preset");
    changed();
  });

  function changed() { track("calc", true); calc(); }

  // ---------- Finanzierung ----------
  // Mietsatz-Staffel nach Objektwert; unter 400 € gilt die erste Spalte
  function leaseRate(f, total) { var i = 0; while (i + 1 < TIERS.length && total >= TIERS[i + 1]) i++; return f.rates[i]; }
  // Monatliche Kapitalkosten für einen Betrag; total = gesamter finanzierter Objektwert.
  // Kauf: Annuität mit Kalkulationszins und Restwert am Ende der Nutzungsdauer.
  function monthly(amount, f, total, zins, rv) {
    if (f.rates) return amount * leaseRate(f, total) / 100;
    var i = zins / 100 / 12, n = f.months, rest = amount * rv / 100;
    if (i === 0) return (amount - rest) / n;
    return (amount - rest / Math.pow(1 + i, n)) * i / (1 - Math.pow(1 + i, -n));
  }

  // ---------- Kernrechnung ----------
  function compute(o) {
    var robot = ROBOTS[o.robot], station = STATIONS[o.station], fin = FINANCING[o.fin];
    var freq = o.days * WEEKS * o.perday;          // Reinigungen pro Monat
    var hours = o.area * freq / Math.max(1, o.perf); // heutige Reinigungsstunden pro Monat
    var current = hours * o.rate + o.opex;
    var invest = (robot.price + station.price) * o.count;
    var finRobot = monthly(robot.price * o.count, fin, invest, o.zins, o.rv);
    var finStation = monthly(station.price * o.count, fin, invest, o.zins, o.rv);
    var maint = robot.maint * o.count;
    var run = RUN_COST * o.count;
    var freeHours = hours * o.auto / 100;            // übernimmt der Roboter
    var manualHours = hours - freeHours;             // bleibt von Hand (Ecken, Treppen, Nachreinigung)
    var manual = manualHours * o.rate;
    var running = maint + run + manual + o.rest;     // laufende Kosten mit Roboter ohne Kapitalkosten
    var newCost = finRobot + finStation + running;
    var save = current - newCost;
    var opSave = current - running;                  // Ersparnis ohne Kapitalkosten
    var buy = !fin.rates;
    var residual = buy ? invest * o.rv / 100 : 0;
    // Kumulierte Kosten Monat für Monat (Kauf: Zahlung zu Beginn, Leasing: Raten im Voraus)
    var series = [], m;
    for (m = 0; m <= fin.months; m++) {
      series.push({ m: m, today: current * m,
        robot: buy ? (m ? invest + running * m : 0) : (finRobot + finStation + running) * m });
    }
    var payback = buy ? (opSave > 0 ? invest / opSave : Infinity) : (save > 0 ? 0 : Infinity);
    var termSave = buy ? opSave * fin.months - invest + residual : save * fin.months;
    // Roboter-Laufzeit pro Reinigung gegen das Zeitfenster
    var runtime = o.area * o.auto / 100 / (robot.speed * o.count);
    return { robot: robot, station: station, fin: fin, freq: freq, hours: hours, current: current, invest: invest,
      finRobot: finRobot, finStation: finStation, maint: maint, run: run, freeHours: freeHours, manualHours: manualHours,
      manual: manual, rest: o.rest, newCost: newCost, save: save, opSave: opSave, buy: buy, residual: residual,
      series: series, payback: payback, termSave: termSave, runtime: runtime, o: o };
  }

  function inputs() {
    return { area: val("area"), days: Math.round(val("days")), perday: +$("perday").value || 1, perf: val("perf"),
      rate: val("rate"), opex: val("opex"), rest: val("rest"), auto: val("auto"), window: val("window"),
      floor: $("floor").value, count: Math.round(val("count")), robot: +$("robot").value, station: +$("station").value,
      fin: +$("fin").value, zins: val("zins"), rv: val("rv"), preset: +$("preset").value };
  }

  // ---------- Modell-Empfehlung ----------
  // Je Robotergruppe das günstigste Modell, das zur Bodenart passt; Anzahl so, dass Fläche und Zeitfenster reichen.
  function recommend(o) {
    var best = null, seen = {};
    ROBOTS.forEach(function (r, i) {
      if (r.floors.indexOf(o.floor) < 0 || !r.ideal) return;
      var key = r.group || r.name;
      if (seen[key] && ROBOTS[seen[key]].price <= r.price) return;
      seen[key] = i;
    });
    Object.keys(seen).forEach(function (key) {
      var i = seen[key], r = ROBOTS[i];
      var n = Math.max(1, Math.ceil(o.area / r.ideal));
      while (n < 50 && o.area * o.auto / 100 / (r.speed * n) > o.window) n++;
      var x = compute(Object.assign({}, o, { robot: i, station: 0, count: n }));
      if (!best || x.newCost < best.cost) best = { index: i, count: n, cost: x.newCost };
    });
    return best;
  }

  // ---------- Ausgabe ----------
  function txt(id, s) { if ($(id)) $(id).textContent = s; }
  function months(v) { return num.format(v) + (v === 1 ? " Monat" : " Monate"); }

  function calc() {
    var o = inputs(), x = compute(o);
    last = x;
    var robot = x.robot, fin = x.fin;
    $("buy-opts").hidden = !x.buy;

    txt("robot-info", "Kaufpreis " + eur.format(robot.price) +
      (robot.ideal ? " · ideal bis " + m2(robot.ideal) + ", max. " + m2(robot.max) + " je Roboter" : "") +
      " · geeignet für " + robot.floors.map(function (f) { return FLOORS[f]; }).join(", "));
    txt("o-freq", "= " + num.format(x.freq) + " Reinigungen pro Monat");
    txt("o-hours", num.format(x.hours) + " Std.");
    txt("o-current", eur.format(x.current));
    txt("l-fin", x.buy ? "Kapitalkosten Roboter / Monat" : "Leasingrate Roboter / Monat");
    txt("o-fin", eur.format(x.finRobot));
    txt("o-station", eur.format(x.finStation));
    txt("o-maint", eur.format(x.maint));
    txt("o-run", eur.format(x.run));
    txt("l-manual", "Restliche Handreinigung (" + num.format(x.manualHours) + " Std.) / Monat");
    txt("o-manual", eur.format(x.manual));
    txt("o-rest", eur.format(x.rest));
    txt("o-new", eur.format(x.newCost));
    txt("o-save", eur.format(x.save));
    $("o-save").classList.toggle("neg", x.save < 0);
    txt("o-year", eur.format(x.save * 12));
    txt("l-term", x.buy ? "Ersparnis über 5 Jahre (inkl. Kauf und Restwert)" : "Ersparnis über die Laufzeit (" + fin.months + " Monate)");
    txt("o-term", eur.format(x.termSave));
    txt("o-pct", x.current > 0 ? Math.round(x.save / x.current * 100) + " %" : "–");
    txt("l-payback", x.buy ? "Amortisation des Kaufpreises" : "Wirtschaftlich ab");
    txt("o-payback", x.buy ? (isFinite(x.payback) ? months(Math.ceil(x.payback)) : "nicht absehbar")
                           : (x.save > 0 ? "sofort" : "nicht in der Laufzeit"));
    txt("o-free", num.format(x.freeHours) + " Std. / Monat");
    txt("o-free-hint", "≈ " + num.format(x.freeHours * 12) + " Std. im Jahr, die Ihr Team für andere Aufgaben nutzen kann");
    txt("o-runtime", num.format(x.runtime) + " Std.");
    txt("o-cap", robot.ideal ? "bis " + m2(robot.ideal * o.count) : "auf Anfrage");

    // Hinweise: Fläche, Zeitfenster, Bodenart
    var warn = [];
    if (robot.max && o.area > robot.max * o.count)
      warn.push("Ihre Fläche übersteigt die maximale Empfehlung von " + m2(robot.max * o.count) + ". Wählen Sie mehr Roboter oder ein größeres Modell.");
    if (x.runtime > o.window)
      warn.push("Die Roboter brauchen etwa " + num.format(x.runtime) + " Std. pro Reinigung, Ihr Zeitfenster hat " + num.format(o.window) + " Std. Mehr Roboter oder ein leistungsstärkeres Modell schaffen das.");
    if (robot.floors.indexOf(o.floor) < 0)
      warn.push("Der " + robot.name + " ist für " + FLOORS[o.floor] + " nur eingeschränkt geeignet.");
    $("o-warn").hidden = !warn.length;
    $("o-warn").innerHTML = warn.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("");

    // Empfehlung
    var rec = recommend(o);
    if (!rec) {
      $("reco").hidden = true;
    } else {
      $("reco").hidden = false;
      var same = rec.index === o.robot && rec.count === o.count;
      txt("reco-text", "Für " + m2(o.area) + " " + FLOORS[o.floor] + " passt am wirtschaftlichsten: " +
        rec.count + " × " + ROBOTS[rec.index].name + (same ? " (Ihre aktuelle Auswahl)." : "."));
      $("reco-apply").hidden = same;
      $("reco-apply").onclick = function () {
        $("robot").value = rec.index; fillStations(); set("count", rec.count); track("reco_apply"); calc();
      };
    }

    drawChart(x);
    renderCompare();
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  // ---------- Diagramm: kumulierte Kosten heute vs. mit Roboter ----------
  // Breite folgt dem Platz (1 SVG-Einheit = 1 Pixel), damit die Schrift auf dem Handy lesbar bleibt
  var W = 640, H = 260, P = { l: 64, r: 112, t: 16, b: 34 };
  function kEur(v) { return Math.abs(v) >= 1000 ? num.format(Math.round(v / 1000)) + " T€" : eur.format(v); }
  function niceMax(v) {
    var p = Math.pow(10, Math.floor(Math.log10(Math.max(v, 1)))), s = [1, 1.2, 1.6, 2, 2.4, 3, 4, 5, 6, 8, 10];
    for (var i = 0; i < s.length; i++) if (s[i] * p >= v) return s[i] * p;
    return 10 * p;
  }
  function drawChart(x) {
    var svg = $("chart-svg");
    if (!svg) return;
    var s = x.series, n = x.fin.months;
    W = Math.max(300, Math.min(860, Math.round(svg.parentNode.clientWidth || 640)));
    H = W < 480 ? 220 : 260;
    P = W < 480 ? { l: 52, r: 88, t: 16, b: 30 } : { l: 64, r: 112, t: 16, b: 34 };
    var top = niceMax(Math.max(s[n].today, s[n].robot, 1));
    var px = function (m) { return P.l + (W - P.l - P.r) * m / n; };
    var py = function (v) { return P.t + (H - P.t - P.b) * (1 - v / top); };
    var line = function (k) { return s.map(function (d, i) { return (i ? "L" : "M") + px(d.m).toFixed(1) + " " + py(d[k]).toFixed(1); }).join(""); };
    var g = "";
    for (var i = 0; i <= 4; i++) {
      var v = top * i / 4;
      g += '<line class="grid" x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + py(v) + '" y2="' + py(v) + '"/>' +
           '<text class="axis" x="' + (P.l - 8) + '" y="' + (py(v) + 4) + '" text-anchor="end">' + kEur(v) + "</text>";
    }
    for (var m = 0; m <= n; m += (W < 480 && n > 36 ? 24 : 12)) {
      g += '<text class="axis" x="' + px(m) + '" y="' + (H - P.b + 20) + '" text-anchor="middle">' + (m ? m / 12 + " J." : "Start") + "</text>";
    }
    // Break-even: erster Monat, ab dem der Roboter insgesamt günstiger ist
    var be = null;
    for (m = 1; m <= n; m++) if (s[m].robot <= s[m].today) { be = m; break; }
    if (be) {
      g += '<line class="be" x1="' + px(be) + '" x2="' + px(be) + '" y1="' + P.t + '" y2="' + (H - P.b) + '"/>' +
           '<text class="be-label" x="' + (px(be) + 6) + '" y="' + (P.t + 12) + '">' + (be === 1 ? "ab Monat 1 im Plus" : "Break-even Monat " + be) + "</text>";
    }
    var yT = py(s[n].today), yR = py(s[n].robot);
    if (Math.abs(yT - yR) < 16) { var mid = (yT + yR) / 2, d = yT < yR ? -8 : 8; yT = mid + d; yR = mid - d; }
    g += '<path class="l-today" d="' + line("today") + '"/>' +
         '<path class="l-robot" d="' + line("robot") + '"/>' +
         '<text class="end-label" x="' + (W - P.r + 8) + '" y="' + (yT + 4) + '">Heute</text>' +
         '<text class="end-label robot" x="' + (W - P.r + 8) + '" y="' + (yR + 4) + '">Mit Roboter</text>' +
         '<line class="hover-line" id="chart-hl" x1="0" x2="0" y1="' + P.t + '" y2="' + (H - P.b) + '" visibility="hidden"/>' +
         '<circle class="hover-dot" id="chart-d1" r="4" visibility="hidden"/><circle class="hover-dot robot" id="chart-d2" r="4" visibility="hidden"/>' +
         '<rect class="hit" x="' + P.l + '" y="' + P.t + '" width="' + (W - P.l - P.r) + '" height="' + (H - P.t - P.b) + '"/>';
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = g;
    txt("chart-caption", "Kumulierte Kosten über " + n + " Monate (" + x.fin.name + "). " +
      (be ? (be === 1 ? "Mit Roboter sparen Sie ab dem ersten Monat." : "Ab Monat " + be + " ist der Roboter insgesamt günstiger.")
          : "Innerhalb dieses Zeitraums rechnet sich der Roboter mit diesen Werten nicht."));

    // Tabellenansicht (jährlich)
    var rows = "";
    for (m = 12; m <= n; m += 12) rows += "<tr><td>" + m / 12 + ". Jahr</td><td>" + eur.format(s[m].today) + "</td><td>" + eur.format(s[m].robot) + "</td><td>" + eur.format(s[m].today - s[m].robot) + "</td></tr>";
    $("chart-table").innerHTML = "<thead><tr><th>Ende</th><th>Heute</th><th>Mit Roboter</th><th>Differenz</th></tr></thead><tbody>" + rows + "</tbody>";

    // Tooltip
    var tip = $("chart-tip"), hit = svg.querySelector(".hit");
    function move(ev) {
      var r = svg.getBoundingClientRect(), xPos = (ev.clientX - r.left) / r.width * W;
      var mm = Math.max(0, Math.min(n, Math.round((xPos - P.l) / (W - P.l - P.r) * n))), d = s[mm];
      ["chart-hl", "chart-d1", "chart-d2"].forEach(function (id) { $(id).setAttribute("visibility", "visible"); });
      $("chart-hl").setAttribute("x1", px(mm)); $("chart-hl").setAttribute("x2", px(mm));
      $("chart-d1").setAttribute("cx", px(mm)); $("chart-d1").setAttribute("cy", py(d.today));
      $("chart-d2").setAttribute("cx", px(mm)); $("chart-d2").setAttribute("cy", py(d.robot));
      tip.innerHTML = "<b>Monat " + mm + "</b><span>Heute: " + eur.format(d.today) + "</span><span>Mit Roboter: " + eur.format(d.robot) +
        "</span><span>Differenz: " + eur.format(d.today - d.robot) + "</span>";
      tip.hidden = false;
      var left = px(mm) / W * r.width;
      tip.style.left = Math.min(r.width - tip.offsetWidth, Math.max(0, left - tip.offsetWidth / 2)) + "px";
    }
    function leave() {
      tip.hidden = true;
      ["chart-hl", "chart-d1", "chart-d2"].forEach(function (id) { $(id).setAttribute("visibility", "hidden"); });
    }
    hit.addEventListener("pointermove", move);
    hit.addEventListener("pointerdown", move);
    hit.addEventListener("pointerleave", leave);
  }

  // ---------- Szenarien vergleichen ----------
  var scenarios = [];
  function snapshot(x) {
    return { robot: x.o.count + " × " + x.robot.name, station: x.station.name, fin: x.fin.name, newCost: x.newCost, save: x.save,
      term: x.termSave, termLabel: x.buy ? "5 Jahre" : x.fin.months + " Monate",
      payback: x.buy ? (isFinite(x.payback) ? months(Math.ceil(x.payback)) : "–") : (x.save > 0 ? "ab Monat 1" : "–"),
      runtime: num.format(x.runtime) + " Std." };
  }
  $("btn-compare").addEventListener("click", function () {
    if (!last) return;
    scenarios.push(snapshot(last));
    if (scenarios.length > 3) scenarios.shift();
    track("compare");
    renderCompare();
    $("compare").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  function renderCompare() {
    var box = $("compare");
    if (!scenarios.length || !last) { box.hidden = true; return; }
    box.hidden = false;
    var cols = scenarios.map(function (s, i) { return { t: "Szenario " + (i + 1), s: s, i: i }; });
    cols.push({ t: "Aktuelle Eingabe", s: snapshot(last), cur: true });
    var row = function (label, f) {
      return "<tr><th scope=\"row\">" + label + "</th>" + cols.map(function (c) { return "<td" + (c.cur ? ' class="cur"' : "") + ">" + f(c.s) + "</td>"; }).join("") + "</tr>";
    };
    $("compare-table").innerHTML =
      "<thead><tr><th></th>" + cols.map(function (c) {
        return "<th" + (c.cur ? ' class="cur"' : "") + ">" + c.t + (c.cur ? "" : ' <button type="button" class="x" data-del="' + c.i + '" aria-label="' + c.t + ' entfernen">×</button>') + "</th>";
      }).join("") + "</tr></thead><tbody>" +
      row("Roboter", function (s) { return esc(s.robot); }) +
      row("Service-Station", function (s) { return esc(s.station); }) +
      row("Finanzierung", function (s) { return esc(s.fin); }) +
      row("Neue Kosten / Monat", function (s) { return eur.format(s.newCost); }) +
      row("Ersparnis / Monat", function (s) { return "<b>" + eur.format(s.save) + "</b>"; }) +
      row("Ersparnis gesamt", function (s) { return eur.format(s.term) + " <small>(" + s.termLabel + ")</small>"; }) +
      row("Amortisation", function (s) { return s.payback; }) +
      row("Laufzeit pro Reinigung", function (s) { return s.runtime; }) + "</tbody>";
    box.querySelectorAll("[data-del]").forEach(function (b) {
      b.addEventListener("click", function () { scenarios.splice(+b.dataset.del, 1); renderCompare(); });
    });
  }

  // ---------- Teilbarer Link ----------
  var KEYS = { a: "area", d: "days", pd: "perday", pf: "perf", r: "rate", o: "opex", re: "rest", au: "auto", w: "window",
               fl: "floor", c: "count", rb: "robot", st: "station", f: "fin", z: "zins", rv: "rv", b: "preset" };
  function shareUrl() {
    var o = inputs(), q = Object.keys(KEYS).map(function (k) { return k + "=" + encodeURIComponent(o[KEYS[k]]); }).join("&");
    return location.href.split(/[?#]/)[0] + "?" + q + "#roi-calc";
  }
  function applyUrl() {
    var p = new URLSearchParams(location.search);
    if (!p.has("a")) return;
    Object.keys(KEYS).forEach(function (k) {
      if (!p.has(k)) return;
      var id = KEYS[k], v = p.get(k);
      if (id === "robot" && ROBOTS[+v]) { $("robot").value = +v; fillStations(); }
      else if (id === "station") fillStations(+v);
      else if (id === "fin" && FINANCING[+v]) $("fin").value = +v;
      else if (id === "preset" && PRESETS[+v]) $("preset").value = +v;
      else if (id === "floor" && FLOORS[v]) $("floor").value = v;
      else if (id === "perday" && ["1", "2", "3"].indexOf(v) >= 0) $("perday").value = v;
      else if (SLIDERS.indexOf(id) >= 0 || id === "days" || id === "count") { set(id, v); set(id, val(id)); }
    });
  }
  $("btn-share").addEventListener("click", function () {
    var url = shareUrl(), status = $("share-status");
    function done(ok) {
      status.textContent = ok ? "Link kopiert. Er enthält nur Ihre Rechner-Eingaben." : "Link zum Kopieren:";
      $("share-url").hidden = ok; $("share-url").value = url;
      if (!ok) { $("share-url").focus(); $("share-url").select(); }
    }
    var settled = false, finish = function (ok) { if (!settled) { settled = true; done(ok); } };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(function () { finish(true); }, function () { finish(false); });
      setTimeout(function () { finish(false); }, 1500); // falls der Browser nicht antwortet
    } else finish(false);
    track("share");
  });

  // ---------- PDF-Auswertung (Druckansicht, im Druckdialog "Als PDF speichern") ----------
  function report(x) {
    var o = x.o, date = new Date().toLocaleDateString("de-DE");
    var tr = function (a, b) { return "<tr><td>" + a + "</td><td>" + b + "</td></tr>"; };
    var chart = $("chart-svg") ? $("chart-svg").outerHTML.replace('id="chart-svg"', "") : "";
    return '<div class="rp-head">' + ($("roi-print").dataset.logo ? '<img src="' + esc($("roi-print").dataset.logo) + '" alt="Reese GmbH">' : "") +
      "<div><h1>ROI-Auswertung Reinigungsroboter</h1><p>Erstellt am " + date + " auf roboter38.de · alle Preise netto zzgl. MwSt.</p></div></div>" +
      '<div class="rp-hero"><div><span>Ersparnis pro Monat</span><b>' + eur.format(x.save) + "</b></div><div><span>pro Jahr</span><b>" + eur.format(x.save * 12) +
      "</b></div><div><span>" + (x.buy ? "Amortisation" : "Wirtschaftlich ab") + "</span><b>" + $("o-payback").textContent + "</b></div><div><span>Freie Stunden</span><b>" +
      num.format(x.freeHours) + " Std./Monat</b></div></div>" +
      '<div class="rp-cols"><table><caption>Ihre Eingaben</caption>' +
      (o.preset ? tr("Branche", esc(PRESETS[o.preset].name)) : "") +
      tr("Fläche", m2(o.area) + " " + FLOORS[o.floor]) +
      tr("Reinigungen", o.days + " Tage/Woche × " + o.perday + " pro Tag = " + num.format(x.freq) + " / Monat") +
      tr("Manuelle Leistung", num.format(o.perf) + " m²/h") + tr("Stundensatz", eur.format(o.rate) + " /h") +
      tr("Maschinen-/Betriebskosten heute", eur.format(o.opex) + " / Monat") +
      tr("Anteil Roboter", num.format(o.auto) + " %") + tr("Zeitfenster pro Reinigung", num.format(o.window) + " Std.") +
      tr("Roboter", o.count + " × " + esc(x.robot.name)) + tr("Service-Station", esc(x.station.name)) +
      tr("Finanzierung", esc(x.fin.name) + (x.buy ? " (Zins " + num.format(o.zins) + " %, Restwert " + num.format(o.rv) + " %)" : "")) +
      '</table><table><caption>Kosten pro Monat</caption>' +
      tr("Reinigungskosten heute (" + num.format(x.hours) + " Std.)", eur.format(x.current)) +
      tr($("l-fin").textContent.replace(" / Monat", ""), eur.format(x.finRobot)) + tr("Service-Station", eur.format(x.finStation)) +
      tr("Wartungsvertrag", eur.format(x.maint)) + tr("Strom und Verschleiß", eur.format(x.run)) +
      tr("Restliche Handreinigung (" + num.format(x.manualHours) + " Std.)", eur.format(x.manual)) +
      tr("Weitere laufende Kosten", eur.format(x.rest)) + '<tr class="sum"><td>Neue Kosten</td><td>' + eur.format(x.newCost) + "</td></tr>" +
      tr($("l-term").textContent, eur.format(x.termSave)) + tr("Roboter-Laufzeit", num.format(x.runtime) + " Std. pro Reinigung") +
      "</table></div>" +
      '<div class="rp-chart"><h2>Kumulierte Kosten</h2>' + chart + "<p>" + esc($("chart-caption").textContent) + "</p></div>" +
      '<p class="rp-note">Unverbindliche Beispielkalkulation; tatsächliche Einsparungen hängen von Fläche, Einsatzzeiten, Reinigungsprozess und Standort ab. ' +
      "Leasing laut Mercator-Leasing (Stand 10.12.2026), vorbehaltlich Bonitätsprüfung.</p>" +
      '<p class="rp-contact">Ihr Ansprechpartner: Tim Krüger · ' + esc(CFG.contact || CONTACT) + " · www.roboter38.de</p>";
  }
  $("btn-pdf").addEventListener("click", function () {
    if (!last) return;
    var rp = $("roi-print");
    rp.innerHTML = report(last);
    if (rp.parentNode !== document.body) document.body.appendChild(rp); // für die Druckansicht direkt unter <body>
    document.documentElement.classList.add("roi-printing");
    track("pdf");
    setTimeout(function () { window.print(); }, 50);
  });
  window.addEventListener("afterprint", function () { document.documentElement.classList.remove("roi-printing"); });

  // ---------- Anfrageformular ----------
  var form = $("lead-form"), openedAt = 0;
  function summaryLines(x) {
    var o = x.o;
    return [
      ["Branche", o.preset ? PRESETS[o.preset].name : "eigene Werte"],
      ["Fläche", m2(o.area) + ", " + FLOORS[o.floor]],
      ["Reinigungen", o.days + " Tage/Woche × " + o.perday + " pro Tag (" + num.format(x.freq) + " pro Monat)"],
      ["Manuelle Leistung / Stundensatz", num.format(o.perf) + " m²/h / " + eur.format(o.rate) + " pro Std."],
      ["Anteil Roboter / Zeitfenster", num.format(o.auto) + " % / " + num.format(o.window) + " Std."],
      ["Roboter", o.count + " × " + x.robot.name],
      ["Service-Station", x.station.name],
      ["Finanzierung", x.fin.name + (x.buy ? " (Zins " + num.format(o.zins) + " %, Restwert " + num.format(o.rv) + " %)" : "")],
      ["Aktuelle Kosten / Monat", eur.format(x.current)],
      ["Neue Kosten / Monat", eur.format(x.newCost)],
      ["Ersparnis / Monat", eur.format(x.save)],
      [$("l-term").textContent, eur.format(x.termSave)],
      [$("l-payback").textContent, $("o-payback").textContent],
      ["Freie Personalstunden", num.format(x.freeHours) + " Std. / Monat"]
    ];
  }
  function mailtoHref(x, extra) {
    return "mailto:" + CONTACT + "?subject=" + encodeURIComponent("Anfrage Reinigungsroboter: " + x.robot.name) +
      "&body=" + encodeURIComponent("Guten Tag,\n\nich interessiere mich für eine Beratung zu folgender Berechnung:\n\n" +
      summaryLines(x).map(function (l) { return l[0] + ": " + l[1]; }).join("\n") + "\n\n" + (extra || "Firma:\nAnsprechpartner:\nTelefon:\n") + "\nMit freundlichen Grüßen");
  }
  $("cta").addEventListener("click", function (e) {
    e.preventDefault();
    $("lead").hidden = false;
    openedAt = Date.now();
    track("lead_open");
    $("lead").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(function () { $("lf-company").focus({ preventScroll: true }); }, 400);
  });
  $("lead-close").addEventListener("click", function () { $("lead").hidden = true; $("cta").focus(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var status = $("lead-status"), btn = form.querySelector("button[type=submit]");
    if (!form.reportValidity()) return;
    var data = { company: $("lf-company").value, name: $("lf-name").value, email: $("lf-email").value, phone: $("lf-phone").value,
      message: $("lf-message").value, copy: $("lf-copy").checked, consent: $("lf-consent").checked, website: $("lf-website").value,
      elapsed: Date.now() - openedAt, summary: summaryLines(last), link: shareUrl() };
    if (!CFG.rest) { location.href = mailtoHref(last, "Firma: " + data.company + "\nAnsprechpartner: " + data.name + "\nTelefon: " + data.phone + "\n"); return; }
    btn.disabled = true; status.className = "lead-status"; status.textContent = "Wird gesendet …";
    fetch(CFG.rest + "lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.j && res.j.message);
        form.hidden = true;
        status.className = "lead-status ok";
        status.textContent = "Vielen Dank! Ihre Anfrage ist eingegangen. Wir melden uns in der Regel innerhalb eines Werktags." +
          (data.copy ? " Eine Kopie der Auswertung ist an Ihre E-Mail-Adresse unterwegs." : "");
        track("lead_sent");
      })
      .catch(function (err) {
        btn.disabled = false;
        status.className = "lead-status err";
        status.innerHTML = esc(err && err.message ? err.message : "Das Senden hat nicht geklappt.") +
          ' Schreiben Sie uns gern direkt: <a href="' + esc(mailtoHref(last)) + '">' + esc(CONTACT) + "</a>";
      });
  });

  var resizeTimer, lastWidth = 0;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      var w = $("chart-svg").parentNode.clientWidth;
      if (last && Math.abs(w - lastWidth) > 20) { lastWidth = w; drawChart(last); }
    }, 150);
  });

  // ---------- Start ----------
  applyUrl();
  calc();
  track("view", true);

  // Im iframe: Höhe an die einbettende Seite melden, damit kein innerer Scrollbalken entsteht
  if (window.parent !== window && window.ResizeObserver) {
    new ResizeObserver(function () {
      window.parent.postMessage({ roiCalcHeight: root.offsetTop * 2 + root.offsetHeight }, "*");
    }).observe(root);
  }

  // Selbsttests
  var t = compute({ area: 1000, days: 5, perday: 1, perf: 400, rate: 23, opex: 300, rest: 0, auto: 100, window: 8, floor: "hart",
                    count: 1, robot: 0, station: 0, fin: 2, zins: 5, rv: 10 });
  console.assert(Math.abs(t.current - (1000 * 5 * 52 / 12 / 400 * 23 + 300)) < 0.01, "ROI-Formel stimmt nicht");
  console.assert(Math.abs(t.finRobot - 19000 * 0.0239) < 0.01, "Leasingrate stimmt nicht");
  // Staffel: 19.000 € über 48 Monate → Spalte ab 12.501 € → 2,39 %; 25.001 € → 2,38 %
  console.assert(leaseRate(FINANCING[2], 19000) === 2.39 && leaseRate(FINANCING[2], 25001) === 2.38 && leaseRate(FINANCING[2], 100) === 2.63, "Leasing-Staffel stimmt nicht");
  // Kauf ohne Zins und Restwert = Kaufpreis / 60
  console.assert(Math.abs(monthly(60000, FINANCING[5], 60000, 0, 0) - 1000) < 0.01, "Kauf-Annuität stimmt nicht");
})();
