<?php
/**
 * Anfrageformular des ROI-Rechners:
 * - REST-Endpunkt roi-rechner/v1/lead nimmt Anfragen entgegen, speichert sie im Adminbereich („ROI-Anfragen“)
 *   und schickt sie per E-Mail an den Vertrieb (optional eine Kopie an den Anfragenden).
 * - REST-Endpunkt roi-rechner/v1/event zählt anonym, wie der Rechner genutzt wird (keine Cookies, keine IP, keine Personendaten).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once __DIR__ . '/mails.php';

/** Empfänger der Anfragen. Änderbar per Filter 'roi_rechner_contact_email'. */
function roi_rechner_contact_email() {
	return apply_filters( 'roi_rechner_contact_email', 't.krueger@reese-gmbh.de' );
}

/** Link zum Terminplaner für Vorführungen (Einstellungen > Anfragen > Einstellungen). Leer = Anfrageformular. */
function roi_rechner_booking_url() {
	$url = get_option( 'roi_rechner_booking_url', 'https://reesegmbh.pipedrive.com/scheduler/PPx3RWCm/meeting' );
	return apply_filters( 'roi_rechner_booking_url', 0 === strpos( (string) $url, 'https://' ) ? esc_url_raw( $url ) : '' );
}

/** Erlaubte Statistik-Ereignisse und ihre Bezeichnung im Adminbereich. */
function roi_rechner_events() {
	return array(
		'view'       => 'Rechner aufgerufen',
		'calc'       => 'Werte geändert',
		'preset'     => 'Branche gewählt',
		'reco_apply' => 'Empfehlung übernommen',
		'compare'    => 'Szenario gemerkt',
		'pdf'        => 'PDF erstellt',
		'share'      => 'Link geteilt',
		'lead_open'  => 'Formular geöffnet',
		'demo'       => 'Vorführtermin geklickt',
		'lead_sent'  => 'Anfrage gesendet',
	);
}

/** Beitragstyp für gespeicherte Anfragen (nur im Adminbereich sichtbar). */
function roi_rechner_register_cpt() {
	register_post_type(
		'roi_anfrage',
		array(
			'labels'          => array(
				'name'          => 'ROI-Anfragen',
				'singular_name' => 'ROI-Anfrage',
				'menu_name'     => 'ROI-Anfragen',
				'all_items'     => 'Alle Anfragen',
				'edit_item'     => 'Anfrage ansehen',
				'search_items'  => 'Anfragen durchsuchen',
				'not_found'     => 'Noch keine Anfragen.',
			),
			'public'          => false,
			'show_ui'         => true,
			'show_in_menu'    => true,
			'show_in_rest'    => false,
			'menu_icon'       => 'dashicons-email-alt',
			'menu_position'   => 26,
			'supports'        => array( 'title', 'editor' ),
			'capability_type' => 'post',
			'capabilities'    => array( 'create_posts' => 'do_not_allow' ),
			'map_meta_cap'    => true,
		)
	);
}
add_action( 'init', 'roi_rechner_register_cpt' );

function roi_rechner_register_routes() {
	register_rest_route(
		'roi-rechner/v1',
		'/lead',
		array(
			'methods'             => 'POST',
			'callback'            => 'roi_rechner_handle_lead',
			'permission_callback' => '__return_true',
		)
	);
	register_rest_route(
		'roi-rechner/v1',
		'/event',
		array(
			'methods'             => 'POST',
			'callback'            => 'roi_rechner_handle_event',
			'permission_callback' => '__return_true',
		)
	);
}
add_action( 'rest_api_init', 'roi_rechner_register_routes' );

/** Einfache Bremse gegen massenhafte Anfragen: max. 5 pro Stunde je (gehashter) IP, IP wird nicht gespeichert. */
function roi_rechner_rate_limited() {
	$ip  = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	$key = 'roi_rl_' . substr( hash_hmac( 'sha256', $ip, wp_salt() ), 0, 20 );
	$n   = (int) get_transient( $key );
	if ( $n >= 5 ) {
		return true;
	}
	set_transient( $key, $n + 1, HOUR_IN_SECONDS );
	return false;
}

