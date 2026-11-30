// Informations du cabinet utilisées dans plusieurs sections.
// ⚠ Si elles changent, les modifier aussi dans index.html (fiche Google) et public/llms.txt.

export const PHONE = { text: "05 30 46 09 59", link: "tel:+212530460959" }; // fixe
export const MOBILE = { text: "06 60 65 89 92", link: "tel:+212660658992" }; // mobile / WhatsApp

export const WHATSAPP_NUMBER = "212660658992"; // reçoit les réservations (sans +)
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export const MAPS_LINK = "https://www.google.com/maps/place/?q=place_id:ChIJG-kPHwBrpw0RxOF3XNisju4";
export const MAPS_EMBED =
  "https://maps.google.com/maps?q=Jud%20Dental%20Center%20Dr.%20Houssam%20El%20Housni%2C%20Sal%C3%A9&z=16&output=embed";
export const WRITE_REVIEW_LINK = "https://search.google.com/local/writereview?placeid=ChIJG-kPHwBrpw0RxOF3XNisju4";

// Note Google (à mettre à jour de temps en temps)
export const GOOGLE_RATING = "5,0";
export const GOOGLE_REVIEWS = 60;

// Réservation
export const POPUP_DELAY = 3000; // la fenêtre de réservation s'ouvre après 3 secondes
export const DAYS_AHEAD = 60; // on peut réserver jusqu'à 60 jours à l'avance
export const TAKEN_SLOTS = []; // heures déjà prises, ex. ["10:00", "15:30"]
