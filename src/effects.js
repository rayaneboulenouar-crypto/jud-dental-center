// Animations liées au défilement de la page.
//
// Elles modifient directement le style des éléments (sans passer par React) :
// c'est plus rapide, car elles tournent à chaque image pendant le défilement.
import { useEffect, useLayoutEffect } from "react";
import { onScrollFrame } from "./scroll.js";

function limit(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value)); // garde le nombre entre min et max
}

// Relancé à chaque changement de langue (les mots des phrases changent)
export function useScrollEffects(lang) {
  useLayoutEffect(() => {
    const header = document.getElementById("header");
    const heroImg = document.getElementById("heroImg");
    const splitImg = document.getElementById("splitImg");
    const story = document.getElementById("story");
    const word1 = document.getElementById("word1");
    const word2 = document.getElementById("word2");

    // Phrases dont les mots passent du gris au noir (voir RevealSentence.jsx)
    const sentences = Array.from(document.querySelectorAll(".reveal")).map((paragraph) => ({
      section: paragraph.closest(".reveal-sec"),
      words: Array.from(paragraph.children),
      coloredCount: -1, // combien de mots sont déjà en noir
    }));

    function update() {
      const scrolled = window.scrollY;
      const screenHeight = window.innerHeight;

      // On lit d'abord toutes les positions, puis on modifie la page :
      // le navigateur calcule la mise en page une seule fois.
      const sentenceBoxes = sentences.map((s) => s.section.getBoundingClientRect());
      const photoTop = splitImg.parentElement.getBoundingClientRect().top;
      const storyBox = story.getBoundingClientRect();

      // 1. L'en-tête prend un fond dès qu'on commence à descendre
      header.classList.toggle("scrolled", scrolled > 40);

      // 2. Photo du haut : elle dézoome doucement
      if (scrolled < screenHeight * 1.2) {
        const zoom = 1.08 - limit(scrolled / screenHeight) * 0.08;
        heroImg.style.transform = `scale(${zoom}) translateY(${scrolled * 0.08}px)`;
      }

      // 3. Phrases : les mots passent du gris au noir
      sentences.forEach((sentence, i) => {
        const box = sentenceBoxes[i];
        const progress = limit((screenHeight * 0.6 - box.top) / (box.height - screenHeight * 0.4));
        const count = Math.floor(progress * sentence.words.length * 1.05);
        if (count === sentence.coloredCount) return; // rien n'a changé
        sentence.coloredCount = count;
        sentence.words.forEach((word, index) => word.classList.toggle("on", index < count));
      });

      // 4. Photo du cabinet : léger effet de profondeur
      if (photoTop < screenHeight && photoTop > -screenHeight) {
        splitImg.style.transform = `scale(1.15) translateY(${photoTop * -0.12}px)`;
      }

      // 5. « Nos soins » : les deux mots s'écartent (dans l'autre sens en arabe)
      if (storyBox.top < screenHeight && storyBox.bottom > 0) {
        const direction = lang === "ar" ? -1 : 1;
        const shift = limit(-storyBox.top / (storyBox.height - screenHeight)) * 6 * direction;
        word1.style.transform = `translateX(${shift}vw)`;
        word2.style.transform = `translateX(${-shift}vw)`;
      }
    }

    update();
    return onScrollFrame(update); // arrête d'écouter quand la langue change
  }, [lang]);
}

// Apparition douce des éléments .fade quand ils arrivent à l'écran (une seule fois)
export function useFadeIn() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2 },
    );
    document.querySelectorAll(".fade").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}
