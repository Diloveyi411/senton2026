import React from "react";
import { ContextVisual } from "../components/ContextVisual";

const articles = [
  {
    slug: "ako-vybrat-vstavanu-ruru",
    category: "Sprievodca",
    title: "Ako vybrať vstavanú rúru v roku 2026",
    perex: "Rozmery, energetická trieda, typ čistenia a čo porovnať pred kúpou. Kompletný sprievodca pre každého.",
    readTime: "6 min čítania"
  },
  {
    slug: "bosch-vs-electrolux-umyvacky",
    category: "Porovnanie",
    title: "Bosch vs Electrolux umývačky: ktorá sa oplatí?",
    perex: "Porovnáme dva najpopulárnejšie rady v strednej cenovej kategórii. Kedy zvoliť Bosch a kedy Electrolux.",
    readTime: "5 min čítania"
  },
  {
    slug: "rozmery-pre-zabudovanie-checklist",
    category: "Checklist",
    title: "Rozmery pre zabudovanie: checklist pred kúpou",
    perex: "Zmerali ste výklenok? Skontrolujte týchto 8 rozmerov pred objednaním vstavaného spotrebiča. Ušetríte si problémy.",
    readTime: "4 min čítania"
  },
  {
    slug: "najcastejsie-chyby-pri-vybere-chladnicky",
    category: "Sprievodca",
    title: "5 najčastejších chýb pri výbere chladničky",
    perex: "Objem, trieda energie, hlučnosť, rozmery a servis. Tieto chyby ľudia robia najčastejšie a ako sa im vyhnúť.",
    readTime: "5 min čítania"
  },
  {
    slug: "pracka-susicka-alebo-kombinacia",
    category: "Porovnanie",
    title: "Práčka a sušička alebo kombinácia? Čo sa oplatí viac?",
    perex: "Kombinácia šetrí miesto, ale oplatí sa to? Porovnáme výhody, nevýhody a typické situácie pre každý typ.",
    readTime: "5 min čítania"
  },
  {
    slug: "kuchynsky-set-ako-setrit",
    category: "Tip",
    title: "Kuchynský set: ako nakúpiť viac spotrebičov a ušetriť",
    perex: "Rúra, doska, digestor a umývačka naraz. Kedy sa oplatí kúpiť v sete a ako na to v Sentone.",
    readTime: "3 min čítania"
  },
  {
    slug: "energeticka-trieda-spotrebice-2026",
    category: "Sprievodca",
    title: "Energetická trieda spotrebičov: čo znamenajú písmená v 2026",
    perex: "Nové označenie A až G je iné ako predtým. Vysvetlíme čo znamená A a kedy sa oplatí priplatiť za vyššiu triedu.",
    readTime: "4 min čítania"
  },
  {
    slug: "odvoz-stareho-spotrebica-ako-funguje",
    category: "Služby",
    title: "Odvoz starého spotrebiča: ako to funguje pri Senton doručení",
    perex: "Ekologická likvidácia, kedy je odvoz zahrnutý a kedy spoplatnený. Všetko čo potrebujete vedieť vopred.",
    readTime: "3 min čítania"
  },
  {
    slug: "umyvacka-riadu-do-malej-kuchyne",
    category: "Sprievodca",
    title: "Umývačka riadu do malej kuchyne: aké rozmery vybrať",
    perex: "Plnorozmerná, užšia alebo stolová? Pre každú kuchyňu existuje riešenie. Porovnáme typy a odporúčame modely.",
    readTime: "5 min čítania"
  },
  {
    slug: "reklamacia-spotrebica-postup",
    category: "Servis",
    title: "Reklamácia spotrebiča: krok za krokom čo robiť",
    perex: "Porucha v záruke, čo robiť ako prvé, kontakty na servis a ako prebieha oprava priamo u vás doma.",
    readTime: "4 min čítania"
  }
];

export function BlogPage() {
  return (
    <div className="apple-home apple-inner-page">
      <section className="apple-inner-hero-section">
        <div className="container">
          <div className="blog-hero">
            <p className="apple-eyebrow">Poradenský obsah</p>
            <h1>Ako vybrať, porovnať a správne kúpiť.</h1>
            <p>Praktické sprievodcovia, porovnania a checklisty pre nákup bielej techniky.</p>
          </div>
        </div>
      </section>

      <section className="apple-product-rail-section">
        <div className="container">
          <div className="blog-grid">
            {articles.map((article) => (
              <article key={article.slug} className="blog-card">
                <ContextVisual label={article.category} alt={article.title} variant="blog" />
                <div className="blog-card-body">
                  <span className="apple-kicker">{article.category}</span>
                  <h3>{article.title}</h3>
                  <p>{article.perex}</p>
                  <div className="blog-card-footer">
                    <span className="blog-read-time">{article.readTime}</span>
                    <a href="#/blog" className="blog-read-link">Čítať článok →</a>
                  </div>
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
              <h2>Stále si nie ste istí? Zavolajte nám.</h2>
              <p>Poradíme vám telefonicky do 5 minút. Zadarmo, bez záväzkov.</p>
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
