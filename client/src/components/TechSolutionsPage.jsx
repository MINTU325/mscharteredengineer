import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  ExternalLink,
  FileText,
  MessageSquare,
  PhoneCall
} from 'lucide-react';

const BUSINESS_SECTORS = [
  {
    id: 'manufacturing',
    label: 'Factories & EPC',
    headline: 'Convert tender & dealer inquiries into quotes before competitors reply',
    image: '/images/tech/tech-hero-workspace.webp',
    alt: 'Engineering workstation organizing plant inquiries and automated quotation workflows',
    rows: [
      {
        stage: 'Lead Capture',
        manual: 'IndiaMART, website & WhatsApp inquiries sit unread in personal phones.',
        automated: 'Every inquiry enters one central owner sheet with instant WhatsApp reply.'
      },
      {
        stage: 'Quotation Prep',
        manual: 'Engineers spend hours copy-pasting BOQ rates from old spreadsheets.',
        automated: 'Private AI reads client specs and builds draft quotes from your approved rate card.'
      },
      {
        stage: 'Payment Follow-Up',
        manual: 'Accounts team calls dealers repeatedly for pending dispatch balances.',
        automated: 'Scheduled WhatsApp payment nudges send overdue statements automatically.'
      }
    ]
  },
  {
    id: 'distribution',
    label: 'Traders & Distributors',
    headline: 'Take repeat B2B orders on WhatsApp without hiring extra back-office staff',
    image: '/images/tech/tech-hero-workspace.webp',
    alt: 'Digital order desk handling distributor inquiries and invoice notifications',
    rows: [
      {
        stage: 'Catalog Queries',
        manual: 'Staff send the same price lists and stock PDFs 50 times a day.',
        automated: 'Auto-desk shares updated price sheets and answers spec questions immediately.'
      },
      {
        stage: 'Order Entry',
        manual: 'Voice notes and WhatsApp photos lead to billing errors in dispatch.',
        automated: 'Structured order summary sent to billing and customer before dispatch.'
      },
      {
        stage: 'Credit Reminders',
        manual: 'Forgotten due dates delay cash flow across 100+ retailer accounts.',
        automated: 'Polite due-date reminders with stamped PDF ledger sent on your schedule.'
      }
    ]
  },
  {
    id: 'healthcare',
    label: 'Clinics & Hospitals',
    headline: 'Confirm appointments, send lab reports and cut reception desk overload',
    image: '/images/tech/ask-ai-mode.webp',
    alt: 'Automated reception assistant answering patient appointment questions cleanly',
    rows: [
      {
        stage: 'Booking Desk',
        manual: 'Reception phones stay busy with routine timing and doctor slot calls.',
        automated: '24/7 WhatsApp booking captures patient slot, doctor preference and confirmation.'
      },
      {
        stage: 'Report Delivery',
        manual: 'Patients visit twice or call repeatedly asking if lab reports are ready.',
        automated: 'Instant verified PDF report notice sent directly to patient WhatsApp.'
      },
      {
        stage: 'Follow-Up Visits',
        manual: 'Post-consultation review reminders are missed once the patient leaves.',
        automated: 'Automated check-up reminders keep patient retention consistent.'
      }
    ]
  },
  {
    id: 'education',
    label: 'Schools & Coaching',
    headline: 'Track admissions inquiries and fee installments without spreadsheet chaos',
    image: '/images/tech/AI-Product-Launchpad.webp',
    alt: 'Digital campus operations console for admissions and parent communication',
    rows: [
      {
        stage: 'Admission Leads',
        manual: 'Walk-in and campaign inquiries get forgotten after the first call.',
        automated: 'Automated WhatsApp brochure delivery and counselor follow-up alerts.'
      },
      {
        stage: 'Fee Installments',
        manual: 'Office staff write manual fee reminder slips and chase overdue EMIs.',
        automated: 'Pre-due fee notices and stamped payment receipts sent straight to parents.'
      },
      {
        stage: 'Campus Tech Lab',
        manual: 'Students only learn textbook theory without robotics or AI practice.',
        automated: 'Turnkey KS Lab sets up NCERT-mapped STEAM, AI & robotics inside school.'
      }
    ]
  }
];

