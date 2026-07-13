"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "sq" | "en";

type Dict = Record<string, { sq: string; en: string }>;

export const DICT: Dict = {
  "nav.home": { sq: "Ballina", en: "Home" },
  "nav.properties": { sq: "Pronat", en: "Properties" },
  "nav.buy": { sq: "Bli", en: "Buy" },
  "nav.rent": { sq: "Qira", en: "Rent" },
  "nav.agents": { sq: "Agjentët", en: "Agents" },
  "nav.about": { sq: "Rreth nesh", en: "About" },
  "nav.contact": { sq: "Kontakti", en: "Contact" },
  "nav.admin": { sq: "Admin", en: "Admin" },

  "cta.viewAll": { sq: "Shiko të gjitha", en: "View all" },
  "cta.viewDetails": { sq: "Detajet", en: "View details" },
  "cta.search": { sq: "Kërko", en: "Search" },
  "cta.contactAgent": { sq: "Kontakto agjentin", en: "Contact agent" },
  "cta.send": { sq: "Dërgo", en: "Send" },
  "cta.getInTouch": { sq: "Na kontaktoni", en: "Get in touch" },
  "cta.exploreProperties": { sq: "Shfleto pronat", en: "Explore properties" },
  "cta.loadMore": { sq: "Ngarko më shumë", en: "Load more" },

  "hero.title": { sq: "Gjeni shtëpinë tuaj të ardhshme në Prishtinë", en: "Find your next home in Prishtina" },
  "hero.subtitle": {
    sq: "Prona të përzgjedhura për shitje dhe qira — banesa, shtëpi, zyre dhe lokale në lokacionet më të mira.",
    en: "Curated properties for sale and rent — apartments, houses, offices and commercial spaces in the best locations.",
  },

  "search.type": { sq: "Lloji", en: "Type" },
  "search.listing": { sq: "Shitje / Qira", en: "Sale / Rent" },
  "search.location": { sq: "Lokacioni", en: "Location" },
  "search.any": { sq: "Të gjitha", en: "Any" },
  "search.minPrice": { sq: "Çmimi min", en: "Min price" },
  "search.maxPrice": { sq: "Çmimi max", en: "Max price" },
  "search.beds": { sq: "Dhoma", en: "Beds" },
  "search.keyword": { sq: "Fjalë kyçe...", en: "Keyword..." },
  "search.results": { sq: "prona", en: "properties" },
  "search.noResults": { sq: "Nuk u gjet asnjë pronë", en: "No properties found" },
  "search.noResultsHint": { sq: "Provoni të ndryshoni filtrat.", en: "Try adjusting your filters." },
  "search.sort": { sq: "Rendit", en: "Sort" },
  "search.clear": { sq: "Pastro filtrat", en: "Clear filters" },
  "search.filters": { sq: "Filtrat", en: "Filters" },

  "sort.newest": { sq: "Më të rejat", en: "Newest" },
  "sort.priceAsc": { sq: "Çmimi ↑", en: "Price: low to high" },
  "sort.priceDesc": { sq: "Çmimi ↓", en: "Price: high to low" },
  "sort.areaDesc": { sq: "Sipërfaqja", en: "Largest area" },

  "listing.forSale": { sq: "Në shitje", en: "For sale" },
  "listing.forRent": { sq: "Me qira", en: "For rent" },
  "status.available": { sq: "E lirë", en: "Available" },
  "status.sold": { sq: "E shitur", en: "Sold" },
  "status.rented": { sq: "E lëshuar", en: "Rented" },

  "prop.overview": { sq: "Përmbledhje", en: "Overview" },
  "prop.features": { sq: "Karakteristikat", en: "Features" },
  "prop.details": { sq: "Detajet", en: "Details" },
  "prop.location": { sq: "Lokacioni", en: "Location" },
  "prop.bedrooms": { sq: "Dhoma gjumi", en: "Bedrooms" },
  "prop.bathrooms": { sq: "Banjo", en: "Bathrooms" },
  "prop.area": { sq: "Sipërfaqja", en: "Area" },
  "prop.floor": { sq: "Kati", en: "Floor" },
  "prop.parking": { sq: "Parking", en: "Parking" },
  "prop.year": { sq: "Viti", en: "Year built" },
  "prop.furnished": { sq: "I mobiluar", en: "Furnished" },
  "prop.energy": { sq: "Klasa energjetike", en: "Energy class" },
  "prop.similar": { sq: "Prona të ngjashme", en: "Similar properties" },
  "prop.nearby": { sq: "Afër këtu", en: "Nearby" },
  "prop.agent": { sq: "Agjenti", en: "Agent" },
  "prop.yes": { sq: "Po", en: "Yes" },
  "prop.no": { sq: "Jo", en: "No" },
  "prop.ref": { sq: "Referenca", en: "Reference" },

  "form.name": { sq: "Emri", en: "Name" },
  "form.email": { sq: "Email", en: "Email" },
  "form.phone": { sq: "Telefoni", en: "Phone" },
  "form.message": { sq: "Mesazhi", en: "Message" },
  "form.sent": { sq: "Faleminderit! Do t’ju kontaktojmë së shpejti.", en: "Thank you! We'll be in touch shortly." },
  "form.error": { sq: "Ndodhi një gabim. Provoni përsëri.", en: "Something went wrong. Please try again." },
  "form.interested": { sq: "Jam i interesuar për këtë pronë...", en: "I'm interested in this property..." },

  "home.featured": { sq: "Prona të veçuara", en: "Featured properties" },
  "home.featuredSub": { sq: "Përzgjedhja jonë e pronave premium", en: "Our handpicked selection of premium listings" },
  "home.latest": { sq: "Ofertat më të reja", en: "Latest listings" },
  "home.browse": { sq: "Shfleto sipas llojit", en: "Browse by type" },
  "home.whyus": { sq: "Pse Avison", en: "Why Avison" },
  "home.stats.listings": { sq: "Prona aktive", en: "Active listings" },
  "home.stats.clients": { sq: "Klientë të kënaqur", en: "Happy clients" },
  "home.stats.years": { sq: "Vite përvojë", en: "Years of experience" },
  "home.stats.areas": { sq: "Lagje", en: "Neighborhoods" },
  "home.testimonials": { sq: "Çfarë thonë klientët", en: "What clients say" },

  "about.title": { sq: "Rreth Avison Real Estate", en: "About Avison Real Estate" },
  "about.lead": {
    sq: "Ne ndihmojmë njerëzit të gjejnë hapësirën e duhur në Prishtinë — me përkushtim, transparencë dhe njohuri lokale.",
    en: "We help people find the right space in Prishtina — with dedication, transparency and local expertise.",
  },
  "contact.title": { sq: "Na kontaktoni", en: "Contact us" },
  "contact.lead": { sq: "Jemi këtu për t’ju ndihmuar. Na shkruani ose telefononi.", en: "We're here to help. Message or call us." },
  "agents.title": { sq: "Ekipi ynë", en: "Our team" },
  "agents.lead": { sq: "Agjentë me përvojë, të gatshëm t’ju ndihmojnë.", en: "Experienced agents ready to help you." },

  "footer.tagline": { sq: "Partneri juaj i besueshëm në patundshmëri.", en: "Your trusted real estate partner." },
  "footer.quick": { sq: "Lidhje të shpejta", en: "Quick links" },
  "footer.contact": { sq: "Kontakti", en: "Contact" },
  "footer.rights": { sq: "Të gjitha të drejtat e rezervuara.", en: "All rights reserved." },
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: string) => string }>({
  lang: "sq",
  setLang: () => {},
  t: (k) => k,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("sq");
  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("avison_lang")) as Lang | null;
    if (saved === "sq" || saved === "en") setLangState(saved);
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("avison_lang", l);
  };
  const t = (k: string) => DICT[k]?.[lang] ?? k;
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
