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

  <main class="rl-main rl-page">
    <div class="rl-wrap">
      <article class="rl-content">
        <?php
        while ( have_posts() ) {
            the_post();
            the_content();
        }
        ?>
      </article>
    </div>
  </main>
<?php include __DIR__ . '/parts/footer.php'; ?>
