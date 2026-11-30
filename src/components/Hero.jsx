// Haut de la page : grand titre, bouton de réservation, note Google et photo du docteur
import { useLanguage } from "../language.jsx";
import { GOOGLE_RATING, GOOGLE_REVIEWS } from "../data/clinic.js";
import { ArrowButton, GoogleLogo, Stars } from "./Icons.jsx";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="hero">
      {/* chaque ligne monte depuis le bas (animation CSS) */}
      <h1>
        <span>
          <span>{t("Votre dentiste à Salé,", "طبيب أسنانك في سلا")}</span>
        </span>
        <span>
          <span>{t("pour des soins précis et durables", "لعلاج دقيق ونتائج تدوم")}</span>
        </span>
      </h1>

      <p className="hero-free">
        <ArrowButton href="#reservation">
          {t("Réserver ma consultation gratuite", "احجز استشارتك المجانية")}
        </ArrowButton>
      </p>

      <p className="hero-proof">
        <GoogleLogo />
        <Stars />
        <span>
          {t(
            `${GOOGLE_RATING} sur Google · ${GOOGLE_REVIEWS} avis`,
            `${GOOGLE_RATING} على Google · ${GOOGLE_REVIEWS} تقييمًا`,
          )}
        </span>
      </p>

      {/* la photo dézoome pendant le défilement (voir effects.js) */}
      <div className="hero-img">
        <img
          id="heroImg"
          src="images/dentiste-sale-dr-houssam-el-housni-2000.webp"
          srcSet="images/dentiste-sale-dr-houssam-el-housni-1000.webp 1000w, images/dentiste-sale-dr-houssam-el-housni-2000.webp 2000w"
          sizes="100vw"
          width="2000"
          height="1333"
          alt={t(
            "Dr Houssam El Housni, dentiste à Salé, à l'accueil du JUD Dental Center",
            "الدكتور حسام الحسني، طبيب أسنان في سلا، في استقبال عيادة JUD Dental Center",
          )}
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
