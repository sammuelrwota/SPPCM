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
<div class="article">
    <?php while ($actualites->have_posts()) {
        $actualites->the_post(); ?>
        <a href="<?php the_permalink(); ?>">
            <div class="actualite-single ombre">
                <?php if (has_post_thumbnail()) : ?>
                    <!-- DÉBUT EMPLACEMENT IMAGE -->
                    <div class="image-article">
                        <?php if (has_post_thumbnail()) : ?>
                            <?php the_post_thumbnail('medium'); ?>
                        <?php else : ?>
                            <div class="image-placeholder"></div>
                        <?php endif; ?>
                    </div>
                    <!-- FIN EMPLACEMENT IMAGE -->
                <?php endif; ?>
                <div class="infos-article">
                    <h3><?php the_title(); ?></h3>
                    <div class="article-contenu">
                        <p><?php echo get_the_date(); ?></p>
                    </div>
                </div>
            </div>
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