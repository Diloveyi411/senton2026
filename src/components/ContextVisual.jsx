import React from "react";

const assetRules = [
  { test: /práčka|sušič/i, src: "/assets/washer.svg" },
  { test: /sporák|rúra|electrolux kod|whirlpool akz|bosch hbg|aeg/i, src: "/assets/oven.svg" },
  { test: /varná doska|indukč|doska|eiv/i, src: "/assets/hob.svg" },
  { test: /digestor/i, src: "/assets/hood.svg" },
  { test: /umývačka/i, src: "/assets/dishwasher.svg" },
  { test: /chladnič|mraznič/i, src: "/assets/fridge.svg" },
  { test: /kávovar/i, src: "/assets/coffee.svg" },
  { test: /televíz|tv/i, src: "/assets/tv.svg" },
  { test: /audio|slúchad|reproduktor/i, src: "/assets/speaker.svg" },
  { test: /mapa|košice|kontakt/i, src: "/assets/map.svg" },
  { test: /recenzi|heureka|hodnoten/i, src: "/assets/service.svg" },
  { test: /kuchyň|projekt|partner|návrh|checklist/i, src: "/assets/blueprint.svg" }
];

function resolveAsset(label = "") {
  const found = assetRules.find((rule) => rule.test.test(label));
  return found ? found.src : "/assets/blueprint.svg";
}

export function ContextVisual({ label, alt, variant = "card", dark = false }) {
  const className = [
    "apple-context-visual-frame",
    `apple-context-visual-${variant}`,
    dark ? "apple-context-visual-dark" : ""
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
      <img className="apple-context-visual" src={resolveAsset(label)} alt={alt || label} />
    </div>
  );
}
