// Fenêtre « Votre première consultation est offerte », ouverte après 3 secondes
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../language.jsx";
import { lockScroll } from "../scroll.js";
import { GOOGLE_RATING, GOOGLE_REVIEWS, MOBILE, POPUP_DELAY } from "../data/clinic.js";
import { Icon } from "./Icons.jsx";

export function Popup() {
  const { t } = useLanguage();
  // "hidden" : cachée · "shown" : affichée mais transparente · "visible" : apparue (animation CSS)
  const [state, setState] = useState("hidden");
  const stateRef = useRef(state);
  stateRef.current = state;

  function close() {
    if (stateRef.current === "hidden") return;
    setState("shown"); // disparition en douceur…
    lockScroll(false);
    setTimeout(() => setState("hidden"), 400); // …puis on la cache
  }

  useEffect(() => {
    const popupTime = Date.now() + POPUP_DELAY;
    let lastScrollTime = 0;
    let timer;

    function rememberScroll() {
      lastScrollTime = Date.now();
    }

    function open() {
      // On n'interrompt pas un défilement : on attend qu'il s'arrête (0,6 s au maximum)
      const isScrolling = Date.now() - lastScrollTime < 200;
      const waitedTooLong = Date.now() - popupTime >= 600;
      if (isScrolling && !waitedTooLong) {
        timer = setTimeout(open, 50);
        return;
      }
      setState("shown");
      // deux images plus tard, pour que l'apparition soit animée
      requestAnimationFrame(() => requestAnimationFrame(() => setState("visible")));
      lockScroll(true);
    }

    // La touche Échap ferme la fenêtre
    function handleKey(event) {
      if (event.key === "Escape") close();
    }

    window.addEventListener("scroll", rememberScroll, { passive: true });
    window.addEventListener("keydown", handleKey);
    timer = setTimeout(open, POPUP_DELAY);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", rememberScroll);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  let className = "popup";
  if (state !== "hidden") className += " show";
  if (state === "visible") className += " in";

  return (
    <div
      className={className}
      id="popup"
      data-lenis-prevent=""
      onClick={(event) => {
        if (event.target === event.currentTarget) close(); // clic sur le fond sombre
      }}
    >
      <div>
        <button type="button" className="popup-x" id="popupX" aria-label={t("Fermer", "إغلاق")} onClick={close}>
          <Icon name="x" />
        </button>
        <small>{t("JUD Dental Center — Salé", "JUD Dental Center — سلا")}</small>
        <h4>{t("Votre première consultation est offerte", "استشارتك الأولى مجانية")}</h4>
        <ul>
          <li>
            <Icon name="check" />
            <span>{t("Consultation gratuite", "استشارة مجانية")}</span>
          </li>
          <li>
            <Icon name="clock" />
            <span>{t("Lun – Ven 09h–19h, Sam 09h–14h", "الإثنين – الجمعة 09:00–19:00، السبت 09:00–14:00")}</span>
          </li>
          <li>
            <Icon name="check" />
            <span>
              {t(
                `${GOOGLE_RATING} sur Google · ${GOOGLE_REVIEWS} avis`,
                `${GOOGLE_RATING} على Google · ${GOOGLE_REVIEWS} تقييمًا`,
              )}
            </span>
          </li>
        </ul>
        <div className="popup-actions">
          <a href="#reservation" className="btn" id="popupBook" onClick={close}>
            <span>{t("Choisir mon créneau", "اختر موعدي")}</span>
          </a>
          <a href={MOBILE.link}>
            <Icon name="phone" />
            {MOBILE.text}
          </a>
        </div>
      </div>
    </div>
  );
}
