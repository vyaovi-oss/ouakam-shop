/* Fonctionnement du site : ne pas modifier */
(function () {
  "use strict";
  const CATEGORIES = ["Électronique", "Électroménager", "Maison", "Sanitaire"];
  const params = new URLSearchParams(location.search);
  const demo = params.get("demo") === "1";
  const produits = demo
    ? [["Smartphone", 0], ["Écouteurs", 0], ["Ventilateur", 1], ["Mixeur", 1], ["Lampe", 2], ["Rideau", 2], ["Robinet", 3], ["Pommeau de douche", 3]].map((d, i) => ({ id: "exemple-" + i, nom: "Exemple : " + d[0], marque: "Marque", categorie: CATEGORIES[d[1]], prix: (i + 1) * 10000, description: "Produit d'exemple pour tester le site.", etat: "Neuf", garantie: "", disponible: i !== 3 }))
    : PRODUITS.filter((p) => p && p.id && p.nom);
  const CLE = demo ? "ouakam-panier-demo" : "ouakam-panier";
  const suite = demo ? "demo=1" : "";
  // Adresses propres en ligne (/contact) ; avec .html quand on ouvre le dossier sur l'ordinateur
  const local = location.protocol === "file:";
  const adresse = (nom) => local ? nom : "/" + nom.replace(/^index\.html$/, "").replace(/\.html$/, "");
  const page = (nom, q) => { const s = [q, suite].filter(Boolean).join("&"); return adresse(nom) + (s ? "?" + s : ""); };
  if (local) document.querySelectorAll('main a[href^="/"], section a[href^="/"]').forEach((a) => {
    a.setAttribute("href", a.getAttribute("href").replace(/^\/([a-z0-9-]*)/, (m, n) => (n || "index") + ".html"));
  });
  else if (/\.html$/.test(location.pathname)) history.replaceState(null, "", adresse(location.pathname.split("/").pop()) + location.search + location.hash);
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const fcfa = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + "\u00a0FCFA";
  const prixTxt = (p) => p.prix > 0 ? fcfa(p.prix) : "Prix à confirmer";
  const simple = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const chiffres = String(BOUTIQUE.whatsapp || "").replace(/\D/g, "");
  const numero = BOUTIQUE.whatsappProvisoire ? "" : chiffres; // vide = pas de lien ni de commande
  const joli = "+" + chiffres.replace(/^(221)(\d{2})(\d{3})(\d{2})(\d{2})$/, "$1\u00a0$2\u00a0$3\u00a0$4\u00a0$5");
  const contactWa = (debut) => !chiffres ? "" : numero
    ? '<a href="' + wa("Bonjour, j'ai une question.") + '">' + debut + esc(joli) + "</a>"
    : "<span>" + debut + esc(joli) + " (bientôt actif)</span>";
  const mail = BOUTIQUE.email ? '<a href="mailto:' + esc(BOUTIQUE.email) + '">' + esc(BOUTIQUE.email) + "</a>" : "";
  const wa = (texte) => "https://wa.me/" + numero + "?text=" + encodeURIComponent(texte);
  const minimum = Number(BOUTIQUE.livraisonAPartirDe) || 0;
  const livraison = typeof BOUTIQUE.fraisLivraison === "number"
    ? (BOUTIQUE.fraisLivraison ? fcfa(BOUTIQUE.fraisLivraison) : "Gratuite")
    : (minimum ? "À partir de " + fcfa(minimum) : "À confirmer");
  const trouver = (id) => produits.find((p) => p.id === id);

  let panier = {};
  try { panier = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { panier = {}; }
  function lignes() {
    return Object.keys(panier).map((id) => ({ p: trouver(id), q: Number(panier[id]) })).filter((l) => l.p && l.p.disponible !== false && l.q > 0);
  }
  function sauver() {
    try { localStorage.setItem(CLE, JSON.stringify(panier)); } catch (e) {}
    compteur();
  }
  function ajouter(id, q) { panier[id] = Math.min(99, (Number(panier[id]) || 0) + q); sauver(); }
  function compteur() {
    const n = lignes().reduce((s, l) => s + l.q, 0);
    if ($("compteur")) $("compteur").textContent = n ? "Panier (" + n + ")" : "Panier";
  }
  const photo = (p, prefixe) => p.photo
    ? '<img src="images/' + encodeURIComponent(p.photo) + '" alt="' + esc(p.nom) + '"' + (prefixe ? "" : ' loading="lazy"') + ">"
    : "<span>Photo à venir</span>";

  const MENU = [["index.html", "Produits"], ["commander.html", "Comment commander"], ["livraison.html", "Livraison et paiement"], ["conseils.html", "Conseils"], ["contact.html", "Contact"]];
  const ici = (document.body.dataset.menu || "").replace(".html", "") || location.pathname.split("/").pop().replace(/\.html$/, "") || "index";
  const liens = MENU.map((m) => '<a href="' + page(m[0]) + '"' + (m[0].replace(".html", "") === ici ? ' aria-current="page"' : "") + ">" + m[1] + "</a>").join("");

  /* En-tête et pied de page */
  $("entete").innerHTML =
    '<div class="bandeau"><div class="large"><span>Livraison à Ouakam : <strong>' + livraison.replace("À partir", "à partir") + '</strong>. Paiement à la réception.</span>' +
    contactWa("WhatsApp : ") + "</div></div>" +
    '<div class="large barre"><a class="logo" href="' + page("index.html") + '"><img src="logo.svg" alt="Ouakam Shop, accueil" width="168" height="46"></a>' +
    '<form class="recherche" role="search" action="' + adresse("index.html") + '">' + (demo ? '<input type="hidden" name="demo" value="1">' : "") +
    '<input type="search" name="q" id="q" aria-label="Rechercher un produit" placeholder="Rechercher un produit"><button aria-label="Rechercher"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></button></form>' +
    '<a class="panier" href="' + page("panier.html") + '"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11h10.2L20 7.5H6"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="16" cy="19.5" r="1.3"/></svg><span id="compteur" aria-live="polite">Panier</span></a></div><nav class="menu large" aria-label="Menu">' + liens + "</nav>";
  $("pied").innerHTML = '<div class="large"><div><strong>Ouakam Shop</strong><br>' + esc(BOUTIQUE.adresse) + "</div>" +
    "<div><strong>Contact</strong><br>" + [contactWa("WhatsApp : "), mail, esc(BOUTIQUE.horaires)].filter(Boolean).join("<br>") + "</div>" +
    "<div><strong>Paiement à la réception</strong><br>Espèces, Wave, Orange Money</div><nav aria-label='Informations'><strong>Informations</strong><br>" + liens.replace(/<\/a>/g, "</a><br>") + "</nav></div>";
  compteur();

  document.querySelectorAll("[data-livraison]").forEach((e) => { e.textContent = livraison.replace("À partir", "à partir"); });
  if ($("contact")) {
    $("contact").innerHTML = "<h2>WhatsApp</h2>" + (numero
      ? "<p>" + esc(joli) + '</p><a class="bouton" href="' + wa("Bonjour, j'ai une question.") + '">Écrire sur WhatsApp</a>'
      : "<p>" + (contactWa("") || "Notre numéro sera affiché ici à l'ouverture de la boutique.") + "</p>") +
      (mail ? "<h2>Service client</h2><p>" + mail + "</p>" : "") +
      "<h2>Adresse</h2><p>" + esc(BOUTIQUE.adresse) + "</p>" + (BOUTIQUE.horaires ? "<h2>Horaires</h2><p>" + esc(BOUTIQUE.horaires) + "</p>" : "");
  }

  /* Bouton WhatsApp fixe (absent du panier, pour ne pas gêner la commande) */
  if (numero && !$("articles")) {
    const vu = $("fiche") && trouver(params.get("id"));
    const b = document.createElement("a");
    b.className = "wa"; b.href = wa(vu ? "Bonjour, j'ai une question sur : " + vu.nom : "Bonjour, j'ai une question.");
    b.innerHTML = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.500a8.500 8.500 0 0 0-7.300 12.800L3.500 20.500l4.300-1.100A8.500 8.500 0 1 0 12 3.500z"/><path d="M8.500 12h.01M12 12h.01M15.500 12h.01"/></svg><span>WhatsApp</span>';
    b.setAttribute("aria-label", "Écrire à Ouakam Shop sur WhatsApp");
    document.body.appendChild(b);
  }

  /* Accueil */
  if ($("grille")) {
    let q = params.get("q") || "";
    let cat = CATEGORIES.includes(params.get("cat")) ? params.get("cat") : "";
    $("q").value = q;
    if (q || cat) { // résultats de recherche : la bannière laisse la place aux produits
      $("banniere").remove(); $("rassure").remove();
      const t = document.querySelector(".titre"), n = document.createElement("h1"); n.className = "titre"; n.textContent = q ? "Résultats pour « " + q + " »" : cat; t.replaceWith(n);
    }
    const presentes = [...new Set(CATEGORIES.concat(produits.map((p) => p.categorie)))].filter(Boolean);
      const dessiner = () => {
        $("categories").innerHTML = [""].concat(presentes).map((c) => '<button type="button" data-cat="' + esc(c) + '" aria-pressed="' + (c === cat) + '">' + esc(c || "Tous les produits") + "</button>").join("");
        const liste = produits.filter((p) => (!cat || p.categorie === cat) && simple([p.nom, p.marque, p.categorie].join(" ")).includes(simple(q).trim()));
        $("grille").innerHTML = liste.map((p) => {
          const lien = esc(page("produit.html", "id=" + encodeURIComponent(p.id)));
          return '<article class="carte"><a class="photo" href="' + lien + '" tabindex="-1" aria-hidden="true">' + photo(p) + '</a><div class="infos"><a href="' + lien + '">' + esc(p.nom) + "</a><strong>" + prixTxt(p) + "</strong>" +
            (p.disponible === false ? '<span class="rupture">Rupture de stock</span>' : '<button class="bouton" type="button" data-ajout="' + esc(p.id) + '" aria-label="Ajouter au panier : ' + esc(p.nom) + '">Ajouter au panier</button>') + "</div></article>";
        }).join("") || (q
          ? '<div class="vide"><h2>Aucun produit trouvé</h2><p>Essayez un autre mot, ou écrivez-nous.</p>'
          : '<div class="vide"><h2>' + (produits.length ? "Bientôt disponible" : "Ouverture bientôt") + "</h2><p>Nous préparons " + (cat ? "le rayon " + esc(cat) : "nos premiers produits") + ". Revenez très vite.</p>") +
          (numero ? '<a class="bouton" href="' + wa("Bonjour, je cherche un produit : ") + '">Demander un produit sur WhatsApp</a>' : "") + "</div>";
      };
      $("categories").addEventListener("click", (e) => {
        const b = e.target.closest("[data-cat]"); if (!b) return;
        cat = b.dataset.cat; q = ""; $("q").value = ""; dessiner();
        document.querySelector(".titre").textContent = cat || "Nos produits";
        [...$("categories").children].find((x) => x.dataset.cat === cat).focus();
      });
      document.querySelectorAll("[data-rayon]").forEach((a) => a.addEventListener("click", (e) => {
        const b = [...$("categories").children].find((y) => y.dataset.cat === a.dataset.rayon); if (!b) return;
        e.preventDefault(); b.click(); $("produits").scrollIntoView();
      }));
      $("grille").addEventListener("click", (e) => {
        const b = e.target.closest("[data-ajout]"); if (!b) return;
        ajouter(b.dataset.ajout, 1); b.textContent = "Ajouté";
        setTimeout(() => { b.textContent = "Ajouter au panier"; }, 1500);
      });
      dessiner();
  }

  /* Fiche produit */
  if ($("fiche")) {
    const p = trouver(params.get("id"));
    if (!p) {
      $("fiche").innerHTML = '<div class="vide"><h1>Produit introuvable</h1><p>Il n\'est peut-être plus en vente.</p></div>';
    } else {
      document.title = p.nom + " | Ouakam Shop";
      let q = 1;
      const details = [["Marque", p.marque], ["État", p.etat], ["Garantie", p.garantie], ["Livraison à Ouakam", livraison], ["Paiement", "À la réception"]].filter((d) => d[1]);
      $("fiche").innerHTML = '<div class="photo grande">' + photo(p, true) + '</div><div class="texte"><h1>' + esc(p.nom) + '</h1><p class="prix">' + prixTxt(p) + "</p>" +
        (p.description ? "<p>" + esc(p.description) + "</p>" : "") +
        (p.disponible === false ? '<p class="rupture">Rupture de stock</p>' : '<div class="ligne"><span>Quantité</span><div class="quantite"><button type="button" id="moins" aria-label="Diminuer la quantité">−</button><span id="qte" aria-live="polite">1</span><button type="button" id="plus" aria-label="Augmenter la quantité">+</button></div></div><button class="bouton grand" type="button" id="acheter">Commander</button><button class="bouton grand contour" type="button" id="ajouter">Ajouter au panier</button>') +
        (numero ? '<a class="bouton grand contour" href="' + wa("Bonjour, j'ai une question sur : " + p.nom) + '">Question sur WhatsApp</a>' : "") +
        "<h2>Caractéristiques</h2><dl>" + details.map((d) => "<div><dt>" + d[0] + "</dt><dd>" + esc(d[1]) + "</dd></div>").join("") + "</dl></div>";
      if ($("acheter")) {
        $("moins").onclick = () => { q = Math.max(1, q - 1); $("qte").textContent = q; };
        $("plus").onclick = () => { q = Math.min(99, q + 1); $("qte").textContent = q; };
        $("acheter").onclick = () => { if (!panier[p.id]) ajouter(p.id, q); else { panier[p.id] = Math.max(q, panier[p.id]); sauver(); } location.href = page("panier.html"); };
        $("ajouter").onclick = () => { ajouter(p.id, q); $("ajouter").textContent = "Ajouté au panier"; setTimeout(() => { $("ajouter").textContent = "Ajouter au panier"; }, 1500); };
      }
    }
  }

  /* Panier */
  if ($("articles")) {
    const frais = BOUTIQUE.fraisLivraison;
    const connus = typeof frais === "number";
    const total = () => lignes().reduce((s, l) => s + (l.p.prix || 0) * l.q, 0) + (connus ? frais : 0);
    const sansPrix = () => lignes().some((l) => !(l.p.prix > 0));
    const totalTxt = () => sansPrix() ? "À confirmer" : fcfa(total());
    const dessiner = () => {
      const l = lignes();
      $("commande").hidden = !l.length;
      $("articles").innerHTML = l.map(({ p, q }) => '<div class="article"><div class="photo mini">' + photo(p) + '</div><div class="nom"><strong>' + esc(p.nom) + "</strong><br>" + prixTxt(p) + '<br><button type="button" class="lien" data-id="' + esc(p.id) + '" data-n="0" aria-label="Retirer : ' + esc(p.nom) + '">Retirer</button></div><div class="quantite"><button type="button" data-id="' + esc(p.id) + '" data-n="' + (q - 1) + '" aria-label="Diminuer : ' + esc(p.nom) + '">−</button><span>' + q + '</span><button type="button" data-id="' + esc(p.id) + '" data-n="' + Math.min(99, q + 1) + '" aria-label="Augmenter : ' + esc(p.nom) + '">+</button></div></div>').join("") ||
        '<div class="vide"><h2>Votre panier est vide</h2><a class="bouton" href="' + page("index.html") + '">Voir les produits</a></div>';
      $("sousTotal").textContent = sansPrix() ? "À confirmer" : fcfa(l.reduce((s, x) => s + x.p.prix * x.q, 0));
      $("frais").textContent = livraison;
      $("total").textContent = totalTxt();
      $("labelTotal").textContent = connus ? "Total" : "Total hors livraison";
    };
    $("articles").addEventListener("click", (e) => {
      const b = e.target.closest("[data-id]"); if (!b) return;
      const n = Number(b.dataset.n);
      if (n > 0) panier[b.dataset.id] = n; else delete panier[b.dataset.id];
      sauver(); dessiner();
    });
    $("commande").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData($("commande"));
      const texte = "Bonjour Ouakam Shop, je veux commander :\n" +
        lignes().map((l) => "- " + l.q + " x " + l.p.nom + " : " + (l.p.prix > 0 ? fcfa(l.p.prix * l.q) : "prix à confirmer")).join("\n") +
        "\nLivraison : " + $("frais").textContent + "\n" + $("labelTotal").textContent + " : " + totalTxt() +
        "\n\nNom : " + f.get("nom") + "\nTéléphone : " + f.get("tel") + "\nAdresse : " + f.get("lieu") + "\nPaiement : " + f.get("paiement");
      if (!numero) { $("info").textContent = "Les commandes ouvrent bientôt. Merci de revenir un peu plus tard."; return; }
      location.href = wa(texte.replace(/\u00a0/g, " "));
    });
    dessiner();
  }
})();
