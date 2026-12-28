# Daily content queue

The daily SEO run takes the first row with Status `todo`, does it, runs `npm run content:qa` and `npm run build`, opens one pull request and sets the row to `done` (or `blocked` with the reason). Rows marked `needs-input` wait for a file in `docs/inputs/`.

## Why tier 2, 3 and 4 cities

- Livspace, HomeLane and DesignCafe sell through experience centres. HomeLane and DesignCafe together list 100 centres in 43 cities (Nov 2026 press release), so most of India has no branded studio nearby.
- In smaller cities the first page of Google for "interior designer in {city}" is mostly directories (IndiaMART, Houzz, listicles) and thin local sites. Branded pages there are templated: HomeLane's Ranchi page reuses Mumbai and Bengaluru projects and footer link lists.
- 2BHK Interiors designs online at one published fee (₹50–70 per sq ft of carpet area) in every city. Each city guide now shows that fee and how online design works, which no competitor page does.

## Rules for new city pages

- Only cities with real, sourced local facts (IMD climate normals, Census 2011, the city's own geography or history) and at least 8 city-specific facts, as the QA gates require.
- No page for a town whose only local content would be its name. Tier 4 towns are covered by their state hub until there is search demand and something real to say.
- Never claim an office, team or project in a city where there is none. Images are captioned as 3D visualisations.

| Day | Status | Type | City or page | Notes |
| --- | --- | --- | --- | --- |
| 1 | done | Tool | /interior-design/2bhk-interior-cost-calculator/ | Design fee calculator, linked from every guide and the footer |
| 2 | done | City | Ranchi, Jamshedpur | Jharkhand, new state |
| 3 | done | City | Raipur | Chhattisgarh, new state |
| 4 | done | City | Bhubaneswar | Odisha, new state |
| 5 | done | City | Dehradun | Uttarakhand, new state |
| 6 | todo | City | Varanasi | UP; IMD normals and Census on the city's Wikipedia page |
| 7 | todo | City | Prayagraj | UP |
| 8 | todo | City | Gorakhpur | UP; search results are directories only |
| 9 | todo | City | Guwahati | Assam, new state; very wet climate |
| 10 | todo | City | Siliguri | West Bengal |
| 11 | todo | City | Gaya | Bihar |
| 12 | todo | City | Dhanbad | Jharkhand; Wikipedia climate table lacks 1991–2020 normals, find another IMD source |
| 13 | todo | City | Jabalpur | MP |
| 14 | todo | City | Gwalior | MP |
| 15 | todo | City | Udaipur | Rajasthan |
| 16 | todo | City | Jodhpur | Rajasthan |
| 17 | todo | City | Mysore | Karnataka; near the Bengaluru studio |
| 18 | todo | City | Mangalore | Karnataka |
| 19 | todo | City | Madurai | Tamil Nadu |
| 20 | todo | City | Thiruvananthapuram | Kerala |
| 21 | todo | City | Vijayawada | Andhra Pradesh |
| 22 | todo | City | Warangal | Telangana |
| 23 | todo | City | Amritsar | Punjab |
| 24 | todo | City | Jammu | J&K, new state |
| 25 | todo | Hub | State hubs | Add a short "online design from anywhere in {state}" section to each state hub for towns without a guide |
| 26 | needs-input | Page | /interior-designer-fees/ | Needs docs/inputs/pricing.md if fees by stage or room are to be shown |
| 27 | needs-input | Case study | /portfolio/{project}/ | Needs photos, scope and the client's consent |
| 28 | todo | Refresh | Nashik, Panvel | Already rank on page one; check titles and FAQs |
| 29 | todo | Review | All city guides | Fix any QA warnings; check the nearby-city links after new guides |
| 30 | todo | Review | Search Console | Rewrite titles with high impressions and low click rate; plan the next 30 |
