import React from "react";

export function Header({ route }) {
  const navItems = [
    { label: "Biela technika", href: "#/category/biela", route: "category" },
    { label: "TV a audio", href: "#/category/tv", route: "category" },
    { label: "Poradenstvo", href: "#/solutions", route: "solutions" },
    { label: "Blog", href: "#/blog", route: "blog" }
  ];

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a className="brand" href="#/">
          <span className="brand-mark">S</span>
          <span className="brand-copy">
            <strong>Senton</strong>
            <small>Elektronika a spotrebiče</small>
          </span>
        </a>

        <div className="apple-search">
          <input type="search" placeholder="Hľadať produkty..." aria-label="Hľadať produkty" />
        </div>

        <nav className="apple-nav">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className={route === item.route ? "active" : ""}>
              {item.label}
            </a>
          ))}
          <a href="#/kontakt" className={route === "kontakt" ? "active" : ""}>
            Kontakt
          </a>
          <a href="#/product" className="apple-cart-link">
            Košík
          </a>
        </nav>
      </div>
    </header>
  );
}
