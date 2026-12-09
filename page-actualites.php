<?php
/**
 * Template de la page Actualités
 *
 * @package Underscores
 */

get_header();

$paged = max( 1, get_query_var( 'paged' ) );

$actualites = new WP_Query( array(
	'cat'            => 1, // category nouvelles local
	'posts_per_page' => 9,
	'paged'          => $paged,
) );
?>

	<main id="primary" class="site-main page-actualites">

		<header class="page-header">
			<h1 class="page-title"><?php the_title(); ?></h1>
		</header>

		<?php if ( $actualites->have_posts() ) : ?>

			<div class="page-actualites__grille">
				<?php
				while ( $actualites->have_posts() ) :
					$actualites->the_post();
					get_template_part( 'template-parts/carte-actualite' );
				endwhile;
				?>
			</div>

			<nav class="pagination" aria-label="Navigation des actualités">
				<?php
				echo paginate_links( array(
					'total'     => $actualites->max_num_pages,
					'current'   => $paged,
					'prev_text' => 'Précédent',
					'next_text' => 'Suivant',
				) );
				?>
			</nav>

		<?php else : ?>

			<p>Aucune actualité pour le moment.</p>

		<?php endif;
		wp_reset_postdata();
		?>

	</main><!-- #main -->

<?php
get_footer();
<?php global $template; echo '<!-- TEMPLATE : ' . $template . ' -->'; ?>