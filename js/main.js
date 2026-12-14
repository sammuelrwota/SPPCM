/**
 * Point d'entrée principal du thème — importe et instancie les composants JS.
 *
 * Approche actuelle (minimale) : import direct et instanciation manuelle d'une classe.
 * À mesure que le nombre de composants JS augmente, chaque nouveau composant nécessite
 * un import + une instanciation explicite ici.
 * Voir le bloc alternatif plus bas pour un pattern qui automatise cette étape via un
 * mapping HTML → classe JS.
 */
import { Test } from "./Test.js";
import { avantages } from "./avantages.js";

new Test();
new avantages();



/**
 * [ALTERNATIVE — désactivée] Instanciation automatique des composants via data-attribute.
 *
 * Plutôt que d'importer et instancier chaque classe manuellement, ce pattern scanne le DOM
 * à la recherche de tout élément portant un attribut data-js-component (ex.
 * <div data-js-component="Carrousel">), puis instancie automatiquement la classe JS correspondante
 * en consultant classesMapping — un objet qui associe le nom utilisé dans le HTML (ex. "Carrousel")
 * à la classe JS importée (ex. { Carrousel: Carrousel, Accordion: Accordion }), défini dans
 * classMapping.js.
 *
 * Avantage : ajouter un composant ne demande plus qu'une entrée dans classesMapping,
 * pas une ligne d'instanciation manuelle par composant utilisé sur la page.
 *
 * IIFE (fonction auto-invoquée) : isole ce bloc de code dans son propre scope, pour éviter
 * de polluer le scope global avec les variables temporaires.
 */
/*
import { classesMapping } from './classMapping.js';


(function() {
    
    let elComponents = document.querySelectorAll('[data-js-component]');

    for (let i = 0, l = elComponents.length; i < l; i++) {

        let datasetComponent = elComponents[i].dataset.jsComponent, 			// => string
            elComponent = elComponents[i];

        for (let key in classesMapping) {
            if (datasetComponent == key) new classesMapping[datasetComponent](elComponent);
        }
    }
    
})();
*/

/**
 * [ALTERNATIVE — désactivée] Point d'entrée pour les équipes qui n'utilisent pas
 * l'approche orientée objet (classes ES6) plus haut dans ce fichier.
 *
 * Pattern classique : attend que le DOM soit entièrement chargé et parsé (DOMContentLoaded)
 * avant d'exécuter le code, puis tout le JS de la page peut être écrit directement dans ce
 * callback (fonctions, manipulation du DOM, etc.) sans passer par des classes ni des imports
 * de modules séparés.
 *
 * À utiliser comme solution de repli au bloc d'import/instanciation de classe ci-dessus — pas en plus.
 */
