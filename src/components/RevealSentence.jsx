// Phrase dont les mots passent du gris au noir pendant le défilement.
// Chaque mot est dans son propre <span> ; effects.js ajoute la classe « on » aux mots déjà lus.
import { Fragment } from "react";
import { useLanguage } from "../language.jsx";

export function RevealSentence() {
  const { t } = useLanguage();
  const sentence = t(
    "Un examen complet, un diagnostic clair et un prix connu avant de commencer. Puis un travail précis, pour un sourire qui dure.",
    "فحص شامل، تشخيص واضح، وثمن تعرفه قبل البدء. ثم عمل دقيق، من أجل ابتسامة تدوم.",
  );
  const words = sentence.split(" ");

  return (
    <section className="reveal-sec">
      <div>
        <p className="reveal">
          {words.map((word, index) => (
            <Fragment key={index}>
              {index > 0 && " "}
              <span>{word}</span>
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}
