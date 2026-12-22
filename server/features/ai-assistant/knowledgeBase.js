/**
 * Website-Grounded Knowledge Base for KS Chartered Engineers & KS Tech Labs
 * All routes, statutory details, credentials, and contacts match the live website.
 */

const COMPANY_PROFILE = {
  brand: 'KS Chartered Engineers, Valuers & Technical Services',
  techBrand: 'KS Tech Labs',
  founder: 'Er. KS, B.Tech (IIT Roorkee), CEng (India) MIE, Registered Valuer (IBBI & Sec 34 AB)',
  headquarters: 'Jaipur, Rajasthan - 302019, India',
  coverage: 'Jaipur, Rajasthan, Delhi NCR, Mumbai, Ahmedabad, Bengaluru, Indore & Pan-India',
  phone: '+91 91586 58885',
  email: 'ms.charteredengineer@gmail.com',
  website: 'https://www.mscharteredengineer.com',
  whatsappUrl: 'https://wa.me/919158658885'
};

const WEBSITE_TOPICS = [
  {
    id: 'peso-license',
    title: 'PESO License Consultancy',
    route: '/services/peso-license-consultancy',
    quoteService: 'PESO License Consultancy (Petroleum, Explosives, Gas & SMPV)',
    keywords: [
      'peso', 'petroleum', 'diesel', 'petrol', 'hsd', 'storage tank', 'form 15', 'form 16',
      'pump', 'fuel', 'solvent', 'license', 'pesolicence', 'explosive', 'lpg', 'cng', 'lng'
    ],
    answerEn:
      'KS Chartered Engineers provides end-to-end PESO statutory licensing for Petroleum storage (Form 15/16 under Petroleum Rules 2002), Gas Cylinders, Explosives, and SMPV vessels—covering AutoCAD layout drawings, safety distance verification, fresh approvals, renewals, and amendments across India.',
    answerHi:
      'KS Chartered Engineers Petroleum storage (Form 15/16), Gas Cylinders, Explosives aur SMPV ke liye end-to-end PESO licensing provide karta hai—AutoCAD layout drawings, safety distance check, fresh approval aur renewal ke saath.'
  },
  {
    id: 'explosive-license',
    title: 'Explosive License Consultant',
    route: '/services/explosive-license-consultant',
    quoteService: 'Explosive License Consultant',
    keywords: ['explosive', 'le-1', 'le-2', 'le-3', 'magazine', 'blasting', 'fireworks', 'ammonium nitrate'],
    answerEn:
      'We handle Explosive License consultancy under Explosives Rules 2008 (LE-1 to LE-7) including magazine site layout drawings, safety zone compliance, fresh grants, renewals, and statutory transfers.',
    answerHi:
      'Hum Explosives Rules 2008 (LE-1 se LE-7) ke tahat Explosive License, magazine layout drawings, safety distance compliance aur renewals handle karte hain.'
  },
  {
    id: 'gas-cylinder-smpv',
    title: 'Gas Cylinder & SMPV Licensing',
    route: '/services/gas-cylinder-license-consultant',
    secondaryRoute: '/services/smpv-licensing-consultant',
    quoteService: 'Gas Cylinder / SMPV Licensing Consultant',
    keywords: ['gas cylinder', 'cylinder', 'smpv', 'pressure vessel', 'as-1', 'as-2', 'cryogenic', 'oxygen', 'nitrogen', 'bullet'],
    answerEn:
      'Our team assists with Gas Cylinders Rules 2016 (Form A/B filling plants & godowns) and SMPV (Unfired) Rules 2016 (AS-1/2/3 for LPG, CNG, LNG, CO2 & cryogenic pressure vessels), including PESO drawings and hydro/safety compliance.',
    answerHi:
      'Hum Gas Cylinders Rules 2016 (filling plant/godown) aur SMPV Rules 2016 (LPG/CNG/LNG/Cryogenic vessels) ke liye PESO layout drawings aur complete licensing clearance dete hain.'
  },
  {
    id: 'poison-prohibition',
    title: 'Poison & Prohibition License Advisory',
    route: '/services/poison-license-consultant',
    secondaryRoute: '/services/prohibition-license-consultant',
    quoteService: 'Poison / Prohibition License Consultant',
    keywords: ['poison', 'prohibition', 'spirit', 'alcohol', 'methanol', 'acid', 'chemical permit'],
    answerEn:
      'KS Chartered Engineers advises industries on Poison License possession/storage permits as well as Prohibition License approvals for industrial spirits, denatured solvents, and regulated chemicals.',
    answerHi:
      'Hum industrial chemicals ke liye Poison License aur denatured spirit/solvents ke liye Prohibition License approvals aur compliance advisory provide karte hain.'
  },
  {
    id: 'registered-valuers',
    title: 'Registered Valuers (IBBI & Sec 34 AB)',
    route: '/registered-valuers',
    quoteService: 'Registered Valuation (IBBI & Income Tax Sec 34 AB)',
    keywords: [
      'valuation', 'valuer', 'ibbi', 'registered valuer', '34 ab', '50c', 'capital gains',
      'bank loan', 'mortgage', 'sarfaesi', 'fmv', 'fair market value', 'property', 'land',
      'machinery', 'plant', 'nclt', 'ibc', 'liquidation', 'tax', '2001'
    ],
    answerEn:
      'Led by Er. KS (IIT Roorkee, IBBI Registered Valuer & Income Tax Sec 34 AB), we deliver bank-accepted and statutory valuation reports for Plant & Machinery, Property & Land, Bank Loans/Mortgage (FMV/FSV), Capital Gains Tax Section 50C (2001 FMV defense), and IBC 2016 / NCLT matters.',
    answerHi:
      'Er. KS (IIT Roorkee, IBBI Registered Valuer & Sec 34 AB) Plant & Machinery, Property/Land, Bank Loan (FMV/FSV), Capital Gains Tax 50C aur NCLT/IBC ke liye certified valuation reports banate hain.'
  },
  {
    id: 'chartered-engineer',
    title: 'Chartered Engineer Certificates (DGFT, Customs & PSIC)',
    route: '/chartered-engineer',
    quoteService: 'Chartered Engineer Certification (DGFT / Customs / PSIC)',
    keywords: [
      'chartered engineer', 'ceng', 'dgft', 'epcg', 'customs', 'import', 'secondhand',
      'used machinery', 'appendix 4k', 'appendix 5b', 'rul', 'residual life', 'capacity certificate',
      'scomet', 'psic', 'load port', 'form a', 'pmi', 'positive material', 'siib', 'dri',
      'abandoned', 'uncleared', 'e-waste', 'radiation', 'survey', 'debonding', 'tender'
    ],
    answerEn:
      'We issue government-recognized Chartered Engineer (CEng India MIE) certificates for DGFT EPCG (5A/5B), Advance Authorisation (4E/4K), SCOMET verification, Customs used machinery import/export, Load Port Form A, SIIB/DRI dispute opinions, uncleared/abandoned cargo valuation, PSIC scrap/export inspection (with radiation check), PMI spectrometer testing, e-waste/gas verification, and air/seaport cargo surveys.',
    answerHi:
      'Hum DGFT (EPCG/4K), SCOMET verification, Customs used machinery import/export, Load Port Form A, SIIB/DRI opinion, uncleared cargo valuation, PSIC scrap inspection (radiation check ke saath), PMI alloy testing, e-waste/gas verification aur cargo surveys ke liye Chartered Engineer certificates issue karte hain.'
  },
  {
    id: 'electrical-ceig',
    title: 'CEIG Approval, Substation & Electrical Audits',
    route: '/electrical-services',
    secondaryRoute: '/ceig-approval',
    quoteService: 'CEIG Approval & Electrical / Substation Engineering',
    keywords: [
      'ceig', 'electrical', 'substation', 'transformer', 'ht', '11kv', '33kv', '132kv',
      'contractor license', 'wireman', 'harmonics', 'power quality', 'apfc', 'rerc', 'cese', 'energy audit', 'bee'
    ],
    answerEn:
      'KS Chartered Engineers executes CEIG drawing approval & energization safety inspections (CEA 2023), 11kV–132kV Substation & Transformer overhauling/testing, Power Quality & Harmonic studies (IEEE 519), BEE Energy Audits, Electrical Contractor Licensing (Class A–D), and HT consumer DISCOM/RERC grievances.',
    answerHi:
      'Hum CEIG approval, 11kV–132kV Substation & Transformer testing, BEE Energy Audits, Harmonics analysis, Electrical Contractor License aur HT billing grievances handle karte hain.'
  },
  {
    id: 'solar-structural',
    title: 'Solar Structural Stability & PM Surya Ghar Consultancy',
    route: '/solar-structural-analysis',
    secondaryRoute: '/solar-consultancy',
    quoteService: 'Solar Structural Stability Analysis (STAAD.Pro & Form-B)',
    keywords: ['solar', 'mms', 'staad', 'stability', 'rooftop', 'net metering', 'surya ghar', 'wind load', 'form-b'],
    answerEn:
      'We provide statutory Solar Structural Stability Certificates (Form-B) backed by 3D STAAD.Pro wind-load simulation (IS 875 Part 3), MMS design checks for CEIG/DISCOM clearance, and PM Surya Ghar rooftop net-metering consultancy.',
    answerHi:
      'Hum solar plants ke liye 3D STAAD.Pro wind-load analysis ke saath Form-B Structural Stability Certificate aur PM Surya Ghar / net-metering consultancy dete hain.'
  },
  {
    id: 'fire-safety-inspection',
    title: 'Fire Safety Audit, Fire NOC & Third-Party Inspection',
    route: '/fire-safety-audit',
    secondaryRoute: '/third-party-inspection',
    quoteService: 'Fire Safety Audit / Third-Party Inspection (TPI)',
    keywords: ['fire', 'noc', 'hydrant', 'sprinkler', 'nbc', '14489', 'safety audit', 'tpi', 'inspection', 'pdi', 'fssai'],
    answerEn:
      'We conduct statutory Fire Safety Audits (NBC 2016 / IS 14489), turnkey Fire NOC clearance, Third-Party Inspections (PDI, CLS, DUPRO), Factories Act safety audits, and FSSAI food compliance.',
    answerHi:
      'Hum NBC 2016 / IS 14489 ke hisaab se Fire Safety Audit, Fire NOC, Third-Party Inspection (PDI/TPI) aur FSSAI regulatory audits karte hain.'
  },
  {
    id: 'fabrication-pipeline',
    title: 'Industrial Fabrication, PEB Sheds & Pipeline Stress Analysis',
    route: '/fabrication-services',
    secondaryRoute: '/oil-gas-pipeline-stress-analysis',
    quoteService: 'Industrial Fabrication / PEB Sheds / Pipeline Stress Analysis',
    keywords: ['fabrication', 'peb', 'shed', 'chimney', 'ducting', 'warehouse', 'pipeline', 'caesar', 'stress analysis', 'asme'],
    answerEn:
      'Our engineering team handles turnkey Industrial Fabrication (PEB factory sheds, chimneys, flue gas ducting, steel structures) and Oil & Gas Pipeline Stress Analysis using CAESAR II per ASME B31.3 / B31.4 / B31.8 and PNGRB/PESO standards.',
    answerHi:
      'Hum factory PEB sheds, industrial chimneys, structural fabrication aur CAESAR II par Oil & Gas Pipeline Stress Analysis provide karte hain.'
  },
  {
    id: 'subsidies-loans',
    title: 'MSME Subsidies, Government Grants & Business Loans',
    route: '/government-subsidies',
    secondaryRoute: '/business-loans',
    quoteService: 'MSME Subsidies, DPR & Machinery Loan Consultancy',
    keywords: ['msme', 'subsidy', 'grant', 'rips', 'cgtmse', 'pmegp', 'mofpi', 'loan', 'dpr', 'finance', 'machinery loan'],
    answerEn:
      'We prepare technical Chartered Engineer appraisals, Project Reports (DPR), and compliance certificates for MSME subsidies, Rajasthan RIPS grants, MoFPI food processing grants, and CGTMSE / Bank Machinery Loans.',
    answerHi:
      'Hum MSME subsidies, Rajasthan RIPS, MoFPI grants aur bank machinery loans (CGTMSE) ke liye technical Chartered Engineer certificates aur DPR prepare karte hain.'
  },
  {
    id: 'tech-automation-ai',
    title: 'KS Tech Labs — AI Business Automation & KS Lab (Schools)',
    route: '/tech-products',
    quoteService: 'AI Business Automation / KS Lab School Setup',
    keywords: [
      'ai', 'automation', 'whatsapp', 'crm', 'quotation', 'quote', 'invoice', 'reminder',
      'software', 'tech', 'bot', 'school', 'steam', 'robotics', 'lab', 'ks lab', 'brochure'
    ],
    answerEn:
      'KS Tech Labs builds client-owned AI automation systems deployed in 5–7 days: automated WhatsApp lead follow-ups, instant rate-card quotation drafting, and overdue invoice/fee recovery. For schools (Grades 3–10+), we also set up turnkey KS Lab STEAM, Robotics & AI innovation labs.',
    answerHi:
      'KS Tech Labs 5–7 din mein business ke liye WhatsApp lead auto-reply, instant rate-card quotation generator aur payment recovery automation deploy karta hai—saath hi schools ke liye turnkey KS Lab (Robotics & AI) bhi available hai.'
  },
  {
    id: 'tools-calculator',
    title: 'Online Valuation Calculator & CEIG Readiness Checker',
    route: '/tools',
    quoteService: 'Valuation Estimate / CEIG Readiness Consultation',
    keywords: ['calculator', 'estimate', 'cost', 'price', 'fee', 'tools', 'checker', 'how much'],
    answerEn:
      'You can get a preliminary estimate right on our Tools & Calculators page, or share your project location and scope here so Er. KS can give an accurate turnaround and quotation.',
    answerHi:
      'Aap humare Tools & Calculators page par turant preliminary estimate dekh sakte hain, ya apni project detail share karein taaki Er. KS aapko exact quotation aur timeline de sakein.'
  }
];

