<?php
/**
 * HTML-Mails des Anfrageformulars im Reese-Design.
 * Tabellen-Layout mit Inline-Styles, damit es in Outlook, Gmail und Apple Mail gleich aussieht.
 * Logos als PNG (viele Mailprogramme zeigen kein SVG).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Absender: Name und Adresse. Per Filter änderbar. */
function roi_rechner_mail_sender() {
	return apply_filters(
		'roi_rechner_mail_sender',
		array(
			'name'  => 'Tim Krüger | REESE GmbH',
			'email' => roi_rechner_contact_email(),
			'phone' => '+49 531 289289',
		)
	);
}

/**
 * Ist ein SMTP-Plugin aktiv? Nur dann senden wir mit der Reese-Adresse als Absender.
 * Ohne SMTP würde der Webserver im Namen von reese-gmbh.de senden; das landet oft im Spam oder wird abgewiesen.
 */
function roi_rechner_smtp_active() {
	$active = defined( 'WPMS_PLUGIN_VER' ) || defined( 'FLUENTMAIL' ) || defined( 'POST_SMTP_VER' ) || defined( 'EASY_WP_SMTP_PLUGIN_VERSION' ) || class_exists( 'EasyWPSMTP' ) || defined( 'SMTP_MAILER_VERSION' );
	return (bool) apply_filters( 'roi_rechner_smtp_active', $active );
}

/** Kopfzeilen für HTML-Mails. */
function roi_rechner_mail_headers( $reply_to ) {
	$s       = roi_rechner_mail_sender();
	$headers = array( 'Content-Type: text/html; charset=UTF-8' );
	if ( roi_rechner_smtp_active() ) {
		$headers[] = 'From: ' . $s['name'] . ' <' . $s['email'] . '>';
	}
	if ( $reply_to ) {
		$headers[] = 'Reply-To: ' . $reply_to;
	}
	return $headers;
}

/** HTML-Mail mit Text-Alternative versenden. */
function roi_rechner_send_html( $to, $subject, $html, $text, $reply_to ) {
	$alt = function ( $phpmailer ) use ( $text ) {
		$phpmailer->AltBody = $text;
	};
	add_action( 'phpmailer_init', $alt );
	$ok = wp_mail( $to, $subject, $html, roi_rechner_mail_headers( $reply_to ) );
	remove_action( 'phpmailer_init', $alt );
	return $ok;
}

/** Gesäuberte Zeilen [Bezeichnung, Wert] aus der Anfrage. */
function roi_rechner_clean_rows( $rows, $max = 12 ) {
	$out = array();
	if ( is_array( $rows ) ) {
		foreach ( array_slice( $rows, 0, $max ) as $row ) {
			if ( is_array( $row ) && 2 === count( $row ) ) {
				$out[] = array( mb_substr( sanitize_text_field( $row[0] ), 0, 80 ), mb_substr( sanitize_text_field( $row[1] ), 0, 160 ) );
			}
		}
	}
	return $out;
}

function roi_rechner_clean_sections( $sections ) {
	$out = array();
	if ( is_array( $sections ) ) {
		foreach ( array_slice( $sections, 0, 6 ) as $sec ) {
			if ( is_array( $sec ) && isset( $sec['title'], $sec['rows'] ) ) {
				$out[] = array(
					'title' => mb_substr( sanitize_text_field( $sec['title'] ), 0, 60 ),
					'rows'  => roi_rechner_clean_rows( $sec['rows'] ),
				);
			}
		}
	}
	return $out;
}

function roi_rechner_clean_kpis( $k ) {
	$keys = array( 'save', 'year', 'termLabel', 'term', 'paybackLabel', 'payback', 'free', 'robot', 'fin' );
	$out  = array();
	foreach ( $keys as $key ) {
		$out[ $key ] = is_array( $k ) && isset( $k[ $key ] ) ? mb_substr( sanitize_text_field( $k[ $key ] ), 0, 80 ) : '';
	}
	$out['negative'] = is_array( $k ) && ! empty( $k['negative'] );
	return $out;
}

/**
 * Baut die HTML-Mail.
 * $a: preheader, title, intro (HTML), kpis, sections, link, link_label, contact (Zeilen), message, admin_link, outro (HTML)
 */
