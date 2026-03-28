import React, { useEffect, useState } from "react";
import { AboutPage } from "./pages/AboutPage";
import { BlogPage } from "./pages/BlogPage";
import { CategoryPage } from "./pages/CategoryPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { ProductPage } from "./pages/ProductPage";
import { SolutionsPage } from "./pages/SolutionsPage";
import { Header } from "./components/Header";

function animateCount(el) {
  const target = parseFloat(el.getAttribute("data-count"));
  const suffix = el.getAttribute("data-suffix") || "";
  const decimals = target % 1 !== 0 ? 1 : 0;
  const duration = 1400;
  const startTime = Date.now();
  const tick = () => {
    const t = Math.min((Date.now() - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    el.textContent = (target * ease).toFixed(decimals) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function getRoute() {
  const hash = window.location.hash;
  if (!hash || hash === "#/") return "home";
  if (hash.startsWith("#/category")) return "category";
  if (hash.startsWith("#/product")) return "product";
  if (hash === "#/solutions") return "solutions";
  if (hash === "#/blog") return "blog";
  if (hash === "#/o-nas") return "o-nas";
  if (hash === "#/kontakt") return "kontakt";
  return "home";
}

function getCategorySlug() {
  const parts = window.location.hash.split("/");
  return parts[2] || "biela";
}

function getMeta(route, slug) {
  const categoryTitles = {
    biela: "Biela technika",
    tv: "TV a audio",
    chladnicky: "Chladničky a mrazničky",
    pracky: "Práčky a sušičky",
    sporaky: "Sporáky a vstavané rúry",
    umyvacky: "Umývačky riadu",
    digestory: "Digestory"
  };

  if (route === "category") {
    const cat = categoryTitles[slug] || "Produkty";
    return { title: `Senton | ${cat}`, description: `${cat} skladom. Lepšia cena, rýchle doručenie v SR.` };
  }
  if (route === "product") return { title: "Senton | Whirlpool AKZ9 6230 IX", description: "Vstavaná rúra skladom. Doprava zdarma, doručenie do 2 dní." };
  if (route === "solutions") return { title: "Senton | Poradenstvo a dopyty", description: "Pomôžeme vybrať spotrebič, poskladáme kuchynský set a poradíme telefonicky." };
  if (route === "blog") return { title: "Senton | Poradenský blog", description: "Sprievodcovia, porovnania a tipy pri výbere spotrebičov." };
  if (route === "o-nas") return { title: "Senton | O nás", description: "Senton predáva bielu a čiernu techniku od roku 1991. Sídlo Košice." };
  if (route === "kontakt") return { title: "Senton | Kontakt", description: "Telefón, email a adresa predajne Senton v Košiciach." };
  return {
    title: "Senton | Spotrebiče s lepšou cenou, skladom a rýchlym doručením",
    description: "Slovenský špecialista na bielu a čiernu techniku od roku 1991. Heureka 4,9/5. Doprava v SR zdarma."
  };
}

export default function App() {
  const [route, setRoute] = useState(getRoute);
  const [categorySlug, setCategorySlug] = useState(getCategorySlug);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRoute());
      setCategorySlug(getCategorySlug());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
          entry.target.querySelectorAll("[data-count]").forEach(animateCount);
        });
      },
      { threshold: 0.12 }
    );
    const timer = setTimeout(() => {
      document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    }, 50);
    return () => { clearTimeout(timer); observer.disconnect(); };
  }, [route]);

  useEffect(() => {
    const meta = getMeta(route, categorySlug);
    document.title = meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", meta.description);
  }, [route, categorySlug]);

  return (
    <div className="site-shell">
      <Header route={route} />
      <main>
        {route === "home" && <HomePage />}
        {route === "category" && <CategoryPage slug={categorySlug} />}
        {route === "product" && <ProductPage />}
        {route === "solutions" && <SolutionsPage />}
        {route === "blog" && <BlogPage />}
        {route === "o-nas" && <AboutPage />}
        {route === "kontakt" && <ContactPage />}
      </main>
    </div>
  );
}
