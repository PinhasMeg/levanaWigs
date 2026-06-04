"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "levana-cookies-consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      setVisible(true);
    }
  }, []);

  const saveChoice = (value) => {
    window.localStorage.setItem(STORAGE_KEY, value);
    setVisible(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <div className="cookie-banner" role="dialog" aria-labelledby="cookie-banner-title" aria-live="polite">
      <div className="cookie-banner-inner">
        <p id="cookie-banner-title" className="cookie-banner-title">
          Cookies
        </p>
        <p className="cookie-banner-text">
          Nous utilisons des cookies necessaires et, avec votre accord, des cookies de mesure.{" "}
          <Link href="/politique-cookies">En savoir plus</Link>
        </p>
        <div className="cookie-banner-actions">
          <button className="cookie-btn cookie-btn--ghost" type="button" onClick={() => saveChoice("rejected")}>
            Refuser
          </button>
          <button className="cookie-btn cookie-btn--accept" type="button" onClick={() => saveChoice("accepted")}>
            Accepter
          </button>
        </div>
        <button
          className="cookie-banner-close"
          type="button"
          aria-label="Fermer et refuser les cookies"
          onClick={() => saveChoice("rejected")}
        >
          &times;
        </button>
      </div>
    </div>
  );
}
