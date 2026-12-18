import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  ExternalLink,
  FileText,
  PhoneCall
} from 'lucide-react';

const INDUSTRY_BROCHURES = [
  {
    code: 'KS-EDU-01',
    sector: 'Schools, Colleges & Coaching Institutes',
    title: 'KS VidyaOS AI',
    summary: 'Admissions CRM, automated WhatsApp fee & EMI reminders, bus GPS, digital report cards, TC PDFs & library ledger.',
    file: '/brochures/ks-school-coaching-ai-brochure.pdf',
    accent: '#1e3a8a',
  },
  {
    code: 'KS-MED-02',
    sector: 'Hospitals, Clinics & Diagnostic Labs',
    title: 'KS MedFlow AI',
    summary: 'Zero-wait OPD/IPD queue, pathology report generation with QR verification, instant WhatsApp PDF delivery & doctor referral ledger.',
    file: '/brochures/ks-hospital-lab-ai-brochure.pdf',
    accent: '#0f766e',
  },
  {
    code: 'KS-CK-03',
    sector: 'Cloud Kitchens, Dark Kitchens & QSR Brands',
    title: 'KS KitchenOS AI',
    summary: 'Unified Zomato/Swiggy KDS sync, multi-brand recipe & food-cost inventory control, tamper-proof dispatch QC & direct WhatsApp re-ordering.',
    file: '/brochures/ks-cloud-kitchen-ai-brochure.pdf',
    accent: '#b45309',
  },
];

