# HD Nexora SEO audit and implementation report

Date: 14 December 2026. Site: https://www.hdnexora.in/ (React 18, Vite 7, hosted on Vercel).

## Findings before the changes

| Area | Finding | Action |
| --- | --- | --- |
| Service pages | None. One homepage tried to cover six services. | Added six service pages |
| Homepage H1 | A slogan, with no service or location | Now names the service and city; the slogan moved above it |
| Titles and descriptions | Unique on indexable pages; homepage description about 190 characters | Rewritten to 155 characters; unique on every new page |
| Internal links | Footer services all linked to the same homepage section | Homepage and footer now link to each service page |
| Prerendering | Working for public pages | New pages are prerendered too |
| Canonicals | Correct; non-www redirects to www | Self-referencing canonicals on new pages |
| Sitemap and robots.txt | Valid | Six pages added to the sitemap |
| Structured data | ProfessionalService on the site | Added Service and BreadcrumbList to service pages |
| Image ALT text | Only decorative logo and icon images, with the name beside them; empty ALT is correct | None needed |
| Unknown URLs | Return status 200 with `noindex`, not a true 404 | Open |
| Privacy policy | Published as a placeholder with `noindex` | Open: needs final wording |
| Our Work | No projects or client examples shown | Open: needs real work |

Core Web Vitals and Search Console data were not measured.

## Page and keyword map

| Page | Primary topic | Links to |
| --- | --- | --- |
| `/` | Digital Marketing Agency in Coimbatore | All six services |
| `/seo-services-coimbatore` | SEO Company in Coimbatore (includes technical and on-page SEO) | Local SEO, Website Development |
| `/local-seo-coimbatore` | Local SEO Services in Coimbatore | SEO, Google Ads |
| `/social-media-marketing-coimbatore` | Social Media Marketing in Coimbatore | Meta Ads, Local SEO |
| `/google-ads-management-coimbatore` | Google Ads Agency in Coimbatore | Meta Ads, SEO |
| `/meta-ads-management-coimbatore` | Meta Ads Management in Coimbatore | Social Media, Google Ads |
| `/website-development-coimbatore` | Website Development Company in Coimbatore | SEO, Google Ads |

`keyword-mapping.csv` lists the 25 priority keywords for the live pages. Search volume, difficulty, CPC
and position are left out because no verified figures are available.

## After publishing

1. Submit the sitemap again in Google Search Console and request indexing for the six new pages.
2. Export Queries and Pages after four to eight weeks, then adjust titles and content using real data.
