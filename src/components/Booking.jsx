// Section 5 — Réservation : infos du cabinet, carte, et formulaire envoyé sur WhatsApp
import { useRef, useState } from "react";
import { useLanguage } from "../language.jsx";
import { careTypes } from "../data/careTypes.jsx";
import { DAYS_AHEAD, MAPS_EMBED, MAPS_LINK, MOBILE, PHONE, TAKEN_SLOTS, WHATSAPP_LINK } from "../data/clinic.js";
import { Icon } from "./Icons.jsx";

// ---------- Dates ----------

const today = new Date();
today.setHours(0, 0, 0, 0);
const lastBookableDay = new Date(today);
lastBookableDay.setDate(lastBookableDay.getDate() + DAYS_AHEAD);
const firstMonth = new Date(today.getFullYear(), today.getMonth(), 1);

function isSameDay(a, b) {
  return a !== null && b !== null && a.getTime() === b.getTime();
}

// Exemple : « lundi 3 décembre »
function formatDate(date, locale) {
  return date.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" });
}

// Toutes les demi-heures d'une journée : 09:00, 09:30, … (samedi jusqu'à 14h, sinon 19h)
function slotsOfDay(date) {
  const closingHour = date.getDay() === 6 ? 14 : 19;
  const now = new Date();
  const slots = [];
  for (let hour = 9; hour < closingHour; hour++) {
    for (const minutes of ["00", "30"]) {
      const slot = `${String(hour).padStart(2, "0")}:${minutes}`;
      const slotTime = new Date(date);
      slotTime.setHours(hour, Number(minutes));
      slots.push({ slot, unavailable: TAKEN_SLOTS.includes(slot) || slotTime < now });
    }
  }
  return slots;
}

// ---------- Calendrier ----------

function Calendar({ shownMonth, setShownMonth, chosenDate, onChooseDay }) {
  const { t, locale } = useLanguage();
  const year = shownMonth.getFullYear();
  const month = shownMonth.getMonth();
  const emptyCells = (shownMonth.getDay() + 6) % 7; // la semaine commence le lundi
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = [];
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const isClosed = date < today || date > lastBookableDay || date.getDay() === 0; // passé, trop loin ou dimanche
    let classes = "";
    if (isSameDay(date, today)) classes += "today ";
    if (isSameDay(date, chosenDate)) classes += "sel";
    days.push(
      <button key={day} type="button" className={classes} disabled={isClosed} onClick={() => onChooseDay(date)}>
        {day}
      </button>,
    );
  }

  return (
    <div>
      <div className="cal-head">
        <button
          type="button"
          id="calPrev"
          aria-label={t("Mois précédent", "الشهر السابق")}
          disabled={shownMonth <= firstMonth}
          onClick={() => setShownMonth(new Date(year, month - 1, 1))}
        >
          <Icon name="left" />
        </button>
        <strong id="calTitle">{shownMonth.toLocaleDateString(locale, { month: "long", year: "numeric" })}</strong>
        <button
          type="button"
          id="calNext"
          aria-label={t("Mois suivant", "الشهر التالي")}
          disabled={new Date(year, month + 1, 1) > lastBookableDay}
          onClick={() => setShownMonth(new Date(year, month + 1, 1))}
        >
          <Icon name="right" />
        </button>
      </div>
      <div className="cal-days">
        <span>{t("Lu", "ن")}</span>
        <span>{t("Ma", "ث")}</span>
        <span>{t("Me", "ر")}</span>
        <span>{t("Je", "خ")}</span>
        <span>{t("Ve", "ج")}</span>
        <span>{t("Sa", "س")}</span>
        <span>{t("Di", "ح")}</span>
      </div>
      <div className="cal-grid" id="calGrid">
        {Array.from({ length: emptyCells }, (_, i) => (
          <span key={"vide-" + i}></span>
        ))}
        {days}
      </div>
    </div>
  );
}

// ---------- Colonne de gauche : infos du cabinet ----------

