// Section 6 — « Conseils du dentiste » : liens vers les articles du blog
import { useLanguage } from "../language.jsx";
import { posts } from "../data/posts.jsx";
import { ArrowButton, Icon } from "./Icons.jsx";

export function Blog() {
  const { t } = useLanguage();

  return (
    <section className="blog" id="blog">
      <div className="blog-head">
        <div>
          <span className="num">6</span>
          <h2>{t("Conseils du dentiste", "نصائح طبيب الأسنان")}</h2>
        </div>
        <p>
          {t(
            "Des réponses claires aux questions que les patients nous posent chaque semaine.",
            "إجابات واضحة عن الأسئلة التي يطرحها المرضى كل أسبوع.",
          )}
        </p>
      </div>

      <div className="blog-grid">
        {posts.map((post) => (
          <a key={post.link} className="post" href={post.link}>
            <div className="post-img">
              <img src={post.image} alt={post.alt} width="800" height="520" loading="lazy" decoding="async" />
            </div>
            <div className="card-top">
              <span className="tag">{t(post.tag)}</span>
              <span className="tag">{t(post.readingTime)}</span>
            </div>
            <h3>{t(post.title)}</h3>
            <p>{t(post.text)}</p>
            <span className="post-more">
              <span>{t("Lire l'article", "اقرأ المقال")}</span>
              <Icon name="arrow" />
            </span>
          </a>
        ))}
      </div>

      <div className="blog-all">
        <ArrowButton href="blog/index.html">{t("Voir tous les articles", "شاهد كل المقالات")}</ArrowButton>
      </div>
    </section>
  );
}
