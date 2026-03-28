import React from "react";

const milestones = [
  { year: "1991", text: "Senton založený v Košiciach ako predajca bielej a čiernej techniky." },
  { year: "2000", text: "Rozšírenie sortimentu o TV, audio a video techniku." },
  { year: "2010", text: "Spustenie e-shopu a predaj cez internet pre celé Slovensko." },
  { year: "2015", text: "Certifikácia Heureka Overený obchod a budovanie online reputácie." },
  { year: "2024", text: "Heureka hodnotenie 4,9/5. 100 % zákazníkov odporúča obchod." }
];

const brands = ["Electrolux", "Whirlpool", "Bosch", "AEG", "DeLonghi", "Gorenje", "Samsung", "LG"];

export function AboutPage() {
  return (
    <div className="apple-home apple-inner-page">
      <section className="apple-inner-hero-section">
        <div className="container">
          <div className="about-hero">
            <p className="apple-eyebrow">O spoločnosti</p>
            <h1>Senton predáva spotrebiče od roku 1991. Košice, celé Slovensko.</h1>
            <p>
              Sme slovenský rodinný predajca bielej a čiernej techniky s viac ako 34 rokmi skúseností.
              Naša konkurenčná výhoda nie je len cena. Je to ľudský prístup, skladová dostupnosť
              a rýchlosť, ktorú veľké reťazce nedokážu ponúknuť.
            </p>
          </div>
        </div>
      </section>

      <section className="apple-feature-grid-section">
        <div className="container apple-feature-grid">
          <article className="apple-feature-card apple-dark-card">
            <div className="apple-feature-copy">
              <span className="apple-kicker apple-kicker-light">Čísla</span>
              <h2>34 rokov na trhu. 4,9/5 na Heureke.</h2>
            </div>
            <div className="apple-insight-list apple-insight-list-dark">
              <div className="apple-insight-item"><strong>Od roku 1991</strong><span>na slovenskom trhu</span></div>
              <div className="apple-insight-item"><strong>4,9/5</strong><span>Heureka hodnotenie zákazníkov</span></div>
              <div className="apple-insight-item"><strong>100 %</strong><span>zákazníkov odporúča obchod</span></div>
              <div className="apple-insight-item"><strong>2,4 dňa</strong><span>priemerná doba dodávky</span></div>
            </div>
          </article>

          <article className="apple-feature-card apple-light-card">
            <div className="apple-feature-copy">
              <span className="apple-kicker">Prečo nakúpiť u nás</span>
              <h2>Menší hráč vyhráva fokusom a rýchlosťou.</h2>
              <p>
                Senton nie je Alza ani NAY. Sme špecialistami na konkrétne kategórie s hlbším sortimentom,
                osobným prístupom a flexibilitou, ktorú veľké siete nedokážu ponúknuť.
              </p>
            </div>
            <div className="apple-insight-list">
              <div className="apple-insight-item"><strong>Lepšia cena</strong><span>než klasické maloobchody</span></div>
              <div className="apple-insight-item"><strong>Skladom</strong><span>tovar ready na expedíciu</span></div>
              <div className="apple-insight-item"><strong>Telefonické poradenstvo</strong><span>reálna pomoc pri výbere</span></div>
              <div className="apple-insight-item"><strong>Osobný odber</strong><span>Košice, Kosatcová 2</span></div>
            </div>
          </article>
        </div>
      </section>

      <section className="apple-product-rail-section">
        <div className="container">
          <div className="apple-section-heading apple-inner-heading">
            <p className="apple-eyebrow">História</p>
            <h2>34 rokov na slovenskom trhu.</h2>
          </div>
          <div className="timeline">
            {milestones.map((m) => (
              <div key={m.year} className="timeline-item">
                <span className="timeline-year">{m.year}</span>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="apple-product-rail-section">
        <div className="container">
          <div className="apple-section-heading apple-inner-heading">
            <p className="apple-eyebrow">Značky</p>
            <h2>Predávame produkty od overených výrobcov.</h2>
          </div>
          <div className="brands-grid">
            {brands.map((b) => (
              <div key={b} className="brand-pill">{b}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="callback-section">
        <div className="container">
          <div className="callback-block">
            <div className="callback-copy">
              <h2>Máte otázku? Sme tu pre vás.</h2>
              <p>Zavolajte nám alebo navštívte predajňu v Košiciach.</p>
            </div>
            <div className="callback-actions">
              <a className="primary-button" href="tel:+421905901500">Zavolať</a>
              <a className="secondary-button" href="#/kontakt">Kontakt a adresa</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