function roi_rechner_mail_html( $a ) {
	$navy  = '#005186';
	$deep  = '#003d66';
	$teal  = '#5ebec8';
	$text  = '#4b5566';
	$line  = '#e3e7ee';
	$font  = "font-family:Roboto,'Segoe UI',Helvetica,Arial,sans-serif;";
	$s     = roi_rechner_mail_sender();
	$logo  = esc_url( roi_rechner_assets_url() . 'reese_logo_mail_white.png' );
	$home  = esc_url( home_url( '/' ) );
	$k     = isset( $a['kpis'] ) ? $a['kpis'] : null;
	$e     = 'esc_html';

	$h  = '<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">';
	$h .= '<meta name="color-scheme" content="light"><title>' . $e( $a['title'] ) . '</title></head>';
	$h .= '<body style="margin:0;padding:0;background:#eef2f6;">';
	// Vorschauzeile im Posteingang
	$h .= '<div style="display:none;max-height:0;overflow:hidden;opacity:0;">' . $e( $a['preheader'] ) . '</div>';
	$h .= '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#eef2f6;"><tr><td align="center" style="padding:24px 12px;">';
	$h .= '<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden;' . $font . '">';

	// Kopf
	$h .= '<tr><td style="background:' . $navy . ';background-image:linear-gradient(135deg,' . $deep . ',' . $navy . ' 60%,#0a6aa0);padding:26px 32px 28px;">';
	$h .= '<a href="' . $home . '"><img src="' . $logo . '" width="140" height="38" alt="REESE" style="display:block;border:0;width:140px;height:auto;"></a>';
	$h .= '<div style="height:3px;width:48px;background:' . $teal . ';border-radius:2px;margin:22px 0 14px;"></div>';
	$h .= '<h1 style="margin:0;font-size:24px;line-height:1.3;font-weight:500;color:#ffffff;' . $font . '">' . $e( $a['title'] ) . '</h1>';
	$h .= '</td></tr>';

	// Einleitung
	$h .= '<tr><td style="padding:28px 32px 8px;font-size:15px;line-height:1.6;color:' . $text . ';">' . $a['intro'] . '</td></tr>';

	// Kontaktdaten (nur interne Mail)
	if ( ! empty( $a['contact'] ) ) {
		$h .= '<tr><td style="padding:12px 32px 4px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3fafb;border:1px solid #cfe7ea;border-radius:12px;"><tr><td style="padding:18px 20px;">';
		$h .= '<div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:' . $navy . ';font-weight:700;margin-bottom:8px;">Kontakt</div>';
		foreach ( $a['contact'] as $row ) {
			$h .= '<div style="font-size:15px;line-height:1.7;color:#2f3a4a;"><span style="color:' . $text . ';display:inline-block;min-width:130px;">' . $e( $row[0] ) . '</span>' . $row[1] . '</div>';
		}
		if ( ! empty( $a['message'] ) ) {
			$h .= '<div style="margin-top:12px;padding-top:12px;border-top:1px solid #cfe7ea;font-size:15px;line-height:1.6;color:#2f3a4a;"><span style="color:' . $text . ';">Nachricht</span><br>' . nl2br( $e( $a['message'] ) ) . '</div>';
		}
		$h .= '</td></tr></table></td></tr>';
	}

	// Ersparnis-Karte
	if ( $k ) {
		$big = $k['negative'] ? '#c0392b' : '#ffffff';
		$h  .= '<tr><td style="padding:18px 32px 6px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:' . $navy . ';background-image:linear-gradient(135deg,' . $deep . ',' . $navy . ');border-radius:12px;"><tr><td style="padding:22px 24px 18px;">';
		$h  .= '<div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:' . $teal . ';font-weight:700;">Ersparnis pro Monat</div>';
		$h  .= '<div style="font-size:40px;line-height:1.15;font-weight:500;color:' . $big . ';margin:6px 0 4px;">' . $e( $k['save'] ) . '</div>';
		$h  .= '<div style="font-size:14px;color:#d5e3ee;">' . $e( $k['robot'] ) . ' · ' . $e( $k['fin'] ) . '</div>';
		$h  .= '</td></tr><tr><td style="padding:0 16px 16px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">';
		$tiles = array(
			array( 'Pro Jahr', $k['year'] ),
			array( $k['termLabel'], $k['term'] ),
			array( $k['paybackLabel'], $k['payback'] ),
			array( 'Freie Stunden / Monat', $k['free'] ),
		);
		// 2 × 2 Kacheln, damit es auch auf dem Handy lesbar bleibt
		foreach ( array_chunk( $tiles, 2 ) as $pair ) {
			$h .= '<tr>';
			foreach ( $pair as $t ) {
				$h .= '<td width="50%" valign="top" style="padding:4px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="background:#1d6a9c;border-radius:10px;padding:10px 14px 12px;">';
				$h .= '<div style="font-size:12px;line-height:1.3;color:#d5e3ee;">' . $e( $t[0] ) . '</div>';
				$h .= '<div style="font-size:18px;line-height:1.3;font-weight:700;color:#ffffff;margin-top:3px;">' . $e( $t[1] ) . '</div></td></tr></table></td>';
			}
			$h .= '</tr>';
		}
		$h .= '</table></td></tr></table></td></tr>';
	}

	// Abschnitte
	$n = 0;
	foreach ( $a['sections'] as $sec ) {
		if ( ! $sec['rows'] ) {
			continue;
		}
		$n++;
		$h .= '<tr><td style="padding:22px 32px 0;">';
		$h .= '<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="width:26px;height:26px;border-radius:13px;background:' . $teal . ';color:#0b2238;font-size:13px;font-weight:700;text-align:center;line-height:26px;">' . $n . '</td>';
		$h .= '<td style="padding-left:10px;font-size:17px;font-weight:500;color:' . $navy . ';">' . $e( $sec['title'] ) . '</td></tr></table>';
		$h .= '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;">';
		foreach ( $sec['rows'] as $row ) {
			if ( '–' === $row[1] ) {
				continue; // leere Angaben weglassen
			}
			$h .= '<tr><td style="padding:9px 0;border-bottom:1px solid ' . $line . ';font-size:14px;color:' . $text . ';">' . $e( $row[0] ) . '</td>';
			$h .= '<td align="right" style="padding:9px 0 9px 12px;border-bottom:1px solid ' . $line . ';font-size:14px;color:#2f3a4a;font-weight:600;">' . $e( $row[1] ) . '</td></tr>';
		}
		$h .= '</table></td></tr>';
	}

	// Knopf
	if ( ! empty( $a['link'] ) ) {
		$h .= '<tr><td align="left" style="padding:28px 32px 6px;"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="border-radius:500px;background:' . $teal . ';">';
		$h .= '<a href="' . esc_url( $a['link'] ) . '" style="display:inline-block;padding:14px 28px;font-size:14px;letter-spacing:1px;text-transform:uppercase;color:' . $deep . ';text-decoration:none;font-weight:700;' . $font . '">' . $e( $a['link_label'] ) . '</a>';
		$h .= '</td>';
		if ( ! empty( $a['admin_link'] ) ) {
			$h .= '<td style="padding-left:16px;"><a href="' . esc_url( $a['admin_link'] ) . '" style="font-size:14px;color:' . $navy . ';">In WordPress ansehen</a></td>';
		}
		$h .= '</tr></table></td></tr>';
	}

	// Abschluss
	if ( ! empty( $a['outro'] ) ) {
		$h .= '<tr><td style="padding:22px 32px 6px;font-size:15px;line-height:1.6;color:' . $text . ';">' . $a['outro'] . '</td></tr>';
	}
	$h .= '<tr><td style="padding:14px 32px 26px;font-size:12px;line-height:1.5;color:#8a94a6;">Alle Preise netto zzgl. gesetzlicher MwSt. (UVP). Unverbindliche Beispielkalkulation; tatsächliche Einsparungen hängen von Fläche, Einsatzzeiten, Reinigungsprozess und Standort ab.</td></tr>';

	// Fuß
	$h .= '<tr><td style="background:' . $deep . ';padding:22px 32px;font-size:13px;line-height:1.6;color:#c9d7e4;">';
	$h .= '<b style="color:#ffffff;">REESE GmbH</b> · Dieselstraße 6 · 38122 Braunschweig<br>';
	$h .= 'Tel. <a href="tel:' . esc_attr( preg_replace( '/[^0-9+]/', '', $s['phone'] ) ) . '" style="color:#c9d7e4;text-decoration:none;">' . $e( $s['phone'] ) . '</a> · <a href="mailto:' . esc_attr( $s['email'] ) . '" style="color:#c9d7e4;">' . $e( $s['email'] ) . '</a><br>';
	$h .= '<a href="' . $home . '" style="color:' . $teal . ';text-decoration:none;">roboter38.de</a> · <a href="' . esc_url( home_url( '/impressum/' ) ) . '" style="color:#c9d7e4;">Impressum</a> · <a href="' . esc_url( home_url( '/datenschutz/' ) ) . '" style="color:#c9d7e4;">Datenschutz</a>';
	$h .= '</td></tr></table></td></tr></table></body></html>';
	return $h;
}
