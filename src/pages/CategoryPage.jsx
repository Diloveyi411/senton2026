import React, { useState } from "react";
import { ContextVisual } from "../components/ContextVisual";

const categoryData = {
  biela: {
    eyebrow: "Biela technika",
    title: "Spotrebiče pre vašu domácnosť. Skladom, s rýchlym doručením.",
    desc: "Chladničky, práčky, sporáky, umývačky, digestory a ďalšie spotrebiče od overených značiek.",
    filters: ["Skladom", "Do 350 €", "350 € - 650 €", "650 €+", "Electrolux", "Whirlpool", "Bosch"],
    products: [
      ["Whirlpool WRSB 7259 WS", "349 €", "469 €", "Práčka"],
      ["Electrolux LKR540200X", "429 €", "599 €", "Sporák"],
      ["Electrolux LFG719R", "429 €", "499 €", "Digestor"],
      ["Electrolux EIV634", "299 €", "499 €", "Varná doska"],
      ["Whirlpool AKZ9 6230 IX", "359 €", "479 €", "Vstavaná rúra"],
      ["DeLonghi ECAM 290.61.B", "378 €", "599 €", "Kávovar"]
    ]
  },
  tv: {
    eyebrow: "TV a audio",
    title: "Televízory, audio systémy a domáce kino. Skladom v Košiciach.",
    desc: "LED a 4K televízory, soundbary, domáce kino a audio systémy od overených značiek.",
    filters: ["Skladom", "Do 500 €", "500 € - 1000 €", "1000 €+", "LED", "4K"],
    products: [
      ["LED televízor 43\"", "399 €", "499 €", "Televízor"],
      ["4K televízor 55\"", "649 €", "799 €", "Televízor"],
      ["Soundbar 2.1", "189 €", "249 €", "Audio"],
      ["Domáce kino BLU-RAY", "299 €", "399 €", "Domáce kino"],
      ["Mini audio systém", "129 €", "179 €", "Audio"],
      ["4K televízor 65\"", "899 €", "1199 €", "Televízor"]
    ]
  },
  chladnicky: {
    eyebrow: "Chladničky a mrazničky",
    title: "Chladničky a mrazničky skladom. Voľne stojace aj vstavané.",
    desc: "Voľne stojace chladničky, vstavané chladničky, mrazničky truhlicové aj skriňové.",
    filters: ["Skladom", "Voľne stojace", "Vstavané", "Do 500 €", "500 €+", "Electrolux", "Bosch"],
    products: [
      ["Electrolux LRC7ME39X0", "549 €", "699 €", "Chladnička"],
      ["Whirlpool W7X 82O OXH", "629 €", "799 €", "Chladnička"],
      ["Bosch KIL42NSE0", "479 €", "599 €", "Vstavaná chladnička"],
      ["Electrolux LCB3LF32W0", "349 €", "449 €", "Chladnička"],
      ["Whirlpool WH2101A", "289 €", "369 €", "Mraznička"],
      ["Bosch GID14ASE0", "399 €", "499 €", "Vstavaná mraznička"]
    ]
  },
  pracky: {
    eyebrow: "Práčky a sušičky",
    title: "Práčky a sušičky so skladovou dostupnosťou a rýchlym doručením.",
    desc: "Práčky s predným a horným plnením, sušičky a kombinované práčky so sušičkou.",
    filters: ["Skladom", "Predné plnenie", "Horné plnenie", "So sušičkou", "Do 400 €", "400 €+"],
    products: [
      ["Whirlpool WRSB 7259 WS", "349 €", "469 €", "Práčka"],
      ["Electrolux EW6F4283EP", "399 €", "549 €", "Práčka"],
      ["Bosch WGB25606BY", "549 €", "699 €", "Práčka"],
      ["Whirlpool FWDD 117168WS", "699 €", "899 €", "Práčka so sušičkou"],
      ["Electrolux EW7H5829B8", "499 €", "649 €", "Sušička"],
      ["Bosch WTH85223BY", "579 €", "749 €", "Sušička"]
    ]
  },
  sporaky: {
    eyebrow: "Sporáky a vstavané rúry",
    title: "Sporáky a vstavané rúry. Elektrické, plynové a kombinované.",
    desc: "Voľne stojace sporáky, vstavané rúry a varné dosky od značiek Electrolux, Whirlpool a Bosch.",
    filters: ["Skladom", "Sporáky", "Vstavané rúry", "Varné dosky", "Elektrické", "Plynové", "Indukčné"],
    products: [
      ["Electrolux LKR540200X", "429 €", "599 €", "Sporák"],
      ["Whirlpool AKZ9 6230 IX", "359 €", "479 €", "Vstavaná rúra"],
      ["Electrolux EIV634", "299 €", "499 €", "Indukčná doska"],
      ["Electrolux EIV654", "400 €", "719 €", "Indukčná doska"],
      ["Bosch CMG7241B1", "1019 €", "1199 €", "Vstavaná rúra"],
      ["Bosch BEL7321B1", "654 €", "949 €", "Mikrovlnná rúra"]
    ]
  },
  umyvacky: {
    eyebrow: "Umývačky riadu",
    title: "Umývačky riadu voľne stojace aj vstavané. Skladom a doprava zdarma.",
    desc: "Voľne stojace a vstavané umývačky riadu od overených značiek s rýchlym doručením.",
    filters: ["Skladom", "Voľne stojace", "Vstavané", "Do 500 €", "500 €+", "Bosch", "Electrolux"],
    products: [
      ["Electrolux EES47310L", "399 €", "529 €", "Umývačka"],
      ["Bosch SMV6YCX00E", "549 €", "699 €", "Vstavaná umývačka"],
      ["Whirlpool WFO 3T223 PF", "349 €", "449 €", "Umývačka"],
      ["Electrolux EEM43200L", "299 €", "399 €", "Umývačka"],
      ["Bosch SMS4HCI48E", "479 €", "599 €", "Umývačka"],
      ["AEG FSE73717P", "599 €", "799 €", "Vstavaná umývačka"]
    ]
  },
  digestory: {
    eyebrow: "Digestory",
    title: "Digestory do každej kuchyne. Komínové, vstavané aj výsuvné.",
    desc: "Komínové, klasické, priestorové, výsuvné a vstavané digestory od značky Electrolux a ďalších.",
    filters: ["Skladom", "Komínové", "Vstavané", "Výsuvné", "Do 300 €", "300 €+"],
    products: [
      ["Electrolux LFG719R", "429 €", "499 €", "Komínový digestor"],
      ["Electrolux LFG719X", "357 €", "499 €", "Komínový digestor"],
      ["Whirlpool WHSS 92F LM X", "299 €", "399 €", "Výsuvný digestor"],
      ["Bosch DWB97CM50", "349 €", "449 €", "Vstavaný digestor"],
      ["Electrolux LFV616R", "259 €", "349 €", "Klasický digestor"],
      ["AEG DVB5960HG", "399 €", "529 €", "Komínový digestor"]
    ]
  }
};

