import { Seo, Hero, Section, Steps, Cta } from '../components/Parts.jsx'
import { BRAND, LEGAL, RC, ADDR, breadcrumbLd } from '../data/site.js'
import { company } from '../data/company.js'

const crumbs = [['/', 'Home'], ['/about/', 'About us']]

export default function About() {
  return (
    <>
      <Seo path="/about/" title={`About Us | ${BRAND}`}
        desc={`${LEGAL} (RC ${RC}) builds swimming pools and buildings across Nigeria. Who we are, how we work and what we stand for.`}
        ld={[breadcrumbLd(crumbs), { '@context': 'https://schema.org', '@type': 'AboutPage', name: `About ${BRAND}`, url: 'https://elevenbsitesense.com/about/', about: { '@id': `${company.websiteUrl}/#business` } }]} />
      <Hero h1={`About ${BRAND}`} p={company.missionBrief} crumbs={crumbs} slug="swimming-pool-construction" />
      <Section>
        <div className="about-intro">
          <h2>Who we are</h2>
          {company.description.map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}
        </div>
      </Section>
      <section className="sand-section"><div className="w">
        <div className="grid assurance-grid">
          <div className="card"><h3>Our mission</h3><p>{company.mission}</p></div>
          <div className="card"><h3>Our goal</h3><p>{company.goal}</p></div>
        </div>
      </div></section>
      <Section alt>
        <h2>Why clients choose us</h2>
        <ul className="tick about-strengths">{company.strengths.map((s) => <li key={s}>{s}</li>)}</ul>
      </Section>
      <Section>
        <h2>Company details</h2>
        <dl className="company-facts">
          <div><dt>Registered name</dt><dd>{LEGAL}</dd></div>
          <div><dt>CAC registration</dt><dd>RC {RC}</dd></div>
          <div><dt>Registered</dt><dd>{company.registrationDate}</dd></div>
          <div><dt>Office</dt><dd>{ADDR}, Nigeria</dd></div>
          <div><dt>Where we work</dt><dd>{company.serviceArea}</dd></div>
        </dl>
      </Section>
      <Section alt><h2>How a project works</h2><Steps /></Section>
      <Cta heading="Let's talk about your project" />
    </>
  )
}
