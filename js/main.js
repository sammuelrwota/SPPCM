document.addEventListener("DOMContentLoaded", () => {
  const requeteEcranLarge = window.matchMedia("(min-width: 1024px)");
  const requeteEcranMobile = window.matchMedia("(max-width: 1023px)");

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


const titreMobile = document.getElementById("mobile-titre");
const titreDesktop = document.getElementById("desktop-titre");

if (titreDesktop && titreMobile) {
  titreDesktop.addEventListener("click", function () {
  });

  function gererAffichageTitre() {
    if (window.innerWidth >= 1024) {
      titreDesktop.classList.remove("hidden");
      titreMobile.classList.add("hidden");
    } else {
      titreDesktop.classList.add("hidden");
      titreMobile.classList.remove("hidden");
    }
  }

  // Exécuter au chargement et à chaque redimensionnement
  gererAffichageTitre();
  window.addEventListener("resize", gererAffichageTitre);
}
