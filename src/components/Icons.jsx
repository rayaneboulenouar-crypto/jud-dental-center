// Icônes : dessinées une seule fois (<symbol>), puis réutilisées partout avec <Icon name="..." />

// À mettre une seule fois dans la page (voir App.jsx)
export function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="i-phone" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></symbol>
      <symbol id="i-mobile" viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="2.5" /><path d="M11 18h2" /></symbol>
      <symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></symbol>
      <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></symbol>
      <symbol id="i-tooth" viewBox="0 0 24 24"><path d="M12 5.5C10.5 4 8.8 3 7 3 4.2 3 3 5.3 3 7.8c0 2.4.9 4 1.6 5.8.7 1.9.9 4.4 1.4 6.2.3 1.1.8 1.9 1.7 1.9 1.6 0 1.7-2.6 2.1-4.4.3-1.3.9-2.1 2.2-2.1s1.9.8 2.2 2.1c.4 1.8.5 4.4 2.1 4.4.9 0 1.4-.8 1.7-1.9.5-1.8.7-4.3 1.4-6.2.7-1.8 1.6-3.4 1.6-5.8C21 5.3 19.8 3 17 3c-1.8 0-3.5 1-5 2.5z" /></symbol>
      <symbol id="i-x" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12" /></symbol>
      <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></symbol>
      <symbol id="i-out" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></symbol>
      <symbol id="i-left" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6" /></symbol>
      <symbol id="i-right" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></symbol>
      <symbol id="i-star" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.6l-6 3.3 1.3-6.7-5-4.7 6.8-.8z" /></symbol>
      <symbol id="i-google" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8z" />
        <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
        <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8z" />
        <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.8 3.6-4.9 6.7-4.9z" />
      </symbol>
      <symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5" /></symbol>
    </svg>
  );
}

// Petite icône au trait (flèche, téléphone, horloge…)
export function Icon({ name, style }) {
  return (
    <svg className="ic" style={style}>
      <use href={`#i-${name}`} />
    </svg>
  );
}

// Logo Google en couleurs
export function GoogleLogo() {
  return (
    <svg className="g-logo" aria-hidden="true">
      <use href="#i-google" />
    </svg>
  );
}

// 5 étoiles jaunes
export function Stars({ label }) {
  return (
    <span className="stars" aria-label={label}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n}>
          <use href="#i-star" />
        </svg>
      ))}
    </span>
  );
}

// Bouton noir avec une flèche
export function ArrowButton({ href, children, id, onClick }) {
  return (
    <a href={href} className="btn" id={id} onClick={onClick}>
      <span>{children}</span>
      <Icon name="arrow" />
    </a>
  );
}

// Logo WhatsApp (bouton flottant et pied de page)
export function WhatsAppLogo({ pathFill, ...svgProps }) {
  return (
    <svg viewBox="0 0 24 24" {...svgProps}>
      <path
        fill={pathFill}
        d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.2 24l6.4-1.7A11.8 11.8 0 0 0 24 12a11.7 11.7 0 0 0-3.5-8.5z"
      />
    </svg>
  );
}