function roi_rechner_handle_lead( WP_REST_Request $req ) {
	$p = $req->get_json_params();
	if ( ! is_array( $p ) ) {
		return new WP_Error( 'roi_bad', 'Ungültige Anfrage.', array( 'status' => 400 ) );
	}
	// Spam-Schutz: verstecktes Feld muss leer sein, Formular muss mindestens 3 Sekunden offen gewesen sein.
	if ( ! empty( $p['website'] ) || ( isset( $p['elapsed'] ) && (int) $p['elapsed'] < 3000 ) ) {
		return rest_ensure_response( array( 'ok' => true ) );
	}
	if ( roi_rechner_rate_limited() ) {
		return new WP_Error( 'roi_limit', 'Zu viele Anfragen in kurzer Zeit. Bitte versuchen Sie es später erneut.', array( 'status' => 429 ) );
	}

	$company = sanitize_text_field( isset( $p['company'] ) ? $p['company'] : '' );
	$name    = sanitize_text_field( isset( $p['name'] ) ? $p['name'] : '' );
	$email   = sanitize_email( isset( $p['email'] ) ? $p['email'] : '' );
	$phone   = sanitize_text_field( isset( $p['phone'] ) ? $p['phone'] : '' );
	$message = sanitize_textarea_field( isset( $p['message'] ) ? $p['message'] : '' );
	$copy    = ! empty( $p['copy'] );
	$link    = esc_url_raw( isset( $p['link'] ) ? $p['link'] : '' );

	if ( '' === $company || '' === $name || ! is_email( $email ) ) {
		return new WP_Error( 'roi_fields', 'Bitte Firma, Ansprechpartner und eine gültige E-Mail-Adresse angeben.', array( 'status' => 400 ) );
	}
	if ( empty( $p['consent'] ) ) {
		return new WP_Error( 'roi_consent', 'Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.', array( 'status' => 400 ) );
	}
	// Link nur auf diese Website zulassen
	if ( $link && 0 !== strpos( $link, home_url() ) ) {
		$link = '';
	}

	$lines = array();
	if ( isset( $p['summary'] ) && is_array( $p['summary'] ) ) {
		foreach ( array_slice( $p['summary'], 0, 30 ) as $row ) {
			if ( is_array( $row ) && 2 === count( $row ) ) {
				$lines[] = mb_substr( sanitize_text_field( $row[0] ), 0, 80 ) . ': ' . mb_substr( sanitize_text_field( $row[1] ), 0, 160 );
			}
		}
	}

	$contact = "Firma: $company\nAnsprechpartner: $name\nE-Mail: $email\nTelefon: " . ( $phone ? $phone : '–' ) . "\n";
	$calc    = implode( "\n", $lines );
	$body    = "Neue Anfrage über den ROI-Rechner auf " . wp_parse_url( home_url(), PHP_URL_HOST ) . "\n\n" . $contact .
		( $message ? "\nNachricht:\n$message\n" : '' ) . "\nBerechnung:\n$calc\n" . ( $link ? "\nBerechnung öffnen: $link\n" : '' );

	$post_id = wp_insert_post(
		array(
			'post_type'    => 'roi_anfrage',
			'post_status'  => 'private',
			'post_title'   => $company . ' – ' . $name,
			'post_content' => $body,
		)
	);

	$to       = roi_rechner_contact_email();
	$kpis     = roi_rechner_clean_kpis( isset( $p['kpis'] ) ? $p['kpis'] : null );
	$sections = roi_rechner_clean_sections( isset( $p['sections'] ) ? $p['sections'] : null );
	if ( ! $sections ) {
		$sections = array( array( 'title' => 'Berechnung', 'rows' => roi_rechner_clean_rows( isset( $p['summary'] ) ? $p['summary'] : null, 30 ) ) );
	}
	$has_kpis = '' !== $kpis['save'];

	// Interne Mail an den Vertrieb (vertriebsorientiert, nicht die Kundenansicht)
	$sales = roi_rechner_clean_sales( isset( $p['sales'] ) ? $p['sales'] : null );
	$html  = roi_rechner_sales_mail_html(
		array(
			'company'    => $company,
			'name'       => $name,
			'email'      => $email,
			'phone'      => $phone,
			'message'    => $message,
			'kpis'       => $kpis,
			'sales'      => $sales,
			'link'       => $link,
			'admin_link' => $post_id && ! is_wp_error( $post_id ) ? admin_url( 'post.php?post=' . (int) $post_id . '&action=edit' ) : '',
		)
	);
	$subject = 'Lead ' . $sales['grade'] . ': ' . $company . ( $has_kpis ? ' · ' . $kpis['save'] . ' / Monat' : '' );
	if ( $post_id && ! is_wp_error( $post_id ) ) {
		update_post_meta( $post_id, '_roi_grade', $sales['grade'] );
	}
	$sent    = roi_rechner_send_html( $to, $subject, $html, $body, $name . ' <' . $email . '>' );
	if ( $post_id && ! is_wp_error( $post_id ) ) {
		update_post_meta( $post_id, '_roi_mail_sent', $sent ? 1 : 0 );
	}

	// Bestätigung mit Auswertung an den Anfragenden (nur auf Wunsch)
	if ( $copy ) {
		$sender    = roi_rechner_mail_sender();
		$copy_text = "Guten Tag $name,\n\nvielen Dank für Ihre Anfrage. Hier ist Ihre Berechnung aus dem ROI-Rechner:\n\n$calc\n" .
			( $link ? "\nBerechnung erneut öffnen: $link\n" : '' ) .
			"\nAlle Preise netto zzgl. MwSt. Unverbindliche Beispielkalkulation.\n" .
			"Wir melden uns in der Regel innerhalb eines Werktags bei Ihnen.\n\nMit freundlichen Grüßen\nTim Krüger\nREESE GmbH\n" . $sender['email'] . ' · Tel. ' . $sender['phone'] . "\n" . home_url( '/' ) . "\n";
		$copy_html = roi_rechner_mail_html(
			array(
				'title'      => 'Ihre ROI-Berechnung',
				'preheader'  => $has_kpis ? 'Ihre Ersparnis: ' . $kpis['save'] . ' pro Monat. Wir melden uns innerhalb eines Werktags.' : 'Vielen Dank für Ihre Anfrage.',
				'intro'      => 'Guten Tag ' . esc_html( $name ) . ',<br><br>vielen Dank für Ihre Anfrage. Hier ist Ihre Berechnung auf einen Blick. Wir melden uns in der Regel <b>innerhalb eines Werktags</b> bei Ihnen.',
				'kpis'       => $has_kpis ? $kpis : null,
				'sections'   => $sections,
				'link'       => $link,
				'link_label' => 'Berechnung erneut öffnen',
				'outro'      => 'Fragen vorab? Antworten Sie einfach auf diese E-Mail oder rufen Sie mich an.<br><br>Mit freundlichen Grüßen<br><b style="color:#005186;">Tim Krüger</b><br>REESE GmbH',
			)
		);
		roi_rechner_send_html( $email, 'Ihre ROI-Berechnung für Reinigungsroboter', $copy_html, $copy_text, $sender['name'] . ' <' . $sender['email'] . '>' );
	}

	if ( ! $post_id && ! $sent ) {
		return new WP_Error( 'roi_fail', 'Das Senden hat nicht geklappt.', array( 'status' => 500 ) );
	}
	return rest_ensure_response( array( 'ok' => true ) );
}

