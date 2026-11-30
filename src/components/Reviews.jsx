// Section 4 — Avis Google : note, boutons, et bande d'avis qui défile en boucle
import { useLanguage } from "../language.jsx";
import { reviews } from "../data/reviews.jsx";
import { GOOGLE_RATING, GOOGLE_REVIEWS, MAPS_LINK, WRITE_REVIEW_LINK } from "../data/clinic.js";
import { ArrowButton, GoogleLogo, Icon, Stars } from "./Icons.jsx";

function ReviewCard({ review, hidden }) {
  const { t } = useLanguage();
  return (
    <article className="review" aria-hidden={hidden || undefined}>
      <Stars label="5 étoiles" />
      <p>{t(review.text)}</p>
      <div className="rv-foot">
        <GoogleLogo />
        <span>
          <strong>{review.name}</strong> · <span>{t("avis Google", "تقييم على Google")}</span>
        </span>
      </div>
    </article>
  );
}

export function Reviews() {
  const { t } = useLanguage();

  return (
    <section className="vtest" id="avis">
      <div className="vtest-head">
        <div>
          <span className="num">4</span>
          <h2>{t("Ils en parlent mieux que nous", "مرضانا يتحدثون عنا أفضل منا")}</h2>
        </div>
        <div className="g-score">
          <strong>
            {GOOGLE_RATING} <Stars label="5 étoiles" />
          </strong>
          <small>{t(`${GOOGLE_REVIEWS} avis sur Google Maps`, `${GOOGLE_REVIEWS} تقييمًا على Google Maps`)}</small>
          <div className="g-actions">
            <ArrowButton href="#reservation">
              {t("Réserver ma consultation gratuite", "احجز استشارتك المجانية")}
            </ArrowButton>
            <a href={MAPS_LINK} className="btn-line" target="_blank" rel="noopener">
              <span>{t("Lire tous les avis sur Google", "اقرأ كل التقييمات على Google")}</span>
              <Icon name="out" />
            </a>
          </div>
        </div>
      </div>

      {/* les avis sont affichés deux fois pour que la boucle soit continue (la copie est cachée aux lecteurs d'écran) */}
      <div className="marquee">
        <div className="marquee-track">
          {reviews.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
          {reviews.map((review) => (
            <ReviewCard key={review.name + "-copie"} review={review} hidden />
          ))}
        </div>
      </div>

      <p className="vtest-note">
        <span>
          {t("Avis réels publiés sur Google Maps.", "تقييمات حقيقية منشورة على Google Maps (مترجمة إلى العربية).")}
        </span>{" "}
        <a href={WRITE_REVIEW_LINK} target="_blank" rel="noopener">
          {t("Vous êtes déjà patient ? Laissez votre avis", "أنت من مرضانا؟ اترك تقييمك")}
        </a>
      </p>
    </section>
  );
}
