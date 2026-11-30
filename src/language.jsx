// Langue du site (français / arabe) et animation de changement de langue.
//
// Dans un composant :
//   const { t, lang } = useLanguage();
//   t("Bonjour", "مرحبا")          → le texte dans la langue affichée
//   t({ fr: "Bonjour", ar: "مرحبا" }) → pareil, avec un objet (fichiers de src/data)
import { createContext, useContext, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { jumpBy, prefersLessMotion } from "./scroll.js";

const LanguageContext = createContext(null);

export function useLanguage() {
  return useContext(LanguageContext);
}

// Format des dates du calendrier dans chaque langue (chiffres latins en arabe)
const LOCALES = { fr: "fr-FR", ar: "ar-MA-u-nu-latn" };

// La police arabe n'est chargée que si on en a besoin (page plus légère au départ)
let arabicFontLoading = null;
export function loadArabicFont() {
  if (arabicFontLoading === null) {
    arabicFontLoading = new Promise((resolve) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Firjar:wght@300..700&display=swap";
      link.onload = () => document.fonts.load("400 16px Firjar", "عربي").then(resolve, resolve);
      link.onerror = resolve;
      document.head.append(link);
    });
  }
  // on n'attend jamais plus de 1,5 seconde
  const timeout = new Promise((resolve) => setTimeout(resolve, 1500));
  return Promise.race([arabicFontLoading, timeout]);
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Bandes noires qui couvrent puis découvrent l'écran
function sweepBars(bars, from, to, origin) {
  const animations = bars.map((bar, index) => {
    bar.style.transformOrigin = origin;
    return bar.animate([{ transform: `scaleX(${from})` }, { transform: `scaleX(${to})` }], {
      duration: 750,
      delay: index * 70,
      easing: "cubic-bezier(.65,0,.35,1)",
      fill: "forwards",
    }).finished;
  });
  return Promise.all(animations);
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("fr");
  const curtainRef = useRef(null);
  const isSwitching = useRef(false);

  function t(fr, ar) {
    if (ar === undefined) return fr[lang]; // t({ fr, ar })
    return lang === "ar" ? ar : fr; // t(fr, ar)
  }

  // Change la langue tout de suite (la page est mise à jour avant la ligne suivante)
  function applyLanguage(newLang) {
    flushSync(() => setLang(newLang));
    document.documentElement.lang = newLang;
    // le contenu s'écrit de droite à gauche en arabe (html et body restent LTR : la barre de défilement reste à droite)
    document.getElementById("root").dir = newLang === "ar" ? "rtl" : "ltr";
  }

  async function switchLanguage(newLang) {
    if (newLang === lang || isSwitching.current) return;
    isSwitching.current = true;

    // Sans animation
    if (prefersLessMotion) {
      await loadArabicFont();
      applyLanguage(newLang);
      isSwitching.current = false;
      return;
    }

    // Avec animation : les bandes couvrent l'écran, la langue change derrière
    const curtain = curtainRef.current;
    const bars = Array.from(curtain.children);
    const toFrench = newLang === "fr";

    curtain.classList.add("on");
    await sweepBars(bars, 0, 1, toFrench ? "right" : "left");

    // On reste sur la même partie de la page, même si la longueur des textes change
    const sections = Array.from(document.querySelectorAll("section, footer"));
    const anchor = sections.find((el) => el.getBoundingClientRect().bottom > 80);
    const topBefore = anchor.getBoundingClientRect().top;
    if (!toFrench) await loadArabicFont();
    applyLanguage(newLang);
    jumpBy(anchor.getBoundingClientRect().top - topBefore);

    await wait(120);
    await sweepBars(bars, 1, 0, toFrench ? "left" : "right");
    bars.forEach((bar) => bar.getAnimations().forEach((animation) => animation.cancel()));
    curtain.classList.remove("on");
    isSwitching.current = false;
  }

  const value = { lang, locale: LOCALES[lang], t, switchLanguage };

  return (
    <LanguageContext.Provider value={value}>
      {children}
      <div className="curtain" id="curtain" ref={curtainRef} aria-hidden="true">
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
      </div>
    </LanguageContext.Provider>
  );
}
