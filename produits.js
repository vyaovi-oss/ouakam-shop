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

];
