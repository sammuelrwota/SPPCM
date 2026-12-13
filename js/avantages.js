avantages.js 

export class avantages {
    // masquer le contenu par défaut, et à l'ouverture de la flèche comme un accordéon, on affiche le contenu. - fait
    // lorsqu'il est fermé le contenu table row, la classe ayant le nom "alignLeft" sa hauteur devient 0 et quand il est ouvert il revient à 615
    // puis la flèche du h3 quand on y clique son image est depuis son after donc quand on clique sur ce after, on affiche le contenu comme un arcodéon - fait

    constructor() {
        this.initAccordeon();
        this.initMenuAnnees();
    }

    initAccordeon() {

        const titres = document.querySelectorAll(".avantages_titre");

        titres.forEach((titre) => {

            const parent = titre.nextElementSibling;

            const contenu = parent?.querySelector(".avantages_contenu");
            const contenu2 = parent?.querySelector(".avantages_contenu2");
            const contenu3 = parent?.querySelector(".avantages_contenu3");

            const contenus = [contenu, contenu2, contenu3].filter(Boolean);

            if (contenus.length === 0) return;

            contenus.forEach((element) => {
                element.style.display = "block";
                element.classList.remove("ouvert");
            });

            titre.addEventListener("click", () => {

                const estOuvert = !titre.classList.contains("actif");

                contenus.forEach((element) => {
                    element.classList.toggle("ouvert", estOuvert);
                });

                titre.classList.toggle("actif", estOuvert);

            });

        });
    }

    // on veut gérer le menu déroulant des années d'assurances (2024 à auj. (on commence par 2026-2027 puis les années qui sont antérieures))
    // afficher ou masquer la liste des années au clic sur le bouton - fait
    // mettre à jour les documents selon l'année sélectionnée - fait
    // appliquer une animation lors du changement des documents - fait
    // masquer les documents non disponibles - fait
    // fermer le menu après la sélection - fait
   initMenuAnnees() {

        const menu = document.querySelector(".avantages_annees");
        if (!menu) return;

        const bouton = menu.querySelector(".avantages_annees_titre");
        const liste = menu.querySelector(".avantages_annees_menu");
        const choixAnnees = menu.querySelectorAll("[data-annee]");
        const imageChevron = bouton.querySelector("img");

        const documents = {
            "2024-2025": {
                sommaire: {
                    url: "https://www.beneva.ca/sites/beneva/files/2023-10/P280_001008_sommaire-protections-taux-202401.pdf",
                    nom: "Sommaire des protections et nouvelle grille tarifaire (en vigueur au 1er janvier 2024)"
                },
                calculateur: {
                    url: "",
                    nom: ""
                },
                contrat: {
                    url: "https://www.beneva.ca/sites/beneva/files/2024-08/001008_Contrat_version_administrative-janvier2024.pdf",
                    nom: "Contrat d’assurance Beneva (1er janvier 2024)"
                }
            },
            "2025-2026": {
                sommaire: {
                    url: "https://www.beneva.ca/sites/beneva/files/2024-10/P280_Dep-FR_SommaireFNEEQ.pdf",
                    nom: "Sommaire des protections et nouvelle grille tarifaire (en vigueur au 1er janvier 2025)"
                },
                calculateur: {
                    url: "https://fneeq.qc.ca/campagne-outil/assurance-collectives/",
                    nom: "Calculateur de prime d’assurances 2025"
                },
                contrat: {
                    url: "https://www.beneva.ca/sites/beneva/files/2024-12/001008-001010_contrat_assurance_collective_janv2025.pdf",
                    nom: "Contrat d’assurance Beneva (1er janvier 2025)"
                }
            },
            "2026-2027": {
                sommaire: {
                    url: "https://cdn.ofsys.com/T/OFSYS/H/C1665/8533/PrPujr/p280-sommaire-fr-fneeq.pdf",
                    nom: "Sommaire des protections et nouvelle grille tarifaire (en vigueur au 1er janvier 2026)"
                },
                calculateur: {
                    url: "http://fneeq.qc.ca/wp-content/uploads/Calculateur-assurances-2026-FR.xlsx",
                    nom: "Calculateur de prime d'assurances 2026"
                },
                contrat: {
                    url: "https://www.beneva.ca/fr/assurance-collective/fneeq",
                    nom: "Contrat d'assurance Beneva (1er janvier 2026)"
                }
            }
        };
        bouton.addEventListener("click", () => {

            const ouvert = liste.classList.toggle("ouvert");

            bouton.classList.toggle("actif", ouvert);

        });

        choixAnnees.forEach((choix) => {

            choix.addEventListener("click", () => {

                const annee = choix.dataset.annee;
                const selection = documents[annee];
                if (!selection) return;

            const image = bouton.querySelector("img");
            bouton.textContent = annee.replace("-", " - ");

            if (image) {
                bouton.appendChild(image);
        }

                Object.keys(selection).forEach((type) => {

                    const lien = document.querySelector(
                        `.avantages_documents [data-document="${type}"]`
                    );

                    if (!lien) return;

                    const paragraphe = lien.closest("p");
                    const fichier = selection[type];

                    paragraphe.classList.add("disparition");

                    setTimeout(() => {
                        lien.href = fichier.url || "#";
                        const image = lien.querySelector("img");
                        lien.textContent = fichier.nom;
                        if (image) {
                            lien.prepend(image);
                        }

                        paragraphe.hidden = !fichier.url;
                        paragraphe.classList.remove("disparition");

                        if (fichier.url) {
                            paragraphe.classList.remove("apparition");

                            void paragraphe.offsetWidth;

                            paragraphe.classList.add("apparition");
                        }

                    }, 300);

                });

                choixAnnees.forEach((element) => {
                    element.classList.remove("selectionne");
                });

                choix.classList.add("selectionne");

                liste.classList.remove("ouvert");
                bouton.classList.remove("actif");

            });

        });

    }

}


