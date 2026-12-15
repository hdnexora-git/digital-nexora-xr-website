import { Link } from "react-router-dom";

import FaqList from "../components/sections/FaqList";
import FinalCta from "../components/sections/FinalCta";
import SectionIntro from "../components/sections/SectionIntro";
import { SITE_URL } from "../constants/seo";
import { servicePages, type ServicePageContent } from "../constants/servicePages";
import { useConsultation } from "../hooks/useConsultation";

const structuredData = (page: ServicePageContent) =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: page.name,
        serviceType: page.name,
        description: page.metaDescription,
        url: `${SITE_URL}${page.path}`,
        provider: { "@type": "ProfessionalService", name: "HD NEXORA WEBTEC", url: `${SITE_URL}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: page.name, item: `${SITE_URL}${page.path}` },
        ],
      },
    ],
  });

const ServicePage = ({ page }: { page: ServicePageContent }) => {
  const openConsultation = useConsultation();
  const related = page.related.flatMap(({ path, note }) => {
    const other = servicePages.find((service) => service.path === path);
    return other ? [{ path, note, name: other.name }] : [];
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(page) }} />

      <section className="site-section service-hero">
        <div className="site-container">
          <nav aria-label="Breadcrumb" className="service-breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{page.name}</span>
          </nav>
          <h1 className="agency-hero-title">{page.h1}</h1>
          <div className="agency-hero-description">
            {page.intro.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <button type="button" className="agency-button-primary mt-8" onClick={() => openConsultation(page.name)}>
            {page.cta} <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container">
          <SectionIntro eyebrow="What's Included" title={page.includesTitle} lead={page.includesLead} />
          <div className="card-grid card-grid-4">
            {page.includes.map((item) => (
              <article key={item.title} className="info-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container service-details">
          {page.details.map((detail) => (
            <div key={detail.title}>
              <h2 className="section-title">{detail.title}</h2>
              {detail.paragraphs.map((text) => (
                <p key={text} className="section-lead mt-5">
                  {text}
                </p>
              ))}
            </div>
          ))}
          <div>
            <h2 className="section-title">Related Services</h2>
            {related.map((other) => (
              <p key={other.path} className="section-lead mt-5">
                <Link to={other.path} className="text-link">
                  {other.name}
                </Link>
                : {other.note}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container">
          <SectionIntro eyebrow="FAQ" title={`${page.name} Questions`} />
          <FaqList faqs={page.faqs} />
        </div>
      </section>

      <FinalCta />
    </>
  );
};

export default ServicePage;
