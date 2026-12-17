<?php
/**
 * Gemeinsamer Fuß im Reese-Design (Kontaktband, Fußzeile, Schnellkontakt).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$roi_assets = roi_rechner_assets_url();
$roi_landing = ! empty( $roi_is_landing );
?>
<?php if ( $roi_landing ) : ?>
  <section class="rl-contact" id="kontakt" aria-labelledby="rl-contact-h">
    <div class="rl-wrap">
      <div class="rl-contact-head">
        <h2 id="rl-contact-h">So erreichen Sie uns</h2>
        <p>Wir beraten Sie persönlich, rechnen Ihr Projekt durch und melden uns innerhalb von 24 Stunden.</p>
      </div>
      <div class="rl-contact-grid">
        <a class="rl-contact-card" href="tel:+49531289289">
          <span class="rl-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg></span>
          <b>Anrufen</b><span>+49 531 289289</span>
        </a>
        <a class="rl-contact-card" href="mailto:t.krueger@reese-gmbh.de?subject=Anfrage%20Reinigungsroboter">
          <span class="rl-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z"/></svg></span>
          <b>E-Mail schreiben</b><span>t.krueger@reese-gmbh.de</span>
        </a>
        <div class="rl-contact-card">
          <span class="rl-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg></span>
          <b>Vor Ort in Braunschweig</b><span>Dieselstraße 6, 38122 Braunschweig</span>
        </div>
      </div>
    </div>
  </section>
<?php endif; ?>

  <footer class="rl-footer"<?php echo $roi_landing ? '' : ' id="kontakt"'; ?>>
    <div class="rl-wrap rl-footer-in">
      <div>
        <img src="<?php echo esc_url( $roi_assets . 'reese_logo_white.svg?ver=' . ROI_RECHNER_VERSION ); ?>" alt="Reese GmbH" width="130" height="35">
        <p>Ihr Partner in Braunschweig für Büro, Digitalisierung und Reinigungsrobotik.</p>
        <ul class="rl-social" aria-label="Reese in sozialen Netzwerken">
          <li><a href="https://www.facebook.com/reesebs/" target="_blank" rel="noopener noreferrer" aria-label="Reese auf Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"/></svg></a></li>
          <li><a href="https://www.instagram.com/reesegmbh/" target="_blank" rel="noopener noreferrer" aria-label="Reese auf Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.9-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM12 3c-2.4 0-2.7 0-3.7.1-3.3.1-5.1 2-5.2 5.2C3 9.3 3 9.6 3 12s0 2.7.1 3.7c.1 3.3 2 5.1 5.2 5.2 1 .1 1.3.1 3.7.1s2.7 0 3.7-.1c3.3-.1 5.1-2 5.2-5.2.1-1 .1-1.3.1-3.7s0-2.7-.1-3.7c-.1-3.3-2-5.1-5.2-5.2C14.7 3 14.4 3 12 3zm0 1.6c2.4 0 2.6 0 3.6.1 2.4.1 3.6 1.3 3.7 3.7.1 1 .1 1.2.1 3.6s0 2.6-.1 3.6c-.1 2.4-1.3 3.6-3.7 3.7-1 .1-1.2.1-3.6.1s-2.6 0-3.6-.1c-2.4-.1-3.6-1.3-3.7-3.7-.1-1-.1-1.2-.1-3.6s0-2.6.1-3.6c.1-2.4 1.3-3.6 3.7-3.7 1-.1 1.2-.1 3.6-.1z"/></svg></a></li>
          <li><a href="https://www.xing.com/pages/reesegmbh" target="_blank" rel="noopener noreferrer" aria-label="Reese auf XING"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 7.2h2.9l1.8 3.1-2.5 4.4H4.5l2.5-4.4zM15.6 3h3l-5.4 9.6 3.5 6.4h-3l-3.5-6.4z"/></svg></a></li>
          <li><a href="https://de.linkedin.com/company/reese-gmbh" target="_blank" rel="noopener noreferrer" aria-label="Reese auf LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.9 8.8H3.6V20h3.3zM5.25 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.6c0-3-1.6-5-4.4-5-1.5 0-2.5.8-2.9 1.5V8.8H9.9V20h3.3v-5.6c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V20h3.3z"/></svg></a></li>
          <li><a href="https://www.youtube.com/channel/UCRt_0wmC40F_rZbNJ-tWx8A" target="_blank" rel="noopener noreferrer" aria-label="Reese auf YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/></svg></a></li>
        </ul>
      </div>
      <div>
        <b>Reese GmbH</b>
        <p>Dieselstraße 6<br>38122 Braunschweig</p>
      </div>
      <div>
        <b>Kontakt</b>
        <p><a href="tel:+49531289289">Telefon +49 531 289289</a><br><a href="mailto:info@reese-gmbh.de">info@reese-gmbh.de</a></p>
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
<script>
(function () {
  var b = document.querySelector('.rl-menu'), n = document.getElementById('rl-nav');
  if (!b || !n) return;
  function set(open) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); b.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen'); n.classList.toggle('is-open', open); }
  b.addEventListener('click', function () { set(b.getAttribute('aria-expanded') !== 'true'); });
  n.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
</script>
<?php wp_footer(); ?>
</body>
</html>
