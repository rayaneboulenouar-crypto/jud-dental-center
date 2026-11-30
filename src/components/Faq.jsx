// Section 7 — Questions fréquentes (chaque question s'ouvre au clic)
import { useLanguage } from "../language.jsx";
import { faq } from "../data/faq.jsx";

export function Faq() {
  const { t } = useLanguage();

  return (
    <section className="faq" id="faq">
      <div className="faq-head">
        <div>
          <span className="num">7</span>
          <h2>{t("Questions fréquentes", "أسئلة شائعة")}</h2>
        </div>
        <p>
          {t(
            "Tout ce qu'il faut savoir avant votre visite chez le dentiste à Salé.",
            "كل ما تحتاج معرفته قبل زيارة طبيب الأسنان في سلا.",
          )}
        </p>
      </div>

      <div className="faq-list">
        {faq.map((item) => (
          <details key={item.question.fr}>
            <summary>
              <span>{t(item.question)}</span>
              <i></i>
            </summary>
            <p>{t(item.answer)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
