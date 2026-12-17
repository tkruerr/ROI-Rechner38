<?php
/**
 * Plugin Name:       ROI-Rechner Reinigungsroboter
 * Description:       Interaktiver ROI-Rechner für Reinigungsroboter. Einbinden per Shortcode [roi_rechner] auf einer beliebigen Seite oder in einem Beitrag.
 * Version: 1.5.4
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

define( 'ROI_RECHNER_VERSION', '1.5.4' );

// Anfrageformular, Anfragen im Adminbereich und anonyme Nutzungsstatistik
require_once __DIR__ . '/includes/anfragen.php';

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
	wp_localize_script(
		'roi-rechner',
		'ROI_RECHNER',
		array(
			'rest'    => esc_url_raw( rest_url( 'roi-rechner/v1/' ) ),
			'contact' => roi_rechner_contact_email(),
			'booking' => roi_rechner_booking_url(),
		)
	);

	$file = plugin_dir_path( __FILE__ ) . 'templates/rechner.html';
	if ( ! is_readable( $file ) ) {
		return '';
	}
	// Platzhalter {{assets}} im Template durch die URL des Assets-Ordners ersetzen (für die Logos).
	$assets = esc_url( plugin_dir_url( __FILE__ ) . 'assets/' );
	$privacy = esc_url( home_url( '/datenschutz/' ) );
	return str_replace( array( '{{assets}}', '{{privacy}}' ), array( $assets, $privacy ), file_get_contents( $file ) );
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
	if ( is_front_page() ) {
		return 'home.php';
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

/**
 * Kopfbereich ergänzen: Favicon und Meta-Beschreibung (nur wenn kein SEO-Plugin aktiv ist).
 */
function roi_rechner_head() {
	$tpl = roi_rechner_design_template();
	if ( ! $tpl ) {
		return;
	}
	$assets = roi_rechner_assets_url();
	if ( ! has_site_icon() ) {
		echo '<link rel="icon" href="' . esc_url( $assets . 'favicon.png' ) . '" sizes="96x96" type="image/png">' . "\n";
		echo '<link rel="apple-touch-icon" href="' . esc_url( $assets . 'apple-touch-icon.png' ) . '">' . "\n";
	}
	if ( defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'AIOSEO_VERSION' ) || defined( 'SEOPRESS_VERSION' ) ) {
		return;
	}
	$slug = is_page() ? get_post_field( 'post_name', get_queried_object_id() ) : '';
	if ( 'home.php' === $tpl ) {
		$desc = 'Reinigungsroboter von Pudu und Gausium für Büro, Hotel, Handel, Pflege und Industrie. Beratung, Test vor Ort, Leasing und Wartung von der Reese GmbH in Braunschweig.';
	} elseif ( 'landing.php' === $tpl ) {
		$desc = 'ROI-Rechner für Reinigungsroboter von Pudu und Gausium: monatliche Ersparnis, Amortisation und Finanzierung in zwei Minuten berechnen. Beratung durch die Reese GmbH in Braunschweig.';
	} elseif ( 'impressum' === $slug ) {
		$desc = 'Impressum der REESE GmbH, Dieselstraße 6, 38122 Braunschweig.';
	} elseif ( 'datenschutz' === $slug ) {
		$desc = 'Datenschutzerklärung der REESE GmbH für roboter38.de: welche Daten wir verarbeiten und welche Rechte Sie haben.';
	} else {
		$desc = wp_trim_words( wp_strip_all_tags( get_post_field( 'post_content', get_queried_object_id() ) ), 28, '…' );
	}
	if ( $desc ) {
		echo '<meta name="description" content="' . esc_attr( $desc ) . '">' . "\n";
	}
}
add_action( 'wp_head', 'roi_rechner_head', 2 );

/**
 * Datenschutz: Für Besucher keine unnötigen Skripte laden.
 * - WordPress-Emoji-Skript (kann Grafiken von WordPress-Servern nachladen)
 * - Cookie-Skript des vorinstallierten „Strato Assistant“ (setzt sonst ein Cookie bei jedem Besucher)
 */
function roi_rechner_privacy_cleanup() {
	remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
	remove_action( 'wp_print_styles', 'print_emoji_styles' );
	remove_action( 'wp_enqueue_scripts', 'wp_enqueue_emoji_styles' );
}
add_action( 'init', 'roi_rechner_privacy_cleanup' );

function roi_rechner_dequeue_strato() {
	if ( is_admin() || is_user_logged_in() ) {
		return;
	}
	wp_dequeue_script( 'strato-assistant-wp-cookies' );
	wp_deregister_script( 'strato-assistant-wp-cookies' );
}
add_action( 'wp_enqueue_scripts', 'roi_rechner_dequeue_strato', 999 );
add_action( 'wp_print_scripts', 'roi_rechner_dequeue_strato', 999 );
