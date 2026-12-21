

<?php
get_header();
?>

<main class="page-vie-syndicale">

        <h1>Vie syndicale</h1>

    <div class="vie_syndicale_grille">

        <?php
        $comites = new WP_Query(array(
            'post_type'      => 'comite',
            'post_status'    => 'publish',
            'posts_per_page' => -1,
            'orderby'        => 'menu_order',
            'order'          => 'ASC',
        ));

        $numero = 1;

        while ($comites->have_posts()) :
            $comites->the_post();

            $nom_comite = get_post_meta(get_the_ID(), 'nom_comite', true);
            $responsable_comite = get_post_meta(get_the_ID(), 'responsable_comite', true);
            $email_comite = get_post_meta(get_the_ID(), 'email_comite', true);

            $points = array();

            for ($i = 1; $i <= 5; $i++) {
                $point = get_post_meta(get_the_ID(), 'point_' . $i . '_comite', true);

                if (!empty($point)) {
                    $points[] = $point;
                }
            }

            $icone = 'users';

            if (stripos($nom_comite, 'intelligence artificielle') !== false) {
                $icone = 'brain-circuit';
            } elseif (stripos($nom_comite, 'féministe') !== false) {
            $icone = 'female';
            } elseif (stripos($nom_comite, 'consultation') !== false) {
                $icone = 'clipboard-list';
            } elseif (stripos($nom_comite, 'mobilisation') !== false) {
                $icone = 'megaphone';
            } elseif (stripos($nom_comite, 'diversité') !== false) {
                $icone = 'heart-handshake';
            } elseif (stripos($nom_comite, 'vert') !== false) {
                $icone = 'leaf';
            }
        ?>

            <article class="comite-vie">

                <div class="comite-vie_entete">

                   <div class="comite-vie_icone">

                    <?php if ($icone === 'feministe') : ?>

                        <img
                            src="<?php echo esc_url(get_stylesheet_directory_uri() . '/images/female.png'); ?>"
                            alt=""
                            loading="lazy"
                        >

                    <?php else : ?>

                        <img
                            src="<?php echo esc_url('https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/icons/' . $icone . '.svg'); ?>"
                            alt=""
                            loading="lazy"
                        >

                    <?php endif; ?>

                </div>

                    <span class="comite-vie_numero">
                        <?php echo esc_html(sprintf('%02d', $numero)); ?>
                    </span>

                </div>

                <?php if ($nom_comite !== '') : ?>
                    <h2><?php echo esc_html($nom_comite); ?></h2>
                <?php endif; ?>

                <?php if ($responsable_comite !== '' || $email_comite !== '') : ?>

                    <div class="comite-vie_responsable">

                        <span>Responsable du comité</span>

                        <?php if ($responsable_comite !== '') : ?>
                            <strong><?php echo esc_html($responsable_comite); ?></strong>
                        <?php endif; ?>

                        <?php if ($email_comite !== '') : ?>
                            <a href="mailto:<?php echo esc_attr($email_comite); ?>">
                                <?php echo esc_html($email_comite); ?>
                            </a>
                        <?php endif; ?>

                    </div>

                <?php endif; ?>

                <?php if (!empty($points)) : ?>

                    <div class="comite-vie_description">

                        <h3>Mandat et responsabilités</h3>

                        <ul>
                            <?php foreach ($points as $point) : ?>
                                <li><?php echo esc_html($point); ?></li>
                            <?php endforeach; ?>
                        </ul>

                    </div>

                <?php endif; ?>

            </article>

        <?php
            $numero++;
        endwhile;

        wp_reset_postdata();
        ?>

    </div>

</main>

<?php
get_footer();
?>
