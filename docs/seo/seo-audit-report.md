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
| Unknown URLs | Returned status 200 with `noindex`, not a true 404 | Fixed: `404.html` is served with status 404 |
| Privacy policy | Published as a placeholder with `noindex` | Open: needs final wording |
| Our Work | No projects or client examples shown | Open: needs real work |

Core Web Vitals and Search Console data were not measured.

## Page and keyword map

Updated 15 December 2026 from `seo/HD_Nexora_SEO_Implementation_Master.csv`.

| Page | Primary keyword | Supporting keyword | Links to |
| --- | --- | --- | --- |
| `/` | digital marketing company in Coimbatore | digital marketing agency in Coimbatore | All seven services |
| `/services/seo-services/` | SEO services | SEO company | Local SEO, Website Development |
| `/services/local-seo/` | local SEO services | Google Business Profile optimisation | SEO, Google Ads |
| `/services/social-media-marketing/` | social media marketing agency | social media marketing services | Meta Ads, Local SEO |
| `/services/google-ads-management/` | Google Ads management | | Meta Ads, SEO |
| `/services/meta-ads-management/` | Meta Ads management | | Social Media, Google Ads |
| `/services/website-development/` | website development company | web development services | SEO, Google Ads |
| `/services/product-photography/` | product photography services | | Social Media, Website Development |

H1s follow the pattern "service + in Coimbatore" used by competing local pages, so they differ from the CSV plan.

The earlier root-level service URLs redirect to these pages.

Google Ads and Meta Ads are P2 in the CSV. Both are existing services, so their pages were opened to search engines on 15 December 2026. Keyword demand for the two exact phrases is still unmeasured.

Not published, because the service has not been confirmed as offered: Business Growth Consulting, WhatsApp Catalogue & Order System, Business Automation.

Left out of the CSV wording: conversion tracking (not confirmed as a deliverable) and portfolio sections (no projects to show yet).

## After publishing

1. Submit the sitemap again in Google Search Console and request indexing for the seven service pages.
2. Export Queries and Pages after four to eight weeks, then adjust titles and content using real data.
