<?php
/**
 * Startseite: Landingpage für Reinigungsroboter. Der ROI-Rechner liegt auf seiner eigenen Seite.
 * Modelle und Preise: UVP netto laut Terra-Sortiment (wie in assets/roi-rechner.js). Bei Preisänderungen beides anpassen.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$roi_is_landing = true;
$roi_calc       = roi_rechner_calc_url();
$roi_rechner    = $roi_calc . '#rechner';

$roi_ic = array(
	'compact'  => '<path d="M4 15a8 8 0 0 1 16 0v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="11" r="2"/><path d="M8 19v1M16 19v1"/>',
	'carpet'   => '<path d="M3 17h18M5 17V9a7 7 0 0 1 14 0v8"/><path d="M7 21l1-4M12 21v-4M17 21l-1-4"/>',
	'scrub'    => '<rect x="5" y="4" width="14" height="11" rx="3"/><circle cx="9" cy="18" r="2"/><circle cx="15" cy="18" r="2"/><path d="M9 8h6"/>',
	'hall'     => '<path d="M3 21V9l9-5 9 5v12"/><path d="M7 21v-7h10v7M7 17h10"/>',
	'industry' => '<path d="M3 21V11l5 3V11l5 3V11l5 3V5h3v16z"/><path d="M7 18h2M12 18h2M17 18h2"/>',
	'office'   => '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M10 21v-4h4v4"/>',
	'hotel'    => '<path d="M3 19v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8M3 15h18M7 9V6h4v3"/>',
	'shop'     => '<path d="M4 9h16l-1 11H5zM8 9V7a4 4 0 0 1 8 0v2"/>',
	'care'     => '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M12 10v4M10 12h4"/>',
	'school'   => '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',
	'logistic' => '<rect x="2" y="7" width="12" height="10" rx="1"/><path d="M14 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
	'talk'     => '<path d="M4 5h16v10H9l-5 4z"/>',
	'test'     => '<path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5-10V3"/>',
	'truck'    => '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
	'wrench'   => '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>',
	'calc'     => '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/>',
);
if ( ! function_exists( 'roi_home_icon' ) ) {
	function roi_home_icon( $d ) {
		return '<svg viewBox="0 0 24 24" aria-hidden="true">' . $d . '</svg>';
	}
}

$roi_cats = array(
	array( 'compact', 'Kompakt für Büro, Praxis & Hotel', 'bis ca. 3.000 m² · Hartboden und Teppich', 'Wendige Roboter für verwinkelte Räume und Flure. Saugen, wischen und schrubben in einem Gerät, leise genug für den laufenden Betrieb.', array( 'Pudu CC1 2025', 'Pudu CC1 Pro', 'Pudu CC1 Pro Disc', 'Pudu ET1', 'Gausium Phantas' ), 12000 ),
	array( 'carpet', 'Saugen & Teppich', 'bis ca. 8.000 m² · Teppich und gemischte Böden', 'Für Büros, Hotels und Kinos mit viel Teppich. Starke Saugleistung, HEPA-Filter und große Staubbeutel.', array( 'Gausium Vacuum 40', 'Gausium Phantas', 'Pudu CC1 Pro' ), 12999 ),
	array( 'scrub', 'Scheuersaugen mittlere Flächen', '3.000 bis 12.000 m² · Hartboden', 'Nassreinigung von Fluren, Verkaufsflächen und Eingangsbereichen. Mit Workstation füllt und leert der Roboter selbst.', array( 'Gausium Mira', 'Gausium Scrubber 50 Pro', 'Gausium Omnie', 'Pudu BG1 Pro' ), 17999 ),
	array( 'hall', 'Große Flächen & Hallen', 'ab 10.000 m² · Hartboden und Beton', 'Flughäfen, Einkaufszentren und Hallen. Hohe Flächenleistung, große Tanks und lange Laufzeit.', array( 'Gausium Beetle Pro', 'Gausium Beetle V2.0', 'Gausium Marvel', 'Gausium Scrubber 75' ), 15999 ),
	array( 'industry', 'Industrie & Kehren', '10.000 bis 25.000 m² · Beton und Industrieböden', 'Kehrroboter für Lager, Produktion und Parkhäuser. Robust gebaut, auch für groben Schmutz.', array( 'Pudu MT1', 'Pudu MT1 Vac', 'Pudu MT1 Max' ), 17900 ),
);

$roi_branchen = array(
	array( 'office', 'Büro & Verwaltung', 'Teppich und Flure täglich sauber, bevor die Mitarbeitenden kommen.' ),
	array( 'hotel', 'Hotel & Gastronomie', 'Lobby, Flure und Frühstücksraum, auch während des Betriebs.' ),
	array( 'shop', 'Handel & Einkaufszentren', 'Große Verkaufsflächen nach Ladenschluss zuverlässig gereinigt.' ),
	array( 'care', 'Pflege & Kliniken', 'Gleichbleibende Hygiene, das Personal gewinnt Zeit für Menschen.' ),
	array( 'school', 'Schulen & Hochschulen', 'Flure, Mensen und Hörsäle zwischen den Unterrichtszeiten.' ),
	array( 'logistic', 'Logistik & Industrie', 'Hallenböden staubfrei, weniger Ausfälle und sicherere Wege.' ),
);

$roi_steps = array(
	array( 'talk', 'Beratung', 'Wir schauen uns Ihre Flächen an und empfehlen das passende Modell.' ),
	array( 'test', 'Test vor Ort', 'Sie sehen den Roboter auf Ihren eigenen Böden im Einsatz.' ),
	array( 'truck', 'Lieferung & Einweisung', 'Wir kartieren die Flächen und schulen Ihr Team.' ),
	array( 'wrench', 'Wartung & Service', 'Wartungsvertrag, Ersatzteile und schnelle Hilfe aus Braunschweig.' ),
);

include __DIR__ . '/parts/header.php';
?>
  <section class="rl-hero rh-hero">
    <div class="rl-wrap rl-hero-in">
      <div class="rl-hero-text">
        <span class="rl-badge"><i></i>Reinigungsrobotik von Reese aus Braunschweig</span>
        <h1>Reinigungsroboter für Ihr Unternehmen</h1>
        <p>Autonome Bodenreinigung von Pudu und Gausium, persönlich beraten, geliefert und betreut von der Reese GmbH. Kaufen oder leasen, mit Wartung aus einer Hand.</p>
        <div class="rl-hero-btns">
          <a class="rl-btn rl-btn-teal" href="#roboter">Roboter entdecken</a>
          <a class="rl-btn rl-btn-ghost" href="<?php echo esc_url( $roi_rechner ); ?>">Ersparnis berechnen</a>
        </div>
      </div>
      <div class="rl-hero-card rh-facts">
        <h2>Auf einen Blick</h2>
        <dl>
          <div><dt>Modelle</dt><dd>20+</dd></div>
          <div><dt>Marken</dt><dd>Pudu &amp; Gausium</dd></div>
          <div><dt>Preise</dt><dd>ab 12.000 €<small>netto, UVP</small></dd></div>
          <div><dt>Leasing</dt><dd>24–72 Monate</dd></div>
        </dl>
        <a class="rh-facts-link" href="<?php echo esc_url( $roi_rechner ); ?>">Lohnt sich das für Sie? Zum ROI-Rechner <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>

  <section class="rl-usp" id="vorteile" aria-label="Vorteile">
    <div class="rl-wrap"><div class="rl-usp-in">
      <div><b>Starke Marken</b><span>Pudu &amp; Gausium</span></div>
      <div><b>Flexibel finanzieren</b><span>Kauf oder Leasing 24–72 Monate</span></div>
      <div><b>Rundum betreut</b><span>Wartung &amp; Service-Stationen</span></div>
      <div><b>Persönlich vor Ort</b><span>Reese GmbH in Braunschweig</span></div>
    </div></div>
  </section>

  <main id="inhalt">
    <section class="rh-section" id="roboter" aria-labelledby="rh-roboter-t">
      <div class="rl-wrap">
        <div class="rh-head">
          <span class="rh-kicker">Unser Sortiment</span>
          <h2 id="rh-roboter-t">Der richtige Roboter für jede Fläche</h2>
          <p>Vom kompakten Allrounder fürs Büro bis zur Kehrmaschine für die Lagerhalle. Wir helfen Ihnen, das passende Modell zu finden.</p>
        </div>
        <div class="rh-cats">
          <?php foreach ( $roi_cats as $c ) : ?>
          <article class="rh-cat">
            <span class="rh-ico"><?php echo roi_home_icon( $roi_ic[ $c[0] ] ); ?></span>
            <h3><?php echo esc_html( $c[1] ); ?></h3>
            <p class="rh-cat-meta"><?php echo esc_html( $c[2] ); ?></p>
            <p><?php echo esc_html( $c[3] ); ?></p>
            <ul class="rh-models">
              <?php foreach ( $c[4] as $m ) : ?><li><?php echo esc_html( $m ); ?></li><?php endforeach; ?>
            </ul>
            <div class="rh-cat-foot">
              <span class="rh-price">ab <b><?php echo esc_html( number_format( $c[5], 0, ',', '.' ) ); ?> €</b> <small>netto, UVP</small></span>
              <a class="rh-link" href="<?php echo esc_url( $roi_rechner ); ?>">Ersparnis berechnen <span aria-hidden="true">→</span></a>
            </div>
          </article>
          <?php endforeach; ?>
          <article class="rh-cat rh-cat-cta">
            <span class="rh-ico"><?php echo roi_home_icon( $roi_ic['talk'] ); ?></span>
            <h3>Nicht sicher, welcher passt?</h3>
            <p>Sagen Sie uns Fläche, Bodenart und Reinigungszeiten. Wir empfehlen Ihnen das passende Modell und rechnen die Kosten durch.</p>
            <div class="rh-cat-foot">
              <a class="rl-btn rl-btn-teal" href="tel:+49531289289">+49 531 289289</a>
              <a class="rh-link" href="mailto:t.krueger@reese-gmbh.de?subject=Beratung%20Reinigungsroboter">E-Mail schreiben <span aria-hidden="true">→</span></a>
            </div>
          </article>
        </div>
        <p class="rh-note">Alle Preise netto zzgl. MwSt., unverbindliche Preisempfehlung (UVP). Leasing und Wartungsverträge auf Anfrage.</p>
      </div>
    </section>

    <section class="rh-section rh-alt" id="branchen" aria-labelledby="rh-branchen-t">
      <div class="rl-wrap">
        <div class="rh-head">
          <span class="rh-kicker">Branchen</span>
          <h2 id="rh-branchen-t">Im Einsatz, wo Sauberkeit zählt</h2>
        </div>
        <div class="rh-grid3">
          <?php foreach ( $roi_branchen as $b ) : ?>
          <div class="rh-tile">
            <span class="rh-ico rh-ico-sm"><?php echo roi_home_icon( $roi_ic[ $b[0] ] ); ?></span>
            <div><h3><?php echo esc_html( $b[1] ); ?></h3><p><?php echo esc_html( $b[2] ); ?></p></div>
          </div>
          <?php endforeach; ?>
        </div>
      </div>
    </section>

    <section class="rh-section" id="ablauf" aria-labelledby="rh-ablauf-t">
      <div class="rl-wrap">
        <div class="rh-head">
          <span class="rh-kicker">So läuft es mit Reese</span>
          <h2 id="rh-ablauf-t">In vier Schritten zum eigenen Reinigungsroboter</h2>
        </div>
        <ol class="rh-steps">
          <?php foreach ( $roi_steps as $i => $s ) : ?>
          <li>
            <span class="rh-ico"><?php echo roi_home_icon( $roi_ic[ $s[0] ] ); ?></span>
            <span class="rh-step-no"><?php echo (int) $i + 1; ?></span>
            <h3><?php echo esc_html( $s[1] ); ?></h3>
            <p><?php echo esc_html( $s[2] ); ?></p>
          </li>
          <?php endforeach; ?>
        </ol>
      </div>
    </section>

    <section class="rh-roi" aria-labelledby="rh-roi-t">
      <div class="rl-wrap">
        <div class="rh-roi-in">
          <span class="rh-ico rh-ico-light"><?php echo roi_home_icon( $roi_ic['calc'] ); ?></span>
          <div class="rh-roi-text">
            <h2 id="rh-roi-t">Lohnt sich ein Roboter für Ihre Fläche?</h2>
            <p>Unser ROI-Rechner zeigt Ihnen in zwei Minuten die monatliche Ersparnis, die Amortisation und die passende Finanzierung, mit allen Modellen und aktuellen Preisen.</p>
          </div>
          <a class="rl-btn rl-btn-teal" href="<?php echo esc_url( $roi_rechner ); ?>">Zum ROI-Rechner</a>
        </div>
      </div>
    </section>
  </main>

<?php include __DIR__ . '/parts/footer.php'; ?>
