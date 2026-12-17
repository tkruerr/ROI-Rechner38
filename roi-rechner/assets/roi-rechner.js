(function () {
  // ===== KONFIGURATION – hier eigene Produkte, Preise und Finanzierungsfaktoren pflegen =====
  // price = UVP netto (€) laut Preisliste 06.07.2026 – NIEMALS Reseller-Preise eintragen, die Datei ist öffentlich lesbar.
  // maint = Wartungsvertrag (€/Monat): 249 € pauschal wie bei Terra Robotics (Stand 10.12.2026).
  // ideal/max = empfohlene bzw. maximale Fläche je Roboter in m², Richtwerte von Terra Robotics; null = keine Angabe.
  // shortcut: MT1 Vac/Max wie MT1 Standard angenommen. SH1 und Orionstar vorerst entfernt (keine Wartungs-/Flächendaten).
  var ROBOTS = [
    { name: "Pudu CC1", price: 19000, maint: 249, ideal: 3000, max: 8000, group: "cc1" },
    { name: "Pudu CC1 2025", price: 19000, maint: 249, ideal: 3000, max: 8000, group: "cc1" },
    { name: "Pudu CC1 Pro (grau/gelb)", price: 20000, maint: 249, ideal: 3000, max: 8000, group: "cc1" },
    { name: "Pudu CC1 Pro (schwarz)", price: 21000, maint: 249, ideal: 3000, max: 8000, group: "cc1" },
    { name: "Pudu MT1", price: 17900, maint: 249, ideal: 10000, max: 20000, group: "mt1" },
    { name: "Pudu MT1 Vac", price: 17900, maint: 249, ideal: 10000, max: 20000, group: "mt1" },
    { name: "Pudu MT1 Max", price: 23000, maint: 249, ideal: 10000, max: 20000, group: "mt1" },
    { name: "Pudu BG1 Pro", price: 29500, maint: 249, ideal: 10000, max: 20000, group: "" },
    { name: "Gausium Phantas", price: 12999, maint: 249, ideal: 1500, max: 4000, group: "phantas" },
    { name: "Gausium Phantas Extra", price: 13999, maint: 249, ideal: 1500, max: 4000, group: "phantas" },
    { name: "Gausium Beetle", price: 15999, maint: 249, ideal: 12000, max: 30000, group: "beetle" },
    { name: "Gausium Mira", price: 17999, maint: 249, ideal: 3000, max: 8000, group: "mira" },
    { name: "Gausium Scrubber 50 – Scheibenbürste", price: 29000, maint: 249, ideal: 5000, max: 12000, group: "s50" },
    { name: "Gausium Scrubber 50 – Walzenbürste", price: 29000, maint: 249, ideal: 5000, max: 12000, group: "s50" },
    { name: "Gausium Omnie – Scheibenbürste", price: 29000, maint: 249, ideal: 5000, max: 12000, group: "s50" },
    { name: "Gausium Omnie – Walzenbürste", price: 29000, maint: 249, ideal: 5000, max: 12000, group: "s50" },
    { name: "Gausium Marvel", price: 34999, maint: 249, ideal: 12000, max: 30000, group: "marvel" },
    { name: "Gausium Scrubber 75", price: 48999, maint: 249, ideal: 15000, max: 30000, group: "s75" },
    { name: "Ikitbot S55", price: 16500, maint: 249, ideal: 3000, max: 8000, group: "" },
    { name: "Ikitbot S55 mit UV-Licht", price: 18500, maint: 249, ideal: 3000, max: 8000, group: "" }
  ];
  // groups = für welche Roboter-Gruppen die Station passt
  var STATIONS = [
    { name: "Ohne Service-Station", price: 0, groups: null },
    { name: "Pudu Chargingstation", price: 730,  groups: ["cc1", "mt1"] },
    { name: "Pudu Dockingstation", price: 1460, groups: ["cc1"] },
    { name: "Pudu selbstreinigende Dockingstation (Set)", price: 2500, groups: ["cc1"] },
    { name: "Pudu mobiler Wassertank", price: 1200, groups: ["cc1"] },
    { name: "Gausium Charging Dock", price: 1000, groups: ["phantas", "beetle"] },
    { name: "Gausium Work Station Phantas", price: 2000, groups: ["phantas"] },
    { name: "Gausium Workstation Mira", price: 3000, groups: ["mira"] },
    { name: "Gausium Charging Dock Scrubber 50/Omnie", price: 2000, groups: ["s50"] },
    { name: "Gausium Work Station Scrubber 50/Omnie", price: 4000, groups: ["s50"] },
    { name: "Gausium Workstation Marvel", price: 3000, groups: ["marvel"] },
    { name: "Gausium Work Station Scrubber 75", price: 6000, groups: ["s75"] },
    { name: "Gausium mobiler Wassertank", price: 1000, groups: ["phantas", "beetle", "mira", "s50", "marvel", "s75"] }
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
    { name: "Kauf mit Abschreibung (5 Jahre)", months: 60, rates: null }
  ];
  var CONTACT = "t.krueger@reese-gmbh.de"; // Empfänger für "Jetzt Angebot anfragen"
  var DEFAULTS = { area: 1000, freq: 21.7, perf: 400, rate: 23, opex: 300, rest: 0, count: 1, robot: 0, fin: 2 };
  // ==========================================================================================

  var $ = function (id) { return document.getElementById(id); };
  var eur = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  var num = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 });

  function fill(sel, list, label) {
    sel.innerHTML = list.map(function (x, i) { return '<option value="' + i + '">' + label(x) + '</option>'; }).join("");
  }
  fill($("robot"), ROBOTS, function (r) { return r.name; });
  // Nur Stationen anbieten, die zum gewählten Roboter passen
  function fillStations() {
    var g = ROBOTS[$("robot").value].group;
    $("station").innerHTML = STATIONS.map(function (s, i) {
      return !s.groups || s.groups.indexOf(g) >= 0
        ? '<option value="' + i + '">' + s.name + (s.price ? " (+" + eur.format(s.price) + ")" : "") + '</option>' : "";
    }).join("");
  }
  $("robot").addEventListener("change", function () { fillStations(); calc(); });
  fill($("fin"), FINANCING, function (f) { return f.name; });

  // Slider und Zahlenfeld synchron halten
  ["area", "freq", "perf", "rate", "opex", "rest"].forEach(function (k) {
    var n = $(k), r = $(k + "-r");
    // Füllstand des Reglers (Chrome/Safari kennen kein ::range-progress)
    var paint = function () { r.style.setProperty("--p", (r.value - r.min) / (r.max - r.min) * 100 + "%"); };
    n.value = r.value = DEFAULTS[k]; paint();
    r.addEventListener("input", function () { n.value = r.value; paint(); calc(); });
    n.addEventListener("input", function () { r.value = n.value; paint(); calc(); });
  });
  $("count").value = DEFAULTS.count;
  $("robot").value = DEFAULTS.robot;
  $("fin").value = DEFAULTS.fin;
  fillStations();
  document.querySelectorAll("#roi-calc .stepper button").forEach(function (b) {
    b.addEventListener("click", function () {
      $("count").value = Math.min(50, Math.max(1, (+$("count").value || 1) + +b.dataset.step)); calc();
    });
  });
  ["robot", "station", "fin", "count"].forEach(function (k) { $(k).addEventListener("input", calc); });

  // Monatliche Kapitalkosten für einen Betrag
  // Mietsatz-Staffel nach Objektwert; unter 400 € gilt die erste Spalte
  function rate(f, total) { var i = 0; while (i + 1 < TIERS.length && total >= TIERS[i + 1]) i++; return f.rates[i]; }
  // Monatliche Kapitalkosten für einen Betrag; total = gesamter finanzierter Objektwert
  function monthly(amount, f, total) { return f.rates ? amount * rate(f, total) / 100 : amount / f.months; }

  // Eingaben auf die min/max-Grenzen des Felds begrenzen (leer oder ungültig → Minimum bzw. 0)
  function val(id) {
    var el = $(id), v = parseFloat(el.value), lo = parseFloat(el.min), hi = parseFloat(el.max);
    if (!isFinite(v)) v = 0;
    if (isFinite(lo)) v = Math.max(lo, v); else v = Math.max(0, v);
    return isFinite(hi) ? Math.min(hi, v) : v;
  }

  function calc() {
    var area = val("area"), freq = val("freq"), perf = Math.max(1, val("perf")), rate = val("rate"),
        opex = val("opex"), rest = val("rest"), count = Math.round(val("count"));
    var robot = ROBOTS[$("robot").value], station = STATIONS[$("station").value], fin = FINANCING[$("fin").value];

    var hours = area * freq / perf;
    var current = hours * rate + opex;
    var invest = (robot.price + station.price) * count;
    var finRobot = monthly(robot.price * count, fin, invest);
    var finStation = monthly(station.price * count, fin, invest);
    var maint = robot.maint * count;
    var newCost = finRobot + finStation + maint + rest;
    var save = current - newCost;
    // Amortisation: Investition / Ersparnis ohne Kapitalkosten
    var opSave = current - maint - rest;

    var m2 = function (v) { return num.format(v) + " m²"; };
    $("robot-info").textContent = "Kaufpreis " + eur.format(robot.price) +
      (robot.ideal ? " · ideal bis " + m2(robot.ideal) + ", max. " + m2(robot.max) + " je Roboter" : "");
    $("o-hours").textContent = num.format(hours) + " Std.";
    $("o-current").textContent = eur.format(current);
    $("o-fin").textContent = eur.format(finRobot);
    $("o-station").textContent = eur.format(finStation);
    $("o-maint").textContent = eur.format(maint);
    $("o-rest").textContent = eur.format(rest);
    $("o-new").textContent = eur.format(newCost);
    $("o-save").textContent = eur.format(save);
    $("o-save").classList.toggle("neg", save < 0);
    $("o-year").textContent = eur.format(save * 12);
    $("o-pct").textContent = current > 0 ? Math.round(save / current * 100) + " %" : "–";
    $("o-payback").textContent = opSave > 0 ? num.format(invest / opSave) + " Monate" : "keine";
    // Wie viele Stunden die Roboter pro Reinigung brauchen
    // Fläche gegen die Richtwerte aller gewählten Roboter prüfen
    $("o-cap").textContent = robot.ideal ? "bis " + m2(robot.ideal * count) : "auf Anfrage";
    var tooBig = robot.max && area > robot.max * count;
    $("o-warn").hidden = !tooBig;
    // Anfrage-Mail mit den Eckdaten vorbefüllen, damit der Vertrieb nicht nachfragen muss
    $("cta").href = "mailto:" + CONTACT + "?subject=" + encodeURIComponent("Anfrage Reinigungsroboter: " + robot.name) +
      "&body=" + encodeURIComponent("Guten Tag,\n\nich interessiere mich für eine Beratung zu folgender Berechnung:\n\n" +
      "Fläche: " + m2(area) + ", " + num.format(freq) + " Reinigungen pro Monat\n" +
      "Roboter: " + count + " × " + robot.name + "\n" +
      "Service-Station: " + station.name + "\n" +
      "Finanzierung: " + fin.name + "\n" +
      "Aktuelle Kosten: " + eur.format(current) + " / Monat\n" +
      "Neue Kosten: " + eur.format(newCost) + " / Monat\n" +
      "Ersparnis: " + eur.format(save) + " / Monat\n\n" +
      "Firma:\nAnsprechpartner:\nTelefon:\n\nMit freundlichen Grüßen");
    if (tooBig) $("o-warn").textContent = "Ihre Fläche übersteigt die maximale Empfehlung von " + m2(robot.max * count) +
      ". Wählen Sie mehr Roboter oder ein größeres Modell.";
  }
  calc();

  // Selbsttest mit den Standardwerten: 1000 m² × 21,7 / 400 m²/h = 54,25 h → 54,25 × 23 € + 300 € = 1.547,75 €
  // Im iframe: Höhe an die einbettende Seite melden, damit kein innerer Scrollbalken entsteht (Gegenstück: einbindung.html)
  if (window.parent !== window && window.ResizeObserver) {
    // Höhe des Rechners selbst messen; die des Dokuments wächst mit dem iframe mit und würde nie schrumpfen
    var root = $("roi-calc");
    new ResizeObserver(function () {
      window.parent.postMessage({ roiCalcHeight: root.offsetTop * 2 + root.offsetHeight }, "*");
    }).observe(root);
  }
  ["perf", "count"].forEach(function (k) { $(k).addEventListener("change", function () { $(k).value = val(k); }); });
  console.assert(Math.abs(1000 * 21.7 / 400 * 23 + 300 - 1547.75) < 0.01, "ROI-Formel stimmt nicht");
  // Staffel: 19.000 € über 48 Monate → Spalte ab 12.501 € → 2,39 %; 25.001 € → 2,38 %
  console.assert(rate(FINANCING[2], 19000) === 2.39 && rate(FINANCING[2], 25001) === 2.38 && rate(FINANCING[2], 100) === 2.63, "Leasing-Staffel stimmt nicht");
})();
