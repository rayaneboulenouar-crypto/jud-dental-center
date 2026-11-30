// Défilement de la page : défilement fluide (Lenis), blocage, et écoute du défilement.
import Lenis from "lenis";

// La personne a demandé moins d'animations dans son téléphone / ordinateur ?
export const prefersLessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Défilement fluide avec Lenis (https://lenis.dev), sauf si on préfère moins d'animations.
// anchors : les liens #section défilent en douceur, 70 px au-dessus (place de l'en-tête).
export const lenis = prefersLessMotion
  ? null
  : new Lenis({ autoRaf: true, lerp: 0.09, anchors: { offset: -70 } });

// Bloque ou débloque le défilement (menu ou popup ouvert)
export function lockScroll(locked) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  } else {
    document.documentElement.classList.toggle("menu-open", locked);
  }
}

// Appelle `callback` à chaque image pendant le défilement.
// Renvoie une fonction pour arrêter d'écouter.
export function onScrollFrame(callback) {
  if (lenis) {
    return lenis.on("scroll", callback);
  }
  // Sans Lenis : au maximum une mise à jour par image affichée
  let updateWaiting = false;
  function handleScroll() {
    if (updateWaiting) return;
    updateWaiting = true;
    requestAnimationFrame(() => {
      callback();
      updateWaiting = false;
    });
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  return () => window.removeEventListener("scroll", handleScroll);
}

// Va à une position (instantanément) en gardant Lenis à jour
export function jumpBy(pixels) {
  if (lenis) lenis.scrollTo(window.scrollY + pixels, { immediate: true, force: true });
  else window.scrollBy({ top: pixels, behavior: "instant" });
}
