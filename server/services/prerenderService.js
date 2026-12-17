/**
 * Dynamic SEO Pre-Rendering Service
 * Detects search crawlers and social media bots, injecting route-specific semantic HTML
 * and non-conflicting Schema.org WebPage/BreadcrumbList JSON-LD before React mounts.
 */

const BOT_USER_AGENTS = [
  'googlebot',
  'google-inspectiontool',
  'adsbot-google',
  'apis-google',
  'mediapartners-google',
  'bingbot',
  'yandex',
  'baiduspider',
  'facebookexternalhit',
  'twitterbot',
  'rogerbot',
  'linkedinbot',
  'embedly',
  'quora link preview',
  'showyoubot',
  'outbrain',
  'pinterestbot',
  'slackbot',
  'vkshare',
  'w3c_validator',
  'whatsapp',
  'flipboard',
  'tumblr',
  'bitlybot',
  'skypeuripreview',
  'nuzzel',
  'discordbot',
  'google page speed',
  'qwantify',
  'chrome-lighthouse',
  'telegrambot',
  'screaming frog',
  'duckduckgo',
  'oai-searchbot',
  'gptbot',
  'chatgpt-user',
  'perplexitybot',
  'claudebot'
];

const BOT_REGEX = new RegExp(BOT_USER_AGENTS.join('|'), 'i');

class PrerenderService {
  static isBot(userAgent) {
    if (!userAgent) return false;
    return BOT_REGEX.test(userAgent);
  }

