// Section 1 — « Nos soins » : le titre reste fixe, les cartes défilent par-dessus
import { useLanguage } from "../language.jsx";
import { services } from "../data/services.jsx";
import { ArrowButton } from "./Icons.jsx";

export function Services() {
  const { t } = useLanguage();

  return (
    <section className="story" id="story">
      <div className="story-sticky">
        <span className="num">1</span>
        {/* les deux mots s'écartent pendant le défilement (voir effects.js) */}
        <h2 className="story-title">
          <span id="word1">{t("Nos", "علاجات")}</span> <span id="word2">{t("Soins", "العيادة")}</span>
        </h2>
      </div>

      <div className="story-cards">
        {services.map((service) => (
          <article key={service.image} className={`s-card ${service.position}`}>
            <div className="card-top">
              <span className="tag">{t(service.tag)}</span>
              <span className="dot"></span>
            </div>
            <h3>{t(service.title)}</h3>
            <p>{t(service.text)}</p>
            <img
              src={service.image}
              width={service.width}
              height={service.height}
              alt={t(service.alt)}
              loading="lazy"
              decoding="async"
            />
          </article>
        ))}
        <div className="story-cta">
          <ArrowButton href="#avis">{t("Lire les avis des patients", "اقرأ آراء المرضى")}</ArrowButton>
        </div>
      </div>
    </section>
  );
}
