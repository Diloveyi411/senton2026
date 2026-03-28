import React, { useState } from "react";
import { ContextVisual } from "../components/ContextVisual";

export function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="apple-home apple-inner-page">
      <section className="apple-inner-hero-section">
        <div className="container">
          <div className="apple-page-hero-card apple-page-hero-split">
            <div className="apple-page-hero-copy">
              <p className="apple-eyebrow">Kontakt</p>
              <h1>Sme v Košiciach. Voláme späť, odpisujeme rýchlo.</h1>
              <p>Telefonicky poradíme pri výbere, prijmeme objednávku a dojednáme termín doručenia alebo osobného odberu.</p>
              <div className="contact-info-list">
                <a href="tel:+421905901500" className="contact-info-item">
                  <span className="contact-icon">📞</span>
                  <div>
                    <strong>+421 905 901 500</strong>
                    <span>Hlavná linka</span>
                  </div>
                </a>
                <a href="tel:+421917354720" className="contact-info-item">
                  <span className="contact-icon">📞</span>
                  <div>
                    <strong>+421 917 354 720</strong>
                    <span>Druhá linka</span>
                  </div>
                </a>
                <a href="mailto:senton@senton.sk" className="contact-info-item">
                  <span className="contact-icon">✉️</span>
                  <div>
                    <strong>senton@senton.sk</strong>
                    <span>Email</span>
                  </div>
                </a>
                <div className="contact-info-item">
                  <span className="contact-icon">📍</span>
                  <div>
                    <strong>Kosatcová 2, 040 01 Košice</strong>
                    <span>Osobný odber</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="apple-page-hero-visual apple-page-hero-visual-light">
              <ContextVisual label="Mapa Košice" alt="Mapa Košíc" variant="stage" />
            </div>
          </div>
        </div>
      </section>

      <section className="apple-feature-grid-section">
        <div className="container apple-feature-grid">
          <article className="apple-feature-card apple-light-card">
            <div className="apple-feature-copy">
              <span className="apple-kicker">Osobný odber</span>
              <h2>Prídite si vyzdvihnúť tovar priamo na predajni.</h2>
              <p>Osobný odber je možný v Košiciach po telefonickom dohovore. Pri osobnom odbere dostanete zľavu.</p>
            </div>
            <div className="apple-insight-list">
              <div className="apple-insight-item"><strong>Adresa</strong><span>Kosatcová 2, 040 01 Košice</span></div>
              <div className="apple-insight-item"><strong>Dohovor</strong><span>zavolajte vopred na +421 905 901 500</span></div>
              <div className="apple-insight-item"><strong>Zľava</strong><span>pri osobnom odbere dostanete výhodnejšiu cenu</span></div>
            </div>
          </article>

          <article className="apple-feature-card apple-dark-card">
            <div className="apple-feature-copy">
              <span className="apple-kicker apple-kicker-light">Firemné údaje</span>
              <h2>Senton, spol. s r.o.</h2>
            </div>
            <div className="apple-insight-list apple-insight-list-dark">
              <div className="apple-insight-item"><strong>IČO</strong><span>zobrazené na faktúre</span></div>
              <div className="apple-insight-item"><strong>DIČ / IČ DPH</strong><span>zobrazené na faktúre</span></div>
              <div className="apple-insight-item"><strong>Sídlo</strong><span>Kosatcová 2, 040 01 Košice</span></div>
              <div className="apple-insight-item"><strong>Prevádzka</strong><span>Po-Pi na základe telefonickej dohody</span></div>
            </div>
          </article>
        </div>
      </section>

      <section className="apple-product-rail-section">
        <div className="container">
          <div className="solutions-form-layout">
            <div className="solutions-form-copy">
              <p className="apple-eyebrow">Napíšte nám</p>
              <h2>Máte otázku k produktu alebo objednávke?</h2>
              <p>Odpovieme do jedného pracovného dňa. Alebo zavolajte priamo.</p>
            </div>

            {sent ? (
              <div className="form-success">
                <strong>Ďakujeme za správu.</strong>
                <p>Ozveme sa vám do jedného pracovného dňa.</p>
              </div>
            ) : (
              <form className="solutions-form" onSubmit={handleSubmit}>
                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="ct-name">Meno</label>
                    <input id="ct-name" type="text" placeholder="Vaše meno" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="ct-phone">Telefón</label>
                    <input id="ct-phone" type="tel" placeholder="+421 9XX XXX XXX" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="ct-email">Email</label>
                  <input id="ct-email" type="email" placeholder="vas@email.sk" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label htmlFor="ct-message">Správa</label>
                  <textarea id="ct-message" rows={4} placeholder="Vaša otázka alebo správa..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
                </div>
                <button type="submit" className="primary-button full-width">Odoslať správu</button>
                <p className="form-note">Odoslaním súhlasíte so spracovaním osobných údajov za účelom odpovede.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
