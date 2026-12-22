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
import { Avantages } from "./avantages.js";

new Test();
new Avantages();

function initialiserEntete() {
  const entete = document.querySelector(".site-header");
  const requeteDesktop = window.matchMedia("(min-width: 1024px)");
  if (!entete) return;

  const actualiser = () => {
    entete.classList.toggle(
      "defile",
      requeteDesktop.matches && window.scrollY > 40,
    );
  };

  window.addEventListener("scroll", actualiser, { passive: true });
  requeteDesktop.addEventListener("change", actualiser);
  actualiser();
}

function initialiserMenu() {
  const bouton = document.querySelector(".bouton-menu");
  const navigation = document.querySelector(".main-navigation");
  const boutonFermer = document.querySelector(".fermer-menu");
  const requeteDesktop = window.matchMedia("(min-width: 1024px)");

  if (!bouton || !navigation || !boutonFermer) return () => {};

  const fermer = () => {
    navigation.classList.remove("ouvert");
    bouton.setAttribute("aria-expanded", "false");
    bouton.setAttribute("aria-label", "Ouvrir le menu");
    navigation
      .querySelectorAll(".sous-menu-ouvert")
      .forEach((item) => item.classList.remove("sous-menu-ouvert"));
  };

  const fermerSousMenusSauf = (actif) => {
    navigation
      .querySelectorAll(
        ".menu-item-has-children.sous-menu-ouvert, .page_item_has_children.sous-menu-ouvert",
      )
      .forEach((item) => {
        if (item === actif) return;
        item.classList.remove("sous-menu-ouvert");
        item.querySelector(":scope > .sub-menu")?.classList.remove("ouvert");
        item
          .querySelector(":scope > a")
          ?.setAttribute("aria-expanded", "false");
        item.querySelector(":scope > a")?.setAttribute("aria-expanded", "false");
      });
  };

  const fermer = () => {
    navigation.classList.remove("ouvert");
    bouton.setAttribute("aria-expanded", "false");
    bouton.setAttribute("aria-label", "Ouvrir le menu");
    fermerSousMenusSauf(null);
  };

  const synchroniserLiens = () => {
    navigation
      .querySelectorAll(
        ".menu-item-has-children > a, .page_item_has_children > a",
      )
      .forEach((lien) => {
        if (requeteDesktop.matches) {
          if (lien.dataset.hrefOriginal !== undefined) {
            if (lien.dataset.hrefOriginal) {
              lien.setAttribute("href", lien.dataset.hrefOriginal);
            } else {
              lien.removeAttribute("href");
            }
            delete lien.dataset.hrefOriginal;
          }
          lien.removeAttribute("role");
          lien.removeAttribute("aria-haspopup");
          lien.removeAttribute("aria-expanded");
          lien.removeAttribute("aria-disabled");
          lien.removeAttribute("tabindex");
        } else {
          if (!lien.dataset.hrefOriginal)
            lien.dataset.hrefOriginal = lien.getAttribute("href") || "";
          lien.removeAttribute("href");
          if (lien.dataset.hrefOriginal === undefined) {
            lien.dataset.hrefOriginal = lien.getAttribute("href") || "";
          }
          lien.setAttribute("href", "#");
          lien.setAttribute("role", "button");
          lien.setAttribute("aria-haspopup", "true");
          lien.setAttribute("aria-expanded", "false");
          lien.removeAttribute("aria-disabled");
          lien.removeAttribute("tabindex");
        }
      });

    if (requeteDesktop.matches) fermer();
  };

  bouton.addEventListener("click", () => {
    const ouvrir = !navigation.classList.contains("ouvert");
    navigation.classList.toggle("ouvert", ouvrir);
    bouton.setAttribute("aria-expanded", String(ouvrir));
    bouton.setAttribute(
      "aria-label",
      ouvrir ? "Fermer le menu" : "Ouvrir le menu",
    );
    if (ouvrir) boutonFermer.focus();
  });

  boutonFermer.addEventListener("click", () => {
    fermer();
    bouton.focus();
  });

  navigation.addEventListener(
    "click",
    (event) => {
      const lien = event.target.closest("a");
      if (!lien) return;

      const parent = lien.closest(
        ".menu-item-has-children, .page_item_has_children",
      );
      const parent = lien.closest(".menu-item-has-children, .page_item_has_children");
      if (parent && lien.parentElement === parent && !requeteDesktop.matches) {
        event.preventDefault();
        event.stopImmediatePropagation();

        const sousMenu = parent.querySelector(":scope > .sub-menu");
        const ouvrir = !parent.classList.contains("sous-menu-ouvert");
        fermerSousMenusSauf(parent);
        parent.classList.toggle("sous-menu-ouvert", ouvrir);
        sousMenu?.classList.toggle("ouvert", ouvrir);
        lien.setAttribute("aria-expanded", String(ouvrir));
        return;
      }

      if (!requeteDesktop.matches && !lien.closest(".sub-menu")) fermer();
    },
    true,
  );

  navigation.addEventListener("keydown", (event) => {
    if (requeteDesktop.matches || (event.key !== "Enter" && event.key !== " "))
      return;
    const lien = event.target.closest(
      ".menu-item-has-children > a, .page_item_has_children > a",
    );
    if (!lien) return;
    event.preventDefault();
    lien.click();
  });

  requeteDesktop.addEventListener("change", synchroniserLiens);
  synchroniserLiens();
  return fermer;
}

