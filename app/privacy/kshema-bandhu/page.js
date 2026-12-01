import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { buildMetadata } from "@/lib/seo";

/* ------------------------------------------------------------------
   Edit these before sharing the link with the app stores.
   Items marked CONFIRM are assumptions that must match the real app.
------------------------------------------------------------------- */
const POLICY = {
  appName: "Kshema Bandhu",
  appNameTelugu: "క్షేమ బంధు",
  legalName: "Job Hunt Consultancy",
  address: "Chennai, Tamil Nadu, India", // CONFIRM: full registered address
  email: "info@jobhuntconsultancy.in",
  phone: "73055 12588",
  grievanceOfficer: "Sai Naresh K", // CONFIRM: name of the grievance officer
  effectiveDate: "1 December 2026",
  deletionDays: "30", // CONFIRM: how long full deletion really takes
  aiProvider: "a third-party AI service provider" // CONFIRM: name the provider
};

export const metadata = buildMetadata({
  title: `${POLICY.appName} Privacy Policy`,
  description: `How ${POLICY.appName} collects, uses and protects your family's health records and personal data.`,
  path: "/privacy/kshema-bandhu"
});

const SECTIONS = [
  ["who-we-are", "Who we are"],
  ["what-we-collect", "What we collect"],
  ["how-we-use", "How we use your data"],
  ["ai-explanations", "AI explanations of lab reports"],
  ["family-data", "Family members and children"],
  ["sharing", "Who we share data with"],
  ["security", "How we protect your data"],
  ["retention", "Keeping and deleting your data"],
  ["your-rights", "Your rights"],
  ["permissions", "Device permissions"],
  ["changes", "Changes to this policy"],
  ["contact", "Contact and grievances"]
];