  /**
   * Generates clean route-specific WebPage + BreadcrumbList JSON-LD
   * (Complements #business and #founder schemas already present in index.html)
   */
  static generateJsonLd(cleanPath, meta = {}) {
    const targetPath = cleanPath === '/' ? '/' : cleanPath;
    const canonical = meta.canonical || `https://www.mscharteredengineer.com${targetPath}`;
    const pageTitle = (meta.title || 'KS Chartered Engineers, Valuers & Technical Services').trim();
    const pageDesc = (meta.description || 'KS Chartered Engineers, Valuers & Technical Services (IIT Roorkee alumni) in Jaipur & Pan-India.').trim();

    const webPageSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      "url": canonical,
      "name": pageTitle,
      "description": pageDesc,
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://www.mscharteredengineer.com/#website"
      },
      "about": {
        "@id": "https://www.mscharteredengineer.com/#business"
      }
    };

    const breadcrumbItems = [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.mscharteredengineer.com/"
      }
    ];

    if (targetPath !== '/') {
      breadcrumbItems.push({
        "@type": "ListItem",
        "position": 2,
        "name": pageTitle.replace(/\|.*/, '').trim(),
        "item": canonical
      });
    }

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbItems
    };

    return `
      <script type="application/ld+json">
        ${JSON.stringify(webPageSchema)}
      </script>
      <script type="application/ld+json">
        ${JSON.stringify(breadcrumbSchema)}
      </script>
    `;
  }

  /**
   * Returns rich semantic pre-rendered HTML for search crawlers
   */
  static getPrerenderedHtml(cleanPath, meta = {}) {
    const title = meta.title || 'KS Chartered Engineers & IBBI Registered Valuers';
    const desc = meta.description || 'Statutory engineering valuation, Chartered Engineer certification, and CEIG advisory services by IIT Roorkee alumni across Jaipur & Pan-India.';

    if (cleanPath.startsWith('/registered-valuer') || cleanPath === '/valuation-services' || cleanPath === '/valuation' || cleanPath === '/assets-valuation') {
      return `
        <main class="prerendered-content" style="padding: 40px 20px; max-width: 1200px; margin: 0 auto; font-family: system-ui, -apple-system, sans-serif; color: #1e293b;">
          <header style="margin-bottom: 30px;">
            <p style="font-size: 0.85rem; color: #0284c7; font-weight: 700; text-transform: uppercase;">KS Chartered Engineers · Section 34 AB Wealth Tax Act &amp; IBBI Registered Valuers</p>
            <h1 style="font-size: 2.2rem; font-weight: 800; color: #0f172a; margin-top: 8px;">Registered Valuers | Accurate, Reliable &amp; Compliant Statutory Valuations</h1>
            <p style="font-size: 1.1rem; line-height: 1.6; color: #475569;">${desc}</p>
          </header>

          <section style="margin-bottom: 40px;">
            <h2 style="font-size: 1.5rem; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">Statutory Valuation Asset Classes &amp; Disciplines</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin-top: 20px;">
              <article style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 20px;">
                <h3 style="font-size: 1.15rem; color: #0f172a;">1. Plant &amp; Machinery Valuations (IndAS 16 / Companies Act 2013)</h3>
                <p style="font-size: 0.95rem; color: #475569; line-height: 1.5;">Physical technical inspection, balance useful life (RUL) estimation, and Fair Market Value (FMV) assessment for manufacturing plants, heavy industrial machinery, and utilities.</p>
              </article>
              <article style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 20px;">
                <h3 style="font-size: 1.15rem; color: #0f172a;">2. Corporate M&amp;A, DCF &amp; Share Transfer (Rule 11UA(2) &amp; FEMA)</h3>
                <p style="font-size: 0.95rem; color: #475569; line-height: 1.5;">Statutory Discounted Cash Flow (DCF), Net Asset Value (NAV), and PE multiple appraisals for FDI/FEMA compliance, Section 247, rights issues, and NCLT mergers.</p>
              </article>
              <article style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 20px;">
                <h3 style="font-size: 1.15rem; color: #0f172a;">3. Capital Gains 50C &amp; 2001 Fair Market Value (Income Tax Act 1961)</h3>
                <p style="font-size: 0.95rem; color: #475569; line-height: 1.5;">Government-approved valuation reports for capital gains tax indexation as on 01-04-2001, defending Section 50C circle rate disputes before Assessing Officers &amp; ITAT.</p>
              </article>
              <article style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 20px;">
                <h3 style="font-size: 1.15rem; color: #0f172a;">4. Bank Mortgage, Secured Lending &amp; SARFAESI Standards</h3>
                <p style="font-size: 0.95rem; color: #475569; line-height: 1.5;">Dual-methodology appraisals establishing Fair Market Value (FMV), Realizable Value, and Forced Sale Value (FSV) for industrial estates, commercial complexes, and real estate.</p>
              </article>
              <article style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 20px;">
                <h3 style="font-size: 1.15rem; color: #0f172a;">5. Court Litigation, Partition &amp; IBC Valuations</h3>
                <p style="font-size: 0.95rem; color: #475569; line-height: 1.5;">Independent admissible valuation certificates for High Court disputes, family partition deeds, probate matters, and CIRP liquidation value under IBBI regulations.</p>
              </article>
            </div>
          </section>

          <footer style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 24px;">
            <h3 style="margin-top: 0;">Contact KS Chartered Engineers for Valuation Appraisals</h3>
            <p>Phone: <strong>+91 91586 58885</strong> | Email: ms.charteredengineer@gmail.com | Location: Jaipur, Rajasthan - 302019 (Pan-India Practice) | Lead Valuer: Er. KS, CEng (India) MIE, IIT Roorkee</p>
          </footer>
        </main>
      `;
    }

    if (cleanPath === '/services/peso-license-consultancy' || cleanPath === '/peso-license-consultancy' || cleanPath === '/peso-license' || cleanPath === '/peso-license-consultant') {
      return `
        <main class="prerendered-content" style="padding: 40px 20px; max-width: 1200px; margin: 0 auto; font-family: system-ui, -apple-system, sans-serif; color: #1e293b;">
          <header style="margin-bottom: 30px;">
            <p style="font-size: 0.85rem; color: #ea580c; font-weight: 700; text-transform: uppercase;">KS Chartered Engineers · PESO Statutory Licensing &amp; Engineering Drawings</p>
            <h1 style="font-size: 2.2rem; font-weight: 800; color: #0f172a; margin-top: 8px;">PESO License Consultancy (Petroleum, Explosives, Gas Cylinders &amp; SMPV)</h1>
            <p style="font-size: 1.1rem; line-height: 1.6; color: #475569;">${desc}</p>
          </header>
          <section style="margin-bottom: 35px;">
            <h2 style="font-size: 1.5rem; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">PESO Statutory Frameworks &amp; License Forms</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; margin-top: 18px;">
              <article style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 18px;">
                <h3 style="font-size: 1.1rem; color: #0f172a;">1. Petroleum License (Petroleum Rules 2002)</h3>
                <p style="font-size: 0.92rem; color: #475569;">Storage, handling &amp; transport of Class A, B &amp; C petroleum products (Form 15, Form 16, consumer pumps &amp; bulk tanker Form XI/XIV).</p>
              </article>
              <article style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 18px;">
                <h3 style="font-size: 1.1rem; color: #0f172a;">2. Explosives License (Explosives Rules 2008)</h3>
                <p style="font-size: 0.92rem; color: #475569;">Manufacturing, magazine storage, possession/use, sale &amp; transport clearances covering Form LE-1 through Form LE-7.</p>
              </article>
              <article style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 18px;">
                <h3 style="font-size: 1.1rem; color: #0f172a;">3. Gas Cylinder License (Gas Cylinders Rules 2016)</h3>
                <p style="font-size: 0.92rem; color: #475569;">Compressed gas cylinder filling (Form A), storage godowns (Form B), cascades, ISO containers &amp; import/export approvals.</p>
              </article>
              <article style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 18px;">
                <h3 style="font-size: 1.1rem; color: #0f172a;">4. SMPV License (SMPV Unfired Rules 2016)</h3>
                <p style="font-size: 0.92rem; color: #475569;">Static &amp; mobile pressure vessels for LPG, CNG, LNG, Hydrogen &amp; cryogenic gases (Form AS-1, AS-2 &amp; AS-3).</p>
              </article>
            </div>
          </section>
          <section style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 22px;">
            <h2 style="font-size: 1.25rem; color: #0f172a; margin-top: 0;">Fresh Licenses, Renewals, Amendments, Transfers &amp; AutoCAD Drawings</h2>
            <p style="font-size: 0.95rem; color: #475569; line-height: 1.6;">Complete lifecycle support including Prior Approval, AutoCAD safety distance layout drawings, license renewals, capacity alterations, transfers, change in constitution, Third-Party Inspection (TPI), and PESO Circle Office liaison across India. Contact: +91 91586 58885 | Lead Engineer: Er. KS (IIT Roorkee).</p>
          </section>
        </main>
      `;
    }

    if (cleanPath === '/dpdp-compliance' || cleanPath === '/privacy-policy' || cleanPath === '/cookie-policy' || cleanPath === '/data-privacy-rights' || cleanPath === '/privacy-grievance' || cleanPath === '/terms-and-conditions') {
      return `
        <main class="prerendered-content" style="padding: 40px 20px; max-width: 1000px; margin: 0 auto; font-family: system-ui, -apple-system, sans-serif; color: #1e293b;">
          <header style="margin-bottom: 24px;">
            <p style="font-size: 0.85rem; color: #d97706; font-weight: 700;">KS CHARTERED ENGINEERS · STATUTORY COMPLIANCE ARCHITECTURE (DPDP ACT 2023)</p>
            <h1 style="font-size: 2rem; color: #0f172a;">${title}</h1>
            <p style="font-size: 1.05rem; color: #475569; line-height: 1.6;">${desc}</p>
          </header>
          <section style="line-height: 1.6; color: #334155;">
            <h2>Data Fiduciary &amp; Privacy Governance Framework</h2>
            <p>KS Chartered Engineers maintains strict adherence to the Digital Personal Data Protection Act 2023 (DPDP Act). We uphold Section 5 statutory notices, Section 6 unbundled affirmative consent, Chapter III Data Principal statutory rights (Access, Correction, Erasure, Nomination), and Section 13 dedicated Grievance Redressal channels.</p>
            <h3>Key Statutory Compliance Features:</h3>
            <ul>
              <li><strong>Zero Pre-ticked Consent:</strong> All tracking cookies and optional analytics stay disabled by default.</li>
              <li><strong>180-Day Automated Retention Schedule:</strong> Personal identifying data from inquiry forms is automatically pruned and anonymized after 180 days in accordance with Section 8(7).</li>
              <li><strong>Grievance Redressal Officer:</strong> Dedicated statutory officer available for 30-day SLA dispute resolution before escalation to the Data Protection Board of India (DPBI).</li>
            </ul>
          </section>
        </main>
      `;
    }

    return `
      <main class="prerendered-content" style="padding: 40px 20px; max-width: 1200px; margin: 0 auto; font-family: system-ui, -apple-system, sans-serif; color: #1e293b;">
        <header style="margin-bottom: 30px;">
          <p style="font-size: 0.85rem; color: #0284c7; font-weight: 700; text-transform: uppercase;">KS Chartered Engineers · Approved Valuers (Sec 34 AB) · IIT Roorkee Alumni</p>
          <h1 style="font-size: 2.2rem; font-weight: 800; color: #0f172a; margin-top: 8px;">${title}</h1>
          <p style="font-size: 1.1rem; line-height: 1.6; color: #475569;">${desc}</p>
        </header>

        <section style="margin-bottom: 40px;">
          <h2 style="font-size: 1.5rem; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">Comprehensive Statutory Engineering &amp; Valuation Services</h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; margin-top: 20px;">
            <div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; background: #ffffff;">
              <h3 style="font-size: 1.1rem; color: #0f172a; margin-top: 0;">Chartered Engineer Certifications</h3>
              <p style="font-size: 0.9rem; color: #64748b;">Customs duty exemptions, EPCG scheme, secondhand machinery import certification, DGFT Appendix 4K attestation, and factory capacity audits.</p>
            </div>
            <div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; background: #ffffff;">
              <h3 style="font-size: 1.1rem; color: #0f172a; margin-top: 0;">IBBI &amp; Statutory Asset Valuations</h3>
              <p style="font-size: 0.9rem; color: #64748b;">Plant &amp; Machinery, Land &amp; Buildings, Fair Market Value (FMV), Capital Gains Section 50C, and DCF equity valuation.</p>
            </div>
            <div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; background: #ffffff;">
              <h3 style="font-size: 1.1rem; color: #0f172a; margin-top: 0;">Solar &amp; CEIG Clearances</h3>
              <p style="font-size: 0.9rem; color: #64748b;">Chief Electrical Inspector to Government (CEIG) safety drawing approvals, MMS structural stability, and wind load analysis.</p>
            </div>
            <div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; background: #ffffff;">
              <h3 style="font-size: 1.1rem; color: #0f172a; margin-top: 0;">MSME Subsidies &amp; Bank DPR</h3>
              <p style="font-size: 0.9rem; color: #64748b;">Bankable Detailed Project Reports (DPR), TEV studies, and statutory subsidy certifications for RIPS 2024, PMEGP, and CGTMSE loans.</p>
            </div>
          </div>
        </section>

        <section style="background: #f1f5f9; border-radius: 8px; padding: 24px; margin-bottom: 30px;">
          <h2 style="font-size: 1.3rem; color: #0f172a; margin-top: 0;">Headquarters &amp; Contact Information</h2>
          <p style="font-size: 0.95rem; color: #334155; line-height: 1.6;">
            <strong>KS Chartered Engineers, Valuers &amp; Technical Services</strong><br />
            Principal Engineer: Er. KS, CEng (India) MIE, IIT Roorkee<br />
            Phone / WhatsApp: <a href="tel:+919158658885" style="color: #0284c7; text-decoration: none;">+91 91586 58885</a> | Email: ms.charteredengineer@gmail.com<br />
            Head Office: Jaipur, Rajasthan - 302019, India (Serving Nationwide across all Industrial Corridors)
          </p>
        </section>
      </main>
    `;
  }
}

module.exports = PrerenderService;