function initialiserRecherche(fermerMenu) {
  const requeteDesktop = window.matchMedia("(min-width: 1024px)");
  const formulaire = document.querySelector("#recherche-entete");
  const bouton = document.querySelector(".bouton-recherche");
  const champ = document.querySelector("#champ-recherche-entete");
  const fermer = document.querySelector(".fermer-recherche-entete");
  const superposition = document.querySelector("#superposition-recherche");
  const fond = document.querySelector(".fond-recherche");
  const panneau = document.querySelector(".panneau-recherche");
  const champMobile = document.querySelector("#champ-recherche");
  const fermerMobile = document.querySelector(".fermer-recherche");

  if (!bouton) return;

  const basculer = (ouvrir) => {
    if (!requeteDesktop.matches && superposition) {
      superposition.classList.toggle("ouverte", ouvrir);
      superposition.setAttribute("aria-hidden", String(!ouvrir));
      document.body.classList.toggle("recherche-ouverte", ouvrir);
      fermerMenu();
      if (ouvrir) champMobile?.focus();
      else bouton.focus();
      return;
    }

    if (!formulaire || !champ) return;
    formulaire.classList.toggle("est-ouverte", ouvrir);
    bouton.setAttribute("aria-expanded", String(ouvrir));
    bouton.setAttribute(
      "aria-label",
      ouvrir ? "Lancer la recherche" : "Ouvrir la recherche",
    );
    if (ouvrir) {
      fermerMenu();
      champ.focus();
    }
  };

  bouton.addEventListener("click", () => {
    if (!requeteDesktop.matches) {
      basculer(true);
    } else if (!formulaire?.classList.contains("est-ouverte")) {
      basculer(true);
    } else if (champ?.value.trim()) {
      formulaire.requestSubmit();
    } else {
      champ?.focus();
    }
  });

  fermer?.addEventListener("click", () => basculer(false));
  fond?.addEventListener("click", () => basculer(false));
  fermerMobile?.addEventListener("click", () => basculer(false));

  panneau?.addEventListener("submit", (event) => {
    if (!champMobile?.value.trim()) {
      event.preventDefault();
      champMobile.focus();
    }
  });

  requeteDesktop.addEventListener("change", () => {
    if (requeteDesktop.matches) {
      superposition?.classList.remove("ouverte");
      superposition?.setAttribute("aria-hidden", "true");
      document.body.classList.remove("recherche-ouverte");
    } else {
      formulaire?.classList.remove("est-ouverte");
    }
  });
}

function initialiserTitre() {
  const requisDesktop = window.matchMedia("(min-width: 1024px)");
  const desktop = document.querySelector(".titre-desktop");
  const mobile = document.querySelector(".titre-mobile");
  if (!desktop || !mobile) return;

  const texte = "Syndicat des professeures et professeurs de Maisonneuve";

  const gerer = () => {
    if (requisDesktop.matches) {
      mobile.hidden = true;
      desktop.hidden = false;
      let titre = desktop.querySelector("h1");
      if (!titre) {
        titre = document.createElement("h1");
        titre.className = "titre-principal";
        desktop.appendChild(titre);
      }
      titre.id = "desktop-titre";
      titre.textContent = texte;
    } else {
      desktop.hidden = true;
      mobile.hidden = false;
      let titre = mobile.querySelector("h1");
      if (!titre) {
        titre = document.createElement("h1");
        titre.className = "titre-principal";
        mobile.appendChild(titre);
      }
      titre.id = "mobile-titre";
      titre.textContent = texte;
    }
  };

  requisDesktop.addEventListener("change", gerer);
  gerer();
}

function initialiserRetourHaut() {
  const bouton = document.querySelector(".bouton-retour-haut");
  if (!bouton) return;
  bouton.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );
}

