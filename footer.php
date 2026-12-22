<?php
/**
 * Footer du thème enfant SPPCM
 *
 * - Les 3 colonnes de liens : si un menu est assigné dans Apparence > Menus,
 *   c'est lui qui s'affiche. Sinon, les liens par défaut ci-dessous s'affichent
 *   (aucune configuration en base de données nécessaire).
 * - Le logo vient de Apparence > Personnaliser > Identité du site.
 * - Les liens des icônes et le texte du copyright peuvent être changés dans
 *   Apparence > Personnaliser > Pied de page (sinon, valeurs par défaut).
 */

$images   = get_stylesheet_directory_uri() . '/images/';
$facebook = get_theme_mod( 'sppcm_facebook', 'https://www.facebook.com/SPPCM-Syndicat-des-profs-du-Coll%C3%A8ge-de-Maisonneuve-269189569775065/' );
$courriel = get_theme_mod( 'sppcm_courriel', 'sppcm@cmaisonneuve.qc.ca' );
$csn      = get_theme_mod( 'sppcm_csn', 'https://www.csn.qc.ca/' );
$fneeq    = get_theme_mod( 'sppcm_fneeq', 'https://fneeq.qc.ca/' );
$droits   = get_theme_mod(
	'sppcm_copyright',
	'SPPCM - Le Syndicat des professeures et professeurs du Collège Maisonneuve. Tous droits réservés.'
);

// Enlève un « mailto: » déjà présent pour éviter « mailto:mailto: ».
$courriel = preg_replace( '/^mailto:/i', '', trim( $courriel ) );

// Colonnes : titre + liens par défaut (utilisés si aucun menu n'est assigné).
$colonnes = array(
	'footer-liens-rapides' => array(
		'titre' => 'Liens rapides',
		'liens' => array(
			'Facebook'             => $facebook,
			'Adresse électronique' => 'mailto:' . $courriel,
			'CSN'                  => $csn,
			'Fneeq'                => $fneeq,
		),
	),
	'footer-documentation' => array(
		'titre' => 'Documentation',
		'liens' => array(
			'Documents (temporaire)' => home_url( '/documentation/' ),
		),
	),
	'footer-a-propos'      => array(
		'titre' => 'À propos',
		'liens' => array(
			'Comité exécutif du SPPCM' => home_url( '/instances-syndicales-et-representants-es-des-enseignants-es/a-propos/' ),
			'Régie interne'            => home_url( '/publications/regie-interne/' ),
			'Contact'                  => home_url( '/contact/' ),
		),
	),
);
?>

<footer id="colophon" class="site-footer">

	<div class="footer-container">

		<!-- Colonnes de liens -->
		<div class="footer-colonnes">
			<?php foreach ( $colonnes as $emplacement => $colonne ) : ?>
				<nav class="footer-navigation" aria-label="<?php echo esc_attr( $colonne['titre'] ); ?>">
					<h2 class="footer-titre"><?php echo esc_html( $colonne['titre'] ); ?></h2>

					<?php if ( has_nav_menu( $emplacement ) ) : ?>
						<?php
						wp_nav_menu( array(
							'theme_location' => $emplacement,
							'container'      => false,
							'menu_class'     => 'footer-menu',
							'depth'          => 1,
							'fallback_cb'    => false,
						) );
						?>
					<?php else : ?>
						<ul class="footer-menu">
							<?php foreach ( $colonne['liens'] as $texte => $url ) :
								$externe = 0 === strpos( $url, 'http' ) && 0 !== strpos( $url, home_url() );
								?>
								<li>
									<a href="<?php echo esc_url( $url ); ?>"<?php echo $externe ? ' target="_blank" rel="noopener"' : ''; ?>>
										<?php echo esc_html( $texte ); ?>
									</a>
								</li>
							<?php endforeach; ?>
						</ul>
					<?php endif; ?>
				</nav>
			<?php endforeach; ?>
		</div>

		<!-- Logo et icônes -->
		<div class="footer-branding">
			<?php the_custom_logo(); ?>

			<ul class="footer-icones">
				<?php if ( $facebook ) : ?>
					<li>
						<a href="<?php echo esc_url( $facebook ); ?>" target="_blank" rel="noopener">
							<img src="<?php echo esc_url( $images . 'logo_fb.png' ); ?>"
							     alt="Facebook du SPPCM (nouvel onglet)" width="38" height="38">
						</a>
					</li>
				<?php endif; ?>

				<?php if ( $courriel ) : ?>
					<li>
						<a href="mailto:<?php echo esc_attr( antispambot( $courriel ) ); ?>">
							<img src="<?php echo esc_url( $images . 'logo_mail.png' ); ?>"
							     alt="Écrire au SPPCM" width="38" height="38">
						</a>
					</li>
				<?php endif; ?>

				<?php if ( $csn ) : ?>
					<li>
						<a href="<?php echo esc_url( $csn ); ?>" target="_blank" rel="noopener">
							<img src="<?php echo esc_url( $images . 'logo_csn.png' ); ?>"
							     alt="CSN (nouvel onglet)" width="38" height="38">
						</a>
					</li>
				<?php endif; ?>

				<?php if ( $fneeq ) : ?>
					<li>
						<a href="<?php echo esc_url( $fneeq ); ?>" target="_blank" rel="noopener">
							<img class="footer-icone-fneeq"
							     src="<?php echo esc_url( $images . 'logo_fneeq.png' ); ?>"
							     alt="Fneeq (nouvel onglet)" width="92" height="38">
						</a>
					</li>
				<?php endif; ?>
			</ul>
		</div>

		<!-- Droits d'auteur -->
		<div class="footer-copyright">
			<p>Copyright &copy; <?php echo esc_html( date_i18n( 'Y' ) ); ?> <?php echo esc_html( $droits ); ?></p>

			<a href="<?php echo esc_url( home_url( '/credits/' ) ); ?>">Site par D.O.R.S.</a>
		</div>

	</div>

</footer>

</div><!-- #page -->

<?php wp_footer(); ?>

</body>
</html>