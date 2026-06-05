# Pokédex Search 

> Built by **Jacopo Carassai** - A full-stack Pokémon search experience built with **Next.js** and the **Coveo AI-Relevance Platform** — demonstrating semantic search, AI-powered faceting, and generative answering on a custom-indexed dataset.

---

## 🔴 Live Demo

👉 **[https://pokemon-search-bdbfw4l9e-jacopo88s-projects.vercel.app/](https://pokemon-search-bdbfw4l9e-jacopo88s-projects.vercel.app/)**

---


## 🏗️ Architecture

```
pokemon-search/
├── app/
│   ├── page.tsx                    # Main search page
│   ├── layout.tsx                  # Root layout with Press Start 2P font
│   └── pokemon/[name]/page.tsx     # Dynamic Pokémon detail page
├── components/
│   ├── CoveoEngine.ts              # Singleton engine + field registration + initial search
│   ├── SearchBox.tsx               # Search input with query suggestions
│   ├── ResultList.tsx              # Result cards with image, type badges, generation
│   ├── Facets.tsx                  # Type + Generation facets
│   ├── Pager.tsx                   # Pagination with first/last/prev/next
│   ├── Sort.tsx                    # Sort by relevance, name, generation
│   └── GeneratedAnswer.tsx         # Coveo RGA component (ready, pending activation)
└── utils/
    └── pokemonType.ts              # Type → emoji + official colour mappings
```

---

## ⚙️ Coveo Configuration

### Source
- **Type:** Sitemap
- **Starting URL:** `https://pokemondb.net/pokedex/national`
- **Inclusion rule (regex):** `.*\/pokedex\/[a-z0-9-]+$`
- **Exclusions:** `/pokedex/all`, `/pokedex/game`, `/mechanic/`, `/egg-group/`, `/sprites-gallery`

### Web Scraping — Custom Metadata Extracted
| Field | XPATH Selector | Purpose |
|---|---|---|
| `pokemontype` | `(//table[contains(@class,'vitals-table')])[1]//tr[th[text()='Type']]//a[contains(@class,'type-icon')]/text()` | Type facet |
| `pokemongeneration` | `(//main/p//abbr/text())[1]` | Generation facet + display |
| `pokemonimage` | `(//div[contains(@class,'tabset-basics')]//img)[1]/@src` | Artwork URL |
| `pokemonnumber` | `(//table[contains(@class,'vitals-table')])[1]//tr[th[contains(text(),'National')]]/td/strong/text()` | Pokédex number |
| `pokemonspecies` | `(//table[contains(@class,'vitals-table')])[1]//tr[th[text()='Species']]/td/text()` | Species name |
| `pokemonheight` | `(//table[contains(@class,'vitals-table')])[1]//tr[th[text()='Height']]/td/text()` | Height |
| `pokemonweight` | `(//table[contains(@class,'vitals-table')])[1]//tr[th[text()='Weight']]/td/text()` | Weight |
| `pokemonabilities` | `(//table[contains(@class,'vitals-table')])[1]//tr[th[text()='Abilities']]//a/text()` | Abilities |

### Custom Fields Created
All fields created under **Content → Fields** with appropriate Facet/Multi-value/Sortable flags:

| Field | Type | Facet | Multi-value | Sortable |
|---|---|---|---|---|
| `pokemontype` | String | ✅ | ✅ | — |
| `pokemongeneration` | String | ✅ | — | ✅ |
| `pokemonimage` | String | — | — | — |
| `pokemonnumber` | String | — | — | — |
| `pokemonspecies` | String | — | — | — |
| `pokemonheight` | String | — | — | — |
| `pokemonweight` | String | — | — | — |
| `pokemonabilities` | String | — | — | — |

### ML Models
- **Query Suggestions** model created and associated with the default pipeline

---

## 🚀 Running Locally

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/pokemon-search.git
cd pokemon-search

# Install dependencies
npm install

# Add environment variables
cp .env.example .env.local
# Fill in your NEXT_PUBLIC_COVEO_ORG_ID and NEXT_PUBLIC_COVEO_API_KEY

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔑 Environment Variables

Create a `.env.local` file in the root:

```
NEXT_PUBLIC_COVEO_ORG_ID=your_org_id
NEXT_PUBLIC_COVEO_API_KEY=your_api_key
```

> ⚠️ Never commit `.env.local` to Git — it's already in `.gitignore`

---

## 🧠 Technical Decisions

**Why Headless over Atomic?**
Headless gives full control over the UI — every component is custom React with a consistent Pokemon-themed design system. Atomic would have been faster to scaffold but limited in customisation. As a Senior SE, demonstrating comfort with the lower-level API felt more appropriate.

**Why a Sitemap source over a Push source?**
pokemondb.net doesn't expose a proper sitemap.xml, so the Sitemap source was configured with the National Pokédex page as the entry point and a regex inclusion rule to ensure only individual Pokémon pages are indexed. A Push source via PokéAPI was considered but the Sitemap approach better demonstrates real-world crawling configuration challenges.

**Why XPATH over CSS for web scraping?**
CSS selectors extract full HTML elements. XPATH with `text()` and `/@src` extractors return just the value — essential for clean facet data (e.g. `"Grass"` not `<a class="type-icon type-grass">Grass</a>`).

**Type-coloured result cards**
Each result card has a left accent stripe and the detail page header takes the official colour of the Pokémon's primary type — using the canonical type colour palette from the Pokémon games.

---

## 📦 Tech Stack

| | |
|---|---|
| Framework | Next.js 15 (App Router) |
| Search | Coveo Headless `@coveo/headless` |
| Language | TypeScript |
| Styling | Inline styles + CSS variables + Tailwind (layout) |
| Font | Press Start 2P (Google Fonts) — pixel art aesthetic |
| Deployment | Vercel |

---

## 🔮 What's Next (given more time)

- **CRGA live demo** — GeneratedAnswer component is built and ready; waiting for org-level activation
- **Passage Retrieval API** — POV: grounding LLM answers in the Pokédex catalog for complex queries like *"what's the best counter for a Dragon-type?"*
- **Relevance tuning** — boost legendary Pokémon for queries like "strongest" or "rarest"
- **Personalisation** — track clicked Pokémon and surface related types/generations

---

*Coveo Pokémon Challenge — Jacopo Carassai — June 2026*