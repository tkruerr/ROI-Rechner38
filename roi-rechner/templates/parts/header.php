<?php
/**
 * Gemeinsamer Kopf im Reese-Design (Dokumentkopf + Kopfzeile).
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$roi_assets = roi_rechner_assets_url();
$roi_calc   = roi_rechner_calc_url();
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class( 'roi-landing' ); ?>>
<?php wp_body_open(); ?>
<a class="rl-skip" href="#inhalt">Zum Inhalt springen</a>
<div class="rl">

  <header class="rl-header">
    <div class="rl-wrap rl-header-in">
      <a class="rl-logo" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="Reese GmbH – Startseite">
        <img src="<?php echo esc_url( $roi_assets . 'reese_logo.svg?ver=' . ROI_RECHNER_VERSION ); ?>" alt="Reese GmbH" width="150" height="40">
      </a>
      <button class="rl-menu" type="button" aria-expanded="false" aria-controls="rl-nav" aria-label="Menü öffnen"><span></span><span></span><span></span></button>
      <nav class="rl-nav" id="rl-nav" aria-label="Seitennavigation">
        <a href="<?php echo esc_url( home_url( '/' ) . '#roboter' ); ?>">Roboter</a>
        <a href="<?php echo esc_url( home_url( '/' ) . '#branchen' ); ?>">Branchen</a>
        <a href="<?php echo esc_url( $roi_calc . '#rechner' ); ?>">ROI-Rechner</a>
        <a href="#kontakt">Kontakt</a>
        <a class="rl-nav-tel" href="tel:+49531289289">Anrufen: +49 531 289289</a>
      </nav>
      <div class="rl-header-cta">
        <a class="rl-tel" href="tel:+49531289289">+49 531 289289</a>
        <a class="rl-btn rl-btn-teal" href="mailto:t.krueger@reese-gmbh.de?subject=Anfrage%20Reinigungsroboter">Jetzt anfragen</a>
      </div>
    </div>
  </header>

