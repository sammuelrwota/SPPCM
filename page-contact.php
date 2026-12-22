<?php
get_header();
?>

<main class="contact">

    <h1>Contact</h1>
    
    <section class="contact_grille">

        <?php
        while (have_posts()) :
            the_post();
            the_content();
        endwhile;
        ?>

    </section>

</main>

<?php
get_footer();
?>