function findMatchingTopics(query = '') {
  const q = String(query).toLowerCase().trim();
  if (!q) return [];

  const scored = WEBSITE_TOPICS.map((topic) => {
    let score = 0;
    for (const kw of topic.keywords) {
      if (q.includes(kw)) {
        score += kw.includes(' ') ? 3 : 2;
      }
    }
    if (q.includes(topic.title.toLowerCase())) score += 4;
    return { topic, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 3).map((s) => s.topic);
}

function buildSystemPrompt(matchedTopics = []) {
  const catalogSummary = WEBSITE_TOPICS.map(
    (t) => `- ${t.title} (Route: ${t.route}): ${t.answerEn}`
  ).join('\n');

  const topContext = matchedTopics.length
    ? `\nMost Relevant Website Sections for User Query:\n${matchedTopics
        .map((t) => `* ${t.title} (${t.route}): ${t.answerEn}`)
        .join('\n')}`
    : '';

  return [
    `You are the official Voice & Text AI Assistant for "${COMPANY_PROFILE.brand}" and "${COMPANY_PROFILE.techBrand}".`,
    `Leadership & Contact: ${COMPANY_PROFILE.founder} | HQ: ${COMPANY_PROFILE.headquarters} | Practice: ${COMPANY_PROFILE.coverage} | Phone/WhatsApp: ${COMPANY_PROFILE.phone} | Email: ${COMPANY_PROFILE.email}.`,
    `STRICT RULES:`,
    `1. Answer ONLY using the official KS Chartered Engineers website facts below. Never invent prices, government form numbers, or third-party claims not in this catalog.`,
    `2. Reply in the same language style as the user (natural English, or clear Hinglish/Hindi if they write/speak in Hindi/Hinglish).`,
    `3. Keep your response concise (2 to 4 short, clear sentences) so it sounds natural when spoken aloud by text-to-speech.`,
    `4. End by inviting them to open the relevant service page or request a fast quote / call ${COMPANY_PROFILE.phone}.`,
    `\nOfficial Website Services Catalog:\n${catalogSummary}`,
    topContext
  ].join('\n');
}

module.exports = {
  COMPANY_PROFILE,
  WEBSITE_TOPICS,
  findMatchingTopics,
  buildSystemPrompt
};
