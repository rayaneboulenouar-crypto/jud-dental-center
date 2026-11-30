// « Le cabinet » : photo du fauteuil + présentation du cabinet
import { useLanguage } from "../language.jsx";
import { ArrowButton } from "./Icons.jsx";

export function Cabinet() {
  const { t } = useLanguage();

  return (
    <section className="split" id="cabinet">
      {/* la photo bouge légèrement pendant le défilement (voir effects.js) */}
      <div className="split-img">
        <img
          id="splitImg"
          src="images/fauteuil-dentaire-cabinet-sale-2000.webp"
          srcSet="images/fauteuil-dentaire-cabinet-sale-1000.webp 1000w, images/fauteuil-dentaire-cabinet-sale-2000.webp 2000w"
          sizes="(max-width:900px) 100vw, 50vw"
          alt={t(
            "Fauteuil dentaire du cabinet JUD Dental Center à Lghrablia, Salé",
            "كرسي الأسنان في عيادة JUD Dental Center بالغربلية، سلا",
          )}
          width="2000"
          height="1333"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="split-txt">
        <span className="dot"></span>
        <div>
          <h2 className="fade">
            {t(
              <>
                Un cabinet moderne,
                <br />
                au cœur de Salé
              </>,
              <>
                عيادة حديثة
                <br />
                في قلب سلا
              </>,
            )}
          </h2>
          <ArrowButton href="#reservation">
            {t("Réserver ma consultation gratuite", "احجز استشارتك المجانية")}
          </ArrowButton>
        </div>
        <p>
          {t(
            "JUD Dental Center est le cabinet du Dr Houssam El Housni, chirurgien-dentiste à Salé. Imm 6, 2ème étage, Lot El Khair, Riad Lamrini, Lghrablia. Ouvert du lundi au samedi, consultation gratuite sur rendez-vous.",
            "JUD Dental Center هي عيادة الدكتور حسام الحسني، جراح أسنان في سلا. عمارة 6، الطابق الثاني، تجزئة الخير، رياض العمريني، الغرابلية. مفتوح من الإثنين إلى السبت، والاستشارة مجانية بموعد.",
          )}
        </p>
      </div>
    </section>
  );
}
