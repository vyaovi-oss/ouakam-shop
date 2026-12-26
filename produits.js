/* =====================================================
   OUAKAM.SHOP : LE SEUL FICHIER À MODIFIER
   ===================================================== */

/* 1. VOTRE BOUTIQUE */
const BOUTIQUE = {
  whatsapp: "221772063600",   // avec 221, sans + ni espace
  whatsappProvisoire: false,  // true = numéro affiché mais commandes bloquées
  email: "serviceclient@ouakam.shop",
  adresse: "Ouakam, Dakar",
  horaires: "",          // Exemple : "Lundi au samedi, 9h à 20h"
  livraisonAPartirDe: 650, // prix minimum de la livraison, en FCFA
  fraisLivraison: null     // laissez null : le prix exact est confirmé sur WhatsApp
                           // (mettez un nombre si la livraison a un prix fixe)
};

/* 2. VOS PRODUITS
   Copiez le modèle ci-dessous entre [ et ] pour chaque produit.
   N'oubliez pas la virgule après chaque }

  {
    id: "ventilateur-1",            // unique, sans espace ni accent
    nom: "Ventilateur sur pied",
    marque: "Marque",
    categorie: "Électroménager",          // Électronique, Électroménager, Maison ou Sanitaire
    prix: 25000,                    // sans espace ni FCFA
    photo: "ventilateur-1.jpg",     // la photo va dans le dossier images
    description: "Une ou deux phrases simples.",
    etat: "Neuf",
    garantie: "",                   // laissez vide si pas de garantie
    disponible: true                // false = affiche "Rupture de stock"
  },

   NE METTEZ JAMAIS le nom du fournisseur ni le prix d'achat ici :
   tout le monde peut lire ce fichier.
*/
const PRODUITS = [
  {
    id: "samsung-galaxy-s26-ultra",
    nom: "Samsung Galaxy S26 Ultra, violet",
    marque: "Samsung",
    categorie: "Électronique",
    prix: null,                     // À COMPLÉTER
    photo: "samsung-galaxy-s26-ultra.jpg",
    description: "Smartphone avec stylet. Capacité de stockage et contenu de la boîte à confirmer sur WhatsApp.",
    etat: "",                       // À COMPLÉTER : "Neuf" ou "Occasion"
    garantie: "",
    disponible: true
  },
  {
    id: "iphone-15-pro",
    nom: "Apple iPhone 15 Pro, titane naturel",
    marque: "Apple",
    categorie: "Électronique",
    prix: null,                     // À COMPLÉTER
    photo: "iphone-15-pro.jpg",
    description: "Smartphone à triple appareil photo. Modèle exact et capacité de stockage à confirmer sur WhatsApp.",
    etat: "",                       // À COMPLÉTER : "Neuf" ou "Occasion"
    garantie: "",
    disponible: true
  },
  {
    id: "airpods-4",
    nom: "Apple AirPods 4",
    marque: "Apple",
    categorie: "Électronique",
    prix: null,                     // À COMPLÉTER : null = "Prix à confirmer"
    photo: "airpods-4.jpg",
    description: "Écouteurs sans fil Bluetooth, blancs.",
    etat: "",                       // À COMPLÉTER : "Neuf" ou "Occasion"
    garantie: "",
    disponible: true
  },
  {
    id: "airpods-max-noir",
    nom: "Apple AirPods Max, noir",
    marque: "Apple",
    categorie: "Électronique",
    prix: null,                     // À COMPLÉTER
    photo: "airpods-max-noir.jpg",
    description: "Casque sans fil Bluetooth avec coussinets en tissu.",
    etat: "",                       // À COMPLÉTER
    garantie: "",
    disponible: true
  },
  {
    id: "lave-linge-siemens-iq300",
    nom: "Lave-linge Siemens iQ300",
    marque: "Siemens",
    categorie: "Électroménager",
    prix: null,                     // À COMPLÉTER
    photo: "lave-linge-siemens-iq300.jpg",
    description: "Machine à laver à chargement frontal, blanche. Essorage jusqu'à 1400 tours par minute.",
    etat: "",                       // À COMPLÉTER
    garantie: "",
    disponible: true
  },
  {
    id: "ecouteurs-sport-crochets",
    nom: "Écouteurs sans fil sport avec crochets",
    marque: "",
    categorie: "Électronique",
    prix: null,                     // À COMPLÉTER
    photo: "ecouteurs-sport-crochets.jpg",
    description: "Écouteurs sans fil noirs avec crochets d'oreille, pour le sport. Boîtier de charge avec affichage de la batterie.",
    etat: "",                       // À COMPLÉTER : "Neuf" ou "Occasion"
    garantie: "",
    disponible: true
  },
  {
    id: "ecouteurs-sans-fil-noirs",
    nom: "Écouteurs sans fil noirs avec boîtier",
    marque: "",
    categorie: "Électronique",
    prix: null,                     // À COMPLÉTER
    photo: "ecouteurs-sans-fil-noirs.jpg",
    description: "Écouteurs sans fil compacts. Boîtier de charge avec affichage de la batterie.",
    etat: "",                       // À COMPLÉTER : "Neuf" ou "Occasion"
    garantie: "",
    disponible: true
  },
  {
    id: "ecouteurs-bluetooth-sport-rouge",
    nom: "Écouteurs Bluetooth sport, noir et rouge",
    marque: "",
    categorie: "Électronique",
    prix: null,                     // À COMPLÉTER
    photo: "ecouteurs-bluetooth-sport-rouge.jpg",
    description: "Écouteurs reliés par un cordon, avec crochets d'oreille. Étui de rangement et embouts de rechange visibles sur la photo.",
    etat: "",                       // À COMPLÉTER : "Neuf" ou "Occasion"
    garantie: "",
    disponible: true
  },
  {
    id: "mini-refrigerateur-enventor",
    nom: "Mini réfrigérateur Enventor, noir",
    marque: "Enventor",
    categorie: "Électroménager",
    prix: null,                     // À COMPLÉTER
    photo: "mini-refrigerateur-enventor.jpg",
    description: "Petit réfrigérateur compact pour une chambre ou un bureau. Capacité à confirmer sur WhatsApp.",
    etat: "",                       // À COMPLÉTER : "Neuf" ou "Occasion"
    garantie: "",
    disponible: true
  },
  {
    id: "evier-cuisine-multifonction",
    nom: "Évier de cuisine multifonction noir",
    marque: "",
    categorie: "Sanitaire",
    prix: null,                     // À COMPLÉTER
    photo: "evier-cuisine-multifonction.jpg",
    description: "Évier à encastrer avec robinet à douchette, planche à découper, bac égouttoir et distributeur de savon. Dimensions à confirmer sur WhatsApp.",
    etat: "",                       // À COMPLÉTER : "Neuf" ou "Occasion"
    garantie: "",
    disponible: true
  },
  {
    id: "support-lave-linge-refrigerateur",
    nom: "Support réglable pour lave-linge ou réfrigérateur",
    marque: "",
    categorie: "Maison",
    prix: null,                     // À COMPLÉTER
    photo: "support-lave-linge-refrigerateur.jpg",
    description: "Socle réglable à quatre pieds pour surélever et stabiliser un gros appareil. Poids supporté et dimensions à confirmer sur WhatsApp.",
    etat: "",                       // À COMPLÉTER : "Neuf" ou "Occasion"
    garantie: "",
    disponible: true
  }
];