export default function KshemaBandhuPrivacyPage() {
  return (
    <>
      <SiteHeader active="services" />

      <main>
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow">{POLICY.appName} · {POLICY.appNameTelugu}</p>
            <h1>Privacy Policy</h1>
            <p>
              Effective {POLICY.effectiveDate}. What the app collects, why, and the choices you have. Your health
              records are yours; we store them to serve you, not to sell them.
            </p>
          </div>
        </section>

        <section>
          <div className="wrap policy-layout">
            <nav className="policy-toc" aria-label="Policy sections">
              <p className="policy-toc-title">On this page</p>
              <ol>
                {SECTIONS.map(([id, title], i) => (
                  <li key={id}>
                    <a href={`#${id}`}>{i + 1}. {title}</a>
                  </li>
                ))}
              </ol>
            </nav>

            <article className="policy-body">
              <h2 id="who-we-are">1. Who we are</h2>
              <p>
                {POLICY.appName} is operated by {POLICY.legalName}, {POLICY.address} (&ldquo;we&rdquo;,
                &ldquo;us&rdquo;). Under the Digital Personal Data Protection Act, 2023 (DPDP Act), we are the
                data fiduciary for the personal data you give us through the app.
              </p>

              <h2 id="what-we-collect">2. What we collect</h2>
              <ul>
                <li><strong>Account details:</strong> your name, and the phone number or email address you use to sign in.</li>
                <li><strong>Family profiles:</strong> names, relationship, date of birth and similar details you enter for each person whose records you manage.</li>
                <li><strong>Health records you add:</strong> prescriptions, lab reports, appointments, vaccination history, and any documents, photos or notes you upload.</li>
                <li><strong>Reminders:</strong> the medicines, appointments and vaccinations you ask us to remind you about, and their schedules.</li>
                <li><strong>Technical data:</strong> device model, operating system, app version and crash logs, used to keep the app working and secure.</li>
              </ul>
              <p>
                We collect only what you choose to enter or upload. We do not collect your location, your
                contacts or advertising identifiers.
              </p>

              <h2 id="how-we-use">3. How we use your data</h2>
              <ul>
                <li>To store, organise and show your family&rsquo;s records.</li>
                <li>To send the reminders you set up.</li>
                <li>To show your lab values as charts and plain-language explanations (see section 4).</li>
                <li>To keep your account secure and prevent misuse.</li>
                <li>To fix bugs, improve the app and respond to your requests.</li>
              </ul>
              <p>
                We do not sell your data, and we do not use your health records for advertising.
              </p>

              <h2 id="ai-explanations">4. AI explanations of lab reports</h2>
              <p>
                {POLICY.appName} can explain and visualise values from the lab reports and prescriptions you
                upload. This feature only describes what a report says and shows it on a dashboard. It does not
                diagnose, recommend treatment or give medical advice. Always speak to a qualified doctor about
                your health.
              </p>
              <p>
                To produce these explanations, the relevant report content is sent to {POLICY.aiProvider} for
                processing on our behalf and is used only to return the explanation to you.
              </p>

              <h2 id="family-data">5. Family members and children</h2>
              <p>
                You can add records for relatives, including children and elders. By doing so you confirm that
                you are entitled to manage their information and have their consent or, for a child or a person
                who cannot consent for themselves, that you are their parent or lawful guardian. Accounts are
                for people aged 18 and over; children should not sign up on their own.
              </p>

              <h2 id="sharing">6. Who we share data with</h2>
              <p>We share data only with service providers who process it for us:</p>
              <ul>
                <li>Cloud services for sign-in, database and file storage (such as Firebase and Supabase).</li>
                <li>The AI provider described in section 4.</li>
                <li>Notification services that deliver your reminders.</li>
              </ul>
              <p>
                We may disclose data where the law requires it, for example under a valid order from a court or
                authority. We do not share your records with doctors, insurers, employers or anyone else unless
                you choose to share them.
              </p>

              <h2 id="security">7. How we protect your data</h2>
              <p>
                Data is encrypted in transit, and access to stored records is restricted to your account. No
                system is perfectly secure. If a breach affecting your personal data occurs, we will notify you
                and the Data Protection Board of India as the law requires.
              </p>

              <h2 id="retention">8. Keeping and deleting your data</h2>
              <p>
                We keep your data while your account is active. You can delete individual records at any time,
                or delete your whole account from the app&rsquo;s settings. After you request account deletion,
                we remove your records and profile from our systems within {POLICY.deletionDays} days. Backups
                and logs that cannot be removed immediately are overwritten on their normal cycle, and we may
                keep limited information where the law requires it.
              </p>
              <p>
                You can also ask for deletion by emailing <a href={`mailto:${POLICY.email}`}>{POLICY.email}</a>{" "}
                from the address linked to your account.
              </p>

              <h2 id="your-rights">9. Your rights</h2>
              <p>Under the DPDP Act you can:</p>
              <ul>
                <li>ask for a summary of the personal data we hold about you;</li>
                <li>ask us to correct or complete inaccurate data;</li>
                <li>ask us to erase your data;</li>
                <li>withdraw your consent at any time, which may limit what the app can do;</li>
                <li>nominate another person to exercise these rights if you die or become unable to;</li>
                <li>raise a grievance with us and, if we do not resolve it, with the Data Protection Board of India.</li>
              </ul>

              <h2 id="permissions">10. Device permissions</h2>
              <ul>
                <li><strong>Camera and photos/files:</strong> only when you choose to scan or upload a document.</li>
                <li><strong>Notifications:</strong> to deliver your reminders. You can turn them off in your device settings.</li>
              </ul>

              <h2 id="changes">11. Changes to this policy</h2>
              <p>
                If we make a material change, we will tell you in the app before it takes effect. The effective
                date at the top of this page always shows the current version.
              </p>

              <h2 id="contact">12. Contact and grievances</h2>
              <p>Questions, requests or complaints about your data:</p>
              <address>
                {POLICY.grievanceOfficer}, Grievance Officer<br />
                {POLICY.legalName}<br />
                {POLICY.address}<br />
                <a href={`mailto:${POLICY.email}`}>{POLICY.email}</a> · {POLICY.phone}
              </address>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
