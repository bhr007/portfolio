import { PORTFOLIO_DATA } from "@/data/portfolio-data";

export default function JsonLd() {
  const skillsList = PORTFOLIO_DATA.skills.flatMap(s => s.items);
  const researchTopics = [PORTFOLIO_DATA.research.title, "Protein Stability Prediction", "Machine Learning"];
  const knowsAbout = Array.from(new Set([...skillsList, ...researchTopics]));

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": PORTFOLIO_DATA.personal.name,
    "jobTitle": PORTFOLIO_DATA.personal.title,
    "description": PORTFOLIO_DATA.personal.bio,
    "email": PORTFOLIO_DATA.personal.email,
    "url": "https://bahar-007.vercel.app",
    "image": "https://bahar-007.vercel.app/bahar-portrait.jpg",
    "sameAs": [
      PORTFOLIO_DATA.personal.github,
      PORTFOLIO_DATA.personal.linkedin
    ],
    "knowsAbout": knowsAbout,
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": `${PORTFOLIO_DATA.personal.name} Portfolio`,
    "url": "https://bahar-007.vercel.app"
  };

  const jsonLdData = {
    "@context": "https://schema.org",
    "@graph": [personSchema, websiteSchema]
  };

  const jsonString = JSON.stringify(jsonLdData).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonString }}
    />
  );
}
