<?php
/**
 * Plugin Name:       ROI-Rechner Reinigungsroboter
 * Description:       Interaktiver ROI-Rechner für Reinigungsroboter. Einbinden per Shortcode [roi_rechner] auf einer beliebigen Seite oder in einem Beitrag.
 * Version:           1.2.1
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

define( 'ROI_RECHNER_VERSION', '1.2.1' );

/**
 * CSS und JS registrieren. Geladen werden sie nur auf Seiten, die den Shortcode enthalten.
 */
function roi_rechner_register_assets() {
	$url = plugin_dir_url( __FILE__ ) . 'assets/';
	wp_register_style( 'roi-rechner', $url . 'roi-rechner.css', array(), ROI_RECHNER_VERSION );
	wp_register_script( 'roi-rechner', $url . 'roi-rechner.js', array(), ROI_RECHNER_VERSION, true );

	// CSS früh im <head> laden, wenn die aktuelle Seite den Shortcode enthält (verhindert kurzes Aufblitzen ohne Styles).
	global $post;
	if ( is_singular() && $post instanceof WP_Post && has_shortcode( $post->post_content, 'roi_rechner' ) ) {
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

/**
 * Seiten mit dem Shortcode als Vollbild-Landingpage im Reese-Design ausgeben
 * (eigener Kopf, Hero, Vorteile, Kontakt und Fußzeile statt Theme-Layout).
 */
function roi_rechner_template( $template ) {
	global $post;
	if ( is_singular() && $post instanceof WP_Post && has_shortcode( $post->post_content, 'roi_rechner' ) ) {
		$landing = plugin_dir_path( __FILE__ ) . 'templates/landing.php';
		if ( is_readable( $landing ) ) {
			return $landing;
		}
	}
	return $template;
}
add_filter( 'template_include', 'roi_rechner_template', 99 );
