<?php
/**
 * Vollbild-Landingpage für Seiten mit [roi_rechner].
 * Ersetzt Kopf- und Fußbereich des Themes durch einen Reese-Auftritt.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$roi_assets = plugin_dir_url( dirname( __FILE__ ) ) . 'assets/';
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class( 'roi-landing' ); ?>>
<?php wp_body_open(); ?>
<div class="rl">

  <header class="rl-header">
    <div class="rl-wrap rl-header-in">
      <a class="rl-logo" href="https://www.reese-gmbh.de" aria-label="Reese GmbH – zur Website">
        <img src="<?php echo esc_url( $roi_assets . 'reese_logo.svg' ); ?>" alt="Reese GmbH" width="150" height="40">
      </a>
      <nav class="rl-nav" aria-label="Seitennavigation">
        <a href="#rechner">ROI-Rechner</a>
        <a href="#vorteile">Vorteile</a>
        <a href="#kontakt">Kontakt</a>
      </nav>
      <div class="rl-header-cta">
        <a class="rl-tel" href="tel:+49531289289">0531 289289</a>
        <a class="rl-btn rl-btn-teal" href="mailto:t.krueger@reese-gmbh.de?subject=Anfrage%20Reinigungsroboter">Jetzt anfragen</a>
      </div>
    </div>
  </header>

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

  <main class="rl-main" id="rechner">
    <div class="rl-wrap">
      <?php
      while ( have_posts() ) {
          the_post();
          the_content();
      }
      ?>
    </div>
  </main>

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
