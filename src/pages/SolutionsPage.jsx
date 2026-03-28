import React, { useState } from "react";
import { ContextVisual } from "../components/ContextVisual";

const entryPoints = [
  {
    tag: "Poradenstvo",
    title: "Pomôžeme vybrať do 5 minút.",
    copy: "Pošlite rozmery, rozpočet a preferované značky. Senton pripraví vhodný výber a cenovú ponuku.",
    cta: "Spýtať sa",
    type: "advisory"
  },
  {
    tag: "Kuchyňa a rekonštrukcia",
    title: "Riešite celú kuchyňu naraz?",
    copy: "Ak neriešite len jeden kus, Senton pomôže poskladať vhodnú kombináciu spotrebičov s cenovým zvýhodnením.",
    cta: "Poslať dopyt",
    type: "project"
  },
  {
    tag: "Partner program",
    title: "Ste architekt, stolár alebo developer?",
    copy: "Architekti, stolári a developeri dostanú vlastný kontakt, rýchlu ponuku do 24 h a jednoduchšiu komunikáciu.",
    cta: "Stať sa partnerom",
    type: "partner"
  }
];

const howItWorks = [
  { step: "1", title: "Typ projektu", copy: "Kuchyňa, rekonštrukcia alebo firemný odber" },
  { step: "2", title: "Rozmery a rozpočet", copy: "Šírky, montáž, preferované značky a časový rámec" },
  { step: "3", title: "Ponuka do 24 h", copy: "Senton pošle shortlist a cenovú ponuku" }
];

export function SolutionsPage() {
  const [form, setForm] = useState({ type: "advisory", name: "", phone: "", message: "" });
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
              <p className="apple-eyebrow">Poradenstvo, sety a väčšie objednávky</p>
              <h1>Pomôžeme vybrať, dodáme a vyriešime aj zvyšok.</h1>
              <p>
                Osobný odber v Košiciach, zľava pri odbere viacerých spotrebičov, dovoz v rámci Slovenska zdarma a
                odvoz starého spotrebiča. Výber, cena aj termín na jednom mieste.
              </p>
              <div className="apple-hero-trust">
                <div className="apple-trust-pill">
                  <strong>Do 5 min</strong>
                  <span>pomoc s výberom po telefóne</span>
                </div>
                <div className="apple-trust-pill">
                  <strong>Do 24 h</strong>
                  <span>cenová ponuka na väčší dopyt</span>
                </div>
                <div className="apple-trust-pill">
                  <strong>Od 1991</strong>
                  <span>34 rokov na trhu</span>
                </div>
              </div>
            </div>
            <div className="apple-page-hero-visual apple-page-hero-visual-dark">
              <ContextVisual label="Návrh kuchyne" alt="Návrh kuchyne" variant="stage" dark />
            </div>
          </div>
        </div>
      </section>

      <section className="apple-product-rail-section">
        <div className="container">
          <div className="apple-section-heading apple-inner-heading">
            <p className="apple-eyebrow">Čo pre vás vieme urobiť</p>
            <h2>Poradenstvo, kuchynské sety a partner program.</h2>
          </div>
          <div className="apple-inner-product-grid apple-solutions-grid">
            {entryPoints.map((ep) => (
              <article key={ep.type} className="apple-product-tile apple-inner-product-tile solutions-entry-card">
                <span className="apple-kicker">{ep.tag}</span>
                <h3>{ep.title}</h3>
                <p>{ep.copy}</p>
                <a className="secondary-button" href="#/solutions">{ep.cta}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="apple-feature-grid-section">
        <div className="container apple-feature-grid">
          <article className="apple-feature-card apple-light-card">
            <div className="apple-feature-copy">
              <span className="apple-kicker">Ako to funguje</span>
              <h2>Dopyt na väčší nákup má byť jednoduchý a rýchly.</h2>
            </div>
            <div className="apple-insight-list">
              {howItWorks.map((item) => (
                <div key={item.step} className="apple-insight-item">
                  <strong>{item.step}. {item.title}</strong>
                  <span>{item.copy}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="apple-feature-card apple-dark-card">
            <div className="apple-feature-copy">
              <span className="apple-kicker apple-kicker-light">Partner program</span>
              <h2>Pre architektov, stolárov a developerov.</h2>
              <p>
                Vlastný kontakt, projektové bundle ceny, rýchle ponuky do 24 h a jednoduché opakované objednávky.
              </p>
            </div>
            <div className="apple-insight-list apple-insight-list-dark">
              <div className="apple-insight-item">
                <strong>Projektové ceny</strong>
                <span>zvýhodnenné bundle ceny pre väčšie objednávky</span>
              </div>
              <div className="apple-insight-item">
                <strong>Dedikovaný kontakt</strong>
                <span>jedna osoba na telefóne, nie call centrum</span>
              </div>
              <div className="apple-insight-item">
                <strong>Rýchle ponuky</strong>
                <span>cenová ponuka do 24 hodín od dopytu</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="apple-product-rail-section">
        <div className="container">
          <div className="solutions-form-layout">
            <div className="solutions-form-copy">
              <p className="apple-eyebrow">Kontaktný formulár</p>
              <h2>Napíšte nám. Ozveme sa do jedného pracovného dňa.</h2>
              <p>Nie ste si istí čo potrebujete? Nevadí. Stačí popísať situáciu a my navrhneme ďalší postup.</p>
              <div className="solutions-contact-direct">
                <a href="tel:+421905901500" className="contact-line">
                  <strong>+421 905 901 500</strong>
                  <span>Zavolajte priamo</span>
                </a>
                <a href="tel:+421917354720" className="contact-line">
                  <strong>+421 917 354 720</strong>
                  <span>Druhá linka</span>
                </a>
              </div>
            </div>

            {sent ? (
              <div className="form-success">
                <strong>Ďakujeme, správu sme dostali.</strong>
                <p>Ozveme sa vám do jedného pracovného dňa.</p>
              </div>
            ) : (
              <form className="solutions-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Typ dopytu</label>
                  <div className="form-type-pills">
                    {[["advisory", "Poradenstvo"], ["project", "Kuchyňa / rekonštrukcia"], ["partner", "Partner / firma"]].map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        className={`form-type-pill${form.type === val ? " active" : ""}`}
                        onClick={() => setForm({ ...form, type: val })}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="sol-name">Meno</label>
                    <input
                      id="sol-name"
                      type="text"
                      placeholder="Vaše meno"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="sol-phone">Telefón</label>
                    <input
                      id="sol-phone"
                      type="tel"
                      placeholder="+421 9XX XXX XXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="sol-message">Správa</label>
                  <textarea
                    id="sol-message"
                    rows={4}
                    placeholder="Popíšte čo potrebujete: rozmery, rozpočet, značky, termín..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="primary-button full-width">Odoslať dopyt</button>
                <p className="form-note">Odoslaním súhlasíte so spracovaním osobných údajov za účelom odpovede na dopyt.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
