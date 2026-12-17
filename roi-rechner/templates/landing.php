<?php
/**
 * Vollbild-Landingpage für Seiten mit [roi_rechner] (und die Startseite).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$roi_is_landing = true;
include __DIR__ . '/parts/header.php';
?>
  <section class="rl-hero">
    <div class="rl-wrap rl-hero-in">
      <div class="rl-hero-text">
        <span class="rl-badge"><i></i>Reinigungsrobotik von Reese aus Braunschweig</span>
        <h1>Lohnt sich ein Reinigungs&shy;roboter für Ihre Fläche?</h1>
        <p>Berechnen Sie in zwei Minuten Ihre monatliche Ersparnis, die Amortisation und die passende Finanzierung. Unverbindlich und sofort.</p>
        <div class="rl-hero-btns">
          <a class="rl-btn rl-btn-teal" href="#rechner">Jetzt berechnen</a>
          <a class="rl-btn rl-btn-ghost" href="tel:+49531289289">Beratung: 0531 289289</a>
        </div>
      </div>
      <div class="rl-hero-card">
        <h2>So funktioniert's</h2>
        <ol>
          <li><span><b>Fläche &amp; Reinigung</b> eingeben</span></li>
          <li><span><b>Roboter &amp; Finanzierung</b> wählen</span></li>
          <li><span><b>Ersparnis</b> ablesen und Angebot anfragen</span></li>
        </ol>
        <div class="rl-hero-brands">Pudu · Gausium · Ikitbot</div>
      </div>
    </div>
  </section>

  <section class="rl-usp" id="vorteile" aria-label="Vorteile">
    <div class="rl-wrap"><div class="rl-usp-in">
      <div><b>Starke Marken</b><span>Pudu, Gausium &amp; Ikitbot</span></div>
      <div><b>Flexibel finanzieren</b><span>Kauf oder Leasing 24–72 Monate</span></div>
      <div><b>Rundum betreut</b><span>Wartung &amp; Service-Stationen</span></div>
      <div><b>Persönlich vor Ort</b><span>Reese GmbH in Braunschweig</span></div>
    </div></div>
  </section>

  <main class="rl-main" id="inhalt">
    <span id="rechner" class="rl-anchor"></span>
    <div class="rl-wrap">
      <?php
      if ( is_singular() ) {
          while ( have_posts() ) {
              the_post();
              the_content();
          }
      } else {
          // Startseite ohne eigene Seite: Rechner direkt ausgeben.
          echo do_shortcode( '[roi_rechner]' );
      }
      ?>
    </div>
  </main>

<?php include __DIR__ . '/parts/footer.php'; ?>
