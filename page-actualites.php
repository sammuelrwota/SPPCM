<?php
get_header();

$paged     = max(1, get_query_var('paged'));
$recherche = isset($_GET['recherche']) ? sanitize_text_field(wp_unslash($_GET['recherche'])) : '';

$actualites = new WP_Query(array(
    'cat'            => 1,
    'posts_per_page' => 12,
    'paged'          => $paged,
    's'              => $recherche,
));
?>

<main class="page-actualites">
    <h1><?php the_title(); ?></h1>

    <form class="recherche-actualites" method="get" action="<?php the_permalink(); ?>">
        <label for="recherche-actualites">Rechercher une actualité</label>
        <input
            type="search"
            id="recherche-actualites"
            name="recherche"
            value="<?php echo esc_attr($recherche); ?>"
            placeholder="Ex. : négociation, grève…">
        <button type="submit" class="recherche-actualites__bouton">
    <img src="<?php echo esc_url(get_stylesheet_directory_uri() . '/images/recherche2.png'); ?>" alt="Rechercher">
</button>
    </form>

    <?php if ($actualites->have_posts()) : ?>

        <div class="article">
            <?php while ($actualites->have_posts()) {
                $actualites->the_post(); ?>
                <a href="<?php the_permalink(); ?>">
                    <div class="actualite-single ombre">
                        <!-- DÉBUT EMPLACEMENT IMAGE -->
                        <div class="image-article">
                            <?php if (has_post_thumbnail()) : ?>
                                <?php the_post_thumbnail('medium'); ?>
                            <?php else : ?>
                                <div class="image-placeholder"></div>
                            <?php endif; ?>
                        </div>
                        <!-- FIN EMPLACEMENT IMAGE -->
                        <div class="infos-article">
                            <h3><?php the_title(); ?></h3>
                            <div class="article-contenu">
                                <p><?php echo get_the_date(); ?></p>
                            </div>
                        </div>
                    </div>
                </a>
            <?php } ?>
        </div><!-- fin .article -->

        <div class="pagination">
            <?php echo paginate_links(array(
                'total'     => $actualites->max_num_pages,
                'current'   => $paged,
                'add_args'  => $recherche ? array('recherche' => $recherche) : false,
                'prev_text' => '<span aria-hidden="true">‹</span><span class="screen-reader-text">Page précédente</span>',
                'next_text' => '<span aria-hidden="true">›</span><span class="screen-reader-text">Page suivante</span>',
            )); ?>
        </div><!-- fin .pagination -->

    <?php else : ?>

        <p>Aucune actualité ne correspond à « <?php echo esc_html($recherche); ?> ».</p>

    <?php endif;
    wp_reset_postdata(); ?>
</main>

<?php get_footer(); ?>