import React, { useState, useRef, useEffect } from "react";
import { ContextVisual } from "../components/ContextVisual";

const specs = [
  ["Objem", "73 l"],
  ["Čistenie", "Katalytické"],
  ["Energia", "A+"],
  ["Montážny otvor", "600 × 560 × 556 mm"]
];

const bundle = [
  ["Whirlpool WL B1160 BF", "334 €", "Doska"],
  ["Whirlpool digestor", "259 €", "Digestor"],
  ["Whirlpool umývačka", "489 €", "Umývačka"]
];

const reviews = [
  { text: "Doručenie na druhý deň, všetko v poriadku. Odporúčam.", author: "Martin K." },
  { text: "Super cena, rýchla komunikácia. Prišlo skôr než som čakal.", author: "Jana B." },
  { text: "Profesionálny prístup, odviezli aj starý spotrebič.", author: "Peter M." }
];

const faqItems = [
  {
    q: "Kedy mi to príde?",
    a: "Objednávky zadané do 12:00 odosielame ešte v ten istý pracovný deň. Presný čas doručenia potvrdíme telefonicky deň vopred. Štandardná doba dodania v SR je 1-2 pracovné dni."
  },
  {
    q: "Vynesú mi to na poschodie?",
    a: "Áno. Vynesenie na poschodie si môžete objednať za príplatok. Naši vodiči sú na to vybavení a skúsení. Stačí to uviesť pri objednávke alebo nám zavolať."
  },
  {
    q: "Odveziete starý spotrebič?",
    a: "Odvoz starého spotrebiča zabezpečíme pri doručení nového. Služba je spoplatnená a závisí od rozmerov. Kontaktujte nás pred objednávkou pre presný cenník."
  },
  {
    q: "Ako prebieha reklamácia?",
    a: "Pri poruche v záručnej dobe kontaktujete priamo autorizovaný servis značky, ktorý príde na vašu adresu. Senton vám pomôže s kontaktmi a koordináciou. Záručná doba je štandardne 24 mesiacov."
  },
  {
    q: "Môžem vrátiť tovar?",
    a: "Áno, do 14 dní bez udania dôvodu podľa zákona. Tovar musí byť nepoužitý a v originálnom balení. Náklady na vrátenie znáša kupujúci, pokiaľ nejde o chybu na našej strane."
  }
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item" onClick={() => setOpen(!open)}>
      <div className="faq-question">
        <span>{q}</span>
        <span className="faq-icon">{open ? "−" : "+"}</span>
      </div>
      {open && <p className="faq-answer">{a}</p>}
    </div>
  );
}

