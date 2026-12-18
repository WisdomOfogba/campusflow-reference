# Source policies (observed 2026-12-18 during infrastructure setup)

| Source | Licence for assets | Automated access observed | How to use it |
| --- | --- | --- | --- |
| Dribbble (dribbble.com) | Shots are the designers' copyright. Terms §7 prohibit "copying, distributing, or disclosing any part of the Website … including … automated or non-automated scraping". | Bot challenge (HTTP 202, empty body) for scripted clients. | Reference only: record URL, designer and your own description. Do not download shots. A human may browse and take private notes. |
| Unsplash (unsplash.com) | Unsplash License: free, commercial use, modification allowed, attribution appreciated; cannot be sold unaltered or used to build a competing service. Unsplash+ images are paid — exclude. | Anubis anti-AI challenge (HTTP 401). robots.txt disallows `/photos/*/download`. API requires a key (`Authorization: Client-ID …`) and its guidelines require hotlinking for API apps. | A human downloads from the photo page and records the page URL + photographer; or use the official API with a key if hotlinking is acceptable. |
| Pexels (pexels.com) | Pexels License: free, commercial use, modification allowed; no attribution required (appreciated). | Website returns HTTP 403 to scripted clients. API (`api.pexels.com`) needs a key in the `Authorization` header (raw key, no prefix). | A human downloads from the photo page, or use the API with a key added to the environment's network secrets. |
| Wikimedia Commons | Per-file (CC0, PD, CC BY, CC BY-SA). Attribution required for BY/BY-SA. | API rate-limited this environment (HTTP 429). | Use the API with a descriptive User-Agent when not throttled; record author + licence per file. |
| Openverse (api.openverse.org) | Aggregates CC/PD media; licence per item. | Anonymous requests throttled; registration required. | Register for an API key before automated use. |
| Aceternity UI registry | Aceternity licence (free components usable in end products; no redistribution as a library). | Registry JSON allowed by robots.txt. | See `campusflow-design/references/aceternity-adoption.md`. |
| Heroicons | MIT (Tailwind Labs). | npm. | Install `@heroicons/react`; never copy SVGs by hand. |
| Google Fonts (via `next/font/google`) | SIL OFL 1.1 for the fonts we use. | Allowed. | Load through `next/font`; no font files committed. |
