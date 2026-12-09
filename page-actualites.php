<?php
get_header();

$paged = max(1, get_query_var('paged'));

$actualites = new WP_Query(array(
    'cat'            => 1,
    'posts_per_page' => 12,
    'paged'          => $paged,
));
?>

<main class="page-actualites">
    <h1><?php the_title(); ?></h1>
    <div class="page-actualites__grille">
        <?php while ($actualites->have_posts()) {
            $actualites->the_post(); ?>
            <a href="<?php the_permalink(); ?>" class="carte-actualite ombre">
                <?php the_post_thumbnail('medium_large'); ?>
                <h2><?php the_title(); ?></h2>
                <p><?php echo get_the_date(); ?></p>
            </a>
        <?php }
        wp_reset_postdata(); ?>
    </div>

    <?php echo paginate_links(array(
        'total'     => $actualites->max_num_pages,
        'current'   => $paged,
        'prev_text' => 'Précédent',
        'next_text' => 'Suivant',
    )); ?>
</main>

<?php get_footer(); ?>