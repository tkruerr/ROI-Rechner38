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

## Aufbau

```
roi-rechner/
  roi-rechner.php          Plugin-Datei, registriert den Shortcode [roi_rechner]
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
