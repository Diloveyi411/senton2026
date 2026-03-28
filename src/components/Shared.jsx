import React from "react";

export function SectionHeading({ eyebrow, title, narrow = false }) {
  return (
    <div className={`section-heading${narrow ? " narrow" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  );
}

export function TrustPills({ items }) {
  return (
    <ul className="trust-inline">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function CheckList({ items }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