export default function TechSolutionsPage({ onOpenQuote, onNavigateHome }) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.title = 'KS Tech Labs — Business Automation, AI Agents & DPDP Compliance | KS Chartered Engineers';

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
      'Productized WhatsApp CRM automation, Private Quotation AI (RAG), and DPDP Act 2023 Website Compliance Kits by KS Tech Labs (IIT Roorkee).'
    );
    updateOrCreateMeta('og:url', 'https://www.mscharteredengineer.com/tech-products', true);
  }, []);

  return (
    <div className="kt-page">
      <style>{`
        .kt-page {
          --kt-navy: #0b1324;
          --kt-navy-soft: #111b33;
          --kt-ink: #111827;
          --kt-amber: #f59e0b;
          --kt-hairline-dark: rgba(255, 255, 255, 0.14);
          --kt-ease: cubic-bezier(0.22, 1, 0.36, 1);

          background: var(--kt-navy);
          color: #f8fafc;
          min-height: 100vh;
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
          font-feature-settings: "cv02", "cv03", "cv04", "cv11";
        }

        .kt-wrap {
          max-width: 1140px;
          margin: 0 auto;
          padding-left: 24px;
          padding-right: 24px;
        }

        .kt-mono {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
          font-variant-numeric: tabular-nums;
        }

        /* Top Bar */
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
        }

        /* Hero */
        .kt-hero {
          background: var(--kt-navy);
          color: #f8fafc;
          overflow: hidden;
          border-bottom: 1px solid var(--kt-hairline-dark);
        }

        .kt-hero-grid {
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          align-items: stretch;
          min-height: 460px;
        }

        .kt-hero-copy {
          padding: 56px 40px 56px 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          z-index: 2;
        }

        .kt-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          color: #93c5fd;
          margin-bottom: 14px;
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
          line-height: 1.6;
          color: #cbd5e1;
          max-width: 54ch;
          margin: 0 0 28px 0;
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
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          transition: background-color 160ms var(--kt-ease);
        }

        .kt-btn-ghost:hover {
          background: rgba(255, 255, 255, 0.15);
        }

        .kt-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 28px;
          margin-top: 28px;
          padding-top: 20px;
          border-top: 1px solid var(--kt-hairline-dark);
        }

        .kt-meta-label {
          display: block;
          font-size: 12px;
          color: #94a3b8;
          margin-bottom: 2px;
        }

        .kt-meta-val {
          font-size: 14px;
          font-weight: 500;
          color: #f8fafc;
        }

        .kt-hero-photo {
          position: relative;
          min-height: 360px;
          overflow: hidden;
        }

        .kt-hero-photo img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .kt-hero-photo::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, var(--kt-navy) 0%, rgba(11, 19, 36, 0.32) 30%, rgba(11, 19, 36, 0.06) 100%);
          pointer-events: none;
        }

        /* White Brochure Directory Band */
        .kt-band-light {
          background: #ffffff;
          color: var(--kt-ink);
          padding: 56px 0 64px;
        }

        .kt-sec-kicker {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #1d4ed8;
          margin: 0 0 8px 0;
        }

        .kt-sec-title {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(24px, 3vw, 34px);
          line-height: 1.18;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: #0b1324;
          margin: 0 0 10px 0;
        }

        .kt-sec-sub {
          font-size: 15.5px;
          line-height: 1.6;
          color: #475569;
          max-width: 64ch;
          margin: 0 0 28px 0;
        }

        .kt-br-list {
          border-top: 1px solid #cbd5e1;
        }

        .kt-br-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 20px 14px;
          border-bottom: 1px solid #e2e8f0;
          transition: background-color 180ms var(--kt-ease);
        }

        .kt-br-row:hover {
          background-color: #f8fafc;
        }

        .kt-br-main {
          min-width: 0;
          flex: 1;
        }

        .kt-br-top {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 5px;
        }

        .kt-br-code {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 4px;
          background: #f1f5f9;
          color: #0b1324;
          border: 1px solid #cbd5e1;
        }

        .kt-br-sector {
          font-size: 12.5px;
          font-weight: 600;
          color: #475569;
        }

        .kt-br-title {
          font-family: 'Outfit', sans-serif;
          font-size: 19px;
          font-weight: 600;
          color: #0b1324;
          margin: 0 0 4px 0;
        }

        .kt-br-desc {
          font-size: 14px;
          line-height: 1.55;
          color: #334155;
          margin: 0 0 6px 0;
          max-width: 70ch;
        }

        .kt-br-meta {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: #64748b;
          font-weight: 500;
        }

        .kt-br-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .kt-dl-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 10px 16px;
          border-radius: 6px;
          background: #0b1324;
          color: #ffffff;
          font-size: 13.5px;
          font-weight: 600;
          text-decoration: none;
          transition: background-color 180ms var(--kt-ease), transform 180ms var(--kt-ease);
          min-height: 40px;
        }

        .kt-dl-btn:hover {
          background: #1d4ed8;
          transform: translateY(-1px);
        }

        .kt-view-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 14px;
          border-radius: 6px;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #0f172a;
          font-size: 13.5px;
          font-weight: 500;
          text-decoration: none;
          min-height: 40px;
          transition: border-color 180ms var(--kt-ease), background-color 180ms var(--kt-ease);
        }

        .kt-view-btn:hover {
          border-color: #0b1324;
          background: #f8fafc;
        }

        /* Bottom Dark CTA Strip */
        .kt-band-cta {
          background: var(--kt-navy-soft);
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
          .kt-hero-grid {
            grid-template-columns: 1fr;
          }
          .kt-hero-photo {
            order: -1;
            min-height: 230px;
            margin: 0 -24px;
          }
          .kt-hero-photo::after {
            background: linear-gradient(180deg, rgba(11, 19, 36, 0.1) 0%, rgba(11, 19, 36, 0.6) 75%, var(--kt-navy) 100%);
          }
          .kt-hero-copy {
            padding: 28px 0 36px;
          }
        }

        @media (max-width: 640px) {
          .kt-wrap {
            padding-left: 16px;
            padding-right: 16px;
          }
          .kt-hero-photo {
            min-height: 200px;
            margin: 0 -16px;
          }
          .kt-actions {
            flex-direction: column;
            align-items: stretch;
          }
          .kt-btn-primary,
          .kt-btn-ghost {
            width: 100%;
            justify-content: center;
          }
          .kt-hero-meta {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
          }
          .kt-band-light {
            padding: 36px 0 44px;
          }
          .kt-br-row {
            flex-direction: column;
            align-items: stretch;
            gap: 14px;
            padding: 18px 4px;
          }
          .kt-br-actions {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }
          .kt-dl-btn,
          .kt-view-btn {
            justify-content: center;
          }
        }
      `}</style>

      {/* Top Breadcrumb */}
      <div className="kt-topbar">
        <div className="kt-wrap kt-topbar-inner">
          <nav className="kt-breadcrumb" aria-label="Breadcrumb">
            <button type="button" onClick={onNavigateHome}>Home</button>
            <span>/</span>
            <span style={{ color: '#ffffff', fontWeight: 500 }}>KS Tech Labs</span>
          </nav>

          <button type="button" onClick={onNavigateHome} className="kt-btn-top">
            <ArrowLeft size={13} strokeWidth={1.5} />
            <span>Back to Home</span>
          </button>
        </div>
      </div>

      {/* Asymmetric Scene Hero */}
      <section className="kt-hero">
        <div className="kt-wrap">
          <div className="kt-hero-grid">
            <div className="kt-hero-copy">
              <div className="kt-eyebrow">
                <span className="kt-eyebrow-dot" aria-hidden="true" />
                <span>KS Tech Labs • Automation &amp; Compliance Systems</span>
              </div>

              <h1 className="kt-hero-title">
                Business Automation &amp; Compliance Software That Pays for Itself
              </h1>

              <p className="kt-hero-sub">
                AI can generate basic websites in minutes — businesses no longer buy generic code. We deploy proven WhatsApp CRM outreach engines, private rate-card AI bots, and Indian DPDP Act 2023 compliance kits built around real B2B operations.
              </p>

              <div className="kt-actions">
                <button
                  type="button"
                  onClick={() => onOpenQuote('KS Tech Labs — Live Automation Demo', { category: 'KS Tech Labs' })}
                  className="kt-btn-primary"
                >
                  <span>Book Live System Demo</span>
                  <ArrowRight size={16} strokeWidth={1.75} />
                </button>

                <a
                  href="https://wa.me/919158658885?text=Hello%20Er.%20KS,%20I%20want%20to%20discuss%20automation%20software%20with%20KS%20Tech%20Labs."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kt-btn-ghost"
                >
                  <PhoneCall size={16} strokeWidth={1.5} />
                  <span>WhatsApp Desk</span>
                </a>
              </div>

              <div className="kt-hero-meta">
                <div>
                  <span className="kt-meta-label">Ready-Kit Setup</span>
                  <span className="kt-meta-val kt-mono">5–7 Days</span>
                </div>
                <div>
                  <span className="kt-meta-label">IP &amp; Source Code</span>
                  <span className="kt-meta-val kt-mono">100% Client Owned</span>
                </div>
                <div>
                  <span className="kt-meta-label">WhatsApp Desk</span>
                  <span className="kt-meta-val kt-mono">+91 91586 58885</span>
                </div>
              </div>
            </div>

            <div className="kt-hero-photo">
              <img
                src="/images/tech/tech-hero-workspace.webp"
                alt="Engineering studio desk displaying clean architectural software wireframes and blueprints"
                loading="eager"
                fetchPriority="high"
                width="1440"
                height="810"
              />
            </div>
          </div>
        </div>
      </section>

      {/* White Band — Downloadable Industry Brochures */}
      <section id="brochures" className="kt-band-light">
        <div className="kt-wrap">
          <p className="kt-sec-kicker">Industry Solutions • Downloadable Brochures</p>
          <h2 className="kt-sec-title">KS-Branded Software Brochures for Schools, Hospitals &amp; Cloud Kitchens</h2>
          <p className="kt-sec-sub">
            Download complete 8-page illustrated solution brochures with workflow comparisons, stakeholder benefits, and rollout timelines—ready to share with school trustees, hospital directors, or cloud kitchen founders.
          </p>

          <div className="kt-br-list">
            {INDUSTRY_BROCHURES.map((b) => (
              <div key={b.code} className="kt-br-row">
                <div className="kt-br-main">
                  <div className="kt-br-top">
                    <span className="kt-br-code" style={{ borderLeft: `3px solid ${b.accent}` }}>{b.code}</span>
                    <span className="kt-br-sector">{b.sector}</span>
                  </div>
                  <h3 className="kt-br-title">{b.title}</h3>
                  <p className="kt-br-desc">{b.summary}</p>
                  <span className="kt-br-meta">
                    <FileText size={13} strokeWidth={1.75} />
                    <span>8-Page Illustrated PDF Brochure &bull; KS Chartered Engineers</span>
                  </span>
                </div>

                <div className="kt-br-actions">
                  <a
                    href={b.file}
                    download
                    className="kt-dl-btn"
                  >
                    <Download size={15} strokeWidth={1.75} />
                    <span>Download PDF</span>
                  </a>
                  <a
                    href={b.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kt-view-btn"
                  >
                    <span>Preview</span>
                    <ExternalLink size={14} strokeWidth={1.6} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Dark Consultation Strip */}
      <section className="kt-band-cta">
        <div className="kt-wrap kt-cta-flex">
          <div style={{ maxWidth: '58ch' }}>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(22px, 2.5vw, 28px)', fontWeight: 500, margin: '0 0 8px 0', color: '#ffffff' }}>
              See Any of These Systems Running Live
            </h2>
            <p style={{ fontSize: '15px', lineHeight: 1.6, color: '#cbd5e1', margin: 0 }}>
              Book a 15-minute live walkthrough of our WhatsApp CRM, RAG Quotation Agent, or DPDP Compliance Engine with Er. KS.
            </p>
          </div>

          <div className="kt-actions">
            <button
              type="button"
              onClick={() => onOpenQuote('KS Tech Labs — Live Demo & Consultation', { category: 'KS Tech Labs' })}
              className="kt-btn-primary"
            >
              <span>Schedule Live Demo</span>
              <ArrowRight size={16} strokeWidth={1.75} />
            </button>

            <a
              href="https://wa.me/919158658885?text=Hello%20Er.%20KS,%20I%20want%20to%20see%20a%20live%20demo%20of%20KS%20Tech%20Labs%20automation%20systems."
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