/** Anonyme Zählung: Ereignis pro Tag hochzählen, 120 Tage aufbewahren. */
function roi_rechner_handle_event( WP_REST_Request $req ) {
	$p     = json_decode( $req->get_body(), true );
	$event = is_array( $p ) && isset( $p['event'] ) ? sanitize_key( $p['event'] ) : '';
	if ( ! isset( roi_rechner_events()[ $event ] ) ) {
		return new WP_Error( 'roi_event', 'Unbekanntes Ereignis.', array( 'status' => 400 ) );
	}
	$stats = get_option( 'roi_rechner_stats', array() );
	$day   = current_time( 'Y-m-d' );
	if ( ! isset( $stats[ $day ] ) ) {
		$stats[ $day ] = array();
	}
	$stats[ $day ][ $event ] = ( isset( $stats[ $day ][ $event ] ) ? (int) $stats[ $day ][ $event ] : 0 ) + 1;
	ksort( $stats );
	$stats = array_slice( $stats, -120, null, true );
	update_option( 'roi_rechner_stats', $stats, false );
	return rest_ensure_response( array( 'ok' => true ) );
}

/** Adminseite „Statistik“ unter ROI-Anfragen. */
function roi_rechner_admin_menu() {
	add_submenu_page( 'edit.php?post_type=roi_anfrage', 'ROI-Rechner Statistik', 'Statistik', 'edit_posts', 'roi-rechner-stats', 'roi_rechner_stats_page' );
	add_submenu_page( 'edit.php?post_type=roi_anfrage', 'ROI-Rechner Einstellungen', 'Einstellungen', 'manage_options', 'roi-rechner-settings', 'roi_rechner_settings_page' );
}
add_action( 'admin_menu', 'roi_rechner_admin_menu' );

