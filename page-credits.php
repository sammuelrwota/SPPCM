<?php


get_header();

$dossier_photos = get_stylesheet_directory_uri() . '/images/equipe/';

$equipe = array(
	array(
		'nom'             => 'Deniz Hamal',
		'role'            => 'Directeur artistique',
		'photo'           => 'deniz.jpg',
		'linkedin'        => 'https://www.linkedin.com/in/deniz-hamal-657a433b3/',
		'linkedin_texte'  => 'LinkedIn',
		'portfolio'       => 'https://www.behance.net/denizzchr',
		'portfolio_texte' => 'Portfolio',
	),
	array(
		'nom'             => 'Olivier Beauregard',
		'role'            => 'Chargé de projet',
		'photo'           => 'olivier.jpg',
		'linkedin'        => 'https://www.linkedin.com/in/olivier-beauregard-45817443a/',
		'linkedin_texte'  => 'LinkedIn',
		'portfolio'       => 'https://www.behance.net/olivierbeaureg',
		'portfolio_texte' => 'Portfolio',
	),
	array(
		'nom'             => 'Ramy Aissiouane',
		'role'            => 'Multi-tâches',
		'photo'           => 'ramy.jpeg',
		'linkedin'        => 'https://www.linkedin.com/in/ramy-aissiouane-388085359/',
		'linkedin_texte'  => 'LinkedIn',
		'portfolio'       => 'https://www.behance.net/ooramy',
		'portfolio_texte' => 'Portfolio',
	),
	array(
		'nom'             => 'Sammuel Rwota',
		'role'            => 'Directeur technique',
		'photo'           => 'sammuel.jpg',
		'linkedin'        => 'https://www.linkedin.com/in/sammuel-rwota/',
		'linkedin_texte'  => 'LinkedIn',
		'portfolio'       => 'https://www.behance.net/profilsammuel',
		'portfolio_texte' => 'Portfolio',
	),
);

// Un lien s'affiche seulement s'il est rempli (pas juste « https:// »).
$types_liens = array('linkedin', 'portfolio');
?>

<main id="primary" class="site-main credits">

	<section class="credits-intro">
		<h1 class="credits-titre">L'équipe DORS</h1>
		<p class="credits-contexte">
			La refonte du site du SPPCM a été réalisée à l'automne 2026 par quatre
			étudiants en Techniques d'intégration multimédia du Collège de Maisonneuve, dans le
			cadre du cours de projet web en équipe.
		</p>
	</section>

	<section class="credits-equipe" aria-labelledby="credits-titre-equipe">
		<h2 id="credits-titre-equipe" class="credits-sous-titre">Qui a fait quoi</h2>

		<ul class="credits-grille">
			<?php foreach ($equipe as $membre) : ?>
				<li class="carte-membre">
					<img
						class="carte-membre__photo"
						src="<?php echo esc_url($dossier_photos . $membre['photo']); ?>"
						alt="<?php echo esc_attr('Photo de ' . $membre['nom']); ?>"
						width="240"
						height="240"
						loading="lazy">
					<h3 class="carte-membre__nom"><?php echo esc_html($membre['nom']); ?></h3>
					<p class="carte-membre__role"><?php echo esc_html($membre['role']); ?></p>

					<div class="carte-membre__liens">
						<?php foreach ($types_liens as $type) : ?>
							<?php if (! empty($membre[$type]) && 'https://' !== $membre[$type]) : ?>
								<a
									class="carte-membre__lien"
									href="<?php echo esc_url($membre[$type]); ?>"
									target="_blank"
									rel="noopener">
									<?php echo esc_html($membre[$type . '_texte']); ?>
									<span class="screen-reader-text"><?php echo esc_html('de ' . $membre['nom'] . ' (nouvel onglet)'); ?></span>
								</a>
							<?php endif; ?>
						<?php endforeach; ?>
					</div>
				</li>
			<?php endforeach; ?>
		</ul>
	</section>

	<section class="credits-remerciements" aria-labelledby="credits-titre-merci">
		<h2 id="credits-titre-merci" class="credits-sous-titre">Remerciements</h2>
		<p>
			Merci au comité exécutif du SPPCM pour sa confiance tout au long
			du projet, ainsi qu'aux enseignantes et enseignants qui ont pris le temps de
			participer à nos tests d'utilisabilité.
		</p>
	</section>

</main>

<?php
get_footer();