const defaultCategory = {
  eyebrow: "Produkty",
  title: "Spotrebiče skladom s rýchlym doručením.",
  desc: "Vyberte si z našej ponuky.",
  filters: ["Skladom"],
  products: []
};

export function CategoryPage({ slug }) {
  const cat = categoryData[slug] || defaultCategory;
  const [activeFilter, setActiveFilter] = useState("Skladom");

  return (
    <div className="apple-home apple-inner-page">
      <section className="apple-inner-hero-section">
        <div className="container">
          <div className="apple-page-hero-card apple-page-hero-split">
            <div className="apple-page-hero-copy">
              <p className="apple-eyebrow">{cat.eyebrow}</p>
              <h1>{cat.title}</h1>
              <p>{cat.desc}</p>
              <div className="apple-hero-actions apple-page-actions">
                <a className="primary-button" href="#/product">Pozrieť top model</a>
                <a className="secondary-button" href="#/solutions">Pomôžte mi vybrať</a>
              </div>
            </div>
            <div className="apple-page-hero-visual apple-page-hero-visual-light">
              <ContextVisual label={cat.eyebrow} alt={cat.eyebrow} variant="stage" />
              <div className="apple-floating-stat">
                <strong>4,9/5</strong>
                <span>Heureka hodnotenie</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="apple-links-strip">
        <div className="container">
          <div className="apple-pill-row apple-filter-pills">
            {cat.filters.map((f) => (
              <button
                key={f}
                type="button"
                className={`apple-link-pill${activeFilter === f ? " active" : ""}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="apple-product-rail-section">
        <div className="container">
          <div className="apple-section-heading apple-inner-heading">
            <p className="apple-eyebrow">Dostupné modely</p>
            <h2>Skladový tovar s rýchlou expedíciou.</h2>
            <p>Zobrazené produkty sú skladom. Doprava v SR zdarma.</p>
          </div>
          <div className="apple-inner-product-grid">
            {cat.products.map(([title, price, oldPrice, kind]) => (
              <article key={title} className="apple-product-tile apple-inner-product-tile">
                <span className="soft-pill apple-tile-badge">Skladom</span>
                <ContextVisual label={kind} alt={title} variant="card" />
                <h3>{title}</h3>
                <div className="apple-tile-footer">
                  <div>
                    <span className="old-price">{oldPrice}</span>
                    <strong> {price}</strong>
                  </div>
                  <a href="#/product">Detail</a>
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
              <h2>Nie ste si istí ktorý model vybrať?</h2>
              <p>Zavolajte nám. Pomôžeme do 5 minút.</p>
            </div>
            <div className="callback-actions">
              <a className="primary-button" href="tel:+421905901500">+421 905 901 500</a>
              <a className="secondary-button" href="#/solutions">Poslať dopyt</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