export function ProductPage() {
  const buyboxRef = useRef(null);
  const [stickyVisible, setStickyVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!buyboxRef.current) return;
      const bottom = buyboxRef.current.getBoundingClientRect().bottom;
      setStickyVisible(bottom < 60);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="apple-home apple-inner-page">
      <div className={`sticky-buybox${stickyVisible ? " visible" : ""}`}>
        <div className="container">
          <div className="sticky-buybox-inner">
            <div className="sticky-buybox-info">
              <span className="sticky-buybox-title">Whirlpool AKZ9 6230 IX</span>
              <span className="sticky-buybox-price">359 €</span>
            </div>
            <a className="primary-button" href="#/product">Pridať do košíka</a>
          </div>
        </div>
      </div>

      <section className="apple-inner-hero-section">
        <div className="container">
          <div className="apple-breadcrumb">Domov / Vstavané rúry / Whirlpool AKZ9 6230 IX</div>

          <div className="apple-page-hero-card apple-product-shell">
            <div className="apple-product-gallery">
              <div className="apple-product-stage">
                <ContextVisual label="Whirlpool AKZ9 6230 IX" alt="Whirlpool AKZ9 6230 IX" variant="stage" />
              </div>
              <div className="apple-product-thumbs">
                <ContextVisual label="Vstavaná rúra" alt="Predok produktu" variant="thumbActive" />
                <ContextVisual label="Detail rúry" alt="Detail produktu" variant="thumb" />
                <ContextVisual label="Rozmery rúry" alt="Rozmery produktu" variant="thumb" />
                <ContextVisual label="Kuchynský set" alt="Kuchynský set" variant="thumb" />
              </div>
            </div>

            <div className="apple-product-buybox" ref={buyboxRef}>
              <div className="listing-badges">
                <span className="status-pill">Top hodnota</span>
                <span className="soft-pill"><span className="stock-dot"></span>Skladom</span>
              </div>
              <p className="apple-eyebrow">WHIRLPOOL vstavaná elektrická rúra</p>
              <h1>Whirlpool AKZ9 6230 IX</h1>
              <p className="apple-product-lead">
                Oblúbený model zo Sentonu s dôrazom na cenu, skladovú dostupnosť, rýchlu expedíciu a možnosť kúpiť ho
                ako súčasť celého kuchynského setu.
              </p>

              <div className="heureka-trust-block">
                <div className="heureka-score">
                  <strong>4,9/5</strong>
                  <div className="heureka-stars">★★★★★</div>
                </div>
                <div className="heureka-detail">
                  <span className="heureka-label">Heureka.sk</span>
                  <span>100 % zákazníkov odporúča · 2,4 dňa priemerná dodávka</span>
                </div>
              </div>

              <div className="buybox-price apple-buybox-price">
                <span className="old-price">479 €</span>
                <strong>359 €</strong>
                <small>alebo od 15 €/mes. cez Home Credit</small>
              </div>

              <div className="buybox-delivery apple-buybox-delivery">
                <strong>Doručenie v utorok 1. apríla 2026</strong>
                <span>Objednajte do 12:00 a presný čas potvrdíme telefonicky.</span>
              </div>

              <div className="cta-stack">
                <a className="primary-button full-width" href="#/product">
                  Pridať do košíka
                </a>
                <a className="secondary-button full-width" href="#/solutions">
                  Kúpiť v kuchynskom sete
                </a>
              </div>

              <div className="price-match-bar">
                <span>Našli ste nižšiu cenu?</span>
                <a href="#/solutions" className="price-match-link">Overíme do 15 minút →</a>
              </div>

              <div className="apple-service-list">
                <div>Vynesenie na poschodie</div>
                <div>Odvoz starého spotrebiča</div>
                <div>Montážny partner</div>
                <div>Doprava v SR zdarma</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="apple-product-rail-section">
        <div className="container">
          <div className="for-whom-block">
            <div className="for-whom-copy">
              <p className="apple-eyebrow">Pre koho je vhodný</p>
              <h2>Ideálna voľba, ak rekonštruujete kuchyňu alebo meníte starý spotrebič.</h2>
              <ul className="for-whom-list">
                <li>Hľadáte spoľahlivú vstavanú rúru do 400 €</li>
                <li>Potrebujete štandardný montážny otvor 60 cm</li>
                <li>Chcete rýchle doručenie a ľudský servis</li>
                <li>Riešite kompletný kuchynský set naraz</li>
              </ul>
            </div>
            <div className="for-whom-reviews">
              {reviews.map((r) => (
                <div key={r.author} className="review-card-mini">
                  <p>"{r.text}"</p>
                  <strong>{r.author}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="apple-feature-grid-section">
        <div className="container apple-feature-grid">
          <article className="apple-feature-card apple-light-card">
            <div className="apple-feature-copy">
              <span className="apple-kicker">Rýchle parametre</span>
              <h2>Najdôležitejšie údaje k produktu máte poruke hneď.</h2>
            </div>
            <div className="apple-spec-grid">
              {specs.map(([label, value]) => (
                <div key={label} className="apple-spec-card">
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="apple-feature-card apple-dark-card">
            <div className="apple-feature-copy">
              <span className="apple-kicker apple-kicker-light">Prečo práve Senton</span>
              <h2>Lepšia cena je dôležitá, ale nie je to jediný dôvod kúpy.</h2>
              <p>
                Sklad, termín doručenia, doprava zdarma a možnosť poradiť sa pri výbere alebo pri kúpe celého setu.
              </p>
            </div>
            <div className="apple-insight-list apple-insight-list-dark">
              <div className="apple-insight-item">
                <strong>Na trhu od 1991</strong>
                <span>34 rokov skúseností s bielou technikou</span>
              </div>
              <div className="apple-insight-item">
                <strong>Ľudská komunikácia</strong>
                <span>telefón, poradenstvo, pomoc s výberom</span>
              </div>
              <div className="apple-insight-item">
                <strong>Kompletné riešenie</strong>
                <span>rúra, doska a ďalšie kusy v jednej objednávke</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="apple-product-rail-section">
        <div className="container">
          <div className="apple-section-heading apple-inner-heading">
            <p className="apple-eyebrow">Časté otázky</p>
            <h2>Doručenie, vynesenie, odvoz a reklamácia.</h2>
          </div>
          <div className="faq-list">
            {faqItems.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      <section className="apple-product-rail-section">
        <div className="container">
          <div className="apple-section-heading apple-inner-heading">
            <p className="apple-eyebrow">Často kupované spolu</p>
            <h2>Rúra, doska a ďalšie susedné spotrebiče kúpite pohodlne spolu.</h2>
          </div>
          <div className="apple-product-rail apple-bundle-grid">
            {bundle.map(([title, price, visual]) => (
              <article key={title} className="apple-product-tile apple-inner-product-tile">
                <ContextVisual label={visual} alt={title} variant="card" />
                <h3>{title}</h3>
                <p>Kompatibilné riešenie pre kuchynský set, osobný odber aj väčšiu objednávku.</p>
                <div className="apple-tile-footer">
                  <strong>{price}</strong>
                  <a href="#/solutions">Pridať</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="callback-section">
        <div className="container">
          <div className="callback-block">
            <div className="callback-copy">
              <h2>Nie ste si istí? Pomôžeme vybrať do 5 minút.</h2>
              <p>Zavolajte nám alebo nechajte číslo a ozveme sa my.</p>
            </div>
            <div className="callback-actions">
              <a className="primary-button" href="tel:+421905901500">Zavolať teraz</a>
              <a className="secondary-button" href="#/solutions">Nechať číslo</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
