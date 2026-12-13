<?php
get_header();
?>

<main class="comite_executif">

    <h1 class="comite_executif_titre">
        Comité exécutif
    </h1>

<section class="comite_executif_section">
         <?php
        while (have_posts()) :
            the_post();
            the_content();
        endwhile;
        ?>
    </section>

<?php
get_footer();
?>