# ROI-Rechner Reinigungsroboter – WordPress-Plugin

Interaktiver ROI-Rechner für Reinigungsroboter als WordPress-Plugin für www.roboter38.de.

## Einbau

1. Die Datei `roi-rechner.zip` herunterladen (oder selbst bauen, siehe unten).
2. Im WordPress-Adminbereich: **Plugins → Installieren → Plugin hochladen**, ZIP auswählen, **Jetzt installieren**, danach **Aktivieren**.
3. Die gewünschte Seite bearbeiten und dort den Shortcode einfügen:

   ```
   [roi_rechner]
   ```

   Im Block-Editor geht das über den Block **Shortcode** (auf „+“ klicken, „Shortcode“ suchen). Im klassischen Editor oder in Elementor (Widget „Shortcode“) einfach den Text einfügen.
4. Seite speichern bzw. aktualisieren und ansehen.

Den Shortcode nur **einmal pro Seite** verwenden.

## Preise, Roboter und Leasing ändern

Alle Produkte, Preise, Service-Stationen, Leasing-Sätze und die Kontakt-E-Mail stehen oben in
`roi-rechner/assets/roi-rechner.js` im Block `KONFIGURATION`. Die Datei ist öffentlich abrufbar,
daher dort nur UVP-Preise eintragen. Nach einer Änderung die Version in `roi-rechner.php`
(`Version:` und `ROI_RECHNER_VERSION`) erhöhen, damit Browser die neue Datei laden.

## Funktionen (ab 1.4.0)

- Branchen-Voreinstellungen, Bodenart, Reinigungstage pro Woche
- Anteil, den der Roboter übernimmt; restliche Handreinigung wird automatisch eingerechnet
- Prüfung, ob die Roboter die Fläche im Zeitfenster schaffen, und Modell-Empfehlung
- Kauf mit Kalkulationszins und Restwert, Leasing mit „wirtschaftlich ab“
- Diagramm der kumulierten Kosten, Szenarienvergleich, PDF-Auswertung (Druckdialog), teilbarer Link
- Anfrageformular: Anfragen landen im Adminbereich unter **ROI-Anfragen** und per E-Mail beim Vertrieb
  (Empfänger per Filter `roi_rechner_contact_email` änderbar). Kommt keine Mail an, steht die Anfrage trotzdem dort.
- Anfrage- und Bestätigungsmail als HTML im Reese-Design (`includes/mails.php`). Absender ist
  t.krueger@reese-gmbh.de, sobald ein SMTP-Plugin (z. B. WP Mail SMTP) aktiv ist; ohne SMTP-Plugin sendet
  WordPress mit seiner Standardadresse und „Antwort an“ zeigt auf Tim Krüger.
- Anonyme Nutzungsstatistik ohne Cookies unter **ROI-Anfragen → Statistik**

## Ab 1.7.0: nur noch der Rechner

Das Plugin liefert ausschließlich den ROI-Rechner per Shortcode `[roi_rechner]` (plus Anfragen und Statistik im Admin).
Startseite, Landingpage, Inhaltsseiten-Vorlage, Kopf- und Fußzeile, Favicon, Meta-Beschreibung sowie das Abschalten von
Emoji-Skript und Strato-Cookie sind entfernt; darum kümmert sich jetzt die Website selbst.

## Neu in 1.6.0 (aus der Wettbewerbsrecherche)

- **Wie reinigen Sie heute?** manuell, Reinigungsmaschine mit Bediener (mit Maschinenkosten/Monat) oder externer
  Dienstleister (Verrechnungssatz). Belegt Reinigungsleistung und Stundensatz vor.
- **Zuschläge** für Nacht, Sonntag (automatisch bei 7 Reinigungstagen) und Feiertage, Vorgabe 25 / 75 / 100 %.
- **Inbetriebnahme je Roboter** (einmalig, Vorgabe 990 €): geht in Investition, Finanzierung und Amortisation ein, nicht in den Restwert.
- **Betreuungszeit** je Roboter und Reinigung (Vorgabe 10 Min., ohne Service-Station doppelt) plus 1 Std. Pflege pro Woche,
  als eigene Kostenzeile; die frei gewordenen Stunden sind netto.
- **Wasser und Reinigungsmittel** bei Nassreinigung (manuell 50 ml/m², Maschine 28 ml/m², Roboter 70 % davon, 1 % Dosierung)
  mit Liter-Ersparnis pro Jahr.
- **Kauf oder Leasing:** alle Finanzierungsarten nebeneinander, beste markiert, per Klick übernehmen.
- **Ab wann lohnt es sich?** Mindeststunden, Mindestfläche und Mindestanteil Roboter; bei negativer Ersparnis konkrete Hebel.
- **Kosten pro Jahr im Vergleich** (heute gegen Roboter). PDF (jetzt 2 Seiten), Kunden- und Vertriebsmail enthalten die neuen Werte.

Alle Richtwerte stehen im Block `KONFIGURATION` in `roi-rechner.js` (`METHODS`, `ROBOT_WATER`, `WATER_PRICE`, `CHEM_PRICE`,
`CARE_WEEKLY`, `HOLIDAYS`, `DEFAULTS`).

## Aufbau

```
roi-rechner/
  roi-rechner.php          Plugin-Datei, registriert den Shortcode [roi_rechner]
  includes/anfragen.php    Anfrageformular (REST), ROI-Anfragen im Admin, anonyme Statistik
  templates/rechner.html   HTML des Rechners
  assets/roi-rechner.css   Styles (alles unter #roi-calc gekapselt)
  assets/roi-rechner.js    Rechenlogik und Konfiguration
  assets/fonts/            Nunito Sans und Roboto lokal (SIL OFL 1.1), kein Abruf bei Google
```

CSS und JS werden nur auf Seiten geladen, die den Shortcode enthalten.

## ZIP bauen

```
zip -r roi-rechner.zip roi-rechner
```

## Neu in 1.5.4

- **Lohnsteigerung pro Jahr** (Standard 3 %): erhöht die Personalkosten ab dem 2. Jahr, heute und bei der restlichen Handreinigung. Laufzeit-Ersparnis, Diagramm und Amortisation rechnen damit; zusätzlich wird die Ersparnis pro Monat im letzten Jahr gezeigt.
- **Bandbreite:** Ersparnis vorsichtig / realistisch / optimistisch (Roboter-Anteil ±15 Prozentpunkte), auch in PDF und Mails.
- **Nutzen- und Service-Block** unter dem Diagramm (Texte in `templates/rechner.html`).
- **Vorführtermin buchen:** Button öffnet den Terminplaner aus *Anfragen → Einstellungen* (Standard: Pipedrive-Meetingplaner) in neuem Tab. Ist das Feld leer, öffnet er das Anfrageformular mit dem Haken „Vorführung / Test gewünscht“. Klicks erscheinen in der Statistik.
