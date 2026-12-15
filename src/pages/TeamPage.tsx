import { Link } from "react-router-dom";

import FinalCta from "../components/sections/FinalCta";
import { services, team } from "../constants/content";
import { SITE_URL } from "../constants/seo";

const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE_URL}/our-team`,
  mainEntity: {
    "@type": "ProfessionalService",
    name: "HD NEXORA WEBTEC",
    url: `${SITE_URL}/`,
    employee: team.map((member) => ({
      "@type": "Person",
      name: member.fullName,
      alternateName: member.name,
      jobTitle: member.jobTitle,
      worksFor: { "@type": "Organization", name: "HD NEXORA WEBTEC", url: `${SITE_URL}/` },
    })),
  },
});

const TeamPage = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />

    <section className="site-section service-hero">
      <div className="site-container">
        <nav aria-label="Breadcrumb" className="service-breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Our Team</span>
        </nav>
        <h1 className="agency-hero-title">{team.map((member) => member.fullName).join(" & ")}</h1>
        <div className="agency-hero-description">
          <p>
            Meet the team behind HD NEXORA WEBTEC, a digital marketing company in Coimbatore that also designs and
            builds websites.
          </p>
        </div>
      </div>
    </section>

    <section className="site-section">
      <div className="site-container service-details">
        {team.map((member) => (
          <div key={member.fullName}>
            <h2 className="section-title">{member.fullName}</h2>
            <p className="section-lead mt-5">{member.role}</p>
            <p className="section-lead mt-5">{member.bio}</p>
          </div>
        ))}
        <div>
          <h2 className="section-title">What We Do at HD NEXORA WEBTEC</h2>
          <ul className="section-lead mt-5 list-disc space-y-2 pl-6">
            {services.map((service) => (
              <li key={service.path}>
                <Link to={service.path} className="text-link">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <FinalCta />
  </>
);

export default TeamPage;
