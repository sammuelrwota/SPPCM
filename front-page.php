<?php
get_header();

$images   = get_stylesheet_directory_uri() . '/images/';
?>

<main class="page-accueil">
    <div class="titre-mobile">
        <h1 class="titre-principal" id="mobile-titre">
            Syndicat des professeures et professeurs de Maisonneuve
        </h1>
    </div>
    <div class="banniere">
        <!-- IMAGE EN VEDETTE -->
        <img class="image-front ombre" src="<?php echo esc_url($images . 'image-accueil-1.jpg'); ?>" alt="">

        <div class="infos-syndicat ombre">
            <div class="titre-desktop">
            </div>
            <p>Le syndicat des professeures et professeurs du Collège de Maisonneuve (SPPCM) a pour objectifs l’étude, la défense et la promotion des intérêts et des objectifs professionnels, syndicaux, économiques et sociaux de ses membres. Il vise également la promotion de la recherche et de la qualité du travail en éducation.</p>
            <p>Le SPPCM regroupe plus de 630 membres. Fondé le 7 mars 1968, il est affilié à la fédération nationale des enseignantes et enseignants du Québec (FNEEQ), elle-même membre (ou filiale) de la Confédération des syndicats nationaux (CSN).</p>
        </div>
    </div>

    <section class="accueil-infolettres">
        <h2>Infolettres</h2>

        <?php
        $infolettres_page_recente = get_page_by_path('infolettre-accueil', OBJECT, 'page');

        if ($infolettres_page_recente) :
            $infolettres_enfants = get_posts(array(
                'post_type'      => 'page',
                'post_status'    => 'publish',
                'post_parent'    => $infolettres_page_recente->ID,
                'posts_per_page' => 1,
                'orderby'        => array(
                    'menu_order' => 'DESC',
                ),
            ));

            if ($infolettres_enfants) :
                $document = new DOMDocument();
                $previous_libxml_state = libxml_use_internal_errors(true);
                $html_loaded = $document->loadHTML(
                    '<?xml encoding="UTF-8">' . $infolettres_enfants[0]->post_content,
                    LIBXML_NONET
                );
                libxml_clear_errors();
                libxml_use_internal_errors($previous_libxml_state);

                if ($html_loaded) :
                    $link_count = 0;
                    foreach ($document->getElementsByTagName('a') as $link) :
                        $href = esc_url($link->getAttribute('href'));
                        if ($href === '') {
                            continue;
                        }

                        $label = trim($link->textContent);
                        if ($label === '') {
                            $label = $link->getAttribute('href');
                        }
        ?>
                        <div class="infolettre-single">
                            <div class="infos-infolettre">
                                <h3><a href="<?php echo $href; ?>" target="_blank" rel="noopener">Infolettre du <?php echo esc_html($label); ?></a></h3>
                            </div>
                            <a href="<?php echo $href; ?>" target="_blank" rel="noopener"><img src="<?php echo esc_url($images . 'newtab-rouge.png'); ?>" alt=""></a>
                        </div>
        <?php
                        $link_count++;
                        if ($link_count === 3) {
                            break;
                        }
                    endforeach;
                else :
                    error_log('Aucun lien trouvé dans la page infolettres la plus récente');
                endif;
            endif;
        endif; ?>

        <a class="bouton bouton-voir-tout" href="<?php echo esc_url(home_url('/infolettre-accueil/')); ?>">
            Toutes les infolettres
        </a>
    </section>

    <section class="accueil-actualites">
        <h2>Actualités</h2>
        <div class="article">
            <?php
            $actualites = new WP_Query(array(
                'category_name'  => 'nouvelles',
                'posts_per_page' => 3,
            ));

            while ($actualites->have_posts()) {
                $actualites->the_post();
                $article_link = get_url_in_content(get_the_content());
                if (!$article_link) {
                    $article_link = get_permalink();
                }
            ?>
                <a href="<?php echo esc_url($article_link); ?>" target="_blank" rel="noopener">
                    <div class="actualite-single ombre">
                        <?php
                        if (get_the_post_thumbnail() != null):
                        ?>
                            <div class="image-article">
                                <?php echo the_post_thumbnail($size = 'thumbnail') ?>
                            </div>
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
        <a class="bouton bouton-voir-tout" href="<?php echo esc_url(get_category_link(get_category_by_slug('nouvelles'))); ?>">
            Toutes les actualités
        </a>
    </section>


    <section class="vie-syndicale">

        <h2>Vie syndicale</h2>

        <div class="marquee">

            <?php
            $comites = new WP_Query(array(
                'post_type'      => 'comite',
                'post_status'    => 'publish',
                'posts_per_page' => -1,
                'orderby'        => 'menu_order',
                'order'          => 'ASC',
            ));

            $numero = 1;
            ?>

            <!-- PREMIÈRE SÉRIE -->
            <div class="comite">

                <?php while ($comites->have_posts()) :
                    $comites->the_post();

                    $nom_comite = get_post_meta(get_the_ID(), 'nom_comite', true);
                    $responsable_comite = get_post_meta(get_the_ID(), 'responsable_comite', true);
                    $email_comite = get_post_meta(get_the_ID(), 'email_comite', true);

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

                    <article class="comite-single comite-vie">

                        <div class="comite-vie_entete">

                            <div class="comite-vie_icone">

                                <?php if ($icone === 'female') : ?>

                                    <img
                                        src="<?php echo esc_url($images . 'female.png'); ?>"
                                        alt=""
                                        loading="lazy"
                                    >

                                <?php else : ?>

                                    <img
                                        src="<?php echo esc_url('https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/icons/' . $icone . '.svg'); ?>"
                                        alt=""
                                        loading="lazy"
                                        decoding="async"
                                        width="32"
                                        height="32"
                                    >

                                <?php endif; ?>

                            </div>

                            <span class="comite-vie_numero">
                                <?php echo esc_html(sprintf('%02d', $numero)); ?>
                            </span>

                        </div>

                        <?php if ($nom_comite !== '') : ?>
                            <h3><?php echo esc_html($nom_comite); ?></h3>
                        <?php endif; ?>

                        <?php if ($responsable_comite !== '' || $email_comite !== '') : ?>

                            <div class="comite-vie_responsable">

                                <span>Responsable du comité</span>

                                <?php if ($responsable_comite !== '') : ?>
                                    <strong>
                                        <?php echo esc_html($responsable_comite); ?>
                                    </strong>
                                <?php endif; ?>

                                <?php if ($email_comite !== '') : ?>
                                    <a href="mailto:<?php echo esc_attr($email_comite); ?>">
                                        <?php echo esc_html($email_comite); ?>
                                    </a>
                                <?php endif; ?>

                            </div>

                        <?php endif; ?>

                    </article>

                <?php
                    $numero++;
                endwhile;
                ?>

            </div>

            <?php
            $comites->rewind_posts();
            $numero = 1;
            ?>

            <div class="comite" aria-hidden="true" inert>

                <?php while ($comites->have_posts()) :
                    $comites->the_post();

                    $nom_comite = get_post_meta(get_the_ID(), 'nom_comite', true);
                    $responsable_comite = get_post_meta(get_the_ID(), 'responsable_comite', true);
                    $email_comite = get_post_meta(get_the_ID(), 'email_comite', true);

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

                    <article class="comite-single comite-vie">

                        <div class="comite-vie_entete">

                            <div class="comite-vie_icone">

                                <?php if ($icone === 'female') : ?>

                                    <img
                                        src="<?php echo esc_url($images . 'female.png'); ?>"
                                        alt=""
                                        loading="lazy"
                                    >

                                <?php else : ?>

                                    <img
                                        src="<?php echo esc_url('https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/icons/' . $icone . '.svg'); ?>"
                                        alt=""
                                        loading="lazy"
                                        decoding="async"
                                        width="32"
                                        height="32"
                                    >

                                <?php endif; ?>

                            </div>

                            <span class="comite-vie_numero">
                                <?php echo esc_html(sprintf('%02d', $numero)); ?>
                            </span>

                        </div>

                        <?php if ($nom_comite !== '') : ?>
                            <h3><?php echo esc_html($nom_comite); ?></h3>
                        <?php endif; ?>

                        <?php if ($responsable_comite !== '' || $email_comite !== '') : ?>

                            <div class="comite-vie_responsable">

                                <span>Responsable du comité</span>

                                <?php if ($responsable_comite !== '') : ?>
                                    <strong>
                                        <?php echo esc_html($responsable_comite); ?>
                                    </strong>
                                <?php endif; ?>

                                <?php if ($email_comite !== '') : ?>
                                    <a href="mailto:<?php echo esc_attr($email_comite); ?>">
                                        <?php echo esc_html($email_comite); ?>
                                    </a>
                                <?php endif; ?>

                            </div>

                        <?php endif; ?>

                    </article>

                <?php
                    $numero++;
                endwhile;

                wp_reset_postdata();
                ?>

            </div>

        </div>

        <a class="bouton bouton-voir-tout" href="<?php echo esc_url(home_url('/vie-syndicale/')); ?>">
            Tous les comités
        </a>

    </section>


</main>

<?php
get_footer();
?>

<script>
    //Cycler à travers des images dans la page d'accueil

    let imageAccueil = document.querySelector(".image-front");
    let compteurImage = 0;

    setInterval(changerImagesAccueil, 10000);

    function changerImagesAccueil() {
        if (compteurImage == 0) {
            imageAccueil.src =
                "<?php echo esc_url($images . 'image-accueil-1.jpg'); ?>";
            compteurImage++;
        } else if (compteurImage == 1) {
            imageAccueil.src =
                "<?php echo esc_url($images . 'image-accueil-2.jpg'); ?>";
            compteurImage++;
        } else if (compteurImage == 2) {
            imageAccueil.src =
                "<?php echo esc_url($images . 'image-accueil-3.jpg'); ?>";
            compteurImage++;
        } else if (compteurImage == 3) {
            imageAccueil.src =
                "<?php echo esc_url($images . 'image-accueil-4.jpg'); ?>";
            compteurImage = 0;
        }
    }
</script>