document.addEventListener('DOMContentLoaded', () => {

    console.log('main.js');

  const entete = document.querySelector(".site-header");

  const boutonMenu = document.querySelector(".bouton-menu");
  const menuNavigation = document.querySelector(".main-navigation");
  const boutonFermerMenu = document.querySelector(".fermer-menu");

  const formulaireRecherche = document.querySelector("#recherche-entete");
  const boutonRecherche = document.querySelector(".bouton-recherche");
  const boutonFermerRecherche = document.querySelector(".fermer-recherche-entete");
  const champRecherche = document.querySelector("#champ-recherche-entete");

  const superpositionRecherche = document.querySelector("#superposition-recherche");
  const fondRecherche = document.querySelector(".fond-recherche");
  const panneauRecherche = document.querySelector(".panneau-recherche");
  const champRechercheOverlay = document.querySelector("#champ-recherche");
  const boutonFermerRechercheOverlay = document.querySelector(".fermer-recherche");

  function initialiserEntete() {
    if (!entete) return;

    function actualiserEntete() {
      entete.classList.toggle(
        "defile",
        requeteEcranLarge.matches && window.scrollY > 40,
      );
    }

    window.addEventListener("scroll", actualiserEntete, { passive: true });
    requeteEcranLarge.addEventListener("change", actualiserEntete);
    actualiserEntete();
  }

  window.addEventListener("scroll", actualiserEnteteAuDefilement, {
    passive: true,
  });
  requeteEcranLarge.addEventListener("change", actualiserEnteteAuDefilement);
  actualiserEnteteAuDefilement();

  boutonMenu.addEventListener("click", () => {
    const vaOuvrir = !menuNavigation.classList.contains("ouvert");
    menuNavigation.classList.toggle("ouvert", vaOuvrir);
    boutonMenu.setAttribute("aria-expanded", String(vaOuvrir));
    if (vaOuvrir) boutonFermerMenu.focus();
  });

  boutonFermerMenu.addEventListener("click", () => {
    fermerMenu();
    boutonMenu.focus();
  });

  menuNavigation.addEventListener(
    "click",
    (event) => {
      const lien = event.target.closest("a");
      if (!lien) return;

      const itemParent = lien.closest(
        ".menu-item-has-children, .page_item_has_children",
      );

      if (itemParent && lien.parentElement === itemParent) {
        event.preventDefault();
        event.stopImmediatePropagation();

        if (!requeteEcranLarge.matches) {
          const sousMenu = itemParent.querySelector(":scope > .sub-menu");
          const vaOuvrir = !itemParent.classList.contains("sous-menu-ouvert");

          menuNavigation
            .querySelectorAll(
              ".menu-item-has-children.sous-menu-ouvert, .page_item_has_children.sous-menu-ouvert",
            )
            .forEach((item) => {
              if (item !== itemParent) {
                item.classList.remove("sous-menu-ouvert");
                item
                  .querySelector(":scope > .sub-menu")
                  ?.classList.remove("ouvert");
                item
                  .querySelector(":scope > a")
                  ?.setAttribute("aria-expanded", "false");
              }
            });

          itemParent.classList.toggle("sous-menu-ouvert", vaOuvrir);
          sousMenu?.classList.toggle("ouvert", vaOuvrir);
          lien.setAttribute("aria-expanded", String(vaOuvrir));
        }
        return;
      }

      if (!lien.closest(".sub-menu")) {
        fermerMenu();
      }
    },
    true,
  );

  menuNavigation
    .querySelectorAll(
      ".menu-item-has-children > a, .page_item_has_children > a",
    )
    .forEach((lien) => {
      lien.removeAttribute("href");
      lien.setAttribute("role", "button");
      lien.setAttribute("tabindex", "0");
      lien.setAttribute("aria-haspopup", "true");
      lien.setAttribute("aria-disabled", "true");
  function initialiserMenu() {
    if (!boutonMenu || !menuNavigation || !boutonFermerMenu) return;

    function fermerMenu() {
      menuNavigation.classList.remove("ouvert");
      boutonMenu.setAttribute("aria-expanded", "false");
    }

    function fermerSousMenusSauf(itemActif) {
      menuNavigation
        .querySelectorAll(
          ".menu-item-has-children.sous-menu-ouvert, .page_item_has_children.sous-menu-ouvert",
        )
        .forEach((item) => {
          if (item === itemActif) return;

          item.classList.remove("sous-menu-ouvert");
          item.querySelector(":scope > .sub-menu")?.classList.remove("ouvert");
          item.querySelector(":scope > a")?.setAttribute("aria-expanded", "false");
        });
    }

    boutonMenu.addEventListener("click", () => {
      const ouvrir = !menuNavigation.classList.contains("ouvert");

      menuNavigation.classList.toggle("ouvert", ouvrir);
      boutonMenu.setAttribute("aria-expanded", String(ouvrir));

      if (ouvrir) boutonFermerMenu.focus();
    });

    boutonFermerMenu.addEventListener("click", () => {
      fermerMenu();
      boutonMenu.focus();
    });

    menuNavigation
      .querySelectorAll(
        ".menu-item-has-children > a, .page_item_has_children > a",
      )
      .forEach((lien) => {
        lien.removeAttribute("href");
        lien.setAttribute("role", "button");
        lien.setAttribute("tabindex", "0");
        lien.setAttribute("aria-haspopup", "true");
        lien.setAttribute("aria-disabled", "true");
      });

    menuNavigation.addEventListener(
      "click",
      (event) => {
        const lien = event.target.closest("a");
        if (!lien) return;

        const itemParent = lien.closest(
          ".menu-item-has-children, .page_item_has_children",
        );

        if (itemParent && lien.parentElement === itemParent) {
          event.preventEvent?.();
          event.preventDefault();
          event.stopImmediatePropagation();

          if (!requeteEcranLarge.matches) {
            const sousMenu = itemParent.querySelector(":scope > .sub-menu");
            const ouvrir = !itemParent.classList.contains("sous-menu-ouvert");

            fermerSousMenusSauf(itemParent);
            itemParent.classList.toggle("sous-menu-ouvert", ouvrir);
            sousMenu?.classList.toggle("ouvert", ouvrir);
            lien.setAttribute("aria-expanded", String(ouvrir));
          }

          return;
        }

        if (!lien.closest(".sub-menu")) fermerMenu();
      },
      true,
    );

    return fermerMenu;
  }

  function initialiserRecherche(fermerMenu) {
    if (
      !formulaireRecherche ||
      !boutonRecherche ||
      !boutonFermerRecherche ||
      !champRecherche
    ) {
      return;
    }

    function basculerRecherche(ouvrir) {
      if (requeteEcranMobile.matches && superpositionRecherche) {
        superpositionRecherche.classList.toggle("ouverte", ouvrir);
        superpositionRecherche.setAttribute("aria-hidden", String(!ouvrir));
        document.body.classList.toggle("recherche-ouverte", ouvrir);

        if (ouvrir) {
          fermerMenu?.();
          champRechercheOverlay?.focus();
        }

        return;
      }

      formulaireRecherche.classList.toggle("est-ouverte", ouvrir);
      document.body.classList.remove("recherche-ouverte");

      boutonRecherche.setAttribute("aria-expanded", String(ouvrir));
      boutonRecherche.setAttribute(
        "aria-label",
        ouvrir ? "Lancer la recherche" : "Ouvrir la recherche",
      );

      if (ouvrir) {
        fermerMenu?.();
        champRecherche.focus();
      }
    }

    boutonRecherche.addEventListener("click", () => {
      if (requeteEcranMobile.matches) {
        basculerRecherche(true);
        return;
      }

      if (!formulaireRecherche.classList.contains("est-ouverte")) {
        basculerRecherche(true);
      } else if (champRecherche.value.trim() !== "") {
        formulaireRecherche.requestSubmit();
      } else {
        champRecherche.focus();
      }
    });

    boutonFermerRecherche.addEventListener("click", () => {
      basculerRecherche(false);
      boutonRecherche.focus();
    });

    fondRecherche?.addEventListener("click", () => basculerRecherche(false));
    boutonFermerRechercheOverlay?.addEventListener("click", () =>
      basculerRecherche(false),
    );

    panneauRecherche?.addEventListener("submit", (event) => {
      if (!champRechercheOverlay?.value.trim()) {
        event.preventDefault();
        champRechercheOverlay.focus();
      }
    });
  }

  initialiserEntete();
  const fermerMenu = initialiserMenu();
  initialiserRecherche(fermerMenu);
});

/********** AFFICHAGE DU H1 SELON TAILLE DE LA FENÊTRE *************/
const titreDesktop = document.querySelector(".titre-desktop");
const titreMobile = document.querySelector(".titre-mobile");

function gererAffichageTitre() {
  if (window.innerWidth < 1024) {
    titreDesktop.innerHTML = "";
    titreMobile.innerHTML = `        <h1 class="titre-principal" id="mobile-titre">
            Syndicat des professeures et professeurs de Maisonneuve
        </h1>`;
  } else {
    titreMobile.innerHTML = "";
    titreDesktop.innerHTML = `            <h1 class="titre-principal" id="desktop-titre">
                Syndicat des professeures et professeurs de Maisonneuve
            </h1>`;
  }
}

// Exécuter au chargement et à chaque redimensionnement
gererAffichageTitre();
window.addEventListener("resize", gererAffichageTitre);

// Défiler vers le haut lorsque la flèche est cliquée
if (titreDesktop && titreMobile) {
  titreDesktop.addEventListener("click", function () {
  });

let boutonRetourHaut = document.querySelector(".bouton-retour-haut");

  // Exécuter au chargement et à chaque redimensionnement
  gererAffichageTitre();
  window.addEventListener("resize", gererAffichageTitre);
}


/******* TEXTE DÉROULANT COMITÉ ÉXÉCUTIF MOBILE ********** */
function initialiserComiteMobile() {
  const table = document.querySelector(".comite-executif-table");
  if (!table) return;

  const requeteMobile = window.matchMedia("(max-width: 768px)");

  function mettreAJourMembres() {
    table.querySelectorAll("tbody tr").forEach((membre) => {
      const texte = membre.querySelector(".section2");
      if (!texte) return;

      if (!requeteMobile.matches) {
        texte.classList.remove("mesure-comite-mobile");
        texte.style.removeProperty("height");
        texte.style.removeProperty("max-height");
        texte.style.removeProperty("overflow");

        const nombreMots = texte.textContent.trim().split(/\s+/).filter(Boolean).length;
        const texteDeborde = nombreMots > 50;
        membre.classList.toggle("comite-mobile-repliable", texteDeborde);

        if (texteDeborde) {
          let bouton = membre.querySelector(".comite-membre-toggle");
          if (!bouton) {
            bouton = document.createElement("button");
            bouton.type = "button";
            bouton.className = "comite-membre-toggle";
            bouton.setAttribute("aria-expanded", "false");
            bouton.setAttribute("aria-label", "Afficher tout le texte");
            bouton.innerHTML =
              '<span class="comite-membre-toggle__chevron" aria-hidden="true"></span>';

            bouton.addEventListener("click", () => {
              const estOuvert = membre.classList.toggle("est-ouvert");
              bouton.setAttribute("aria-expanded", String(estOuvert));
              bouton.setAttribute(
                "aria-label",
                estOuvert ? "Réduire le texte" : "Afficher tout le texte",
              );

              if (estOuvert) {
                texte.style.height = "auto";
                texte.style.maxHeight = "none";
                texte.style.overflow = "visible";
              } else {
                texte.style.height = "5.25rem";
                texte.style.maxHeight = "5.25rem";
                texte.style.overflow = "hidden";
              }
            });

            membre.querySelector("td:last-child")?.appendChild(bouton);
          }
        } else {
          membre.classList.remove("est-ouvert");
          membre.querySelector(".comite-membre-toggle")?.remove();
        }
        return;
      }

      texte.classList.add("mesure-comite-mobile");
      const hauteurNaturelle = texte.scrollHeight;
      texte.classList.remove("mesure-comite-mobile");

      const tailleRacine = parseFloat(
        getComputedStyle(document.documentElement).fontSize,
      );
      const hauteurPliee =
        17 * (Number.isFinite(tailleRacine) ? tailleRacine : 16);
      const texteDeborde = hauteurNaturelle > hauteurPliee + 1;
      membre.classList.toggle("comite-mobile-repliable", texteDeborde);

      if (texteDeborde) {
        let bouton = membre.querySelector(".comite-membre-toggle");
        if (!bouton) {
          bouton = document.createElement("button");
          bouton.type = "button";
          bouton.className = "comite-membre-toggle";
          bouton.setAttribute("aria-expanded", "false");
          bouton.setAttribute("aria-label", "Afficher tout le texte");
          bouton.innerHTML =
            '<span class="comite-membre-toggle__chevron" aria-hidden="true"></span>';

          bouton.addEventListener("click", () => {
            const estOuvertActuel = membre.classList.contains("est-ouvert");
            const estOuvert = !estOuvertActuel;
            const hauteurInitiale = membre.getBoundingClientRect().height;

            if (estOuvert) {
              texte.style.maxHeight = "17rem";
              texte.style.height = "17rem";
              texte.style.overflow = "hidden";
              membre.style.height = `${hauteurInitiale}px`;
            }

            membre.classList.toggle("est-ouvert", estOuvert);
            bouton.setAttribute("aria-expanded", String(estOuvert));
            bouton.setAttribute(
              "aria-label",
              estOuvert ? "Réduire le texte" : "Afficher tout le texte",
            );

            if (estOuvert) {
              membre.getBoundingClientRect();
              requestAnimationFrame(() => {
                texte.style.maxHeight = "none";
                texte.style.height = "auto";
                texte.style.overflow = "visible";
                texte.style.width = "100%";

                const hauteurFinale =
                  membre.querySelector(".section1").offsetHeight +
                  texte.offsetHeight;

                membre.style.height = `${hauteurFinale}px`;
              });
            } else {
              const hauteurInitiale = membre.getBoundingClientRect().height;
              membre.style.height = `${hauteurInitiale}px`;

              const tailleRacine = parseFloat(
                getComputedStyle(document.documentElement).fontSize,
              );
              const hauteurFinale =
                28.5 * (Number.isFinite(tailleRacine) ? tailleRacine : 16);

              texte.style.removeProperty("max-height");
              texte.style.removeProperty("height");
              texte.style.removeProperty("overflow");
              texte.style.removeProperty("width");

              membre.getBoundingClientRect();
              requestAnimationFrame(() => {
                membre.style.height = `${hauteurFinale}px`;
              });
            }
          });

          membre.querySelector("td:last-child")?.appendChild(bouton);
        }
      } else {
        membre.classList.remove("est-ouvert");
        membre.querySelector(".comite-membre-toggle")?.remove();
        texte.style.removeProperty("max-height");
        texte.style.removeProperty("overflow");
      }
    });
  }

  mettreAJourMembres();
  requeteMobile.addEventListener("change", mettreAJourMembres);
  let animationRedimensionnement;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(animationRedimensionnement);
    animationRedimensionnement = requestAnimationFrame(mettreAJourMembres);
  });
  window.addEventListener("load", mettreAJourMembres);
  document.fonts?.ready.then(mettreAJourMembres);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialiserComiteMobile);
} else {
  initialiserComiteMobile();
}
boutonRetourHaut.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