function roi_rechner_stats_page() {
	$stats  = get_option( 'roi_rechner_stats', array() );
	$events = roi_rechner_events();
	$sum    = function ( $days ) use ( $stats ) {
		$from = gmdate( 'Y-m-d', strtotime( current_time( 'Y-m-d' ) . ' -' . ( $days - 1 ) . ' days' ) );
		$out  = array();
		foreach ( $stats as $day => $row ) {
			if ( $day >= $from ) {
				foreach ( $row as $k => $n ) {
					$out[ $k ] = ( isset( $out[ $k ] ) ? $out[ $k ] : 0 ) + $n;
				}
			}
		}
		return $out;
	};
	$d7  = $sum( 7 );
	$d30 = $sum( 30 );
	$d120 = $sum( 120 );
	echo '<div class="wrap"><h1>ROI-Rechner Statistik</h1>';
	echo '<p>Anonyme Zählung ohne Cookies und ohne personenbezogene Daten. „Werte geändert“ zählt einmal pro Seitenaufruf.</p>';
	echo '<table class="widefat striped" style="max-width:640px"><thead><tr><th>Ereignis</th><th>7 Tage</th><th>30 Tage</th><th>120 Tage</th></tr></thead><tbody>';
	foreach ( $events as $k => $label ) {
		printf(
			'<tr><td>%s</td><td>%d</td><td>%d</td><td>%d</td></tr>',
			esc_html( $label ),
			isset( $d7[ $k ] ) ? (int) $d7[ $k ] : 0,
			isset( $d30[ $k ] ) ? (int) $d30[ $k ] : 0,
			isset( $d120[ $k ] ) ? (int) $d120[ $k ] : 0
		);
	}
	echo '</tbody></table>';
	$v = isset( $d30['view'] ) ? (int) $d30['view'] : 0;
	$l = isset( $d30['lead_sent'] ) ? (int) $d30['lead_sent'] : 0;
	if ( $v ) {
		printf( '<p><b>Anfragequote (30 Tage):</b> %s %%</p>', esc_html( number_format_i18n( $l / $v * 100, 1 ) ) );
	}
	echo '</div>';
}

/** In der Anfragenliste anzeigen, ob die E-Mail rausging. */
function roi_rechner_cpt_columns( $cols ) {
	$cols['roi_mail'] = 'E-Mail versendet';
	return $cols;
}
add_filter( 'manage_roi_anfrage_posts_columns', 'roi_rechner_cpt_columns' );

function roi_rechner_cpt_column( $col, $post_id ) {
	if ( 'roi_mail' === $col ) {
		echo get_post_meta( $post_id, '_roi_mail_sent', true ) ? 'ja' : '<span style="color:#b32d2e">nein, bitte hier lesen</span>';
	}
}
add_action( 'manage_roi_anfrage_posts_custom_column', 'roi_rechner_cpt_column', 10, 2 );

/** Einstellungen: Terminplaner-Link für den Button „Vorführtermin buchen“. */
function roi_rechner_register_settings() {
	register_setting(
		'roi_rechner_settings',
		'roi_rechner_booking_url',
		array(
			'type'              => 'string',
			'sanitize_callback' => function ( $v ) {
				$v = esc_url_raw( trim( (string) $v ) );
				return 0 === strpos( $v, 'https://' ) ? $v : '';
			},
			'default'           => 'https://reesegmbh.pipedrive.com/scheduler/PPx3RWCm/meeting',
		)
	);
}
add_action( 'admin_init', 'roi_rechner_register_settings' );

function roi_rechner_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	?>
	<div class="wrap">
		<h1>ROI-Rechner Einstellungen</h1>
		<form method="post" action="options.php">
			<?php settings_fields( 'roi_rechner_settings' ); ?>
			<table class="form-table" role="presentation">
				<tr>
					<th scope="row"><label for="roi_rechner_booking_url">Terminplaner-Link</label></th>
					<td>
						<input type="url" class="regular-text" id="roi_rechner_booking_url" name="roi_rechner_booking_url" value="<?php echo esc_attr( get_option( 'roi_rechner_booking_url', 'https://reesegmbh.pipedrive.com/scheduler/PPx3RWCm/meeting' ) ); ?>" placeholder="https://">
						<p class="description">Ziel des Buttons „Vorführtermin buchen“ (z. B. Pipedrive-Meetingplaner, öffnet in neuem Tab). Leer lassen: Der Button öffnet stattdessen das Anfrageformular mit dem Wunsch „Vorführung“.</p>
					</td>
				</tr>
			</table>
			<?php submit_button(); ?>
		</form>
	</div>
	<?php
}
