// La page complète, section par section (dans l'ordre de l'écran)
import { useEffect, useState } from "react";
import { LanguageProvider, useLanguage } from "./language.jsx";
import { lockScroll } from "./scroll.js";
import { useFadeIn, useScrollEffects } from "./effects.js";
import { IconSprite } from "./components/Icons.jsx";
import { Header, MobileMenu } from "./components/Header.jsx";
import { Hero } from "./components/Hero.jsx";
import { RevealSentence } from "./components/RevealSentence.jsx";
import { Cabinet } from "./components/Cabinet.jsx";
import { Services } from "./components/Services.jsx";
import { BeforeAfter } from "./components/BeforeAfter.jsx";
import { Reasons } from "./components/Reasons.jsx";
import { Reviews } from "./components/Reviews.jsx";
import { Booking } from "./components/Booking.jsx";
import { Blog } from "./components/Blog.jsx";
import { Faq } from "./components/Faq.jsx";
import { Popup } from "./components/Popup.jsx";
import { Footer, WhatsAppButton } from "./components/Footer.jsx";

function Page() {
  const { lang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useScrollEffects(lang);
  useFadeIn();

  // Menu du téléphone ouvert : on bloque le défilement de la page
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menuOpen);
    lockScroll(menuOpen);
  }, [menuOpen]);

  // La touche Échap ferme le menu
  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <IconSprite />
      <Header menuOpen={menuOpen} onToggleMenu={() => setMenuOpen(!menuOpen)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main>
        <Hero />
        <RevealSentence />
        <Cabinet />
        <Services />
        <BeforeAfter />
        <Reasons />
        <Reviews />
        <Booking />
        <Blog />
        <Faq />
      </main>

      <Popup />
      <WhatsAppButton />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  );
}
