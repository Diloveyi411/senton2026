import React from "react";
import { ContextVisual } from "../components/ContextVisual";

const categories = [
  { label: "Chladničky a mrazničky", href: "#/category/chladnicky" },
  { label: "Práčky a sušičky", href: "#/category/pracky" },
  { label: "Sporáky a rúry", href: "#/category/sporaky" },
  { label: "Umývačky riadu", href: "#/category/umyvacky" },
  { label: "Digestory", href: "#/category/digestory" },
  { label: "TV a audio", href: "#/category/tv" }
];

const featureCards = [
  { kicker: "Rýchlosť", title: "Skladový tovar expedujeme rýchlo.", copy: "Objednávky vytvorené do 12:00 odosielame ešte v ten istý deň alebo nasledujúci pracovný deň." },
  { kicker: "Odbornosť", title: "Pomôžeme vybrať vhodný model.", copy: "Telefonicky poradíme pri výbere spotrebiča, rozmeroch aj pri kúpe viacerých kusov naraz." },
  { kicker: "Cena", title: "Výhodná cena a dovoz v rámci SR zdarma.", copy: "Senton ponúka lepšie ceny než klasické maloobchody. Pri väčšom nákupe aj množstevná zľava." },
  { kicker: "Servis", title: "Reklamácie riešite bez zbytočného chaosu.", copy: "Pri poruche zákazník kontaktuje autorizovaný servis značky a technik príde priamo na adresu." }
];

const productRail = [
  { title: "Whirlpool WRSB 7259 WS", oldPrice: "469 €", price: "349 €", kind: "Práčka" },
  { title: "Electrolux LKR540200X", oldPrice: "599 €", price: "429 €", kind: "Sporák" },
  { title: "Electrolux LFG719R", oldPrice: "499 €", price: "429 €", kind: "Digestor" },
  { title: "Electrolux EIV634", oldPrice: "499 €", price: "299 €", kind: "Varná doska" }
];

const footerCols = [
  {
    title: "Kategórie",
    items: [
      ["Chladničky a mrazničky", "#/category/chladnicky"],
      ["Práčky a sušičky", "#/category/pracky"],
      ["Sporáky a rúry", "#/category/sporaky"],
      ["Umývačky riadu", "#/category/umyvacky"],
      ["Digestory", "#/category/digestory"],
      ["TV a audio", "#/category/tv"]
    ]
  },
  {
    title: "Služby",
    items: [
      ["Dovoz v SR zdarma", "#/"],
      ["Splátky Home Credit", "#/solutions"],
      ["Osobný odber Košice", "#/kontakt"],
      ["Odvoz starého spotrebiča", "#/solutions"]
    ]
  },
  {
    title: "Informácie",
    items: [
      ["O nás", "#/o-nas"],
      ["Poradenstvo", "#/solutions"],
      ["Blog", "#/blog"],
      ["Kontakt", "#/kontakt"]
    ]
  }
];

function ProductTile({ item, className }) {
  return (
    <article className={`apple-product-tile${className ? " " + className : ""}`}>
      <ContextVisual label={item.kind} alt={item.title} variant="card" />
      <h3>{item.title}</h3>
      <div className="apple-tile-footer">
        <div><span className="old-price">{item.oldPrice}</span><strong> {item.price}</strong></div>
        <a href="#/product">Detail</a>
      </div>
    </article>
  );
}

