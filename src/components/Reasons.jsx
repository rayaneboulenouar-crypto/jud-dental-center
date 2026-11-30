// Section 3 — « Pourquoi nous choisir » : les cartes s'empilent pendant le défilement (CSS sticky)
import { useLanguage } from "../language.jsx";
import { reasons } from "../data/reasons.jsx";
import { ArrowButton } from "./Icons.jsx";

export function Reasons() {
  const { t } = useLanguage();

  return (
    <section className="why" id="why">
      <div className="why-left">
        <span className="num">3</span>
        <h2>{t("Pourquoi nous choisir", "لماذا تختارنا")}</h2>
        <ArrowButton href="#reservation">{t("Prendre rendez-vous", "احجز موعدًا")}</ArrowButton>
      </div>

      <div className="stats">
        {reasons.map((reason) => (
          <article key={reason.tag.fr} className={reason.dark ? "stat dark" : "stat"}>
            <div className="card-top">
              <span className="tag">{t(reason.tag)}</span>
              <span className="dot"></span>
            </div>
            <h3>{t(reason.title)}</h3>
            <p>{t(reason.text)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