function initialiserComiteExecutif() {
  const table = document.querySelector(".comite-executif-table");
  if (!table) return;

  const requeteMobile = window.matchMedia("(max-width: 768px)");

  const mettreAJour = () => {
    table.querySelectorAll("tbody tr").forEach((membre) => {
      const texte = membre.querySelector(".section2");
      if (!texte) return;

      texte.style.removeProperty("height");
      texte.style.removeProperty("max-height");
      texte.style.removeProperty("overflow");
      texte.style.removeProperty("width");
      membre.style.removeProperty("height");

      const nombreMots = texte.textContent
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;
      const texteDeborde = requeteMobile.matches
        ? texte.scrollHeight >
          (parseFloat(getComputedStyle(document.documentElement).fontSize) ||
            16) *
            17
        : nombreMots > 50;

      membre.classList.toggle("comite-mobile-repliable", texteDeborde);

      let bouton = membre.querySelector(".comite-membre-toggle");
      if (!texteDeborde) {
        membre.classList.remove("est-ouvert");
        bouton?.remove();
        return;
      }

      if (!bouton) {
        bouton = document.createElement("button");
        bouton.type = "button";
        bouton.className = "comite-membre-toggle";
        bouton.innerHTML =
          '<span class="comite-membre-toggle__chevron" aria-hidden="true"></span>';
        bouton.addEventListener("click", () => {
          const ouvert = membre.classList.toggle("est-ouvert");
          bouton.setAttribute("aria-expanded", String(ouvert));
          bouton.setAttribute(
            "aria-label",
            ouvert ? "Réduire le texte" : "Afficher tout le texte",
          );

          bouton.setAttribute("aria-label", ouvert ? "Réduire le texte" : "Afficher tout le texte");
        });
        membre.querySelector("td:last-child")?.appendChild(bouton);
      }

      bouton.setAttribute(
        "aria-expanded",
        String(membre.classList.contains("est-ouvert")),
      );
      bouton.setAttribute(
        "aria-label",
        membre.classList.contains("est-ouvert")
          ? "Réduire le texte"
          : "Afficher tout le texte",
      );
    });
  };

  requeteMobile.addEventListener("change", mettreAJour);
  window.addEventListener("resize", () =>
    window.requestAnimationFrame(mettreAJour),
  );
  window.addEventListener("load", mettreAJour);
  document.fonts?.ready.then(mettreAJour);
  mettreAJour();
}

function initialiserSite() {
  initialiserEntete();
  const fermerMenu = initialiserMenu();
  initialiserRecherche(fermerMenu);
  initialiserTitre();
  initialiserRetourHaut();
  initialiserComiteExecutif();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialiserSite);
} else {
  initialiserSite();
}

/* Ancien code temporairement désactivé.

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
  titreDesktop.addEventListener("click", function () {});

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

        const nombreMots = texte.textContent
          .trim()
          .split(/\s+/)
          .filter(Boolean).length;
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

let boutonRetourHaut = document.querySelector(".bouton-retour-haut");
boutonRetourHaut.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

(function initialiserComiteExecutif() {
  const table = document.querySelector(".comite-executif-table");
  if (!table) return;

  const requeteMobile = window.matchMedia("(max-width: 768px)");

  function mettreAJourMembres() {
    table.querySelectorAll("tbody tr").forEach((membre) => {
      const texte = membre.querySelector(".section2");
      if (!texte) return;

      membre.style.removeProperty("height");
      texte.style.removeProperty("height");
      texte.style.removeProperty("max-height");
      texte.style.removeProperty("overflow");
      texte.style.removeProperty("width");

      if (!requeteMobile.matches) {
        const nombreMots = texte.textContent
          .trim()
          .split(/\s+/)
          .filter(Boolean).length;
        const texteDeborde = nombreMots > 50;

        membre.classList.toggle("comite-mobile-repliable", texteDeborde);
        membre.classList.remove("est-ouvert");

        let bouton = membre.querySelector(".comite-membre-toggle");
        if (!texteDeborde) {
          bouton?.remove();
          return;
        }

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

      if (!texteDeborde) {
        membre.classList.remove("est-ouvert");
        membre.querySelector(".comite-membre-toggle")?.remove();
        return;
      }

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
        });

        membre.querySelector("td:last-child")?.appendChild(bouton);
      }

      bouton.setAttribute(
        "aria-expanded",
        String(membre.classList.contains("est-ouvert")),
      );
    });
  }

  mettreAJourMembres();
  requeteMobile.addEventListener("change", mettreAJourMembres);
  window.addEventListener("resize", () => {
    window.requestAnimationFrame(mettreAJourMembres);
  });
  window.addEventListener("load", mettreAJourMembres);
  document.fonts?.ready.then(mettreAJourMembres);
})();
