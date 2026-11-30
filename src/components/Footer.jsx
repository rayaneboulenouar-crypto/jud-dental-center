// Bouton WhatsApp toujours visible + pied de page
import { useLanguage } from "../language.jsx";
import { MAPS_LINK, MOBILE, PHONE, WHATSAPP_LINK } from "../data/clinic.js";
import { Icon, WhatsAppLogo } from "./Icons.jsx";

// Le contact le plus rapide : toujours en bas de l'écran
export function WhatsAppButton() {
  const { t } = useLanguage();
  const message = encodeURIComponent("Bonjour JUD Dental Center, je souhaite prendre rendez-vous.");
  return (
    <a className="wa-float" href={`${WHATSAPP_LINK}?text=${message}`} target="_blank" rel="noopener" aria-label="WhatsApp">
      <WhatsAppLogo aria-hidden="true" />
      <span>{t("WhatsApp", "واتساب")}</span>
    </a>
  );
}

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer>
      <div className="f-top">
        <div className="logo">
          <img src="images/logo.png" alt="Logo JUD Dental Center" width="260" height="301" loading="lazy" />
          <small>{t("Cabinet dentaire à Salé, Maroc", "عيادة أسنان في سلا، المغرب")}</small>
        </div>

        <div>
          <h6>{t("Pages", "الصفحات")}</h6>
          <a href="#cabinet">{t("Le cabinet", "العيادة")}</a>
          <a href="#story">{t("Nos soins", "علاجاتنا")}</a>
          <a href="#avis">{t("Avis patients", "آراء المرضى")}</a>
          <a href="#reservation">{t("Réservation", "الحجز")}</a>
          <a href="#blog">{t("Conseils", "نصائح")}</a>
        </div>

        <div>
          <h6>{t("Contact", "اتصل بنا")}</h6>
          <a href={PHONE.link}>
            <Icon name="phone" />
            {PHONE.text}
          </a>
          <a href={MOBILE.link}>
            <Icon name="mobile" />
            {MOBILE.text}
          </a>
          <a href={MAPS_LINK} target="_blank" rel="noopener">
            <Icon name="pin" />
            <span>{t("Lghrablia, Salé", "الغرابلية، سلا")}</span>
          </a>
        </div>

        <div>
          <h6>{t("Horaires", "أوقات العمل")}</h6>
          <span>
            <Icon name="clock" />
            <span>{t("Lun – Ven : 09h – 19h", "الإثنين – الجمعة: 09:00 – 19:00")}</span>
          </span>
          <span>{t("Sam : 09h – 14h", "السبت: 09:00 – 14:00")}</span>
        </div>

        <div>
          <h6>{t("Légal", "قانوني")}</h6>
          <a href="confidentialite.html">{t("Confidentialité", "سياسة الخصوصية")}</a>
          <a href="confidentialite.html#cookies">{t("Cookies", "ملفات الارتباط")}</a>
        </div>

        <div className="socials">
          <a href={MAPS_LINK} aria-label="Google Maps" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </a>
          <a href={WHATSAPP_LINK} aria-label="WhatsApp" target="_blank" rel="noopener">
            <WhatsAppLogo pathFill="currentColor" />
          </a>
          <a href={PHONE.link} aria-label={t("Téléphone", "الهاتف")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
            </svg>
          </a>
        </div>
      </div>

      {/* grand nom du cabinet en gris, avec le logo */}
      <div className="f-big">
        <img src="images/logo.png" alt="" aria-hidden="true" width="260" height="301" loading="lazy" />
        <span>JUD Dental Center</span>
      </div>
      <div className="f-bottom">
        <span>© 2026 JUD Dental Center</span>
        <span>{t("Tous droits réservés", "جميع الحقوق محفوظة")}</span>
      </div>
    </footer>
  );
}
