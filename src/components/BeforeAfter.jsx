// Section 2 — « Avant / après » : on glisse sur la photo pour comparer
import { useRef, useState } from "react";
import { useLanguage } from "../language.jsx";
import { beforeAfter } from "../data/beforeAfter.jsx";

// Une photo avant / après avec son curseur
function CompareCard({ item }) {
  const { t } = useLanguage();
  const [position, setPosition] = useState(50); // en % : où se trouve la séparation

  return (
    <figure className="ba-card">
      <div className="compare" style={{ "--pos": position + "%" }}>
        <img src={item.before.src} width={item.before.width} height={item.before.height} alt={item.before.alt} loading="lazy" decoding="async" />
        <img className="after" src={item.after.src} width={item.after.width} height={item.after.height} alt={item.after.alt} loading="lazy" decoding="async" />
        <i></i>
        <b>{t("Avant", "قبل")}</b>
        <b>{t("Après", "بعد")}</b>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={t("Comparer avant et après", "قارن قبل وبعد")}
        />
      </div>
      <figcaption>
        <span>{t(item.name)}</span>
        <span>{t("Glissez pour comparer", "اسحب للمقارنة")}</span>
      </figcaption>
    </figure>
  );
}

// Flèche des boutons « précédent / suivant » (téléphone)
function Chevron() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

export function BeforeAfter() {
  const { t } = useLanguage();
  const listRef = useRef(null);
  const [visibleIndex, setVisibleIndex] = useState(0); // carte visible sur téléphone

  // La carte visible = celle qui est la plus proche du bord de départ
  // (bord gauche en français, bord droit en arabe)
  function findVisibleIndex() {
    const list = listRef.current;
    const style = getComputedStyle(list);
    const listBox = list.getBoundingClientRect();
    const isRtl = style.direction === "rtl";
    const padding = parseFloat(style.paddingInlineStart);
    const startEdge = isRtl ? listBox.right - padding : listBox.left + padding;

    let closestIndex = 0;
    let closestDistance = Infinity;
    Array.from(list.children).forEach((card, index) => {
      const cardBox = card.getBoundingClientRect();
      const distance = Math.abs((isRtl ? cardBox.right : cardBox.left) - startEdge);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });
    return closestIndex;
  }

  function goTo(step) {
    const last = beforeAfter.length - 1;
    const index = Math.min(last, Math.max(0, findVisibleIndex() + step));
    listRef.current.children[index].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  }

  return (
    <section className="ba" id="resultats">
      <div className="ba-head">
        <div>
          <span className="num">2</span>
          <h2>{t("Avant / après", "قبل / بعد")}</h2>
        </div>
        <p>
          {t(
            "Exemples de résultats selon le type de soin. Glissez sur la photo pour comparer.",
            "أمثلة على النتائج حسب نوع العلاج. اسحب على الصورة للمقارنة.",
          )}
        </p>
      </div>

      <div
        className="ba-grid"
        ref={listRef}
        onScroll={() => requestAnimationFrame(() => setVisibleIndex(findVisibleIndex()))}
      >
        {beforeAfter.map((item) => (
          <CompareCard key={item.before.src} item={item} />
        ))}
      </div>

      {/* téléphone : flèches pour passer d'un soin à l'autre sans toucher au curseur */}
      <div className="ba-nav">
        <button
          type="button"
          className="ba-prev"
          aria-label={t("Soin précédent", "العلاج السابق")}
          disabled={visibleIndex === 0}
          onClick={() => goTo(-1)}
        >
          <Chevron />
        </button>
        <span className="ba-count">
          <b>{visibleIndex + 1}</b> / {beforeAfter.length}
        </span>
        <button
          type="button"
          className="ba-next"
          aria-label={t("Soin suivant", "العلاج التالي")}
          disabled={visibleIndex === beforeAfter.length - 1}
          onClick={() => goTo(1)}
        >
          <Chevron />
        </button>
      </div>
    </section>
  );
}