function ClinicInfos() {
  const { t } = useLanguage();
  return (
    <div className="resa-left">
      <div>
        <span className="num">5</span>
        <h2>{t("Réservez votre consultation gratuite", "احجز استشارتك المجانية")}</h2>
      </div>
      <p className="resa-intro fade">
        {t(
          "Laissez votre nom et votre téléphone, le cabinet vous rappelle pour fixer le rendez-vous. La consultation chez votre dentiste à Salé est gratuite, et aucun soin ne commence sans que vous ayez accepté le devis.",
          "اترك اسمك ورقم هاتفك، وتتصل بك العيادة لتحديد الموعد. الاستشارة عند طبيب أسنانك في سلا مجانية، ولا يبدأ أي علاج قبل أن توافق على عرض السعر.",
        )}
      </p>

      <div className="infos">
        <div className="row">
          <h5>{t("Cabinet", "العيادة")}</h5>
          <p>
            <span className="line">
              <Icon name="tooth" />
              JUD Dental Center
            </span>
          </p>
        </div>
        <div className="row">
          <h5>{t("Adresse", "العنوان")}</h5>
          <p>
            <span className="line">
              <Icon name="pin" />
              <span>{t("Imm 6, Apt 4, 2ème étage", "عمارة 6، شقة 4، الطابق الثاني")}</span>
            </span>
            <span>{t("Lot El Khair, Riad Lamrini", "تجزئة الخير، رياض العمريني")}</span>
            <br />
            <span>{t("Lghrablia, Salé", "الغرابلية، سلا")}</span>
            <br />
            <a className="maplink" href={MAPS_LINK} target="_blank" rel="noopener">
              <span>{t("Voir sur Google Maps", "عرض على خرائط Google")}</span>
              <Icon name="out" />
            </a>
          </p>
        </div>
        <div className="row">
          <h5>{t("Horaires", "أوقات العمل")}</h5>
          <p>
            <span className="line">
              <Icon name="clock" />
              <span>{t("Lundi – Vendredi : 09h – 19h", "الإثنين – الجمعة: 09:00 – 19:00")}</span>
            </span>
            <span>{t("Samedi : 09h – 14h", "السبت: 09:00 – 14:00")}</span>
            <br />
            <span>{t("Dimanche : fermé", "الأحد: مغلق")}</span>
          </p>
        </div>
        <div className="row">
          <h5>{t("Téléphone", "الهاتف")}</h5>
          <p>
            <a className="line" href={PHONE.link}>
              <Icon name="phone" />
              {PHONE.text}
            </a>
            <a className="line" href={MOBILE.link}>
              <Icon name="mobile" />
              {MOBILE.text}
            </a>
          </p>
        </div>
      </div>

      <div className="map">
        <iframe
          src={MAPS_EMBED}
          title="Plan d'accès : JUD Dental Center, Salé"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}

// ---------- Formulaire ----------

export function Booking() {
  const { t, locale } = useLanguage();
  const formRef = useRef(null);

  const [shownMonth, setShownMonth] = useState(firstMonth); // mois affiché dans le calendrier
  const [chosenDate, setChosenDate] = useState(null);
  const [chosenSlot, setChosenSlot] = useState(null);
  const [missingName, setMissingName] = useState(false);
  const [missingPhone, setMissingPhone] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [summary, setSummary] = useState(null); // résumé affiché après l'envoi

  function chooseDay(date) {
    setChosenDate(date);
    setChosenSlot(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(formRef.current);
    const name = data.get("nom").trim();
    const phone = data.get("tel").trim();
    const email = data.get("email");
    const message = data.get("msg").trim();

    // Le nom et le téléphone sont obligatoires
    const missing = [];
    if (!name) missing.push(t("votre nom", "اسمك"));
    if (!phone) missing.push(t("votre téléphone", "رقم هاتفك"));
    if (!name) setMissingName(true);
    if (!phone) setMissingPhone(true);
    if (missing.length > 0) {
      setErrorMessage(t("Merci d'indiquer : ", "المرجو إدخال: ") + missing.join(", "));
      return;
    }
    setErrorMessage("");

    // Message reçu par le cabinet sur WhatsApp (toujours en français)
    let dateLine = "• Date : à convenir avec le cabinet";
    if (chosenDate) {
      dateLine = `• Souhaité : ${formatDate(chosenDate, "fr-FR")}`;
      if (chosenSlot) dateLine += " à " + chosenSlot;
    }
    const lines = [
      "Bonjour JUD Dental Center, je souhaite réserver un rendez-vous :",
      `• ${data.get("type")}`,
      dateLine,
      `• Nom : ${data.get("nom")}`,
      `• Tél : ${data.get("tel")}`,
    ];
    if (email) lines.push(`• E-mail : ${email}`);
    if (message) lines.push(`• Message : ${message}`);
    window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");

    // Résumé affiché à la personne
    const chosenCare = careTypes.find((care) => care.value === data.get("type"));
    let text = t(chosenCare);
    if (chosenDate) {
      text += " — " + formatDate(chosenDate, locale);
      if (chosenSlot) text += ` ${t("à", "على الساعة")} ${chosenSlot}`;
    }
    setSummary(text);
  }

  // « Nouvelle réservation » : on remet tout à zéro
  function startAgain() {
    formRef.current.reset();
    setChosenDate(null);
    setChosenSlot(null);
    setSummary(null);
  }

  return (
    <section className="resa" id="reservation">
      <ClinicInfos />

      <form className="form" id="form" ref={formRef} noValidate onSubmit={handleSubmit}>
        <div className="card-top">
          <span className="tag">{t("Nouvelle réservation", "حجز جديد")}</span>
          <span className="dot"></span>
        </div>

        <fieldset>
          <legend>{t("1. Type de soin", "1. نوع العلاج")}</legend>
          <div className="chips">
            {careTypes.map((care, index) => (
              <label key={care.value}>
                <input type="radio" name="type" value={care.value} defaultChecked={index === 0} />
                <span>{t(care)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>{t("2. Vos coordonnées", "2. معلوماتك")}</legend>
          <div className="fields">
            {/* le cadre rouge (classe err) disparaît dès qu'on écrit */}
            <input
              name="nom"
              placeholder={t("Nom complet *", "الاسم الكامل *")}
              required
              className={missingName ? "err" : undefined}
              onInput={() => setMissingName(false)}
            />
            <input
              name="tel"
              type="tel"
              placeholder={t("Téléphone *", "الهاتف *")}
              required
              className={missingPhone ? "err" : undefined}
              onInput={() => setMissingPhone(false)}
            />
            <input
              name="email"
              type="email"
              placeholder={t("E-mail (facultatif)", "البريد الإلكتروني (اختياري)")}
              className="full"
            />
            {/* message libre (facultatif) : envoyé avec la demande sur WhatsApp */}
            <textarea
              name="msg"
              className="full"
              rows="4"
              maxLength="600"
              placeholder={t(
                "Votre message (facultatif) : le soin souhaité, vos questions…",
                "رسالتك (اختياري): العلاج الذي تريده، أسئلتك…",
              )}
            ></textarea>
          </div>
        </fieldset>

        <fieldset>
          <legend>
            <span>{t("3. Date souhaitée", "3. التاريخ المفضل")}</span>{" "}
            <small>
              {t("— facultatif, le cabinet peut vous proposer un créneau", "— اختياري، العيادة تقترح عليك موعدًا")}
            </small>
          </legend>
          <Calendar
            shownMonth={shownMonth}
            setShownMonth={setShownMonth}
            chosenDate={chosenDate}
            onChooseDay={chooseDay}
          />
        </fieldset>

        <fieldset>
          <legend>
            <span>{t("4. Heure souhaitée", "4. الساعة المفضلة")}</span>{" "}
            <small id="slotHint">{chosenDate ? "— " + formatDate(chosenDate, locale) : t("— facultatif", "— اختياري")}</small>
          </legend>
          <div className="slots" id="slots">
            {chosenDate &&
              slotsOfDay(chosenDate).map(({ slot, unavailable }) => (
                <button
                  key={slot}
                  type="button"
                  className={slot === chosenSlot ? "sel" : ""}
                  disabled={unavailable}
                  onClick={() => setChosenSlot(slot)}
                >
                  {slot}
                </button>
              ))}
          </div>
        </fieldset>

        <p className="form-err" id="formErr">{errorMessage}</p>
        <button type="submit" className="btn">
          <span>{t("Réserver mon rendez-vous", "احجز موعدي")}</span>
          <Icon name="arrow" />
        </button>
        <p className="form-note">
          {t(
            "Aucun paiement en ligne. Le cabinet vous rappelle pour confirmer.",
            "بدون أي أداء عبر الإنترنت. تتصل بك العيادة لتأكيد الموعد.",
          )}
        </p>

        {/* message affiché après l'envoi */}
        <div className={summary ? "done show" : "done"} id="done">
          <span className="num">
            <Icon name="check" style={{ width: 20, height: 20 }} />
          </span>
          <h3>{t("Demande envoyée", "تم إرسال الطلب")}</h3>
          <p id="doneText">
            {summary && (
              <>
                {summary}
                <br />
                {t(
                  "Votre demande a été envoyée au JUD Dental Center. Nous vous appelons pour confirmer le rendez-vous.",
                  "تم إرسال طلبك إلى JUD Dental Center. سنتصل بك لتأكيد الموعد.",
                )}
              </>
            )}
          </p>
          <button type="button" className="btn" id="again" onClick={startAgain}>
            <span>{t("Nouvelle réservation", "حجز جديد")}</span>
            <Icon name="arrow" />
          </button>
        </div>
      </form>
    </section>
  );
}
