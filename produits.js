/* =====================================================
   OUAKAM.SHOP : LE SEUL FICHIER À MODIFIER
   ===================================================== */

/* 1. VOTRE BOUTIQUE */
const BOUTIQUE = {
  whatsapp: "221770000000",   // avec 221, sans + ni espace
  whatsappProvisoire: true,   // mettez false quand le vrai numéro est prêt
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
    categorie: "Électroménager",          // Électronique, Électroménager ou Maison et sanitaire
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
    id: "airpods-4",
    nom: "Apple AirPods 4",
    marque: "Apple",
    categorie: "Électronique",
    prix: null,                     // À COMPLÉTER : null = "Prix bientôt", non commandable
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
  }
];
