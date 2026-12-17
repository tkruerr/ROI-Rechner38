<?php
/**
 * Plugin Name:       ROI-Rechner Reinigungsroboter
 * Description:       Interaktiver ROI-Rechner für Reinigungsroboter. Einbinden per Shortcode [roi_rechner] auf einer beliebigen Seite oder in einem Beitrag.
 * Version:           1.3.0
 * Requires at least: 5.0
 * Requires PHP:      7.0
 * Author:            Roboter38
 * Author URI:        https://www.roboter38.de
 * License:           GPL-2.0-or-later
 * Text Domain:       roi-rechner
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'ROI_RECHNER_VERSION', '1.3.0' );

/**
 * CSS und JS registrieren. Geladen werden sie nur auf Seiten, die den Shortcode enthalten.
 */
function roi_rechner_register_assets() {
	$url = plugin_dir_url( __FILE__ ) . 'assets/';
	wp_register_style( 'roi-rechner', $url . 'roi-rechner.css', array(), ROI_RECHNER_VERSION );
	wp_register_script( 'roi-rechner', $url . 'roi-rechner.js', array(), ROI_RECHNER_VERSION, true );

	// CSS früh im <head> laden, wenn eine Seite im Reese-Design ausgegeben wird.
	if ( roi_rechner_design_template() ) {
		wp_enqueue_style( 'roi-rechner' );
	}
}
add_action( 'wp_enqueue_scripts', 'roi_rechner_register_assets' );

/**
 * Shortcode [roi_rechner]
 * Hinweis: Den Shortcode nur einmal pro Seite einsetzen, da der Rechner feste IDs verwendet.
 */
function roi_rechner_shortcode() {
	wp_enqueue_style( 'roi-rechner' );
	wp_enqueue_script( 'roi-rechner' );

	$file = plugin_dir_path( __FILE__ ) . 'templates/rechner.html';
	if ( ! is_readable( $file ) ) {
		return '';
	}
	// Platzhalter {{assets}} im Template durch die URL des Assets-Ordners ersetzen (für die Logos).
	$assets = esc_url( plugin_dir_url( __FILE__ ) . 'assets/' );
	return str_replace( '{{assets}}', $assets, file_get_contents( $file ) );
}
add_shortcode( 'roi_rechner', 'roi_rechner_shortcode' );

/** URL des Assets-Ordners. */
function roi_rechner_assets_url() {
	return plugin_dir_url( __FILE__ ) . 'assets/';
}

/** Prüft, ob ein Beitrag den Rechner enthält. */
function roi_rechner_has_calc( $post ) {
	return $post instanceof WP_Post && has_shortcode( $post->post_content, 'roi_rechner' );
}

/** URL der ersten veröffentlichten Seite mit dem Rechner (Fallback: Startseite). */
function roi_rechner_calc_url() {
	static $url = null;
	if ( null === $url ) {
		$url = home_url( '/' );
		foreach ( get_pages( array( 'post_status' => 'publish' ) ) as $page ) {
			if ( roi_rechner_has_calc( $page ) ) {
				$url = get_permalink( $page );
				break;
			}
		}
	}
	return $url;
}

/**
 * Welche Vorlage im Reese-Design gilt für die aktuelle Anfrage?
 * - Seite mit Rechner und Startseite ohne statische Seite: Landingpage
 * - alle anderen Seiten (Impressum, Datenschutz …): Inhaltsseite
 */
function roi_rechner_design_template() {
	if ( is_admin() || is_feed() || is_embed() ) {
		return '';
	}
	if ( is_front_page() && is_home() ) {
		return 'landing.php';
	}
	if ( is_page() ) {
		return roi_rechner_has_calc( get_queried_object() ) ? 'landing.php' : 'page.php';
	}
	return '';
}

/** Theme-Vorlage durch die Reese-Vorlage ersetzen. */
function roi_rechner_template( $template ) {
	$name = roi_rechner_design_template();
	if ( $name ) {
		$file = plugin_dir_path( __FILE__ ) . 'templates/' . $name;
		if ( is_readable( $file ) ) {
			return $file;
		}
	}
	return $template;
}
add_filter( 'template_include', 'roi_rechner_template', 99 );
