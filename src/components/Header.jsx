// En-tête (logo, liens, langue, téléphone, rendez-vous) et menu plein écran du téléphone
import { useLanguage, loadArabicFont } from "../language.jsx";
import { PHONE, MOBILE } from "../data/clinic.js";
import { ArrowButton, Icon } from "./Icons.jsx";

// Liens vers les sections de la page
const LINKS = [
  { href: "#cabinet", fr: "Le cabinet", ar: "العيادة" },
  { href: "#story", fr: "Nos soins", ar: "علاجاتنا" },
  { href: "#avis", fr: "Avis patients", ar: "آراء المرضى" },
  { href: "#reservation", fr: "Réservation", ar: "الحجز" },
];

export function Header({ menuOpen, onToggleMenu }) {
  const { t, lang, switchLanguage } = useLanguage();

  return (
    // la classe « scrolled » est ajoutée pendant le défilement (voir effects.js)
    <header id="header">
      <a href="./" className="logo">
        <img src="images/logo.png" alt="Logo JUD Dental Center" width="260" height="301" />
        <span>Jud Dental Center</span>
      </a>

      <nav>
        {LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {t(link)}
          </a>
        ))}
      </nav>

      <div className="head-right">
        <div className="lang">
          <button
            type="button"
            data-lang="fr"
            className={lang === "fr" ? "on" : undefined}
            onClick={() => switchLanguage("fr")}
          >
            FR
          </button>
          <button
            type="button"
            data-lang="ar"
            lang="ar"
            className={lang === "ar" ? "on" : undefined}
            onClick={() => switchLanguage("ar")}
            // la police arabe commence à charger dès que la souris (ou le doigt) approche
            onPointerEnter={loadArabicFont}
            onFocus={loadArabicFont}
          >
            ع
          </button>
        </div>
        <a href={PHONE.link} className="hide-tab">
          {PHONE.text}
        </a>
        <ArrowButton href="#reservation">{t("Prendre rendez-vous", "احجز موعدًا")}</ArrowButton>
        <button
          type="button"
          className="burger"
          id="burger"
          aria-label={t("Menu", "القائمة")}
          aria-expanded={menuOpen}
          onClick={onToggleMenu}
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export function MobileMenu({ open, onClose }) {
  const { t } = useLanguage();

  return (
    <div className={open ? "m-menu open" : "m-menu"} id="mMenu" data-lenis-prevent="">
      <nav>
        {LINKS.map((link, index) => (
          <a key={link.href} href={link.href} onClick={onClose}>
            <small>{`0${index + 1}`}</small>
            <span>{t(link)}</span>
          </a>
        ))}
      </nav>
      <div className="m-foot">
        <ArrowButton href="#reservation" onClick={onClose}>
          {t("Prendre rendez-vous", "احجز موعدًا")}
        </ArrowButton>
        <a href={PHONE.link} onClick={onClose}>
          <Icon name="phone" />
          {PHONE.text}
        </a>
        <a href={MOBILE.link} onClick={onClose}>
          <Icon name="mobile" />
          {MOBILE.text}
        </a>
        <p>{t("Lun – Ven 09h–19h, Sam 09h–14h", "الإثنين – الجمعة 09:00–19:00، السبت 09:00–14:00")}</p>
      </div>
    </div>
  );
}
