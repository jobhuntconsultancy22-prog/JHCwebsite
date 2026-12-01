import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, SITE_URL, SITE_NAME } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Web & Software Development",
  description:
    "Website design, web-based applications, Android apps, CRMs and internal tools built by Job Hunt Consultancy in Chennai, for businesses across India.",
  path: "/services/software-development"
});

const WHAT_WE_BUILD = [
  {
    title: "Website design & development",
    text: "Business websites and landing pages, designed to explain what you do and bring in enquiries, fast and search-friendly, with content you can update yourself."
  },
  {
    title: "Web-based applications",
    text: "Customer portals, dashboards and admin panels that run in the browser, with proper logins and role-based access."
  },
  {
    title: "Android apps",
    text: "Mobile apps published on the Play Store, with notifications and offline-friendly screens. We can build for iOS as well when you need it."
  },
  {
    title: "CRM, HRMS & accounting tools",
    text: "Lead tracking, hiring pipelines, bookings, payments, invoicing and GST/ITR-aware reports, shaped around how your team already works."
  },
  {
    title: "Integrations & automation",
    text: "Online payments through Razorpay, email notifications, lead capture and hand-offs between the tools you already use."
  },
  {
    title: "Support & maintenance",
    text: "Fixes, updates and new features after launch, so what we build keeps working as your business changes."
  }
];

const STEPS = [
  { title: "Discuss", text: "You tell us what the software must do and who will use it. We write it down in plain language." },
  { title: "Design", text: "You see the screens and main flows before building starts, so changes are cheap." },
  { title: "Build", text: "We build and test, and show you progress along the way." },
  { title: "Launch", text: "We deploy it, move your data across and walk your team through it." }
];

const STACK = [
  "Next.js & React",
  "React Native & Expo",
  "Supabase & PostgreSQL",
  "TypeScript",
  "Razorpay",
  "Vercel"
];

// Products we build and run ourselves. Add or remove entries as products go live.
const OWN_PRODUCTS = [
  {
    name: "Kshema Bandhu",
    text: "A family health vault for prescriptions, lab reports, vaccinations and reminders, on Android and iOS.",
    href: "/privacy/kshema-bandhu",
    linkLabel: "Privacy policy"
  }
  // { name: "Insure CRM Desk", text: "A CRM for insurance agencies to manage clients, policies and renewals." },
  // { name: "Play Turf Arena", text: "A booking app for sports turfs, with slots and online payments." }
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Web & Software Development",
  serviceType: "Software development",
  provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  areaServed: { "@type": "Country", name: "India" },
  url: `${SITE_URL}/services/software-development`
};

export default function SoftwareDevelopmentPage() {
  return (
    <>
      <SiteHeader active="services" />
      <JsonLd data={serviceSchema} />

      <main>
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow">Web & Software</p>
            <h1>Software built around how your business runs</h1>
            <p>
              Websites, apps and internal tools from the same team that handles your hiring and compliance, so
              we already understand the work the software has to support.
            </p>
            <div className="cta-row" style={{ display: "flex", gap: 16, marginTop: 28, flexWrap: "wrap" }}>
              <Link href="/contact" className="btn btn-gold">Discuss your project</Link>
              <a href="#what-we-build" className="btn btn-outline btn-ghost-light">What we build</a>
            </div>
          </div>
        </section>

        <section id="what-we-build" style={{ scrollMarginTop: 80 }}>
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">What we build</p>
              <h2>From a simple website to a full business system</h2>
            </div>
            <div className="grid grid-3">
              {WHAT_WE_BUILD.map((item, i) => (
                <div key={item.title} className={`card reveal reveal-${(i % 3) + 1}`}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-paper">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">How a project runs</p>
              <h2>Four steps from idea to launch</h2>
            </div>
            <div className="process">
              {STEPS.map((s, i) => (
                <div key={s.title} className={`step reveal reveal-${i + 1}`}>
                  <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="grid grid-2" style={{ alignItems: "start" }}>
              <div className="reveal reveal-1">
                <p className="eyebrow">Built in-house too</p>
                <h2>We run our own products on the same stack</h2>
                <p>
                  Alongside client work, we build and operate our own software, so we know what it takes to keep
                  an app secure, fast and useful after launch.
                </p>
                <ul className="check-list">
                  {OWN_PRODUCTS.map((p) => (
                    <li key={p.name}>
                      <strong>{p.name}</strong>: {p.text}{" "}
                      {p.href && (
                        <Link href={p.href} style={{ color: "var(--forest)", fontWeight: 700 }}>
                          {p.linkLabel}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card card-dark reveal reveal-2">
                <p className="eyebrow" style={{ color: "var(--gold-light)" }}>Tools we use</p>
                <h3>Modern, widely supported technology</h3>
                <p>{STACK.join(" · ")}</p>
                <p>
                  These are mainstream tools with large communities, so your software isn't tied to us alone.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-paper">
          <div className="wrap">
            <div className="cta-banner">
              <div>
                <h2>Have something you need built?</h2>
                <p>Tell us what it should do. We'll reply with questions, a scope and a quote.</p>
              </div>
              <Link
                href="/contact"
                className="btn btn-gold"
                style={{ background: "var(--forest-deep)", color: "var(--white)" }}
              >
                Talk to us
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
