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
    { name: "Büro / Verwaltung", area: 1500, days: 5, perday: 1, perf: 250, floor: "teppich" , task: "saugen" },
    { name: "Supermarkt / Einzelhandel", area: 2500, days: 6, perday: 1, perf: 500, floor: "hart" , task: "nass" },
    { name: "Lager / Logistik", area: 8000, days: 5, perday: 1, perf: 1000, floor: "industrie" , task: "kehren", method: "maschine" },
    { name: "Produktion / Industrie", area: 5000, days: 5, perday: 1, perf: 800, floor: "industrie" , task: "kehren", method: "maschine" },
    { name: "Hotel / Gastronomie", area: 1200, days: 7, perday: 1, perf: 250, floor: "teppich" , task: "saugen" },
    { name: "Klinik / Pflege", area: 3000, days: 7, perday: 2, perf: 250, floor: "hart" , task: "nass" },
    { name: "Schule / Bildung", area: 3000, days: 5, perday: 1, perf: 300, floor: "hart" , task: "nass" },
    { name: "Flughafen / Bahnhof / Einkaufszentrum", area: 10000, days: 7, perday: 2, perf: 800, floor: "hart" , task: "nass", method: "maschine" }
  ];
  var FLOORS = { hart: "Hartboden", teppich: "Teppich / gemischt", industrie: "Industrieboden" };
  // Reinigungsarten je Robotergruppe (aus den Herstellerangaben). Gruppen ohne Eintrag gelten als „passt zu allem“.
  var TASKS = { egal: "Kombination / noch offen", nass: "Nassreinigung (Scheuern)", kehren: "Kehren", saugen: "Saugen / Teppich", wischen: "Staubwischen" };
  var GROUP_TASKS = { cc1: ["nass", "kehren", "saugen", "wischen"], mt1: ["kehren", "saugen"], bg1: ["nass"],
    phantas: ["nass", "kehren", "saugen", "wischen"], vc40: ["saugen"], beetle: ["wischen"], mira: ["nass", "kehren", "wischen"],
    s50: ["nass"], et1: ["nass"], marvel: ["nass", "kehren", "wischen"], s75: ["nass"] };
  var OUTDOOR = ["mt1"]; // Gruppen, die auch draußen fahren dürfen
  var ENVS = { innen: "Innen", aussen: "Außen", beides: "Innen und außen" };
  var LEVELS = { eine: "Eine Ebene", aufzug: "Mehrere Ebenen mit Aufzug", ohne: "Mehrere Ebenen ohne Aufzug" };
  function robotTasks(r) { return GROUP_TASKS[r.group] || Object.keys(TASKS); }
  function robotOutdoor(r) { return OUTDOOR.indexOf(r.group) >= 0; }
  // Wie wird heute gereinigt? perf/rate = Vorgaben beim Umschalten (null = Wert bleibt), water = Wasser in ml pro m² (Nassreinigung).
  // Richtwerte J+K ROI-Rechner: manuell 50 ml/m², Maschine 28 ml/m²; Dienstleister-Satz etwa 1,5 × Eigenkosten (Easy to Clean).
  var METHODS = {
    manuell: { name: "Manuell (Wischen, Mopp)", perf: 300, rate: 23, water: 50 },
    maschine: { name: "Reinigungsmaschine mit Bediener", perf: 1000, rate: 23, water: 28 },
    dienstleister: { name: "Externer Dienstleister", perf: null, rate: 35, water: 50 }
  };
  var ROBOT_WATER = 0.7 * 28;   // Roboter: 70 % des Wasserverbrauchs einer Scheuersaugmaschine (ml/m²)
  var CHEM_DOSE = 0.01;         // Reinigungsmittel: 1 % Dosierung
  var WATER_PRICE = 4.5;        // € je m³ Frisch- und Abwasser (Richtwert Deutschland)
  var CHEM_PRICE = 4;           // € je Liter Reinigungsmittel-Konzentrat (Richtwert)
  var CARE_WEEKLY = 1;          // Std. Pflege je Roboter und Woche (Maschine reinigen, Filter, Bürsten), J+K-Richtwert
  var HOLIDAYS = 10;            // gesetzliche Feiertage pro Jahr (Niedersachsen)
  var CONTACT = "t.krueger@reese-gmbh.de"; // Empfänger, falls das Anfrageformular nicht erreichbar ist (mailto)
  var DEFAULTS = { area: 1000, days: 5, perday: 1, perf: 400, rate: 23, opex: 300, rest: 100, auto: 70, window: 8, lohn: 3,
                   floor: "hart", task: "egal", env: "innen", levels: "eine", count: 1, robot: 0, fin: 2, zins: 5, rv: 10,
                   method: "manuell", mach: 250, night: false, holi: false, zn: 25, zs: 75, zf: 100, setup: 990, care: 10 };
  // Zuschläge: Richtwerte nach Rahmentarifvertrag Gebäudereinigung (Nacht 25 %, Sonntag 75 %, Feiertag 100 %), bitte prüfen.
  // ==========================================================================================

  var root = document.getElementById("roi-calc");
  if (!root) return;
  var CFG = window.ROI_RECHNER || {}; // von WordPress: REST-URL für Anfrage und Statistik
  var $ = function (id) { return document.getElementById(id); };
  var eur = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  var num = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 });
  var eur2 = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var m2 = function (v) { return num.format(v) + " m²"; };
  var WEEKS = 52 / 12; // Wochen pro Monat
  var SLIDERS = ["area", "perf", "rate", "lohn", "opex", "rest", "auto", "window", "zins", "rv", "mach", "setup", "care"];
  var PCT = ["zn", "zs", "zf"]; // Zuschläge (nur Zahlenfeld)
  var RANGE = 15; // Bandbreite: Roboter-Anteil ± 15 Prozentpunkte (vorsichtig / optimistisch)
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
  function keyed(sel, map) { $(sel).innerHTML = Object.keys(map).map(function (k) { return '<option value="' + k + '">' + map[k] + "</option>"; }).join(""); }
  keyed("floor", FLOORS); keyed("task", TASKS); keyed("env", ENVS); keyed("levels", LEVELS);
  $("method").innerHTML = Object.keys(METHODS).map(function (k) { return '<option value="' + k + '">' + METHODS[k].name + "</option>"; }).join("");
  $("robot").innerHTML = options(ROBOTS, function (r) { return r.name; });
  $("fin").innerHTML = options(FINANCING, function (f) { return f.name; });
  // Nur Stationen anbieten, die zum gewählten Roboter passen
  function fillStations(keepIndex) {
    var g = ROBOTS[$("robot").value].group;
    $("station").innerHTML = options(STATIONS, function (s) { return s.name + (s.price ? " (+" + eur.format(s.price) + " netto)" : ""); },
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
  ["floor", "task", "env", "levels", "method"].forEach(function (k) { $(k).value = DEFAULTS[k]; });
  PCT.forEach(function (k) {
    set(k, DEFAULTS[k]);
    $(k).addEventListener("input", changed);
    $(k).addEventListener("change", function () { $(k).value = val(k); changed(); });
  });
  ["night", "holi"].forEach(function (k) { $(k).checked = DEFAULTS[k]; $(k).addEventListener("change", changed); });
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
  ["area", "perf", "days", "perday", "floor", "task"].forEach(function (k) {
    // Wer Branchenwerte von Hand ändert, rechnet mit eigenen Werten
    $(k).addEventListener("input", function () { $("preset").value = 0; });
    if ($(k + "-r")) $(k + "-r").addEventListener("input", function () { $("preset").value = 0; });
  });
  $("robot").addEventListener("change", function () { fillStations(); changed(); });
  ["station", "fin", "count", "perday", "floor", "task", "env", "levels"].forEach(function (k) { $(k).addEventListener("input", changed); });
  // Heutige Reinigungsart: Leistung und Stundensatz passend vorbelegen
  function applyMethod(k, keepPerf) {
    var m = METHODS[k], prev = METHODS[$("method").dataset.prev || "manuell"];
    $("method").value = k; $("method").dataset.prev = k;
    if (!keepPerf && m.perf) set("perf", m.perf);
    if (m.rate !== prev.rate) set("rate", m.rate);
  }
  $("method").dataset.prev = DEFAULTS.method;
  $("method").addEventListener("change", function () { applyMethod($("method").value); track("method"); changed(); });
  $("preset").addEventListener("change", function () {
    var p = PRESETS[$("preset").value];
    if (!p.area) return;
    set("area", p.area); set("days", p.days); set("perf", p.perf);
    $("perday").value = p.perday; $("floor").value = p.floor; $("task").value = p.task || "egal";
    applyMethod(p.method || "manuell", true);
    $("holi").checked = p.days === 7;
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
  // Zuschlagsfaktor auf den Stundensatz: Nacht für alle Stunden, Sonntag bei 7 Reinigungstagen (1/7 der Tage),
  // Feiertage anteilig (HOLIDAYS von days × 52 Reinigungstagen)
  function surchargeOf(o) {
    var d = Math.max(1, o.days), sun = d >= 7 ? 1 / 7 : 0, hol = o.holi ? Math.min(1, HOLIDAYS / (d * 52)) : 0;
    return 1 + (o.night ? (o.zn || 0) / 100 : 0) + sun * (o.zs || 0) / 100 + hol * (o.zf || 0) / 100;
  }
  function compute(o) {
    var robot = ROBOTS[o.robot], station = STATIONS[o.station], fin = FINANCING[o.fin];
    var method = METHODS[o.method] || METHODS.manuell;
    var freq = o.days * WEEKS * o.perday;          // Reinigungen pro Monat
    var hours = o.area * freq / Math.max(1, o.perf); // heutige Reinigungsstunden pro Monat
    var surcharge = surchargeOf(o), rateEff = o.rate * surcharge; // Stundensatz inkl. Zuschläge
    var machine = o.method === "maschine" ? (o.mach || 0) : 0; // heutige Maschine, entfällt mit dem Roboter
    // Wasser und Reinigungsmittel (nur Nassreinigung): Liter pro Monat heute und mit Roboter
    var wet = o.task === "nass" || o.task === "egal", m2Month = o.area * freq, share = o.auto / 100;
    var waterNow = wet ? m2Month * method.water / 1000 : 0;
    var waterNew = wet ? m2Month * (share * ROBOT_WATER + (1 - share) * method.water) / 1000 : 0;
    var liquid = function (l) { return l / 1000 * WATER_PRICE + l * CHEM_DOSE * CHEM_PRICE; };
    var waterCostNow = liquid(waterNow), waterCost = liquid(waterNew);
    var labor = hours * rateEff;
    var current = labor + o.opex + machine + waterCostNow;
    var setupTotal = (o.setup || 0) * o.count;     // Inbetriebnahme einmalig, wird mitfinanziert
    var hardware = (robot.price + station.price) * o.count;
    var invest = hardware + setupTotal;
    var finRobot = monthly(robot.price * o.count, fin, invest, o.zins, o.rv);
    var finStation = monthly(station.price * o.count, fin, invest, o.zins, o.rv);
    var finSetup = monthly(setupTotal, fin, invest, o.zins, 0);
    var maint = robot.maint * o.count;
    var run = RUN_COST * o.count;
    var robotHours = hours * share;                  // übernimmt der Roboter
    var manualHours = hours - robotHours;            // bleibt von Hand (Ecken, Treppen, Nachreinigung)
    var manual = manualHours * rateEff;
    // Betreuung: Minuten je Roboter und Reinigung (ohne Station doppelt) + wöchentliche Pflege, ohne Zuschläge
    var careHours = o.count * (freq * (o.care || 0) * (station.price ? 1 : 2) / 60 + CARE_WEEKLY * WEEKS);
    var care = careHours * o.rate;
    var freeHours = Math.max(0, robotHours - careHours); // netto frei gewordene Stunden
    var running = maint + run + manual + care + waterCost + o.rest; // laufende Kosten mit Roboter ohne Kapitalkosten
    var capital = finRobot + finStation + finSetup;
    var newCost = capital + running;
    var save = current - newCost;
    var opSave = current - running;                  // Ersparnis ohne Kapitalkosten
    var buy = !fin.rates;
    var residual = buy ? hardware * o.rv / 100 : 0;
    // Kumulierte Kosten Monat für Monat (Kauf: Zahlung zu Beginn, Leasing: Raten im Voraus)
    // Lohnsteigerung: Personalkosten (heute, restliche Handreinigung, Betreuung) steigen jedes Jahr um o.lohn %
    var g = (o.lohn || 0) / 100, people = manual + care, fixedNow = current - labor, fixed = newCost - people;
    var grow = function (k) { return Math.pow(1 + g, Math.floor((k - 1) / 12)); }; // Faktor im Monat k (ab 1)
    var series = [{ m: 0, today: 0, robot: 0 }], cToday = 0, cRobot = buy ? invest : 0, m, payback = Infinity;
    var horizon = Math.max(fin.months, buy ? 240 : 0);
    for (m = 1; m <= horizon; m++) {
      cToday += labor * grow(m) + fixedNow;
      cRobot += (buy ? running - people : fixed) + people * grow(m);
      if (payback === Infinity && cToday >= cRobot) payback = buy ? m : m - 1;
      if (m <= fin.months) series.push({ m: m, today: cToday, robot: cRobot });
    }
    if (!buy && payback > fin.months) payback = Infinity;
    var endT = series[fin.months];
    var termSave = endT.today - endT.robot + residual;
    var years = Math.ceil(fin.months / 12), gEnd = Math.pow(1 + g, years - 1);
    var saveEnd = labor * gEnd + fixedNow - (newCost - people + people * gEnd); // Ersparnis pro Monat im letzten Jahr
    // Roboter-Laufzeit pro Reinigung gegen das Zeitfenster
    var runtime = o.area * o.auto / 100 / (robot.speed * o.count);
    return { robot: robot, station: station, fin: fin, method: method, freq: freq, hours: hours, current: current, invest: invest,
      hardware: hardware, setupTotal: setupTotal, finSetup: finSetup, capital: capital, surcharge: surcharge, rateEff: rateEff,
      labor: labor, machine: machine, wet: wet, waterNow: waterNow, waterNew: waterNew, waterCostNow: waterCostNow, waterCost: waterCost,
      careHours: careHours, care: care, robotHours: robotHours,
      finRobot: finRobot, finStation: finStation, maint: maint, run: run, freeHours: freeHours, manualHours: manualHours,
      manual: manual, rest: o.rest, newCost: newCost, save: save, opSave: opSave, buy: buy, residual: residual,
      series: series, payback: payback, termSave: termSave, runtime: runtime, years: years, saveEnd: saveEnd, o: o };
  }

  function inputs() {
    return { area: val("area"), days: Math.round(val("days")), perday: +$("perday").value || 1, perf: val("perf"),
      rate: val("rate"), lohn: val("lohn"), opex: val("opex"), rest: val("rest"), auto: val("auto"), window: val("window"),
      floor: $("floor").value, task: $("task").value, env: $("env").value, levels: $("levels").value, count: Math.round(val("count")), robot: +$("robot").value, station: +$("station").value,
      fin: +$("fin").value, zins: val("zins"), rv: val("rv"), preset: +$("preset").value,
      method: $("method").value, mach: val("mach"), night: $("night").checked, holi: $("holi").checked,
      zn: val("zn"), zs: val("zs"), zf: val("zf"), setup: val("setup"), care: val("care") };
  }

  // ---------- Modell-Empfehlung ----------
  // Passt der Roboter zu Bodenart, Reinigungsart und Einsatzort?
  function fits(r, o) {
    return r.floors.indexOf(o.floor) >= 0 && (o.task === "egal" || robotTasks(r).indexOf(o.task) >= 0) &&
      (o.env === "innen" || robotOutdoor(r));
  }
  // Je Robotergruppe das günstigste Modell, das zur Bodenart passt; Anzahl so, dass Fläche und Zeitfenster reichen.
  function recommend(o) {
    var best = null, seen = {};
    ROBOTS.forEach(function (r, i) {
      if (!fits(r, o) || !r.ideal) return;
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
  function paybackText(x) {
    if (x.buy) return isFinite(x.payback) ? months(Math.ceil(x.payback)) : "nicht absehbar";
    return x.payback === 0 ? "sofort" : isFinite(x.payback) ? "ab Monat " + (x.payback + 1) : "nicht in der Laufzeit";
  }
  // Drei Varianten mit unterschiedlichem Roboter-Anteil (Grenzen 10–95 %)
  function bandOf(o) {
    return [-RANGE, 0, RANGE].map(function (d) {
      var a = d ? Math.max(10, Math.min(95, o.auto + d)) : o.auto;
      return { auto: a, save: compute(Object.assign({}, o, { auto: a })).save };
    });
  }
  // Alle Finanzierungsarten für die aktuelle Auswahl; best = höchste Ersparnis pro Monat
  function finOptions(o) {
    var list = FINANCING.map(function (f, i) { return { i: i, x: compute(Object.assign({}, o, { fin: i })) }; });
    var best = list.reduce(function (a, b) { return b.x.save > a.x.save ? b : a; });
    return { list: list, best: best.i };
  }
  // Schwellen, ab denen sich der Roboter lohnt (Ersparnis im 1. Jahr ≥ 0). Die Ersparnis hängt linear vom
  // Roboter-Anteil und von der Fläche ab, deshalb reichen je zwei Rechnungen.
  function breakEven(o) {
    var at = function (ch) { return compute(Object.assign({}, o, ch)).save; };
    var s0 = at({ auto: 0 }), s1 = at({ auto: 100 }), share = null, area = null;
    if (s1 > s0) share = -s0 / (s1 - s0) * 100;     // nötiger Roboter-Anteil in %
    var a0 = at({ area: 0 }), a1 = at({ area: 1000 }), k = (a1 - a0) / 1000;
    if (k > 0) area = Math.max(0, -a0 / k);           // nötige Fläche in m²
    var x = compute(o);
    return { share: share, area: area, hours: share == null ? null : x.hours * Math.max(0, share) / 100, x: x };
  }
  function txt(id, s) { if ($(id)) $(id).textContent = s; }
  function months(v) { return num.format(v) + (v === 1 ? " Monat" : " Monate"); }

  function calc() {
    var o = inputs(), x = compute(o);
    last = x;
    var robot = x.robot, fin = x.fin;
    $("buy-opts").hidden = !x.buy;

    txt("robot-info", "UVP " + eur.format(robot.price) + " netto" +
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
    txt("o-payback", paybackText(x));
    // Lohnsteigerung: Ersparnis im letzten Jahr der Laufzeit
    var showEnd = o.lohn > 0 && x.years > 1;
    $("s-end").hidden = !showEnd;
    txt("l-end", "Ersparnis / Monat im " + x.years + ". Jahr (" + num.format(o.lohn) + " % Lohnsteigerung)");
    txt("o-end", eur.format(x.saveEnd));
    // Bandbreite: Roboter-Anteil vorsichtig / realistisch / optimistisch
    var band = bandOf(o);
    ["low", "mid", "high"].forEach(function (k, i) {
      txt("b-" + k, eur.format(band[i].save));
      $("b-" + k).classList.toggle("neg", band[i].save < 0);
      txt("b-" + k + "-a", num.format(band[i].auto) + " % Roboter-Anteil");
    });
    txt("o-free-ben", num.format(x.freeHours));
    txt("o-free", num.format(x.freeHours) + " Std. / Monat");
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
    if (o.task !== "egal" && robotTasks(robot).indexOf(o.task) < 0)
      warn.push("Der " + robot.name + " beherrscht " + TASKS[o.task] + " nicht.");
    if (o.env !== "innen" && !robotOutdoor(robot))
      warn.push("Der " + robot.name + " ist nur für den Innenbereich gedacht.");
    if (o.levels === "ohne")
      warn.push("Ohne Aufzug braucht jede Ebene einen eigenen Roboter, oder er muss getragen werden. Planen Sie die Anzahl entsprechend.");
    else if (o.levels === "aufzug")
      warn.push("Viele Modelle können Aufzüge selbst nutzen. Ob das bei Ihrem Aufzug geht, prüfen wir gern vor Ort.");
    $("o-warn").hidden = !warn.length;
    $("o-warn").innerHTML = warn.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("");

    // Empfehlung
    var rec = recommend(o);
    if (!rec) {
      $("reco").hidden = true;
    } else {
      $("reco").hidden = false;
      var same = rec.index === o.robot && rec.count === o.count;
      txt("reco-text", "Für " + m2(o.area) + " " + FLOORS[o.floor] + (o.task !== "egal" ? ", " + TASKS[o.task] : "") + (o.env !== "innen" ? ", " + ENVS[o.env] : "") + " passt am wirtschaftlichsten: " +
        rec.count + " × " + ROBOTS[rec.index].name + (same ? " (Ihre aktuelle Auswahl)." : "."));
      $("reco-apply").hidden = same;
      $("reco-apply").onclick = function () {
        $("robot").value = rec.index; fillStations(); set("count", rec.count); track("reco_apply"); calc();
      };
    }

    // Heutige Reinigung, Zuschläge, Betreuung, Inbetriebnahme, Wasser
    var dl = o.method === "dienstleister";
    $("f-mach").hidden = o.method !== "maschine";
    txt("l-rate", dl ? "Verrechnungssatz des Dienstleisters" : "Interner Stundensatz");
    txt("h-rate", dl ? "netto pro Reinigungsstunde laut Rechnung" : "inkl. Lohnnebenkosten");
    var sunday = o.days >= 7;
    txt("o-surch", x.surcharge > 1.0001 ? "Ø +" + num.format((x.surcharge - 1) * 100) + " %" : "keine");
    txt("h-surch", (sunday ? "Sonntag ist eingerechnet (7 Reinigungstage). " : "Sonntagszuschlag gilt erst bei 7 Reinigungstagen. ") +
      "Ø Stundensatz inkl. Zuschlägen: " + eur2.format(x.rateEff) + " /h.");
    txt("h-care", "= " + num.format(x.careHours) + " Std. / Monat inkl. " + num.format(CARE_WEEKLY) + " Std. Pflege pro Woche je Roboter" +
      (x.station.price ? "" : ", ohne Service-Station doppelte Betreuungszeit"));
    $("s-setup").hidden = !x.setupTotal;
    txt("o-setup", eur.format(x.finSetup));
    txt("l-care", "Betreuung des Roboters (" + num.format(x.careHours) + " Std.) / Monat");
    txt("o-care", eur.format(x.care));
    $("s-water").hidden = !x.wet;
    txt("o-water", eur.format(x.waterCost));
    txt("l-free", dl ? "Eingesparte Dienstleister-Stunden (netto)" : "Frei gewordene Personalstunden (netto)");
    txt("o-free-hint", "≈ " + num.format(x.freeHours * 12) + " Std. im Jahr" + (dl ? " weniger auf der Rechnung" : ", die Ihr Team für andere Aufgaben nutzen kann") +
      "; Betreuung des Roboters ist abgezogen");
    $("li-water").hidden = !x.wet || x.waterNow <= x.waterNew;
    var eco = ecoOf(x);
    txt("o-eco", "rund " + num.format(eco.water) + " Liter Wasser und " + num.format(eco.chem) + " Liter Reinigungsmittel weniger pro Jahr, ein Plus für Nachhaltigkeitsberichte und Ausschreibungen.");

    renderFinTable(o);
    renderBreakEven(o, x);
    renderYearTable(x);
    drawChart(x);
    renderCompare();
  }
  function ecoOf(x) {
    var w = Math.max(0, x.waterNow - x.waterNew) * 12;
    return { water: Math.round(w / 10) * 10, chem: Math.round(w * CHEM_DOSE) };
  }

  // ---------- Kauf und Leasing nebeneinander ----------
  function renderFinTable(o) {
    var f = finOptions(o);
    $("fin-table").innerHTML = "<thead><tr><th scope=\"col\">Finanzierung</th><th scope=\"col\">Rate bzw. Kapitalkosten / Monat</th><th scope=\"col\">Ersparnis / Monat</th>" +
      "<th scope=\"col\">Ersparnis gesamt</th><th scope=\"col\">Amortisation</th><th></th></tr></thead><tbody>" +
      f.list.map(function (r) {
        var x = r.x, cur = r.i === o.fin, best = r.i === f.best;
        return "<tr" + (cur ? ' class="cur"' : "") + "><th scope=\"row\">" + esc(x.fin.name) + (best ? ' <span class="tag">beste Ersparnis</span>' : "") + "</th>" +
          '<td data-l="Rate / Monat">' + eur.format(x.capital) + '</td><td data-l="Ersparnis / Monat"' + (x.save < 0 ? ' class="neg"' : "") + "><b>" + eur.format(x.save) + "</b></td>" +
          '<td data-l="Ersparnis gesamt">' + eur.format(x.termSave) + " <small>(" + (x.buy ? "5 Jahre" : x.fin.months + " Mon.") + ')</small></td><td data-l="Amortisation">' + paybackText(x) + "</td>" +
          '<td class="act">' + (cur ? '<span class="tag cur-tag">gewählt</span>' : '<button type="button" class="pick" data-fin="' + r.i + '">Wählen</button>') + "</td></tr>";
      }).join("") + "</tbody>";
    txt("fin-note", "Rate inkl. Service-Station und mitfinanzierter Inbetriebnahme. Kauf mit " + num.format(o.zins) + " % Kalkulationszins und " +
      num.format(o.rv) + " % Restwert (einstellbar, wenn Kauf gewählt ist). Leasing laut Mercator-Leasing, vorbehaltlich Bonitätsprüfung.");
    $("fin-table").querySelectorAll("[data-fin]").forEach(function (b) {
      b.addEventListener("click", function () { $("fin").value = b.dataset.fin; track("fin_pick"); calc(); });
    });
  }

  // ---------- Ab wann lohnt es sich? ----------
  function renderBreakEven(o, x) {
    var be = breakEven(o), dl = o.method === "dienstleister";
    var fmtShare = function (v) { return v == null || v > 100 ? "über 100 %" : v <= 0 ? "ab 0 %" : "ab " + num.format(Math.ceil(v)) + " %"; };
    txt("be-hours", be.hours == null || be.share > 100 ? "nicht erreichbar" : num.format(Math.ceil(be.hours)) + " Std.");
    txt("be-hours-h", "Handarbeit pro Monat, die der Roboter übernehmen muss (heute übernimmt er " + num.format(x.robotHours) + " Std.)");
    var cap = x.robot.max ? x.robot.max * o.count : Infinity;
    txt("be-area", be.area == null ? "nicht erreichbar" : "ab " + m2(Math.ceil(be.area / 50) * 50));
    txt("be-area-h", "bei " + num.format(o.days) + " Tagen × " + o.perday + " pro Tag und " + o.count + " × " + x.robot.name +
      (be.area != null && be.area > cap ? "; mehr als die max. empfohlene Fläche" : ""));
    txt("be-share", fmtShare(be.share));
    txt("be-share-h", "Ihre Eingabe: " + num.format(o.auto) + " % Roboter-Anteil");
    ["be-hours", "be-area", "be-share"].forEach(function (id) { $(id).classList.toggle("neg", x.save < 0); });
    var tips = [];
    if (x.save < 0) {
      if (be.share != null && be.share <= 100 && be.share > o.auto) tips.push("einen Roboter-Anteil von mindestens " + num.format(Math.ceil(be.share)) + " %");
      if (be.area != null && be.area > o.area && be.area <= cap) tips.push("eine Fläche ab " + m2(Math.ceil(be.area / 50) * 50));
      var f = finOptions(o);
      if (f.best !== o.fin && f.list[f.best].x.save >= 0) tips.push("die Finanzierung „" + FINANCING[f.best].name + "“ (" + eur.format(f.list[f.best].x.save) + " / Monat)");
      var rec = recommend(o);
      if (rec && (rec.index !== o.robot || rec.count !== o.count)) {
        var rx = compute(Object.assign({}, o, { robot: rec.index, count: rec.count, station: 0 }));
        if (rx.save >= 0) tips.push(rec.count + " × " + ROBOTS[rec.index].name + " (" + eur.format(rx.save) + " / Monat)");
      }
      if (!o.night && !dl && o.days < 7) tips.push("Zuschläge für Nacht- oder Wochenendarbeit, falls Sie heute welche zahlen");
    }
    $("be-tip").hidden = !tips.length;
    $("be-tip").innerHTML = tips.length ? "<b>Was die Ersparnis ins Plus dreht:</b> " + tips.map(esc).join(" · ") : "";
  }

  // ---------- Kosten pro Jahr: heute gegen Roboter ----------
  function yearRows(x) {
    var o = x.o, y = function (v) { return v * 12; };
    return [
      ["Reinigungsstunden", num.format(x.hours * 12) + " Std.", num.format((x.manualHours + x.careHours) * 12) + " Std."],
      [o.method === "dienstleister" ? "Dienstleister" : "Personal" + (x.surcharge > 1.0001 ? " inkl. Zuschläge" : ""), eur.format(y(x.labor)), eur.format(y(x.manual))],
      ["Betreuung des Roboters", "–", eur.format(y(x.care))],
      ["Roboter: Finanzierung, Wartung, Strom", "–", eur.format(y(x.capital + x.maint + x.run))],
      ["Reinigungsmaschine", o.method === "maschine" ? eur.format(y(x.machine)) : "–", "–"],
      ["Wasser und Reinigungsmittel", x.wet ? eur.format(y(x.waterCostNow)) : "–", x.wet ? eur.format(y(x.waterCost)) : "–"],
      ["Weitere Betriebskosten", eur.format(y(o.opex)), eur.format(y(o.rest))],
      ["Gesamt im 1. Jahr", eur.format(y(x.current)), eur.format(y(x.newCost))]
    ].filter(function (r) { return r[1] !== "–" || r[2] !== "–"; });
  }
  function renderYearTable(x) {
    $("year-table").innerHTML = "<thead><tr><th></th><th scope=\"col\">Heute: " + esc(x.method.name) + "</th><th scope=\"col\">Mit Roboter</th></tr></thead><tbody>" +
      yearRows(x).map(function (r, i, a) {
        return "<tr" + (i === a.length - 1 ? ' class="sum"' : "") + "><th scope=\"row\">" + r[0] + "</th><td>" + r[1] + "</td><td>" + r[2] + "</td></tr>";
      }).join("") + "</tbody>";
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  // ---------- Diagramm: angesammelte Ersparnis ("So viel haben Sie schon gespart") ----------
  // Breite folgt dem Platz (1 SVG-Einheit = 1 Pixel), damit die Schrift auf dem Handy lesbar bleibt
  var W = 640, H = 260, P = { l: 64, r: 24, t: 28, b: 34 };
  function kEur(v) { return Math.abs(v) >= 1000 ? num.format(Math.round(v / 1000)) + " T€" : eur.format(v); }
  function drawChart(x) {
    var svg = $("chart-svg");
    if (!svg) return;
    var n = x.fin.months;
    var s = x.series.map(function (d) { return { m: d.m, v: d.today - d.robot }; }); // angesammelte Ersparnis
    W = Math.max(300, Math.min(860, Math.round(svg.parentNode.clientWidth || 640)));
    H = W < 480 ? 220 : 260;
    P = W < 480 ? { l: 52, r: 16, t: 28, b: 30 } : { l: 64, r: 24, t: 28, b: 34 };
    var vals = s.map(function (d) { return d.v; });
    var hi = Math.max.apply(null, vals), lo = Math.min.apply(null, vals);
    // Gitterabstand rund (1, 2, 2,5 oder 5 × 10^k), Achse von unten bis oben in ganzen Schritten
    var span = Math.max(hi, 0) - Math.min(lo, 0) || 1000;
    var raw = span / 4, pw = Math.pow(10, Math.floor(Math.log10(raw))), step = pw * 10;
    [1, 2, 2.5, 5, 10].some(function (f) { if (f * pw >= raw) { step = f * pw; return true; } return false; });
    var top = Math.ceil(Math.max(hi, 0) / step) * step, bottom = Math.floor(Math.min(lo, 0) / step) * step;
    if (top === bottom) top = step;
    var px = function (m) { return P.l + (W - P.l - P.r) * m / n; };
    var py = function (v) { return P.t + (H - P.t - P.b) * (top - v) / (top - bottom); };
    var path = s.map(function (d, i) { return (i ? "L" : "M") + px(d.m).toFixed(1) + " " + py(d.v).toFixed(1); }).join("");
    var g = "", i, v, m;
    // Gitter: 4 Abschnitte über den ganzen Wertebereich
    for (v = bottom; v <= top + step / 2; v += step) {
      g += '<line class="grid" x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + py(v) + '" y2="' + py(v) + '"/>' +
           '<text class="axis" x="' + (P.l - 8) + '" y="' + (py(v) + 4) + '" text-anchor="end">' + kEur(v) + "</text>";
    }
    for (m = 0; m <= n; m += (W < 480 && n > 36 ? 24 : 12)) {
      g += '<text class="axis" x="' + px(m) + '" y="' + (H - P.b + 20) + '" text-anchor="middle">' + (m ? m / 12 + " J." : "Start") + "</text>";
    }
    // Fläche zwischen Linie und Null: grün im Plus, rot im Minus (Kauf: erst die Anschaffung, dann Ersparnis)
    var area = path + "L" + px(n).toFixed(1) + " " + py(0).toFixed(1) + "L" + px(0).toFixed(1) + " " + py(0).toFixed(1) + "Z";
    g += '<clipPath id="roi-clip-pos"><rect x="0" y="0" width="' + W + '" height="' + py(0) + '"/></clipPath>' +
         '<clipPath id="roi-clip-neg"><rect x="0" y="' + py(0) + '" width="' + W + '" height="' + (H - py(0)) + '"/></clipPath>' +
         '<path class="a-pos" clip-path="url(#roi-clip-pos)" d="' + area + '"/>' +
         '<path class="a-neg" clip-path="url(#roi-clip-neg)" d="' + area + '"/>' +
         '<line class="zero" x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + py(0) + '" y2="' + py(0) + '"/>';
    // Break-even: erster Monat im Plus
    var be = null;
    for (m = 1; m <= n; m++) if (s[m].v >= 0) { be = m; break; }
    if (be && be > 1) {
      g += '<line class="be" x1="' + px(be) + '" x2="' + px(be) + '" y1="' + P.t + '" y2="' + (H - P.b) + '"/>' +
           '<text class="be-label" x="' + (px(be) + 6) + '" y="' + (P.t - 10) + '">ab Monat ' + be + " im Plus</text>";
    }
    var end = s[n].v;
    g += '<path class="l-save" clip-path="url(#roi-clip-pos)" d="' + path + '"/>' +
         '<path class="l-save neg" clip-path="url(#roi-clip-neg)" d="' + path + '"/>' +
         '<circle class="end-dot' + (end < 0 ? " neg" : "") + '" cx="' + px(n) + '" cy="' + py(end) + '" r="4.5"/>' +
         '<text class="end-label" x="' + (px(n) - 8) + '" y="' + (end >= 0 ? py(end) - 12 : py(end) + 22) + '" text-anchor="end">' + eur.format(end) + "</text>" +
         '<line class="hover-line" id="chart-hl" x1="0" x2="0" y1="' + P.t + '" y2="' + (H - P.b) + '" visibility="hidden"/>' +
         '<circle class="hover-dot" id="chart-d1" r="5" visibility="hidden"/>' +
         '<rect class="hit" x="' + P.l + '" y="' + P.t + '" width="' + (W - P.l - P.r) + '" height="' + (H - P.t - P.b) + '"/>';
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = g;
    var cap;
    if (end <= 0) cap = "Mit diesen Werten spart der Roboter innerhalb von " + n + " Monaten kein Geld.";
    else if (x.buy) cap = "Nach 5 Jahren haben Sie " + eur.format(end) + " gespart" + (x.residual ? ", dazu kommt der Restwert des Roboters von etwa " + eur.format(x.residual) : "") + "." +
      (be && be > 1 ? " Der Kaufpreis hat sich nach " + be + " Monaten eingespielt." : "");
    else cap = "Ab dem ersten Monat sparen Sie, nach " + n + " Monaten Leasing insgesamt " + eur.format(end) + ".";
    txt("chart-caption", cap);

    // Tabellenansicht (jährlich)
    var rows = "";
    for (m = 12; m <= n; m += 12) rows += "<tr><td>Nach " + m / 12 + (m === 12 ? " Jahr" : " Jahren") + "</td><td>" + eur.format(s[m].v) + "</td></tr>";
    $("chart-table").innerHTML = "<thead><tr><th>Zeitpunkt</th><th>Gespart insgesamt</th></tr></thead><tbody>" + rows + "</tbody>";

    // Tooltip
    var tip = $("chart-tip"), hit = svg.querySelector(".hit");
    function move(ev) {
      var r = svg.getBoundingClientRect(), xPos = (ev.clientX - r.left) / r.width * W;
      var mm = Math.max(0, Math.min(n, Math.round((xPos - P.l) / (W - P.l - P.r) * n))), d = s[mm];
      ["chart-hl", "chart-d1"].forEach(function (id) { $(id).setAttribute("visibility", "visible"); });
      $("chart-hl").setAttribute("x1", px(mm)); $("chart-hl").setAttribute("x2", px(mm));
      $("chart-d1").setAttribute("cx", px(mm)); $("chart-d1").setAttribute("cy", py(d.v));
      tip.innerHTML = "<b>Nach " + mm + (mm === 1 ? " Monat" : " Monaten") + "</b><span>" + (d.v >= 0 ? "Gespart: " : "Noch offen: ") + eur.format(Math.abs(d.v)) + "</span>";
      tip.hidden = false;
      var left = px(mm) / W * r.width;
      tip.style.left = Math.min(r.width - tip.offsetWidth, Math.max(0, left - tip.offsetWidth / 2)) + "px";
    }
    function leave() {
      tip.hidden = true;
      ["chart-hl", "chart-d1"].forEach(function (id) { $(id).setAttribute("visibility", "hidden"); });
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
      payback: isFinite(x.payback) ? paybackText(x) : "–",
      runtime: num.format(x.runtime) + " Std.", method: x.method.name };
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
      row("Heute", function (s) { return esc(s.method || "–"); }) +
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
  var KEYS = { a: "area", d: "days", pd: "perday", pf: "perf", r: "rate", lg: "lohn", o: "opex", re: "rest", au: "auto", w: "window",
               fl: "floor", ta: "task", en: "env", lv: "levels", c: "count", rb: "robot", st: "station", f: "fin", z: "zins", rv: "rv", b: "preset",
               me: "method", mc: "mach", nt: "night", ft: "holi", zn: "zn", zs: "zs", zf: "zf", su: "setup", cm: "care" };
  function shareUrl() {
    var o = inputs(), q = Object.keys(KEYS).map(function (k) {
      var v = KEYS[k] === "robot" ? ROBOTS[o.robot].name : KEYS[k] === "station" ? STATIONS[o.station].name : o[KEYS[k]];
      if (typeof v === "boolean") v = v ? 1 : 0;
      return k + "=" + encodeURIComponent(v);
    }).join("&");
    return location.href.split(/[?#]/)[0] + "?" + q + "#roi-calc";
  }
  function applyUrl() {
    var p = new URLSearchParams(location.search);
    if (!p.has("a")) return;
    Object.keys(KEYS).forEach(function (k) {
      if (!p.has(k)) return;
      var id = KEYS[k], v = p.get(k);
      // Roboter und Station über den Namen (ältere Links: Index)
      var byName = function (list) { for (var i = 0; i < list.length; i++) if (list[i].name === v) return i; return /^\d+$/.test(v) && list[+v] ? +v : -1; };
      if (id === "robot" && byName(ROBOTS) >= 0) { $("robot").value = byName(ROBOTS); fillStations(); }
      else if (id === "station" && byName(STATIONS) >= 0) fillStations(byName(STATIONS));
      else if (id === "fin" && FINANCING[+v]) $("fin").value = +v;
      else if (id === "preset" && PRESETS[+v]) $("preset").value = +v;
      else if (id === "floor" && FLOORS[v]) $("floor").value = v;
      else if (id === "task" && TASKS[v]) $("task").value = v;
      else if (id === "env" && ENVS[v]) $("env").value = v;
      else if (id === "levels" && LEVELS[v]) $("levels").value = v;
      else if (id === "perday" && ["1", "2", "3"].indexOf(v) >= 0) $("perday").value = v;
      else if (id === "method" && METHODS[v]) { $("method").value = v; $("method").dataset.prev = v; }
      else if (id === "night" || id === "holi") $(id).checked = v === "1";
      else if (PCT.indexOf(id) >= 0) { $(id).value = v; $(id).value = val(id); }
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

  function surchText(x) {
    var o = x.o, p = [];
    if (o.night) p.push("Nacht +" + num.format(o.zn) + " %");
    if (o.days >= 7) p.push("Sonntag +" + num.format(o.zs) + " %");
    if (o.holi) p.push("Feiertag +" + num.format(o.zf) + " %");
    return p.length ? p.join(", ") + " (Ø +" + num.format((x.surcharge - 1) * 100) + " %)" : "keine";
  }
  function beLines(o) {
    var be = breakEven(o);
    return [["Mindestens übernommene Stunden", be.hours == null || be.share > 100 ? "nicht erreichbar" : num.format(Math.ceil(be.hours)) + " Std. / Monat"],
      ["Mindestfläche", be.area == null ? "nicht erreichbar" : m2(Math.ceil(be.area / 50) * 50)],
      ["Mindestanteil Roboter", be.share == null || be.share > 100 ? "über 100 %" : num.format(Math.max(0, Math.ceil(be.share))) + " %"]];
  }

  // ---------- PDF-Auswertung (Druckansicht, im Druckdialog "Als PDF speichern") ----------
  function report(x) {
    var o = x.o, date = new Date().toLocaleDateString("de-DE"), rp = $("roi-print");
    var tr = function (a, b) { return "<tr><td>" + a + "</td><td>" + b + "</td></tr>"; };
    // Diagramm kopieren; IDs umbenennen, damit Clip-Pfade nicht mit dem (ausgeblendeten) Original kollidieren
    var chart = $("chart-svg") ? $("chart-svg").outerHTML.replace('id="chart-svg"', "")
      .replace(/id="([^"]+)"/g, 'id="$1-rp"').replace(/url\(#([^)]+)\)/g, "url(#$1-rp)") : "";
    var logo = rp.dataset.logoWhite || rp.dataset.logo, eco = ecoOf(x);
    return '<header class="rp-top">' + (logo ? '<img src="' + esc(logo) + '" alt="Reese GmbH">' : "") +
      '<div class="rp-title"><h1>ROI-Auswertung</h1><p>Reinigungsroboter · erstellt am ' + date + " auf roboter38.de</p></div></header>" +
      '<section class="rp-hero"><div class="rp-save"><span>Ersparnis pro Monat</span><b>' + eur.format(x.save) + "</b><small>" +
      eur.format(x.save * 12) + " pro Jahr</small></div>" +
      '<div class="rp-kpi"><span>' + (x.buy ? "Amortisation" : "Wirtschaftlich ab") + "</span><b>" + $("o-payback").textContent + "</b></div>" +
      '<div class="rp-kpi"><span>Freie Stunden</span><b>' + num.format(x.freeHours) + " Std.</b><small>pro Monat</small></div>" +
      '<div class="rp-kpi"><span>Ihr Roboter</span><b>' + o.count + " × " + esc(x.robot.name) + "</b><small>" + esc(x.fin.name) + "</small></div></section>" +
      '<section class="rp-cols"><div class="rp-card"><h2><i>1</i>Ihre Eingaben</h2><table>' +
      (o.preset ? tr("Branche", esc(PRESETS[o.preset].name)) : "") +
      tr("Fläche", m2(o.area) + " " + FLOORS[o.floor]) + tr("Heutige Reinigung", esc(x.method.name) + (x.machine ? " (" + eur.format(x.machine) + " / Monat)" : "")) +
      tr("Reinigungsart", TASKS[o.task]) + tr("Einsatzort", ENVS[o.env] + ", " + LEVELS[o.levels]) +
      tr("Reinigungen", o.days + " Tage/Woche × " + o.perday + " pro Tag = " + num.format(x.freq) + " / Monat") +
      tr("Reinigungsleistung heute", num.format(o.perf) + " m²/h") + tr(o.method === "dienstleister" ? "Verrechnungssatz" : "Stundensatz", eur.format(o.rate) + " /h" + (o.lohn ? ", +" + num.format(o.lohn) + " % pro Jahr" : "")) +
      tr("Zuschläge", surchText(x)) +
      tr("Weitere Betriebskosten heute", eur.format(o.opex) + " / Monat") +
      tr("Anteil Roboter", num.format(o.auto) + " %") + tr("Zeitfenster pro Reinigung", num.format(o.window) + " Std.") +
      tr("Roboter", o.count + " × " + esc(x.robot.name)) + tr("Service-Station", esc(x.station.name)) +
      tr("Inbetriebnahme", eur.format(o.setup) + " je Roboter, einmalig") + tr("Betreuung", num.format(o.care) + " Min. je Roboter und Reinigung") +
      tr("Finanzierung", esc(x.fin.name) + (x.buy ? " (Zins " + num.format(o.zins) + " %, Restwert " + num.format(o.rv) + " %)" : "")) +
      '</table></div><div class="rp-card"><h2><i>2</i>Kosten pro Monat</h2><table>' +
      tr("Reinigungskosten heute (" + num.format(x.hours) + " Std.)", eur.format(x.current)) +
      tr($("l-fin").textContent.replace(" / Monat", ""), eur.format(x.finRobot)) + tr("Service-Station", eur.format(x.finStation)) +
      (x.setupTotal ? tr("Inbetriebnahme (mitfinanziert)", eur.format(x.finSetup)) : "") +
      tr("Wartungsvertrag", eur.format(x.maint)) + tr("Strom und Verschleiß", eur.format(x.run)) +
      tr("Betreuung des Roboters (" + num.format(x.careHours) + " Std.)", eur.format(x.care)) +
      tr("Restliche Handreinigung (" + num.format(x.manualHours) + " Std.)", eur.format(x.manual)) +
      (x.wet ? tr("Wasser und Reinigungsmittel", eur.format(x.waterCost)) : "") +
      tr("Weitere laufende Kosten", eur.format(x.rest)) + '<tr class="sum"><td>Neue Kosten</td><td>' + eur.format(x.newCost) + "</td></tr>" +
      '<tr class="hl"><td>' + $("l-term").textContent + "</td><td>" + eur.format(x.termSave) + "</td></tr>" +
      (o.lohn > 0 && x.years > 1 ? tr("Ersparnis / Monat im " + x.years + ". Jahr", eur.format(x.saveEnd)) : "") +
      tr("Bandbreite Ersparnis / Monat", bandText(o)) +
      tr("Roboter-Laufzeit", num.format(x.runtime) + " Std. pro Reinigung") +
      "</table></div></section>" +
      '<section class="rp-card rp-chart"><h2><i>3</i>So viel haben Sie schon gespart</h2>' + chart + "<p>" + esc($("chart-caption").textContent) + "</p></section>" +
      '<section class="rp-cols"><div class="rp-card"><h2><i>4</i>Kauf oder Leasing</h2><table class="rp-fin">' + finOptions(o).list.map(function (r) {
        return "<tr" + (r.i === o.fin ? ' class="hl"' : "") + "><td>" + esc(r.x.fin.name) + "</td><td>" + eur.format(r.x.capital) + "</td><td>" + eur.format(r.x.save) + "</td></tr>";
      }).join("") + '</table><p class="rp-small">Rate bzw. Kapitalkosten und Ersparnis pro Monat</p></div>' +
      '<div class="rp-card"><h2><i>5</i>Ab wann lohnt es sich?</h2><table>' + beLines(o).map(function (l) { return tr(l[0], l[1]); }).join("") +
      (eco.water ? tr("Weniger Wasser / Reinigungsmittel", num.format(eco.water) + " l / " + num.format(eco.chem) + " l pro Jahr") : "") +
      "</table></div></section>" +
      '<section class="rp-card rp-year"><h2><i>6</i>Kosten pro Jahr im Vergleich</h2><table><tr class="rp-head"><td></td><td>Heute: ' + esc(x.method.name) + "</td><td>Mit Roboter</td></tr>" +
      yearRows(x).map(function (r, i, a) { return "<tr" + (i === a.length - 1 ? ' class="sum"' : "") + "><td>" + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2] + "</td></tr>"; }).join("") +
      "</table></section>" +
      '<p class="rp-note">Alle Preise netto zzgl. MwSt., unverbindliche Preisempfehlung (UVP). Unverbindliche Beispielkalkulation; tatsächliche Einsparungen hängen von Fläche, Einsatzzeiten, Reinigungsprozess und Standort ab. ' +
      "Leasing laut Mercator-Leasing (Stand 10.12.2026), vorbehaltlich Bonitätsprüfung.</p>" +
      '<footer class="rp-foot"><div><span>Ihr Ansprechpartner</span><b>Tim Krüger</b>' + esc(CFG.contact || CONTACT) + " · +49 531 289289</div>" +
      "<div><span>REESE GmbH</span>Dieselstraße 6 · 38122 Braunschweig<br>www.roboter38.de · www.reese-gmbh.de</div></footer>";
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
      ["Heutige Reinigung", x.method.name + (x.machine ? " (Maschine " + eur.format(x.machine) + " / Monat)" : "")],
      ["Fläche", m2(o.area) + ", " + FLOORS[o.floor]],
      ["Reinigungsart / Einsatzort", TASKS[o.task] + " / " + ENVS[o.env] + ", " + LEVELS[o.levels]],
      ["Reinigungen", o.days + " Tage/Woche × " + o.perday + " pro Tag (" + num.format(x.freq) + " pro Monat)"],
      ["Leistung / Stundensatz", num.format(o.perf) + " m²/h / " + eur.format(o.rate) + " pro Std." + (o.lohn ? ", +" + num.format(o.lohn) + " % pro Jahr" : "")],
      ["Zuschläge", surchText(x)],
      ["Anteil Roboter / Zeitfenster", num.format(o.auto) + " % / " + num.format(o.window) + " Std."],
      ["Roboter", o.count + " × " + x.robot.name],
      ["Service-Station", x.station.name],
      ["Finanzierung", x.fin.name + (x.buy ? " (Zins " + num.format(o.zins) + " %, Restwert " + num.format(o.rv) + " %)" : "")],
      ["Inbetriebnahme / Betreuung", eur.format(o.setup) + " je Roboter einmalig / " + num.format(x.careHours) + " Std. pro Monat"],
      ["Aktuelle Kosten / Monat", eur.format(x.current)],
      ["Neue Kosten / Monat", eur.format(x.newCost)],
      ["Ersparnis / Monat", eur.format(x.save) + " (Bandbreite " + bandText(o) + ")"],
      [$("l-term").textContent, eur.format(x.termSave)],
      [$("l-payback").textContent, $("o-payback").textContent],
      ["Freie Personalstunden", num.format(x.freeHours) + " Std. / Monat (nach Betreuung)"],
      ["Wasser / Reinigungsmittel", x.wet ? num.format(ecoOf(x).water) + " l / " + num.format(ecoOf(x).chem) + " l weniger pro Jahr" : "keine Nassreinigung"]
    ];
  }
  function bandText(o) {
    var b = bandOf(o);
    return eur.format(b[0].save) + " bis " + eur.format(b[2].save) + " bei " + num.format(b[0].auto) + "–" + num.format(b[2].auto) + " % Roboter-Anteil";
  }
  // Projektangaben aus dem Formular (nach Vorbild einer Bedarfsermittlung)
  function projectLines() {
    var goals = [].map.call(form.querySelectorAll('input[name="lf-goal"]:checked'), function (c) { return c.value; });
    return [["Geplanter Start", $("lf-start").value || "–"], ["Standorte", $("lf-sites").value || "–"],
      ["Ziele", goals.join(", ") || "–"], ["Aufmerksam geworden über", $("lf-source").value || "–"]];
  }
  // Für die HTML-Mail: Kennzahlen und Abschnitte getrennt übergeben (Gestaltung macht der Server)
  function mailKpis(x) {
    return { save: eur.format(x.save), year: eur.format(x.save * 12), termLabel: x.buy ? "In 5 Jahren" : "In " + x.fin.months + " Monaten",
      term: eur.format(x.termSave), paybackLabel: x.buy ? "Amortisiert nach" : "Wirtschaftlich ab", payback: $("o-payback").textContent, free: num.format(x.freeHours) + " Std.",
      robot: x.o.count + " × " + x.robot.name, fin: x.fin.name, negative: x.save < 0 };
  }
  function mailSections(x) {
    var l = summaryLines(x), by = {};
    l.forEach(function (r) { by[r[0]] = r; });
    var pick = function (keys) { return keys.map(function (k) { return by[k]; }).filter(Boolean); };
    return [
      { title: "Ihre Reinigung", rows: pick(["Branche", "Heutige Reinigung", "Fläche", "Reinigungsart / Einsatzort", "Reinigungen", "Leistung / Stundensatz", "Zuschläge", "Anteil Roboter / Zeitfenster"]) },
      { title: "Roboter & Finanzierung", rows: pick(["Roboter", "Service-Station", "Finanzierung", "Inbetriebnahme / Betreuung"]) },
      { title: "Kosten pro Monat", rows: pick(["Aktuelle Kosten / Monat", "Neue Kosten / Monat", "Ersparnis / Monat", "Wasser / Reinigungsmittel"]) },
      { title: "Ab wann es sich lohnt", rows: beLines(x.o) },
      { title: "Ihr Projekt", rows: projectLines() }
    ];
  }
  // Für die interne Vertriebs-Mail: Angebotsbasis, Lead-Bewertung und Gesprächsaufhänger
  function salesData(x) {
    var o = x.o, rec = recommend(o), goals = projectLines()[2][1], start = $("lf-start").value, sites = $("lf-sites").value;
    var warn = [].map.call($("o-warn").querySelectorAll("span"), function (sp) { return sp.textContent; });
    // Lead-Bewertung (Punkte): Zeitplan, Ersparnis, Vorführwunsch, Standorte, Telefon
    var pts = { "So bald wie möglich": 3, "In 1–3 Monaten": 3, "In 3–6 Monaten": 2, "In 6–12 Monaten": 1, "Später / erst informieren": 0 }[start];
    var score = (pts == null ? 1 : pts) + (x.save > 1000 ? 2 : x.save > 300 ? 1 : 0) +
      (goals.indexOf("Vorführung") >= 0 ? 2 : 0) + (sites === "2–5" ? 1 : sites === "6–20" || sites === "Mehr als 20" ? 2 : 0) +
      ($("lf-phone").value.trim() ? 1 : 0);
    var grade = score >= 6 ? "A" : score >= 3 ? "B" : "C";
    var hints = [];
    if (goals.indexOf("Vorführung") >= 0) hints.push("Wünscht eine Vorführung: Termin vor Ort vorschlagen.");
    if (start === "So bald wie möglich" || start === "In 1–3 Monaten") hints.push("Kurzfristiger Bedarf (" + start + "): heute noch melden.");
    if (sites && sites !== "1") hints.push("Mehrere Standorte (" + sites + "): Pilot an einem Standort, danach Rollout bzw. Rahmenvertrag anbieten.");
    if (rec && (rec.index !== o.robot || rec.count !== o.count))
      hints.push("Rechner empfiehlt " + rec.count + " × " + ROBOTS[rec.index].name + " statt " + o.count + " × " + x.robot.name + ".");
    if (x.buy) hints.push("Kauf gewählt: zusätzlich eine Leasing-Variante ohne Anschaffungskosten anbieten.");
    else if (x.save > 0) hints.push("Leasing ist ab dem ersten Monat günstiger als heute: Hauptargument im Gespräch.");
    if (o.method === "maschine") hints.push("Reinigt heute mit Maschine und Bediener: Vergleich Maschine gegen Roboter in den Mittelpunkt stellen.");
    if (o.method === "dienstleister") hints.push("Reinigt heute mit Dienstleister: Roboter als Ergänzung oder Teil-Ersatz des Auftrags anbieten.");
    if (x.surcharge > 1.0001) hints.push("Zahlt Zuschläge (" + surchText(x) + "): Nacht- und Wochenendeinsatz des Roboters betonen.");
    if (x.save <= 0) hints.push("Ersparnis negativ: Annahmen prüfen (Stundensatz, Reinigungsleistung, Anteil Roboter) oder günstigeres Modell anbieten.");
    if (o.auto >= 85) hints.push("Sehr hoher Roboter-Anteil (" + num.format(o.auto) + " %): realistische Erwartung klären.");
    if (o.levels !== "eine") hints.push(LEVELS[o.levels] + ": Aufzug bzw. Anzahl Geräte vor Ort klären.");
    if (o.env !== "innen") hints.push("Einsatz auch außen: Bodenbeschaffenheit und Witterung klären.");
    hints = hints.concat(warn.map(function (w) { return "Rechner-Hinweis: " + w; }));
    return {
      grade: grade, score: score,
      offer: [
        ["Roboter", o.count + " × " + x.robot.name + " (UVP " + eur.format(x.robot.price) + " netto/Stück)"],
        ["Service-Station", x.station.name + (x.station.price ? " (UVP " + eur.format(x.station.price) + " netto/Stück)" : "")],
        ["Inbetriebnahme", eur.format(o.setup) + " je Roboter (einmalig, im Rechner mitfinanziert)"],
        ["Investition gesamt (UVP netto)", eur.format(x.invest)],
        ["Finanzierung", x.fin.name + " · " + eur.format(x.capital) + " / Monat"],
        ["Beste Finanzierung laut Rechner", (function () { var f = finOptions(o); return FINANCING[f.best].name + " · " + eur.format(f.list[f.best].x.save) + " Ersparnis / Monat"; })()],
        ["Wartungsvertrag", eur.format(x.maint) + " / Monat"],
        ["Empfehlung des Rechners", rec ? rec.count + " × " + ROBOTS[rec.index].name : "–"]
      ],
      profile: [
        ["Branche", o.preset ? PRESETS[o.preset].name : "eigene Werte"],
        ["Heute", x.method.name + (x.machine ? " · Maschine " + eur.format(x.machine) + " / Monat" : "") + " · Zuschläge: " + surchText(x)],
        ["Fläche", m2(o.area) + " · " + FLOORS[o.floor]],
        ["Reinigungsart", TASKS[o.task]],
        ["Einsatzort", ENVS[o.env] + " · " + LEVELS[o.levels]],
        ["Reinigungen", o.days + " Tage/Woche × " + o.perday + " (" + num.format(x.freq) + " / Monat) · Zeitfenster " + num.format(o.window) + " Std."],
        ["Heutiger Aufwand", num.format(x.hours) + " Std. / Monat · " + eur.format(x.current) + " / Monat"],
        ["Annahmen", num.format(o.perf) + " m²/h · " + eur.format(o.rate) + " / Std. · Roboter-Anteil " + num.format(o.auto) + " % · Lohnsteigerung " + num.format(o.lohn) + " % p. a."],
        ["Bandbreite Ersparnis", bandText(o) + " / Monat"],
        ["Lohnt sich ab", (function () { var l = beLines(o); return "Stunden: " + l[0][1] + " · Fläche: " + l[1][1] + " · Anteil: " + l[2][1]; })()],
        ["Standorte", sites || "–"], ["Geplanter Start", start || "–"], ["Ziele", goals],
        ["Quelle", $("lf-source").value || "–"]
      ],
      hints: hints
    };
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
  // Vorführtermin: Buchungslink aus den Plugin-Einstellungen, sonst Anfrageformular mit Haken "Vorführung"
  var booking = /^https:\/\//.test(CFG.booking || "") ? CFG.booking : "";
  [].forEach.call(document.querySelectorAll("#roi-calc .js-demo"), function (b) {
    if (booking) { b.href = booking; b.target = "_blank"; b.rel = "noopener"; }
    else b.textContent = "Vorführung anfragen";
    b.addEventListener("click", function (e) {
      track("demo");
      if (booking) return;
      e.preventDefault();
      var demo = form.querySelector('input[value="Vorführung / Test gewünscht"]');
      if (demo) demo.checked = true;
      $("cta").click();
    });
  });
  $("lead-close").addEventListener("click", function () { $("lead").hidden = true; $("cta").focus(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var status = $("lead-status"), btn = form.querySelector("button[type=submit]");
    if (!form.reportValidity()) return;
    var data = { company: $("lf-company").value, name: $("lf-name").value, email: $("lf-email").value, phone: $("lf-phone").value,
      message: $("lf-message").value, copy: $("lf-copy").checked, consent: $("lf-consent").checked, website: $("lf-website").value,
      elapsed: Date.now() - openedAt, summary: summaryLines(last).concat(projectLines()), link: shareUrl(),
      kpis: mailKpis(last), sections: mailSections(last), sales: salesData(last) };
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
  console.assert(Math.abs(t.finRobot - ROBOTS[0].price * leaseRate(FINANCING[2], ROBOTS[0].price) / 100) < 0.01, "Leasingrate stimmt nicht");
  // Staffel: 19.000 € über 48 Monate → Spalte ab 12.501 € → 2,39 %; 25.001 € → 2,38 %
  console.assert(leaseRate(FINANCING[2], 19000) === 2.39 && leaseRate(FINANCING[2], 25001) === 2.38 && leaseRate(FINANCING[2], 100) === 2.63, "Leasing-Staffel stimmt nicht");
  // Kauf ohne Zins und Restwert = Kaufpreis / 60
  console.assert(Math.abs(monthly(60000, FINANCING[5], 60000, 0, 0) - 1000) < 0.01, "Kauf-Annuität stimmt nicht");
  // Ohne Zuschläge, Betreuung, Inbetriebnahme und Nassreinigung bleibt die Rechnung wie bis 1.5.4
  var base = { area: 1000, days: 5, perday: 1, perf: 400, rate: 23, opex: 300, rest: 0, auto: 70, window: 8, floor: "hart", task: "saugen",
               count: 1, robot: 0, station: 0, fin: 2, zins: 5, rv: 10, method: "manuell", setup: 0, care: 0 };
  var t0 = compute(base);
  console.assert(Math.abs(t0.current - (1000 * 5 * WEEKS / 400 * 23 + 300)) < 0.01 && Math.abs(t0.careHours - CARE_WEEKLY * WEEKS) < 1e-9, "Basisrechnung stimmt nicht");
  // Zuschläge: 7 Tage → 1/7 Sonntag × 75 %; Nacht +25 %
  console.assert(Math.abs(surchargeOf({ days: 7, zs: 75, zn: 25, night: true, holi: false }) - (1 + 0.25 + 0.75 / 7)) < 1e-9, "Zuschläge stimmen nicht");
  // Inbetriebnahme erhöht die Investition, aber nicht den Restwert
  var t1 = compute(Object.assign({}, base, { setup: 990, fin: 5 }));
  console.assert(t1.invest === ROBOTS[0].price + 990 && Math.abs(t1.residual - ROBOTS[0].price * 0.1) < 0.01, "Inbetriebnahme stimmt nicht");
  // Break-even: beim Mindestanteil ist die Ersparnis null
  var b0 = breakEven(base);
  console.assert(b0.share == null || Math.abs(compute(Object.assign({}, base, { auto: b0.share })).save) < 0.01, "Break-even-Anteil stimmt nicht");
  console.assert(b0.area == null || Math.abs(compute(Object.assign({}, base, { area: b0.area })).save) < 0.01, "Break-even-Fläche stimmt nicht");
  // Wasser: manuell 50 ml/m², Roboter 19,6 ml/m²
  var t2 = compute(Object.assign({}, base, { task: "nass", auto: 100 }));
  console.assert(Math.abs(t2.waterNow - 1000 * 5 * WEEKS * 0.05) < 1e-6 && Math.abs(t2.waterNew - 1000 * 5 * WEEKS * 0.0196) < 1e-6, "Wasser stimmt nicht");
})();