const SCHOOL_BROCHURE = {
  code: 'KS-LAB-01',
  sector: 'Schools & Educational Institutions (Grades 3–10+)',
  title: 'KS Lab — STEAM, Robotics & AI Innovation Lab Brochure',
  summary:
    'Download the complete 12-page illustrated brochure covering NCERT-aligned STEAM curriculum (Grades 3–10+), 17 DOF Robotics & AI live projects, turnkey lab infrastructure, on-site instructors, and student progression.',
  file: '/brochures/ks-innovation-lab-brochure.pdf',
  highlights: [
    'NCERT & AIM Aligned STEAM Curriculum (Grades 3–10+) & 4 Weekly Classes',
    '17 DOF Robotics, AI, Drones, Hydroponics & Signature Live Projects',
    'Turnkey Infrastructure + Full-Time On-Site Instructor • KS Chartered Engineers'
  ]
};

export default function TechSolutionsPage({ onOpenQuote, onNavigateHome }) {
  const [activeSectorId, setActiveSectorId] = useState(BUSINESS_SECTORS[0].id);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.title = 'KS Tech Labs — Business Automation & AI Solutions | KS Chartered Engineers';

    const updateOrCreateMeta = (name, content, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let tag = document.querySelector(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    updateOrCreateMeta(
      'description',
      'Automate your business leads, client quotations, WhatsApp follow-ups, and invoice reminders with KS Tech Labs — custom owned AI operations built for Indian businesses.'
    );
    updateOrCreateMeta('og:url', 'https://www.mscharteredengineer.com/tech-products', true);
  }, []);

  const activeSector =
    BUSINESS_SECTORS.find((s) => s.id === activeSectorId) || BUSINESS_SECTORS[0];

  return (
    <div className="kt-page">
      <style>{`
        .kt-page {
          --kt-navy: #0b1324;
          --kt-navy-raised: #111c33;
          --kt-navy-surface: #16233f;
          --kt-white: #ffffff;
          --kt-slate: #f5f7fa;
          --kt-ink: #111827;
          --kt-secondary: #475569;
          --kt-muted: #64748b;
          --kt-amber: #f59e0b;
          --kt-accent: #0284c7;
          --kt-hairline: rgba(17, 24, 39, 0.1);
          --kt-hairline-dark: rgba(255, 255, 255, 0.12);
          --kt-ease: cubic-bezier(0.22, 1, 0.36, 1);

          background: var(--kt-white);
          color: var(--kt-ink);
          min-height: 100vh;
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
          font-feature-settings: "cv02", "cv03", "cv04", "cv11";
          overflow-x: clip;
        }

        .kt-wrap {
          max-width: 1160px;
          margin: 0 auto;
          padding-left: 24px;
          padding-right: 24px;
        }

        .kt-mono {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
          font-variant-numeric: tabular-nums;
        }

        /* Top Breadcrumb Strip */
        .kt-topbar {
          background: var(--kt-navy);
          border-bottom: 1px solid var(--kt-hairline-dark);
          padding: 12px 0;
        }

        .kt-topbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .kt-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #94a3b8;
        }

        .kt-breadcrumb button {
          background: none;
          border: none;
          padding: 0;
          color: #cbd5e1;
          font-size: 13px;
          cursor: pointer;
        }

        .kt-breadcrumb button:hover {
          color: #ffffff;
        }

        .kt-btn-top {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          height: 32px;
          padding: 0 12px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid var(--kt-hairline-dark);
          border-radius: 6px;
          color: #f8fafc;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 160ms var(--kt-ease);
        }

        .kt-btn-top:hover {
          background: rgba(255, 255, 255, 0.14);
        }

        /* 1. Scene Hero Banner with Previous Executive Workstation Image */
        .kt-hero {
          position: relative;
          background: var(--kt-navy);
          color: #f8fafc;
          overflow: hidden;
          border-bottom: 1px solid var(--kt-hairline-dark);
        }

        .kt-hero-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .kt-hero-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: right center;
          display: block;
        }

        .kt-hero-bg::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(11, 19, 36, 0.96) 0%,
            rgba(11, 19, 36, 0.86) 44%,
            rgba(11, 19, 36, 0.22) 72%,
            rgba(11, 19, 36, 0.06) 100%
          );
          pointer-events: none;
        }

        .kt-hero-inner {
          position: relative;
          z-index: 2;
          padding: 64px 0;
          max-width: 580px;
        }

        .kt-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          color: #cbd5e1;
          margin-bottom: 16px;
        }

        .kt-eyebrow-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--kt-amber);
          flex-shrink: 0;
        }

        .kt-hero-title {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(30px, 3.8vw, 46px);
          font-weight: 500;
          letter-spacing: -0.025em;
          line-height: 1.08;
          color: #ffffff;
          margin: 0 0 16px 0;
        }

        .kt-hero-sub {
          font-size: 16px;
          line-height: 1.62;
          color: #cbd5e1;
          max-width: 48ch;
          margin: 0 0 24px 0;
        }

        .kt-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .kt-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 44px;
          padding: 0 20px;
          background: var(--kt-amber);
          color: #0b1324;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          transition: background-color 160ms var(--kt-ease), transform 140ms var(--kt-ease);
        }

        .kt-btn-primary:hover {
          background: #fbbf24;
        }

        .kt-btn-primary:active {
          transform: scale(0.98);
        }

        .kt-btn-ghost {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 44px;
          padding: 0 16px;
          background: rgba(255, 255, 255, 0.06);
          color: #f8fafc;
          border: 1px solid var(--kt-hairline-dark);
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          transition: background-color 160ms var(--kt-ease);
        }

        .kt-btn-ghost:hover {
          background: rgba(255, 255, 255, 0.14);
        }

        .kt-hero-meta {
          display: grid;
          grid-template-columns: repeat(3, auto);
          justify-content: start;
          gap: 28px;
          margin-top: 28px;
          padding-top: 20px;
          border-top: 1px solid var(--kt-hairline-dark);
        }

        .kt-meta-label {
          display: block;
          font-size: 12px;
          color: #94a3b8;
          margin-bottom: 4px;
        }

        .kt-meta-val {
          font-size: 14px;
          font-weight: 500;
          color: #f8fafc;
        }

        /* 2. Industry Automation Outcomes Section (Editorial Split, Zero Card Bloat) */
        .kt-band-white {
          background: var(--kt-white);
          padding: 56px 0;
          border-bottom: 1px solid var(--kt-hairline);
        }

        .kt-band-slate {
          background: var(--kt-slate);
          padding: 56px 0;
          border-bottom: 1px solid var(--kt-hairline);
        }

        .kt-sec-title {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(24px, 2.8vw, 32px);
          line-height: 1.18;
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--kt-ink);
          margin: 0 0 8px 0;
        }

        .kt-sec-sub {
          font-size: 15px;
          line-height: 1.62;
          color: var(--kt-secondary);
          max-width: 60ch;
          margin: 0 0 24px 0;
        }

        .kt-sector-tabs {
          display: inline-flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 28px;
        }

        .kt-sector-tab {
          height: 36px;
          padding: 0 14px;
          border-radius: 8px;
          border: 1px solid var(--kt-hairline);
          background: var(--kt-white);
          color: var(--kt-secondary);
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 140ms var(--kt-ease), color 140ms var(--kt-ease), border-color 140ms var(--kt-ease);
        }

        .kt-sector-tab:hover {
          background: var(--kt-slate);
          color: var(--kt-ink);
        }

        .kt-sector-tab.is-active {
          background: var(--kt-ink);
          color: #ffffff;
          border-color: var(--kt-ink);
        }

        .kt-sector-split {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 36px;
          align-items: center;
        }

        .kt-sector-headline {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: 20px;
          font-weight: 500;
          line-height: 1.3;
          color: var(--kt-ink);
          margin: 0 0 16px 0;
        }

        .kt-compare-table {
          border-top: 1px solid var(--kt-hairline);
        }

        .kt-compare-row {
          display: grid;
          grid-template-columns: 136px 1fr 1fr;
          gap: 16px;
          padding: 14px 0;
          border-bottom: 1px solid var(--kt-hairline);
          align-items: start;
        }

        .kt-compare-stage {
          font-size: 13px;
          font-weight: 500;
          color: var(--kt-ink);
        }

        .kt-compare-old {
          font-size: 13px;
          line-height: 1.5;
          color: var(--kt-muted);
        }

        .kt-compare-new {
          font-size: 13px;
          line-height: 1.5;
          color: var(--kt-ink);
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }

        .kt-sector-visual {
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--kt-hairline);
          background: var(--kt-slate);
        }

        .kt-sector-visual img {
          width: 100%;
          height: 300px;
          object-fit: cover;
          display: block;
        }

        .kt-sector-caption {
          padding: 12px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          border-top: 1px solid var(--kt-hairline);
          background: var(--kt-white);
          font-size: 13px;
          color: var(--kt-secondary);
        }

        .kt-btn-dark {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 40px;
          padding: 0 18px;
          background: var(--kt-ink);
          color: #ffffff;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          transition: background-color 160ms var(--kt-ease), transform 140ms var(--kt-ease);
        }

        .kt-btn-dark:hover {
          background: #1e293b;
        }

        .kt-btn-dark:active {
          transform: scale(0.98);
        }

        /* 3. School Brochure Spotlight Band */
        .kt-school-split {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 40px;
          align-items: center;
        }

        .kt-school-meta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          color: var(--kt-secondary);
          margin-bottom: 10px;
        }

        .kt-school-code {
          padding: 2px 8px;
          border-radius: 4px;
          background: var(--kt-white);
          border: 1px solid var(--kt-hairline);
          color: var(--kt-ink);
          font-weight: 500;
        }

        .kt-school-list {
          list-style: none;
          padding: 0;
          margin: 18px 0 0 0;
          border-top: 1px solid var(--kt-hairline);
        }

        .kt-school-list li {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 0;
          border-bottom: 1px solid var(--kt-hairline);
          font-size: 14px;
          color: var(--kt-secondary);
        }

        .kt-school-box {
          background: var(--kt-white);
          border: 1px solid var(--kt-hairline);
          border-radius: 12px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .kt-btn-outline {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 40px;
          padding: 0 16px;
          background: var(--kt-white);
          color: var(--kt-ink);
          border: 1px solid var(--kt-hairline);
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          cursor: pointer;
          transition: background-color 160ms var(--kt-ease);
        }

        .kt-btn-outline:hover {
          background: #eceff4;
        }

        /* 4. Bottom Dark Consultation Strip */
        .kt-band-cta {
          background: var(--kt-navy);
          color: #ffffff;
          padding: 48px 0;
        }

        .kt-cta-flex {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }

        @media (max-width: 960px) {
          .kt-hero-bg {
            position: relative;
            height: 240px;
          }

          .kt-hero-bg::after {
            background: linear-gradient(180deg, rgba(11, 19, 36, 0.08) 0%, rgba(11, 19, 36, 0.58) 76%, var(--kt-navy) 100%);
          }

          .kt-hero-inner {
            padding: 24px 0 36px;
          }

          .kt-sector-split,
          .kt-school-split {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }

        @media (max-width: 640px) {
          .kt-wrap {
            padding-left: 16px;
            padding-right: 16px;
          }

          .kt-band-white,
          .kt-band-slate,
          .kt-band-cta {
            padding: 36px 0;
          }

          .kt-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .kt-btn-primary,
          .kt-btn-ghost,
          .kt-btn-dark,
          .kt-btn-outline {
            width: 100%;
          }

          .kt-hero-meta {
            grid-template-columns: 1fr 1fr;
            gap: 16px;
          }

          .kt-compare-row {
            grid-template-columns: 1fr;
            gap: 6px;
          }

          .kt-sector-visual img {
            height: 220px;
          }
        }
      `}</style>

      {/* Top Breadcrumb */}
      <div className="kt-topbar">
        <div className="kt-wrap kt-topbar-inner">
          <nav className="kt-breadcrumb" aria-label="Breadcrumb">
            <button type="button" onClick={onNavigateHome}>
              Home
            </button>
            <span>/</span>
            <span style={{ color: '#ffffff', fontWeight: 500 }}>AI Business Automation</span>
          </nav>

          <button type="button" onClick={onNavigateHome} className="kt-btn-top">
            <ArrowLeft size={14} strokeWidth={1.5} />
            <span>Back to Home</span>
          </button>
        </div>
      </div>

      {/* 1. Outcome-Focused Business Automation Hero with Executive Desk Scene */}
      <section className="kt-hero">
        <div className="kt-hero-bg">
          <img
            src="/images/tech/ai-automation-hero.jpg"
            alt="Executive operations workstation showing automated telemetry curves on a calm matte navy backdrop"
            loading="eager"
            fetchPriority="high"
            width="1440"
            height="810"
          />
        </div>

        <div className="kt-wrap">
          <div className="kt-hero-inner">
            <div className="kt-eyebrow">
              <span className="kt-eyebrow-dot" aria-hidden="true" />
              <span>KS Tech Labs &bull; Built for Growing Businesses</span>
            </div>

            <h1 className="kt-hero-title">
              Turn Inquiries Into Orders and Invoices Into Cash on Autopilot
            </h1>

            <p className="kt-hero-sub">
              Reply to every customer inquiry on WhatsApp in seconds, turn your company rate cards into ready quotations in under a minute, and collect pending payments without manual staff follow-ups.
            </p>

            <div className="kt-actions">
              <button
                type="button"
                onClick={() =>
                  onOpenQuote('AI Business Automation — Free 15-Min Walkthrough', {
                    category: 'KS Tech Labs'
                  })
                }
                className="kt-btn-primary"
              >
                <span>See Live Demo for Your Business</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>

              <a
                href="https://wa.me/919158658885?text=Hello%20Er.%20KS,%20I%20want%20to%20see%20how%20KS%20AI%20Automation%20can%20help%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                className="kt-btn-ghost"
              >
                <MessageSquare size={16} strokeWidth={1.5} />
                <span>WhatsApp Desk</span>
              </a>
            </div>

            <div className="kt-hero-meta">
              <div>
                <span className="kt-meta-label">Setup Time</span>
                <span className="kt-meta-val kt-mono">5–7 Days</span>
              </div>
              <div>
                <span className="kt-meta-label">System Ownership</span>
                <span className="kt-meta-val kt-mono">100% Client Owned</span>
              </div>
              <div>
                <span className="kt-meta-label">Direct Desk</span>
                <a
                  href="tel:+919158658885"
                  className="kt-meta-val kt-mono"
                  style={{ textDecoration: 'none' }}
                >
                  +91 91586 58885
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Industry Outcomes (Clean Comparison + Visual) */}
      <section className="kt-band-white">
        <div className="kt-wrap">
          <h2 className="kt-sec-title">What Changes in Your Business From Day One</h2>
          <p className="kt-sec-sub">
            Select your business type to compare daily manual bottlenecks against an automated KS Tech Labs setup.
          </p>

          <div className="kt-sector-tabs" role="tablist" aria-label="Business sector comparison">
            {BUSINESS_SECTORS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={activeSector.id === sec.id}
                onClick={() => setActiveSectorId(sec.id)}
                className={`kt-sector-tab ${activeSector.id === sec.id ? 'is-active' : ''}`}
              >
                {sec.label}
              </button>
            ))}
          </div>

          <div className="kt-sector-split">
            <div>
              <h3 className="kt-sector-headline">{activeSector.headline}</h3>

              <div className="kt-compare-table">
                {activeSector.rows.map((row) => (
                  <div key={row.stage} className="kt-compare-row">
                    <span className="kt-compare-stage">{row.stage}</span>
                    <span className="kt-compare-old">{row.manual}</span>
                    <span className="kt-compare-new">
                      <Check size={16} strokeWidth={1.5} color="#0284c7" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{row.automated}</span>
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 24 }}>
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote(`AI Business Automation — ${activeSector.label}`, {
                      category: 'KS Tech Labs'
                    })
                  }
                  className="kt-btn-dark"
                >
                  <span>Request Setup Plan for {activeSector.label}</span>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <div className="kt-sector-visual">
              <img src={activeSector.image} alt={activeSector.alt} loading="lazy" />
              <div className="kt-sector-caption">
                <span>Custom deployed on your domain &amp; WhatsApp</span>
                <span className="kt-mono" style={{ fontWeight: 500, color: 'var(--kt-ink)', whiteSpace: 'nowrap' }}>
                  No per-seat lock-in
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. School Innovation Brochure (KS Lab) */}
      <section id="school-brochure" className="kt-band-slate">
        <div className="kt-wrap">
          <div className="kt-school-split">
            <div>
              <div className="kt-school-meta">
                <span className="kt-school-code kt-mono">{SCHOOL_BROCHURE.code}</span>
                <span>{SCHOOL_BROCHURE.sector}</span>
              </div>
              <h2 className="kt-sec-title">{SCHOOL_BROCHURE.title}</h2>
              <p className="kt-sec-sub" style={{ marginBottom: 0 }}>
                {SCHOOL_BROCHURE.summary}
              </p>

              <ul className="kt-school-list">
                {SCHOOL_BROCHURE.highlights.map((item, idx) => (
                  <li key={idx}>
                    <Check size={16} strokeWidth={1.5} color="#0284c7" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="kt-school-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--kt-ink)' }}>
                <FileText size={18} strokeWidth={1.5} color="#0284c7" />
                <span style={{ fontSize: '15px', fontWeight: 500 }}>KS Lab Brochure PDF</span>
              </div>
              <p style={{ fontSize: '13px', lineHeight: 1.55, color: 'var(--kt-secondary)', margin: 0 }}>
                Complete 12-page illustrated brochure ready to share with school trustees, principals, and management teams.
              </p>

              <a href={SCHOOL_BROCHURE.file} download className="kt-btn-dark">
                <Download size={16} strokeWidth={1.5} />
                <span>Download KS Lab Brochure</span>
              </a>

              <a
                href={SCHOOL_BROCHURE.file}
                target="_blank"
                rel="noopener noreferrer"
                className="kt-btn-outline"
              >
                <span>Preview Brochure</span>
                <ExternalLink size={15} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bottom Dark Consultation Strip */}
      <section className="kt-band-cta">
        <div className="kt-wrap kt-cta-flex">
          <div style={{ maxWidth: '58ch' }}>
            <h2
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: 'clamp(22px, 2.5vw, 28px)',
                fontWeight: 500,
                margin: '0 0 8px 0',
                color: '#ffffff'
              }}
            >
              See How Much Time &amp; Revenue Automation Saves Your Team
            </h2>
            <p style={{ fontSize: '15px', lineHeight: 1.6, color: '#cbd5e1', margin: 0 }}>
              Book a 15-minute live walkthrough of WhatsApp Sales Automation, Instant Quote Generation, or the KS Lab School Setup with Er. KS.
            </p>
          </div>

          <div className="kt-actions">
            <button
              type="button"
              onClick={() => onOpenQuote('KS Tech Labs — Live Demo & Consultation', { category: 'KS Tech Labs' })}
              className="kt-btn-primary"
            >
              <span>Schedule Live Demo</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>

            <a
              href="https://wa.me/919158658885?text=Hello%20Er.%20KS,%20I%20want%20to%20see%20a%20live%20demo%20of%20KS%20Tech%20Labs%20AI%20business%20automation."
              target="_blank"
              rel="noopener noreferrer"
              className="kt-btn-ghost"
            >
              <PhoneCall size={16} strokeWidth={1.5} />
              <span className="kt-mono">+91 91586 58885</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
