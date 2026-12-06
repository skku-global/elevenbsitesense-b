import { Seo, Hero, Section } from '../components/Parts.jsx'
import { BRAND, LEGAL, RC, ADDR, EMAIL, PHONES, breadcrumbLd } from '../data/site.js'

const crumbs = [['/', 'Home'], ['/privacy-policy/', 'Privacy policy']]
const UPDATED = '6 December 2026'

export default function Privacy() {
  return (
    <>
      <Seo path="/privacy-policy/" title={`Privacy Policy | ${BRAND}`}
        desc={`How ${BRAND} collects, uses and protects the personal information you share through our website and enquiry form.`}
        ld={[breadcrumbLd(crumbs)]} />
      <Hero h1="Privacy policy" p={`Last updated ${UPDATED}.`} crumbs={crumbs} buttons={false} />
      <Section>
        <div className="legal-text">
          <p>{LEGAL} (RC {RC}), "we", runs elevenbsitesense.com. This policy explains what personal information we collect, why, and the choices you have. We follow the Nigeria Data Protection Act 2023.</p>

          <h2>What we collect</h2>
          <ul>
            <li><strong>Enquiry details</strong> you type into our quote form: your name, email, phone or WhatsApp number, the service you need and your project details.</li>
            <li><strong>Messages</strong> you send us by phone, WhatsApp or email.</li>
            <li><strong>Page visit counts.</strong> We count how many times each page is viewed per day. We do not record who you are, and we do not use advertising cookies or trackers.</li>
            <li><strong>Security data.</strong> To stop spam, we keep a one-way scrambled (hashed) version of your IP address for a short time. It cannot be turned back into your IP address.</li>
          </ul>

          <h2>How we use it</h2>
          <ul>
            <li>To reply to your enquiry, prepare a quote and manage your project.</li>
            <li>To send you a confirmation that we received your enquiry.</li>
            <li>To protect the website from spam and abuse.</li>
          </ul>
          <p>We do not sell your information or use it for unrelated marketing.</p>

          <h2>Who we share it with</h2>
          <p>Only the service providers that run our website and enquiry system, under their own security terms: our website host (Vercel), our email delivery service (Resend) and our secure enquiry database (Supabase). Some of these providers store data outside Nigeria. We may also disclose information if the law requires it.</p>

          <h2>How long we keep it</h2>
          <p>We keep enquiries for as long as we need them to respond and to manage any project that follows, and then for record-keeping as the law requires. You can ask us to delete your enquiry at any time.</p>

          <h2>Your rights</h2>
          <p>You can ask to see, correct or delete the personal information we hold about you, or object to how we use it. You can also complain to the Nigeria Data Protection Commission.</p>

          <h2>Contact us</h2>
          <p>Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, call <a href={`tel:+${PHONES[0].international}`}>{PHONES[0].number}</a>, or write to {LEGAL}, {ADDR}, Nigeria.</p>
        </div>
      </Section>
    </>
  )
}
