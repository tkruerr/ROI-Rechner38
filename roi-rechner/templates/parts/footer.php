<?php
/**
 * Gemeinsamer Fuß im Reese-Design (Kontaktband, Fußzeile, Schnellkontakt).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$roi_assets = roi_rechner_assets_url();
?>
  <section class="rl-cta" id="kontakt">
    <div class="rl-wrap"><div class="rl-cta-in">
      <div>
        <h2>Lassen Sie uns über Ihre Fläche sprechen.</h2>
        <p>Wir prüfen Ihre Zahlen, beraten Sie persönlich und melden uns innerhalb von 24 Stunden.</p>
      </div>
      <div class="rl-cta-btns">
        <a class="rl-btn rl-btn-teal" href="mailto:t.krueger@reese-gmbh.de?subject=Anfrage%20Reinigungsroboter">Angebot anfragen</a>
        <a class="rl-btn rl-btn-ghost" href="tel:+49531289289">0531 289289</a>
      </div>
    </div></div>
  </section>

  <footer class="rl-footer">
    <div class="rl-wrap rl-footer-in">
      <div>
        <img src="<?php echo esc_url( $roi_assets . 'reese_logo_white.svg' ); ?>" alt="Reese GmbH" width="130" height="35">
        <p>Ihr Partner in Braunschweig für Büro, Digitalisierung und Reinigungsrobotik.</p>
      </div>
      <div>
        <b>Reese GmbH</b>
        <p>Dieselstraße 6<br>38122 Braunschweig</p>
      </div>
      <div>
        <b>Kontakt</b>
        <p><a href="tel:+49531289289">Telefon 0531 289289</a><br><a href="mailto:info@reese-gmbh.de">info@reese-gmbh.de</a></p>
      </div>
      <div>
        <b>Rechtliches</b>
        <p><a href="<?php echo esc_url( home_url( '/impressum/' ) ); ?>">Impressum</a><br><a href="<?php echo esc_url( home_url( '/datenschutz/' ) ); ?>">Datenschutz</a></p>
      </div>
    </div>
    <div class="rl-wrap rl-copy">© <?php echo esc_html( gmdate( 'Y' ) ); ?> Reese GmbH Braunschweig</div>
  </footer>

  <div class="rl-float" aria-label="Schnellkontakt">
    <a href="tel:+49531289289" aria-label="Anrufen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg></a>
    <a href="mailto:t.krueger@reese-gmbh.de?subject=Anfrage%20Reinigungsroboter" aria-label="E-Mail schreiben"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z"/></svg></a>
  </div>
</div>
<?php wp_footer(); ?>
</body>
</html>
