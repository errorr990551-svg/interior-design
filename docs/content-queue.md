# Daily content queue

The daily SEO run takes the first row with Status `todo`, does it, opens a pull request and sets the row to `done` (or `blocked` with a reason).
Rows marked `needs-input` wait until the input named in Notes exists in `docs/inputs/`. The full plan and the daily prompt are in the 2BHK plan doc (Dec 11, 2026).

Locality URLs use the city-guide pipeline: `/interior-design/karnataka/bengaluru/{locality}/`.

| Day | Status | Type | URL | Target keyword | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | todo | New page | /2bhk-interior-design-cost-bangalore/ | 2bhk interior design cost bangalore | Rupee ranges per room, 1,000 sq ft worked example, design fee vs execution, every figure sourced and dated |
| 2 | todo | Improve | / | 2bhk interior design bangalore | Price section linking Day 1, FAQ refresh |
| 3 | todo | New page | /interior-design/karnataka/bengaluru/ | interior design bangalore guide | Run Bengaluru through the city pipeline and publish it |
| 4 | needs-input | New page | /interior-designer-fees-bangalore/ | interior designer fees bangalore | Needs docs/inputs/pricing.md (the studio's own fees) |
| 5 | todo | Code | scripts/content | n/a | Extend build.mjs, qa.mjs and queue for locality pages under a city |
| 6 | todo | Locality | /interior-design/karnataka/bengaluru/whitefield/ | 2bhk interior design whitefield | |
| 7 | todo | Tool | /2bhk-interior-budget-calculator/ | 2bhk interior cost calculator | Static JS: BHK, carpet area, finish level, scope; result opens the consultation form |
| 8 | todo | Locality | /interior-design/karnataka/bengaluru/sarjapur-road/ | interior designer sarjapur road | |
| 9 | todo | Improve | /services/3d-visualisation/ | 3d interior design cost per room | Fee range only if docs/inputs/pricing.md exists |
| 10 | todo | New page | /2bhk-floor-plan-ideas/ | 2bhk floor plan ideas | 900, 1,050 and 1,200 sq ft layouts from the studio's own 2D drawings |
| 11 | todo | Locality | /interior-design/karnataka/bengaluru/hsr-layout/ | interior designer hsr layout | |
| 12 | todo | Improve | /services/2d-space-planning/ | 2d floor plan for 2bhk | Link from Day 10 |
| 13 | needs-input | Case study | /portfolio/{project}/ | 2bhk interior whitefield | Needs docs/inputs/case-studies/ (photos, scope, timeline, client consent) |
| 14 | todo | Locality | /interior-design/karnataka/bengaluru/electronic-city/ | interior designer electronic city | |
| 15 | todo | Improve | /services/online-interior-design/ | online interior design india | Point every out-of-state city guide CTA here |
| 16 | todo | Locality | /interior-design/karnataka/bengaluru/bellandur/ | interior designer bellandur | |
| 17 | todo | New page | /new-flat-interior-checklist-bangalore/ | new flat interior checklist | Downloadable checklist as an email lead magnet |
| 18 | todo | Locality | /interior-design/karnataka/bengaluru/hebbal/ | interior designer hebbal | |
| 19 | todo | New page | /2bhk-storage-and-wardrobe-ideas/ | 2bhk wardrobe design ideas | |
| 20 | todo | Locality | /interior-design/karnataka/bengaluru/marathahalli/ | interior designer marathahalli | |
| 21 | todo | New page | /bwp-vs-mr-plywood-bangalore/ | bwp vs mr plywood | Builds on the homepage materials section |
| 22 | todo | Locality | /interior-design/karnataka/bengaluru/koramangala/ | interior designer koramangala | |
| 23 | todo | New page | /2bhk-vastu-interior-tips/ | 2bhk vastu tips | |
| 24 | todo | Locality | /interior-design/karnataka/bengaluru/jp-nagar/ | interior designer jp nagar | |
| 25 | needs-input | Project | /interior-design/karnataka/bengaluru/{locality}/{project}/ | {project} 2bhk interior | Needs docs/inputs/projects.md (which apartment project, its public floor plan) |
| 26 | todo | Locality | /interior-design/karnataka/bengaluru/thanisandra/ | interior designer thanisandra | |
| 27 | todo | Refresh | /interior-design/maharashtra/nashik/ and /panvel/ | interior design nashik | Already rank; add a cost section and the online design CTA |
| 28 | todo | Locality | /interior-design/karnataka/bengaluru/indiranagar/ | interior designer indiranagar | |
| 29 | todo | New page | /3bhk-interior-design-cost-bangalore/ | 3bhk interior design cost bangalore | Mirrors Day 1 |
| 30 | todo | Review | all pages | n/a | Search Console: rewrite titles with high impressions and low CTR; plan the next 30 |
