<?php
/**
 * Normale Seiten (z. B. Impressum, Datenschutz) im Reese-Design.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
include __DIR__ . '/parts/header.php';
?>
  <section class="rl-hero rl-hero-sm">
    <div class="rl-wrap">
      <span class="rl-badge"><i></i>Reese GmbH · Braunschweig</span>
      <h1><?php echo esc_html( get_the_title() ); ?></h1>
    </div>
  </section>

  <?php
  // Inhalt rendern und Zwischenüberschriften mit Sprungmarken versehen (für das Inhaltsverzeichnis).
  ob_start();
  while ( have_posts() ) {
      the_post();
      the_content();
  }
  $roi_html = ob_get_clean();
  $roi_toc  = array();
  $roi_html = preg_replace_callback(
      '/<h2([^>]*)>(.*?)<\/h2>/is',
      function ( $m ) use ( &$roi_toc ) {
          $text = trim( wp_strip_all_tags( $m[2] ) );
          $id   = 'abschnitt-' . ( count( $roi_toc ) + 1 );
          $roi_toc[] = array( $id, $text );
          $attrs = preg_match( '/\sid=/', $m[1] ) ? $m[1] : $m[1] . ' id="' . $id . '"';
          return '<h2' . $attrs . '>' . $m[2] . '</h2>';
      },
      $roi_html
  );
  ?>
  <main class="rl-main rl-page" id="inhalt">
    <div class="rl-wrap rl-page-grid">
      <article class="rl-content">
        <?php echo $roi_html; // phpcs:ignore WordPress.Security.EscapeOutput -- Inhalt aus the_content(). ?>
      </article>
      <aside class="rl-side">
        <?php if ( count( $roi_toc ) >= 8 ) : ?>
        <nav class="rl-side-card rl-toc" aria-label="Inhaltsverzeichnis">
          <b>Inhalt</b>
          <ol>
            <?php foreach ( $roi_toc as $roi_item ) : ?>
            <li><a href="#<?php echo esc_attr( $roi_item[0] ); ?>"><?php echo esc_html( preg_replace( '/^\d+\.\s*/', '', $roi_item[1] ) ); ?></a></li>
            <?php endforeach; ?>
          </ol>
        </nav>
        <?php endif; ?>
        <div class="rl-side-card rl-side-contact">
          <b>Fragen? Wir helfen gern.</b>
          <p>REESE GmbH<br>Dieselstraße 6<br>38122 Braunschweig</p>
          <p><a href="tel:+49531289289">+49 531 289289</a><br><a href="mailto:info@reese-gmbh.de">info@reese-gmbh.de</a></p>
          <a class="rl-btn rl-btn-teal" href="<?php echo esc_url( roi_rechner_calc_url() . '#rechner' ); ?>">Zum ROI-Rechner</a>
        </div>
      </aside>
    </div>
  </main>
<?php include __DIR__ . '/parts/footer.php'; ?>
