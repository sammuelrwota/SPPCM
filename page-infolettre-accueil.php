<?php
get_header();

function sppm_mois_map(): array {
    return [
        'janvier'   => ['num' => '01', 'nom' => 'Janvier'],
        'fevrier'   => ['num' => '02', 'nom' => 'Février'],
        'février'   => ['num' => '02', 'nom' => 'Février'],
        'mars'      => ['num' => '03', 'nom' => 'Mars'],
        'avril'     => ['num' => '04', 'nom' => 'Avril'],
        'mai'       => ['num' => '05', 'nom' => 'Mai'],
        'juin'      => ['num' => '06', 'nom' => 'Juin'],
        'juillet'   => ['num' => '07', 'nom' => 'Juillet'],
        'aout'      => ['num' => '08', 'nom' => 'Août'],
        'août'      => ['num' => '08', 'nom' => 'Août'],
        'septembre' => ['num' => '09', 'nom' => 'Septembre'],
        'octobre'   => ['num' => '10', 'nom' => 'Octobre'],
        'novembre'  => ['num' => '11', 'nom' => 'Novembre'],
        'decembre'  => ['num' => '12', 'nom' => 'Décembre'],
        'décembre'  => ['num' => '12', 'nom' => 'Décembre'],
    ];
}

function sppm_norm_texte(string $s): string {
    $s = html_entity_decode($s, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    $s = preg_replace('/[\x{00A0}\s]+/u', ' ', trim($s));
    return (string) $s;
}

function sppm_cycle_depuis_titre(string $titre): string {
    if (preg_match('/\b(20\d{2})\s*[-–\/]\s*(20\d{2})\b/', $titre, $m)) {
        return $m[1] . ' - ' . $m[2];
    }
    return '';
}

function sppm_annee_depuis_cycle(string $cycle, int $mois_num): ?int {
    if (!preg_match('/\b(20\d{2})\s*[-–\/]\s*(20\d{2})\b/', $cycle, $m)) {
        return null;
    }
    return ($mois_num >= 9) ? (int) $m[1] : (int) $m[2];
}

function sppm_extraire_liens_avec_voisins(string $html, string $titre_page = ''): array {
    $mois_map   = sppm_mois_map();
    $cycle_page = sppm_cycle_depuis_titre(sppm_norm_texte($titre_page));

    preg_match_all(
        '/<a\b[^>]*href=["\']([^"\']*sway\.[^"\']*)["\'][^>]*>(.*?)<\/a>/is',
        $html,
        $matches,
        PREG_SET_ORDER
    );

    if (empty($matches)) {
        return [];
    }

    // Passe 1 : lecture brute de chaque lien
    $bruts = [];
    foreach ($matches as $m) {
        $url   = sppm_norm_texte($m[1]);
        $texte = preg_replace('/\s*:\s*$/u', '', sppm_norm_texte(wp_strip_all_tags($m[2])));

        $jour     = '01';
        $mois_num = 0;
        $mois_nom = 'Autres';
        $annee    = null;

        if (preg_match('/\b(1er|\d{1,2})\s+([a-zàâäéèêëîïôöùûüç]+)(?:\s+(20\d{2}))?\b/iu', $texte, $d)) {
            $jour = (strtolower($d[1]) === '1er') ? '01' : str_pad($d[1], 2, '0', STR_PAD_LEFT);
            $cle  = strtolower(strtr($d[2], [
                'à' => 'a', 'â' => 'a', 'ä' => 'a',
                'é' => 'e', 'è' => 'e', 'ê' => 'e', 'ë' => 'e',
                'î' => 'i', 'ï' => 'i', 'ô' => 'o', 'ö' => 'o',
                'ù' => 'u', 'û' => 'u', 'ü' => 'u', 'ç' => 'c',
            ]));
            if (isset($mois_map[$cle])) {
                $mois_num = (int) $mois_map[$cle]['num'];
                $mois_nom = $mois_map[$cle]['nom'];
            }
            if (!empty($d[3])) {
                $annee = (int) $d[3];
            }
        }

        if ($mois_num === 0 && preg_match('/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](20\d{2})\b/', $texte, $n)) {
            $jour     = str_pad($n[1], 2, '0', STR_PAD_LEFT);
            $mois_num = (int) $n[2];
            $annee    = (int) $n[3];
            foreach ($mois_map as $info) {
                if ((int) $info['num'] === $mois_num) {
                    $mois_nom = $info['nom'];
                    break;
                }
            }
        }

        $bruts[] = [
            'url'      => $url,
            'texte'    => $texte,
            'jour'     => $jour,
            'mois_num' => $mois_num,
            'mois_nom' => $mois_nom,
            'annee'    => $annee,
        ];
    }

    // Passe 2 : cycle de la page en priorité, puis voisins (avant / après)
    $total = count($bruts);
    for ($i = 0; $i < $total; $i++) {
        if ($bruts[$i]['annee'] !== null) {
            continue;
        }

        $mois_courant = $bruts[$i]['mois_num'];

        if ($cycle_page !== '' && $mois_courant > 0) {
            $bruts[$i]['annee'] = sppm_annee_depuis_cycle($cycle_page, $mois_courant);
        }

        if ($bruts[$i]['annee'] === null) {
            $voisin_annee = null;
            $voisin_mois  = null;

            for ($d = 1; $d < $total; $d++) {
                $prev = $i - $d;
                $next = $i + $d;
                if ($prev >= 0 && $bruts[$prev]['annee'] !== null) {
                    $voisin_annee = $bruts[$prev]['annee'];
                    $voisin_mois  = $bruts[$prev]['mois_num'];
                    break;
                }
                if ($next < $total && $bruts[$next]['annee'] !== null) {
                    $voisin_annee = $bruts[$next]['annee'];
                    $voisin_mois  = $bruts[$next]['mois_num'];
                    break;
                }
            }

            if ($voisin_annee !== null) {
                if ($mois_courant >= 9 && $voisin_mois !== null && $voisin_mois <= 8) {
                    $bruts[$i]['annee'] = $voisin_annee - 1;
                } elseif ($mois_courant > 0 && $mois_courant <= 8 && $voisin_mois !== null && $voisin_mois >= 9) {
                    $bruts[$i]['annee'] = $voisin_annee + 1;
                } else {
                    $bruts[$i]['annee'] = $voisin_annee;
                }
            }
        }
    }

    // Passe 3 : normalisation et rattachement au cycle scolaire
    $sortie = [];
    foreach ($bruts as $b) {
        if ($b['annee'] === null || $b['mois_num'] === 0) {
            continue;
        }

        $annee = $b['annee'];
        $m_num = str_pad((string) $b['mois_num'], 2, '0', STR_PAD_LEFT);
        $cycle = ($b['mois_num'] >= 9)
            ? ($annee . ' - ' . ($annee + 1))
            : (($annee - 1) . ' - ' . $annee);

        $tri = $annee . $m_num . $b['jour'];

        $sortie[] = [
            'cycle' => $cycle,
            'mois'  => $b['mois_nom'],
            'date'  => $b['jour'] . '/' . $m_num . '/' . $annee,
            'tri'   => $tri,
            'url'   => $b['url'],
        ];
    }

    return $sortie;
}

$ordre_scolaire = [
    'Septembre' => 1,  'Octobre' => 2,  'Novembre' => 3, 'Décembre' => 4,
    'Janvier'   => 5,  'Février' => 6,  'Mars'     => 7, 'Avril'    => 8,
    'Mai'       => 9,  'Juin'    => 10, 'Juillet'  => 11,'Août'     => 12,
    'Autres'    => 99,
];

$infolettres = [];
$vus         = [];

$page_id = (int) get_queried_object_id();
$args    = [
    'post_type'      => 'page',
    'posts_per_page' => -1,
    'post_status'    => 'publish',
    'no_found_rows'  => true,
];
if ($page_id > 0) {
    $args['post__not_in'] = [$page_id];
}

$q = new WP_Query($args);

if ($q->have_posts()) {
    while ($q->have_posts()) {
        $q->the_post();
        $html = (string) get_the_content();
        if (stripos($html, 'sway') === false) {
            continue;
        }

        $titre_page = (string) get_the_title();
        $extraits   = sppm_extraire_liens_avec_voisins($html, $titre_page);

        foreach ($extraits as $item) {
            $cle_uniq = md5($item['url'] . '|' . $item['tri'] . '|' . $item['cycle']);
            if (isset($vus[$cle_uniq])) {
                continue;
            }
            $vus[$cle_uniq] = true;

            $infolettres[$item['cycle']][$item['mois']][] = [
                'date' => $item['date'],
                'tri'  => $item['tri'],
                'url'  => $item['url'],
            ];
        }
    }
    wp_reset_postdata();
}

// Tri des cycles (plus récent en premier), des mois (ordre scolaire inversé) et des dates
krsort($infolettres);
foreach ($infolettres as $cycle => &$mois_liste) {
    uksort($mois_liste, static function ($a, $b) use ($ordre_scolaire) {
        return ($ordre_scolaire[$b] ?? 0) <=> ($ordre_scolaire[$a] ?? 0);
    });
    foreach ($mois_liste as &$items) {
        usort($items, static function ($x, $y) {
            return strcmp($y['tri'], $x['tri']);
        });
    }
}
unset($mois_liste, $items);
?>

<main class="infolettre-accueil">
    <h1 class="infolettre-accueil_titre">Infolettres</h1>

    <?php if (empty($infolettres)) : ?>
        <p>Aucun lien Sway trouvé dans les pages.</p>
    <?php else : ?>
        <div class="infolettre-layout">
            <aside class="infolettre-sidebar">
                <select id="filtre-annees" aria-label="Choisir une période">
                    <?php foreach ($infolettres as $cycle => $mois_liste) : ?>
                        <option value="<?php echo esc_attr($cycle); ?>"><?php echo esc_html($cycle); ?></option>
                    <?php endforeach; ?>
                </select>

                <?php $first = true; ?>
                <?php foreach ($infolettres as $cycle => $mois_liste) : ?>
                    <div class="groupe-annee" data-annee="<?php echo esc_attr($cycle); ?>" <?php echo $first ? '' : 'hidden'; ?>>
                        <?php foreach ($mois_liste as $nom_mois => $items) : ?>
                            <div class="groupe-mois">
                                <button type="button" class="mois-btn" aria-expanded="false">
                                    <span><?php echo esc_html($nom_mois); ?></span>
                                    <span class="fleche">▾</span>
                                </button>
                                <ul class="liste-dates" hidden>
                                    <?php foreach ($items as $item) : ?>
                                        <li>
                                            <button type="button" class="date-btn" data-url="<?php echo esc_url($item['url']); ?>">
                                                <?php echo esc_html($item['date']); ?>
                                            </button>
                                        </li>
                                    <?php endforeach; ?>
                                </ul>
                            </div>
                        <?php endforeach; ?>
                    </div>
                    <?php $first = false; ?>
                <?php endforeach; ?>
            </aside>

            <section class="infolettre-viewer">
                <p class="placeholder-sway">Sélectionne une date à gauche.</p>
            </section>
        </div>
    <?php endif; ?>
</main>

<script>
document.addEventListener('DOMContentLoaded', () => {
    const sel = document.getElementById('filtre-annees');
    const groupes = document.querySelectorAll('.groupe-annee');
    const viewer = document.querySelector('.infolettre-viewer');

    if (sel) {
        sel.addEventListener('change', () => {
            groupes.forEach(g => {
                g.hidden = g.dataset.annee !== sel.value;
            });
        });
    }

    document.querySelectorAll('.mois-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const ul = btn.nextElementSibling;
            const open = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', String(!open));
            ul.hidden = open;
            const fleche = btn.querySelector('.fleche');
            if (fleche) fleche.textContent = open ? '▾' : '▴';
        });
    });

    document.querySelectorAll('.date-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const url = btn.dataset.url;
            if (!url || !viewer) return;
            viewer.innerHTML = `<iframe src="${url}" title="Infolettre Sway" loading="lazy" allowfullscreen></iframe>`;
        });
    });
});
</script>

<?php get_footer(); ?>