export function HomePage() {
  return (
    <div className="apple-home">
      <section className="apple-hero">
        <div className="container">
          <div className="apple-hero-copy">
            <div className="apple-hero-intro">
              <span className="apple-hero-badge">Slovenský predajca od roku 1991</span>
              <span className="apple-hero-divider" aria-hidden="true" />
              <span className="apple-hero-intro-copy">34 rokov skúseností s bielou a čiernou technikou</span>
            </div>
            <h1>Spotrebiče s lepšou cenou, skladom a rýchlym doručením po celom Slovensku.</h1>
            <p>Senton pôsobí na trhu od roku 1991. Lepšia cena, skladový tovar, rýchla expedícia, dovoz v rámci SR zdarma a ľudská pomoc pri výbere.</p>
            <div className="apple-hero-actions">
              <a className="primary-button" href="#/category/biela">Nakúpiť hneď</a>
              <a className="secondary-button" href="#/solutions">Pomôžte mi vybrať</a>
            </div>
            <div className="apple-hero-trust">
              <div className="apple-trust-pill fade-up"><strong data-count="4.9" data-suffix="/5">4,9/5</strong><span>Heureka hodnotenie</span></div>
              <div className="apple-trust-pill fade-up"><strong>Dovoz zdarma</strong><span>v rámci Slovenska</span></div>
              <div className="apple-trust-pill fade-up"><strong>Do 12:00</strong><span>expedícia skladového tovaru</span></div>
            </div>
          </div>
          <div className="apple-showcase-card apple-dark-card">
            <div className="apple-showcase-text">
              <span className="apple-kicker apple-kicker-light">Zľava dňa</span>
              <h2>Electrolux EIV634 za 299 €</h2>
              <p>Indukčná varná doska skladom s výraznou zľavou a rýchlym doručením.</p>
              <strong>Bežná cena 499 € / Dnes 299 €</strong>
            </div>
            <ContextVisual label="Electrolux EIV634" alt="Electrolux EIV634" variant="stage" dark />
          </div>
        </div>
      </section>

      <section className="apple-links-strip">
        <div className="container">
          <div className="apple-pill-row apple-category-pills">
            {categories.map(({ label, href }) => (
              <a key={label} href={href} className="apple-link-pill">{label}</a>
            ))}
          </div>
        </div>
      </section>

      <section className="apple-feature-grid-section">
        <div className="container apple-feature-grid">
          {featureCards.map((item) => (
            <article key={item.kicker} className="apple-feature-card apple-light-card apple-feature-card-text fade-up">
              <div className="apple-feature-copy">
                <span className="apple-kicker">{item.kicker}</span>
                <h2>{item.title}</h2>
                <p>{item.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="apple-links-strip">
        <div className="container">
          <div className="apple-section-heading apple-inner-heading">
            <p className="apple-eyebrow">Kategórie</p>
            <h2>Čo u nás nájdete</h2>
            <p>Biela technika, čierna technika a domáce spotrebiče od overených značiek.</p>
          </div>
          <div className="apple-category-grid">
            {categories.map(({ label, href }) => (
              <article key={label} className="apple-category-card fade-up">
                <a href={href}>
                  <ContextVisual label={label} alt={label} variant="card" />
                  <h3>{label}</h3>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="apple-product-rail-section">
        <div className="container">
          <div className="apple-section-heading">
            <p className="apple-eyebrow">Aktuálne akcie</p>
            <h2>Skladové produkty so zľavou</h2>
            <p>Overené modely od značiek Electrolux a Whirlpool. Skladom, doprava zdarma.</p>
          </div>
          <div className="apple-product-rail">
            {productRail.map((item) => <ProductTile key={item.title} item={item} className="fade-up" />)}
          </div>
        </div>
      </section>

      <section className="apple-product-rail-section">
        <div className="container apple-split-story">
          <article className="apple-story-card apple-light-card fade-up">
            <div className="apple-story-copy">
              <span className="apple-kicker">Hodnotenia zákazníkov</span>
              <h2>Heureka 4,9/5. 100 % zákazníkov odporúča.</h2>
              <p>Zákazníci najčastejšie spomínajú rýchlosť doručenia, komunikáciu a ceny.</p>
              <div className="apple-review-strip">
                <div className="apple-review-card fade-up"><strong data-count="4.9" data-suffix="/5">4,9/5</strong><span>Heureka hodnotenie</span></div>
                <div className="apple-review-card fade-up"><strong data-count="2.4" data-suffix=" dňa">2,4 dňa</strong><span>priemerná doba dodávky</span></div>
              </div>
              <a href="https://obchody.heureka.sk/senton-sk/recenze/" target="_blank" rel="noreferrer">Zobraziť všetky recenzie →</a>
            </div>
          </article>
          <article className="apple-story-card apple-dark-card fade-up">
            <div className="apple-story-copy">
              <span className="apple-kicker apple-kicker-light">Potrebujete poradiť?</span>
              <h2>Zavolajte nám. Pomôžeme vybrať do 5 minút.</h2>
              <p>Telefonicky poradíme pri výbere spotrebiča, rozmeroch aj pri kúpe viacerých kusov.</p>
              <div style={{ display: "flex", gap: "0.8rem", marginTop: "1rem", flexWrap: "wrap" }}>
                <a className="primary-button" href="tel:+421905901500">+421 905 901 500</a>
                <a className="secondary-button" href="#/solutions">Poslať dopyt</a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <footer className="apple-footer">
        <div className="container">
          <p className="apple-footer-note">Senton predáva bielu a čiernu techniku a domáce spotrebiče od roku 1991. Dôraz na cenu, sklad a rýchlu dodávku po celom Slovensku.</p>
          <div className="apple-footer-grid">
            {footerCols.map((col) => (
              <div key={col.title}>
                <h3>{col.title}</h3>
                {col.items.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
              </div>
            ))}
            <div>
              <h3>Kontakt</h3>
              <a href="tel:+421905901500">+421 905 901 500</a>
              <a href="tel:+421917354720">+421 917 354 720</a>
              <a href="mailto:senton@senton.sk">senton@senton.sk</a>
              <a href="#/kontakt">Kosatcová 2, 040 01 Košice</a>
              <a href="https://obchody.heureka.sk/senton-sk/recenze/" target="_blank" rel="noreferrer">Heureka 4,9/5</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
