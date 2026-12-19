const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const inquiryController = require('./controllers/inquiryController');
const toolsController = require('./controllers/toolsController');
const dpdpController = require('./controllers/dpdpController');
const retentionService = require('./services/retentionService');
const prerenderService = require('./services/prerenderService');
const assistantController = require('./features/ai-assistant/assistantController');

const app = express();
const PORT = process.env.PORT || 5000;

// Security & SEO Headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(self), geolocation=()');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});

// Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    service: 'KS Chartered Engineers, Valuers & Technical Services API',
    headquarters: 'Jaipur, Rajasthan',
    founder: 'Er. KS, CEng (India) MIE, IIT Roorkee',
    contact: '+91 91586 58885',
    timestamp: new Date().toISOString()
  });
});

// Statistics API
app.get('/api/stats', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      completedValuations: "1,200+",
      dprProjectsFinanced: "₹650+ Cr",
      solarCeigClearances: "450+ MW",
      clientSatisfaction: "99.4%",
      activeCorporateClients: "380+",
      yearsOfExcellence: "10+"
    }
  });
});

// Admin Authentication Endpoint
app.post('/api/admin/verify', (req, res) => {
  const { password } = req.body;
  const adminSecret = process.env.ADMIN_PASSWORD || 'psrlms0707';

  if (password === adminSecret) {
    return res.status(200).json({
      success: true,
      message: 'Authentication successful',
      token: 'admin-auth-' + Date.now()
    });
  } else {
    return res.status(401).json({
      success: false,
      message: 'Incorrect Admin Passkey. Access Denied.'
    });
  }
});

// Admin Authorization Middleware
const requireAdminAuth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.replace(/^Bearer\s+/i, '');
  const adminSecret = process.env.ADMIN_PASSWORD || 'psrlms0707';

  if (token && (token.startsWith('admin-auth-') || token === adminSecret)) {
    return next();
  }
  return res.status(401).json({ success: false, message: 'Unauthorized. Admin credentials required.' });
};

// Inquiries & Leads Endpoints
app.get('/api/inquiries', requireAdminAuth, inquiryController.getInquiries);
app.post('/api/inquiries', inquiryController.createInquiry);
app.patch('/api/inquiries/:id', requireAdminAuth, inquiryController.updateInquiryStatus);
app.delete('/api/inquiries/:id', requireAdminAuth, inquiryController.deleteInquiry);

const fs = require('fs');

// Smart Engineering Tools Endpoints
app.post('/api/tools/valuation-estimate', toolsController.calculateValuationEstimate);
app.post('/api/tools/ceig-readiness', toolsController.checkCeigReadiness);

// KS Voice & Text Website AI Assistant Endpoints
app.get('/api/ai/assistant/status', assistantController.getAssistantHealth);
app.post('/api/ai/assistant', assistantController.handleAssistantQuery);

// ─────────────────────────────────────────────────────────
// DPDP Act 2023 Statutory Compliance & Audit Endpoints
// ─────────────────────────────────────────────────────────
// Initialize background retention engine (Section 8(7))
retentionService.init();

// Statutory Cookie Consent Logging (Section 6)
app.post('/api/dpdp/consent', dpdpController.recordConsent);
app.get('/api/dpdp/consents', requireAdminAuth, dpdpController.getConsents);

// Privacy Grievance Redressal (Section 13)
app.post('/api/dpdp/grievance', dpdpController.submitGrievance);
app.get('/api/dpdp/grievances', requireAdminAuth, dpdpController.getGrievances);
app.patch('/api/dpdp/grievances/:id', requireAdminAuth, dpdpController.updateGrievance);

// Data Principal Statutory Rights (Chapter III, Sections 11-14)
app.post('/api/dpdp/rights-request', dpdpController.submitRightsRequest);
app.get('/api/dpdp/rights-requests', requireAdminAuth, dpdpController.getRightsRequests);

// Automated Data Retention Status & Manual Execution
app.get('/api/dpdp/retention/status', dpdpController.getRetentionStatus);
app.post('/api/dpdp/retention/run', requireAdminAuth, dpdpController.triggerRetentionPrune);

// Route Meta for Dynamic SEO & Social Sharing Crawlers
const ROUTE_META = {
  '/': {
    title: 'Chartered Engineer in Jaipur & India | KS Chartered Engineers, Valuers & Technical Services',
    description: 'KS Chartered Engineers, Valuers & Technical Services (IIT Roorkee): Certified Chartered Engineer in Jaipur & Pan-India. Plant & Machinery Valuation, MSME Subsidies & Grants, Bank Loan Appraisals, Capital Gains 50C, DGFT & CEIG Solar. Call +91 91586 58885.',
    canonical: 'https://www.mscharteredengineer.com/',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/services': {
    title: 'Services We Offer | Chartered Engineer, Valuation & Audits | KS Chartered Engineers',
    description: 'Explore 23+ engineering, Registered Valuer, CEIG electrical safety, structural audit, AutoCAD drafting, and statutory certification services across India by IIT Roorkee Chartered Engineers.',
    canonical: 'https://www.mscharteredengineer.com/services',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/chartered-engineer': {
    title: 'Chartered Engineer in Jaipur & India | DGFT, Customs & Machinery | KS Chartered Engineers',
    description: 'Government recognized Chartered Engineer (CEng India MIE) certificates for DGFT Advance Authorisation (Appendix 4K), EPCG Nexus (Appendix 5B), Customs secondhand machinery import appraisal, and Ministry of MSME / MoFPI grants.',
    canonical: 'https://www.mscharteredengineer.com/chartered-engineer',
    ogImage: 'https://www.mscharteredengineer.com/seo/chartered-engineer-certificate-statutory.jpg'
  },
  '/property-valuation': {
    title: 'Property & Land Valuation Services in Jaipur & India | KS Chartered Engineers',
    description: 'Registered Valuer residential, commercial, and industrial property & land valuation reports per CPWD Plinth Area rates, State DLC / Circle Rates & IBBI standards.',
    canonical: 'https://www.mscharteredengineer.com/property-valuation',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/bank-valuation': {
    title: 'Bank Loan & Mortgage Valuation (FMV & FSV) | KS Chartered Engineers',
    description: 'Bank-accepted Fair Market Value (FMV), Realizable Value, and Forced Sale Value (FSV) appraisals for mortgage lending, LAP, consortium finance & SARFAESI compliance.',
    canonical: 'https://www.mscharteredengineer.com/bank-valuation',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/tax-valuation': {
    title: 'Capital Gains 50C & 2001 Fair Market Valuation | KS Chartered Engineers',
    description: 'Section 34 AB Income Tax Registered Valuer reports for Capital Gains Tax Section 50C, 54, 54EC, and Fair Market Value as on 01-04-2001 indexation defense.',
    canonical: 'https://www.mscharteredengineer.com/tax-valuation',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/ibc-valuation': {
    title: 'IBC 2016 & NCLT Asset Valuation | IBBI Registered Valuer | KS Chartered Engineers',
    description: 'Independent Fair Value and Liquidation Value reports under Insolvency and Bankruptcy Code (IBC 2016) for Resolution Professionals (RPs), CoC & NCLT filings.',
    canonical: 'https://www.mscharteredengineer.com/ibc-valuation',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/machinery-valuation': {
    title: 'Plant & Machinery Valuation | DRC & Balance Useful Life | KS Chartered Engineers',
    description: 'Technical Plant & Machinery valuation using Depreciated Replacement Cost (DRC), IndAS 16 componentization & RUL assessment for banks, customs & audits.',
    canonical: 'https://www.mscharteredengineer.com/machinery-valuation',
    ogImage: 'https://www.mscharteredengineer.com/seo/plant-machinery-asset-valuation-india.jpg'
  },
  '/safety-energy-audits': {
    title: 'Industrial Safety, CESE & BEE Energy Audits | KS Chartered Engineers',
    description: 'Chartered Electrical Safety Engineer (CESE) audits under CEA Regulations 2023, BEE Energy Audits, Factories Act Form 8/9/10 competency testing & NSCI safety audits.',
    canonical: 'https://www.mscharteredengineer.com/safety-energy-audits',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/fssai': {
    title: 'FSSAI Compliance, License Renewal & Hygiene Audits | KS Chartered Engineers',
    description: 'FSSAI Central & State license registration, annual returns (Form D1/D2), hygiene audits, and suspension revocation advisory across Jaipur & India.',
    canonical: 'https://www.mscharteredengineer.com/fssai',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/advisory': {
    title: 'Technical Advisory & IndAS 16 Componentization | KS Chartered Engineers',
    description: 'IndAS 16 fixed asset componentization, impairment testing (IndAS 36), OEE benchmarking, and industrial process audits by IIT Roorkee Chartered Engineers.',
    canonical: 'https://www.mscharteredengineer.com/advisory',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/third-party-inspection': {
    title: 'Third-Party Audit & Inspection Services (PDI, CLS, DUPRO) | KS Chartered Engineers',
    description: 'Independent pre-dispatch inspection (PDI), DUPRO, container loading supervision, and technical quality audits with geo-tagged verification across India.',
    canonical: 'https://www.mscharteredengineer.com/third-party-inspection',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/services/peso-license-consultancy': {
    title: 'PESO License Consultancy (Petroleum, Explosives, Gas & SMPV) | KS Chartered Engineers',
    description: 'End-to-end PESO statutory licensing for Petroleum Rules 2002 (Form 15/16), Explosives Rules 2008 (LE-1 to LE-7), Gas Cylinders Rules 2016 (Form A/B) & SMPV Rules 2016 (AS-1/2/3). Fresh, Renewal, Amendment, Transfer & AutoCAD Layouts.',
    keywords: 'PESO License Consultant, PESO Approval India, Petroleum License Form 15 16, SMPV License AS-1 AS-2 AS-3, Explosive License LE-1 LE-2 LE-3, Gas Cylinder Rules Form A Form B, PESO Jaipur Rajasthan',
    canonical: 'https://www.mscharteredengineer.com/services/peso-license-consultancy',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/electrical-services': {
    title: 'High Voltage Testing, Transformer Services & Substation Engineering | KS Chartered Engineers',
    description: 'Turnkey 11kV to 132kV Substation Erection, High Voltage Breaker Testing, Power Transformer Overhauling, High-Vacuum Oil Filtration, Cable Jointing and CEA Safety Audits.',
    canonical: 'https://www.mscharteredengineer.com/electrical-services',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/fabrication-services': {
    title: 'Industrial Fabrication, PEB Shed & Iron Work Services | KS Group (IIT Roorkee)',
    description: 'Turnkey Industrial Chimney Fabrication, Flue Gas Ducting, Heavy Iron & Mild Steel Structural Works, Factory PEB Sheds, and Architectural Glass Works.',
    canonical: 'https://www.mscharteredengineer.com/fabrication-services',
    ogImage: 'https://www.mscharteredengineer.com/fabrication/industrial-chimney-stack-fabrication.jpg'
  },
  '/purpose-selector': {
    title: 'Valuation Purpose Selector & Document Checklist Tool | KS Chartered Engineers',
    description: 'Interactive purpose discovery wizard to identify the exact valuation methodology, required documents, turnaround time, and instant fee quote.',
    canonical: 'https://www.mscharteredengineer.com/purpose-selector',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/who-we-serve': {
    title: 'Who We Serve | Banks, CAs, Advocates, Exporters & MSMEs | KS Chartered Engineers',
    description: 'Tailored Chartered Engineer certifications and Registered Valuer reports for Commercial Banks, Chartered Accountants, Legal Advocates, Builders & Exporters.',
    canonical: 'https://www.mscharteredengineer.com/who-we-serve',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/process': {
    title: '8-Step Auditable Valuation & Certification Process | KS Chartered Engineers',
    description: 'Transparent 8-step engineering workflow from scrutiny and physical site inspection to peer audit and stamped final report dispatch in 24–48 hours.',
    canonical: 'https://www.mscharteredengineer.com/process',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/tools': {
    title: 'Interactive Engineering & Valuation Tools | KS Chartered Engineers',
    description: 'Free smart engineering calculators: Plant & Machinery Depreciation Calculator, Solar CEIG Compliance Checker, and DPDP Self-Assessment Audit.',
    canonical: 'https://www.mscharteredengineer.com/tools',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/calculator': {
    title: 'Plant & Machinery Valuation Calculator | KS Chartered Engineers',
    description: 'Compute Remaining Useful Life (RUL), Straight-Line (SLM) & Written-Down Value (WDV) depreciation and Fair Market Value online.',
    canonical: 'https://www.mscharteredengineer.com/calculator',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/solar-checker': {
    title: 'Solar CEIG Compliance Checker | KS Chartered Engineers',
    description: 'Instant regulatory clearance check for rooftop & MW-scale solar power plants under CEA Safety Regulations & Rajasthan CEIG norms.',
    canonical: 'https://www.mscharteredengineer.com/solar-checker',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/credentials': {
    title: 'Statutory Credentials & IEI Recognition | KS Chartered Engineers',
    description: 'Institution of Engineers (India) Corporate Member CEng MIE, Section 34 AB Wealth Tax Approved Valuer, and IIT Roorkee academic heritage.',
    canonical: 'https://www.mscharteredengineer.com/credentials',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/founder': {
    title: 'Core Team & Leadership — IIT Roorkee | KS Chartered Engineers',
    description: 'Led by Er. KS (B.Tech Mechanical Engineering, IIT Roorkee; CEng India MIE). 15+ years delivering statutory valuations and certifications across India.',
    canonical: 'https://www.mscharteredengineer.com/founder',
    ogImage: 'https://www.mscharteredengineer.com/ks-founder.webp'
  },
  '/contact': {
    title: 'Contact Us — Jaipur Head Office & Pan-India Desk | KS Chartered Engineers',
    description: 'Reach KS Chartered Engineers in Jaipur (PIN 302019). Phone & WhatsApp: +91 91586 58885 | Email: ms.charteredengineer@gmail.com.',
    canonical: 'https://www.mscharteredengineer.com/contact',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/projects': {
    title: 'Projects & Engineering Gallery | KS Chartered Engineers',
    description: 'Explore completed industrial plant valuations, solar CEIG projects, heavy fabrication installations, and architectural inspections across India.',
    canonical: 'https://www.mscharteredengineer.com/projects',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/ks-group': {
    title: 'KS Group | Integrated Engineering Consultancy & Departments',
    description: 'Explore KS Group divisions: Valuation & Registered Valuers, Chartered Engineering Certifications, Solar & Electrical, Fabrication & KS Tech Labs.',
    canonical: 'https://www.mscharteredengineer.com/ks-group',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/blog': {
    title: 'Technical Insights, Regulatory Guides & Blog | KS Chartered Engineers',
    description: 'Authoritative engineering guides on DGFT Appendix 4K, Plant & Machinery DRC valuation, CESE electrical audits, Factories Act 1948, and CEIG Solar clearances.',
    canonical: 'https://www.mscharteredengineer.com/blog',
    ogImage: 'https://www.mscharteredengineer.com/blog/dgft-engineer.webp'
  },
  '/blog/dgft-advance-authorisation-guide': {
    title: 'DGFT Advance Authorisation & EPCG: Chartered Engineer Guide | KS Chartered Engineers',
    description: 'Step-by-step statutory process for exporters to obtain duty-free raw material import licenses, Appendix 4K certification, and EPCG nexus verification under FTP 2023.',
    canonical: 'https://www.mscharteredengineer.com/blog/dgft-advance-authorisation-guide',
    ogImage: 'https://www.mscharteredengineer.com/blog/dgft-engineer.webp'
  },
  '/blog/plant-machinery-valuation-bank-loans': {
    title: 'Plant & Machinery Valuation for Bank Finance & IndAS 16 | KS Chartered Engineers',
    description: 'Detailed analysis of DRC, Market, and DCF valuation methodologies used for Consortium Bank Loans, Impairment testing, and IndAS 16 Asset Componentization.',
    canonical: 'https://www.mscharteredengineer.com/blog/plant-machinery-valuation-bank-loans',
    ogImage: 'https://www.mscharteredengineer.com/blog/valuation-machinery.webp'
  },
  '/blog/chartered-electrical-safety-engineer-cese-audits': {
    title: 'Chartered Electrical Safety Engineer (CESE) & BEE Energy Audits | KS Chartered Engineers',
    description: 'Mandatory statutory electrical inspections, CEA Regulations compliance, infrared thermography, and BEE energy conservation protocols for industrial facilities.',
    canonical: 'https://www.mscharteredengineer.com/blog/chartered-electrical-safety-engineer-cese-audits',
    ogImage: 'https://www.mscharteredengineer.com/blog/electrical-cese.webp'
  },
  '/blog/factories-act-1948-boilers-competent-person-certification': {
    title: 'Factories Act 1948: Competent Person Certification for Boilers & Cranes | KS Chartered Engineers',
    description: 'Statutory compliance requirements under Section 28, 29, and 31 of the Factories Act 1948 for industrial cranes, hoists, pressure vessels, and Form 8/9/10 certificates.',
    canonical: 'https://www.mscharteredengineer.com/blog/factories-act-1948-boilers-competent-person-certification',
    ogImage: 'https://www.mscharteredengineer.com/blog/boilers-inspection.webp'
  },
  '/blog/solar-ceig-drawing-approval-guide': {
    title: 'Solar CEIG Compliance & Drawing Approval Checklist | KS Chartered Engineers',
    description: 'Statutory pathway to secure Chief Electrical Inspector to Government (CEIG) electrical stability approvals, SLD validation, and grid clearances for solar plants.',
    canonical: 'https://www.mscharteredengineer.com/blog/solar-ceig-drawing-approval-guide',
    ogImage: 'https://www.mscharteredengineer.com/blog/solar-ceig.webp'
  },
  '/faq': {
    title: 'Frequently Asked Questions (FAQ) | Chartered Engineer & Valuers | KS Chartered Engineers',
    description: 'Authoritative answers on DGFT Appendix 4K, Plant & Machinery Valuation, Capital Gains 50C, Bank FSV, CEIG Solar Approvals, and FSSAI licensing.',
    canonical: 'https://www.mscharteredengineer.com/faq',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/pan-india': {
    title: 'Chartered Engineer Pan-India Corridors & Industrial Hubs | KS Chartered Engineers',
    description: 'Pan-India Chartered Engineer & Registered Valuer coverage across Delhi-NCR, Mumbai-Pune, Ahmedabad-Gujarat, Jaipur-Rajasthan, Bengaluru-Chennai, and Indore.',
    canonical: 'https://www.mscharteredengineer.com/pan-india',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/chartered-engineer-delhi': {
    title: 'Chartered Engineer Delhi NCR, Gurgaon & Noida | DGFT & Customs Valuer',
    description: 'Government Approved Chartered Engineer & Registered Valuer in Delhi-NCR led by Er. KS (IIT Roorkee). DGFT Advance Authorisation, ICD Customs & NCLT Asset Valuation.',
    canonical: 'https://www.mscharteredengineer.com/chartered-engineer-delhi',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/chartered-engineer-mumbai': {
    title: 'Chartered Engineer Mumbai & Pune | JNPT Customs, EPCG & Plant Valuation',
    description: 'Certified Chartered Engineer & Registered Valuer for Mumbai MMR & Pune. JNPT Port Customs second-hand machinery appraisals, MIDC Chakan valuation & NCLT reports.',
    canonical: 'https://www.mscharteredengineer.com/chartered-engineer-mumbai',
    ogImage: 'https://www.mscharteredengineer.com/corridors/mumbai_pune_hero.jpg'
  },
  '/chartered-engineer-ahmedabad': {
    title: 'Chartered Engineer Ahmedabad, Gujarat & Surat | GIDC Industrial Valuer',
    description: 'Certified Chartered Engineer in Ahmedabad, Surat & Vadodara. Mundra & Kandla Port Customs clearance, chemical/textile plant appraisals & GIDC valuations.',
    canonical: 'https://www.mscharteredengineer.com/chartered-engineer-ahmedabad',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/chartered-engineer-jaipur': {
    title: 'Chartered Engineer Jaipur & Rajasthan | IIT Roorkee HQ | RIICO Approved',
    description: 'Best Chartered Engineer in Jaipur & Rajasthan (PIN 302019). Er. KS (IIT Roorkee). Plant Valuation, CEIG Solar Approvals, Capital Gains 50C, DGFT & Bank Reports.',
    canonical: 'https://www.mscharteredengineer.com/chartered-engineer-jaipur',
    ogImage: 'https://www.mscharteredengineer.com/corridors/jaipur_hq_hero.jpg'
  },
  '/chartered-engineer-bangalore': {
    title: 'Chartered Engineer Bangalore, Chennai & Hyderabad | Tech & Industrial SEZ Valuer',
    description: 'Certified Chartered Engineer in Bengaluru, Chennai & Hyderabad. High-tech manufacturing appraisal, DGFT EPCG exports, STPI/SEZ certifications & machinery valuation.',
    canonical: 'https://www.mscharteredengineer.com/chartered-engineer-bangalore',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/chartered-engineer-indore': {
    title: 'Chartered Engineer Indore, Pithampur & Central India | Industrial Valuer',
    description: 'Chartered Engineer & Registered Valuer serving Indore, Pithampur Auto SEZ, Bhopal & MP industrial corridors for bank appraisals, RUL & DGFT certifications.',
    canonical: 'https://www.mscharteredengineer.com/chartered-engineer-indore',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/admin': {
    title: 'Admin Control Center | KS Chartered Engineers',
    description: 'Internal Lead Management & DPDP Statutory Registers Console.',
    noindex: true,
    canonical: 'https://www.mscharteredengineer.com/admin'
  },
  '/tech-products': {
    title: 'KS Tech Labs — AI Solutions, Mobile Apps & Enterprise Software Products | KS Group',
    description: 'Explore proprietary AI agents, RAG chatbots, native Android & iOS mobile applications, custom ERP software, and cloud SaaS products developed by KS Tech Labs (IIT Roorkee alumni). Call +91 91586 58885.',
    keywords: 'AI agent development, RAG chatbot, WhatsApp AI chatbot, enterprise software products, Android app development Jaipur India, custom ERP software, IT software company, KS Tech Labs, SaaS development, software development company Jaipur',
    canonical: 'https://www.mscharteredengineer.com/tech-products',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/government-subsidies': {
    title: 'Government Subsidies & Grants 2024-25 | RIPS, PMEGP & MSME | KS Chartered Engineers',
    description: 'Statutory Chartered Engineer Attestation, Net Worth Verification & Bankable DPR for 26+ Government Subsidies including RIPS 2024, PMEGP, MoFPI, Solar & MSME schemes. Call +91 91586 58885.',
    keywords: 'government subsidies India, RIPS 2024 subsidy, PMEGP subsidy, MSME subsidies Rajasthan, capital investment subsidy, textile subsidy, food processing subsidy, chartered engineer certificate for subsidy',
    canonical: 'https://www.mscharteredengineer.com/government-subsidies',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/business-loans': {
    title: 'Business & Machinery Project Loans | CGTMSE & Term Finance | KS Chartered Engineers',
    description: 'Fast-track your bank loan approvals with Chartered Engineer Techno-Economic Viability (TEV) studies, machinery valuations, and bankable Detailed Project Reports (DPR). Call +91 91586 58885.',
    keywords: 'business loans India, machinery loans, CGTMSE loan, TEV study chartered engineer, detailed project report DPR, industrial term loan, bank collateral valuation',
    canonical: 'https://www.mscharteredengineer.com/business-loans',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/e-waste-annual-return-filing': {
    title: 'E-Waste Annual Return Filing & EPR Compliance | KS Chartered Engineers',
    description: 'CPCB E-Waste Annual Return Filing (Form 3) & EPR Compliance Services by senior Chartered Engineers (IIT Roorkee alumni). 100% auditable annual filings, Schedule I EEE codes, customs BOE reconciliation & Pan-India support. Call +91 91586 58885.',
    keywords: 'E-Waste Annual Return Filing, e waste annual return filing, E-Waste EPR compliance, E-Waste compliance consultant, E-Waste return filing consultant, CPCB E-Waste EPR registration, CPCB E-Waste annual return, E-Waste EPR consultant, EPR compliance consultant, E-Waste compliance services',
    canonical: 'https://www.mscharteredengineer.com/e-waste-annual-return-filing',
    ogImage: 'https://www.mscharteredengineer.com/slides/slide3.webp'
  },
  '/autocad-drafting': {
    title: 'AutoCAD 2D Electrical Drafting Services | SLD & Panel Drawings | KS Chartered Engineers',
    description: 'Professional AutoCAD 2D electrical drafting services for industrial plants, MEP consultants, and EPC contractors. Preparation and revision of Single Line Diagrams (SLD), LT/HT panel layouts, cable schedules, and DWG conversions.',
    keywords: 'AutoCAD 2D Electrical Drafting Services, electrical drafting services, AutoCAD electrical drafting, single line diagram AutoCAD, SLD drawing services, LT HT panel drafting, cable routing AutoCAD, electrical layout drawing services',
    canonical: 'https://www.mscharteredengineer.com/autocad-drafting',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/solar-structural-analysis': {
    title: 'Solar Structural Analysis | KS Chartered Engineers (IIT Roorkee)',
    description: 'Statutory structural stability certifications, wind load analysis (IS 875 Part 3), MMS design and rooftop solar load safety audits by IIT Roorkee alumni Chartered Engineers.',
    keywords: 'Solar Structural Analysis, solar wind load analysis IS 875, solar MMS structural stability certificate, rooftop solar structural audit, solar chartered engineer stability report Jaipur India',
    canonical: 'https://www.mscharteredengineer.com/solar-structural-analysis',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/ceig-approval': {
    title: 'CEIG Approval & Statutory Electrical Inspection | KS Chartered Engineers',
    description: 'Statutory Chief Electrical Inspector to Government (CEIG) drawing approvals, substation safety inspection, and energization permissions under CEA Regulations 2023.',
    keywords: 'CEIG Approval Rajasthan, CEIG consultant Jaipur, CEIG electrical inspection, substation energization certificate, solar CEIG approval',
    canonical: 'https://www.mscharteredengineer.com/ceig-approval',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/electrical-contractor-license': {
    title: 'Electrical Contractor License Consultancy (Class A, B, C, D) | Rajasthan CEIG',
    description: 'Expert advisory for Class A, B, C, D Electrical Contractor License, supervisor competency certificates, and wireman permits from Rajasthan Electrical Inspectorate.',
    keywords: 'Electrical Contractor License Rajasthan, Class A electrical license Jaipur, electrical supervisor certificate, wireman license Rajasthan',
    canonical: 'https://www.mscharteredengineer.com/electrical-contractor-license',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/ht-consumer-grievance': {
    title: 'HT Consumer Grievance & Regulatory Consultancy (RERC / Ombudsman) | KS Group',
    description: 'Techno-legal dispute representation for industrial and HT electricity consumers against DISCOM wrongful billing, excess MDI penalty, and fuel surcharge recoveries before CGRF, RERC & Ombudsman.',
    keywords: 'HT Consumer Grievance, RERC electricity dispute, Electricity Ombudsman Rajasthan, DISCOM bill penalty refund, JVVNL tariff dispute',
    canonical: 'https://www.mscharteredengineer.com/ht-consumer-grievance',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/fire-safety-audit': {
    title: 'Fire Safety Audit & Fire NOC Consultancy (NBC 2016) | KS Chartered Engineers',
    description: 'Statutory Fire Safety Audits, IS 14489 compliance, fire hydrant and sprinkler hydraulic testing, and turnkey Fire Department NOC clearance for factories and commercial high-rises.',
    keywords: 'Fire Safety Audit Jaipur, Fire NOC Rajasthan, NBC 2016 fire audit, factory fire safety inspection, industrial fire NOC consultant',
    canonical: 'https://www.mscharteredengineer.com/fire-safety-audit',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/power-quality-analysis': {
    title: 'Power Quality Analysis, Harmonics (IEEE 519) & APFC Optimization | KS Group',
    description: 'Class A power quality logging, IEEE 519 harmonics audit, and APFC optimization to eliminate DISCOM kVAh penalties and gain power factor rebate discounts.',
    keywords: 'Power Quality Analysis, Harmonics audit IEEE 519, APFC panel sizing, kVAh penalty reduction, DISCOM power factor incentive Jaipur',
    canonical: 'https://www.mscharteredengineer.com/power-quality-analysis',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/plant-capacity-certificate': {
    title: 'Plant Production Capacity Certification (RSPCB / DIC / MSME) | Chartered Engineer',
    description: 'Statutory production capacity computation, machine throughput audit, and Chartered Engineer certificate for RSPCB CTE/CTO, DIC subsidies, and customs duty remission.',
    keywords: 'Plant Capacity Certificate, Chartered Engineer production capacity, RSPCB CTE CTO capacity certificate, DIC machinery capacity valuation',
    canonical: 'https://www.mscharteredengineer.com/plant-capacity-certificate',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/solar-consultancy': {
    title: 'PM Surya Ghar & Solar Rooftop Net-Metering Consultancy | KS Chartered Engineers',
    description: 'PM Surya Ghar vendor portal empanelment, DISCOM net-metering feasibility, bi-directional meter coordination, and solar rooftop subsidy documentation across Rajasthan.',
    keywords: 'PM Surya Ghar vendor registration, rooftop solar consultancy, net metering liaisoning Jaipur, DISCOM solar feasibility Rajasthan',
    canonical: 'https://www.mscharteredengineer.com/solar-consultancy',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/registered-valuers': {
    title: 'Registered Valuers | Section 34 AB & IBBI Valuations | KS Chartered Engineers',
    description: 'Approved under Section 34 AB Wealth Tax Act & IBBI Registered Valuers under Companies Act 2013. Accurate, reliable and compliant valuation services for capital gains, DCF share transfer, IBC, and commercial properties.',
    keywords: 'Registered Valuers, IBBI registered valuer, Section 34 AB wealth tax act, capital gain valuation 50C, DCF share transfer valuation, IBC valuation NCLT, master of valuation Jaipur India',
    canonical: 'https://www.mscharteredengineer.com/registered-valuers',
    ogImage: 'https://www.mscharteredengineer.com/slides/slide1.webp'
  },
  '/registered-valuer': {
    title: 'Registered Valuers | Section 34 AB & IBBI Valuations | KS Chartered Engineers',
    description: 'Approved under Section 34 AB Wealth Tax Act & IBBI Registered Valuers under Companies Act 2013. Accurate, reliable and compliant valuation services for capital gains, DCF share transfer, IBC, and commercial properties.',
    keywords: 'Registered Valuers, IBBI registered valuer, Section 34 AB wealth tax act, capital gain valuation 50C, DCF share transfer valuation, IBC valuation NCLT, master of valuation Jaipur India',
    canonical: 'https://www.mscharteredengineer.com/registered-valuers',
    ogImage: 'https://www.mscharteredengineer.com/slides/slide1.webp'
  },
  '/valuation-services': {
    title: 'Registered Valuers | Section 34 AB & IBBI Valuations | KS Chartered Engineers',
    description: 'Approved under Section 34 AB Wealth Tax Act & IBBI Registered Valuers under Companies Act 2013. Accurate, reliable and compliant valuation services for capital gains, DCF share transfer, IBC, and commercial properties.',
    keywords: 'Registered Valuers, IBBI registered valuer, Section 34 AB wealth tax act, capital gain valuation 50C, DCF share transfer valuation, IBC valuation NCLT, master of valuation Jaipur India',
    canonical: 'https://www.mscharteredengineer.com/registered-valuers',
    ogImage: 'https://www.mscharteredengineer.com/slides/slide1.webp'
  },
  '/privacy-policy': {
    title: 'Privacy Policy & DPDP Act 2023 Statutory Notice | KS Chartered Engineers',
    description: 'Statutory privacy notice under Section 5 of India’s Digital Personal Data Protection Act 2023. Notice on personal data collection, purpose, Data Principal rights, and designated Grievance Officer.',
    keywords: 'DPDP Act 2023 privacy policy, data fiduciary notice, section 5 DPDP, KS Chartered Engineers privacy, data protection grievance officer',
    canonical: 'https://www.mscharteredengineer.com/privacy-policy',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/cookie-policy': {
    title: 'Cookie Policy & Consent Architecture | KS Chartered Engineers',
    description: 'Comprehensive disclosure of strictly necessary vs optional analytics cookies under DPDP Act 2023. Interactive cookie preference management.',
    keywords: 'cookie policy, DPDP Act cookie consent, necessary cookies, Google Analytics consent, cookie settings India',
    canonical: 'https://www.mscharteredengineer.com/cookie-policy',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/data-privacy-rights': {
    title: 'Data Principal Rights Portal (Chapter III DPDP 2023) | KS Chartered Engineers',
    description: 'Exercise statutory rights under DPDP Act 2023: Right to access data summary, correction, erasure, and nomination under Section 14.',
    keywords: 'Data Principal Rights, section 11 access, section 12 erasure, section 14 nominee, DPDP Act 2023 rights',
    canonical: 'https://www.mscharteredengineer.com/data-privacy-rights',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/privacy-grievance': {
    title: 'Privacy Grievance Redressal (Section 13 DPDP) | KS Chartered Engineers',
    description: 'Designated Data Protection Grievance Officer details, 30-day statutory resolution SLA, and appellate escalation to Data Protection Board of India.',
    keywords: 'DPDP grievance redressal, data protection officer Jaipur, section 13 DPDP, DPBI appeal, privacy complaint',
    canonical: 'https://www.mscharteredengineer.com/privacy-grievance',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions of Professional Practice | KS Chartered Engineers',
    description: 'Statutory terms governing engineering valuation, Chartered Engineer certificates, and initial advisory services.',
    keywords: 'terms of service, chartered engineer agreement, valuation disclaimer, professional engineering terms',
    canonical: 'https://www.mscharteredengineer.com/terms-and-conditions',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  },
  '/dpdp-compliance': {
    title: 'DPDP Act 2023 Compliance & Tick-Box Analysis Tool | KS Chartered Engineers',
    description: 'Interactive 31-point self-assessment audit for enterprises to evaluate statutory readiness under India’s Digital Personal Data Protection Act 2023.',
    keywords: 'DPDP Act 2023 compliance checklist, privacy tick-box analysis, DPBI penalty assessment, data protection audit India',
    canonical: 'https://www.mscharteredengineer.com/dpdp-compliance',
    ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
  }
};

// Serve static client build in production if built
// index: false ensures "/" also goes through app.get('*') for SEO meta, JSON-LD, and crawler pre-rendering
const clientDist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist, { index: false }));
  app.get('*', (req, res, next) => {
    if (req.url.startsWith('/api')) return next();
    if (req.path.startsWith('/assets/')) return res.status(404).send('Asset not found');
    const cleanPath = req.path.replace(/\/$/, '') || '/';
    const aliasCanonicalMap = {
      '/assets-valuation': '/valuation',
      '/registered-valuer': '/registered-valuers',
      '/valuation-services': '/registered-valuers',
      '/autocad-electrical-drafting': '/autocad-drafting',
      '/faqs': '/faq',
      '/insights': '/blog',
      '/valuation-calculator': '/calculator',
      '/subsidies': '/government-subsidies',
      '/business-loan': '/business-loans',
      '/loans': '/business-loans',
      '/fabrication': '/fabrication-services',
      '/tin-shed-fabrication': '/fabrication-services',
      '/iron-fabrication': '/fabrication-services',
      '/substation-services': '/electrical-services',
      '/pipeline-stress-analysis': '/oil-gas-pipeline-stress-analysis',
      '/peso-license-consultancy': '/services/peso-license-consultancy',
      '/peso-license': '/services/peso-license-consultancy',
      '/peso-license-consultant': '/services/peso-license-consultancy',
      '/services-peso-license-consultant': '/services/peso-license-consultancy',
      '/inspection-services': '/third-party-inspection',
      '/tech': '/tech-products',
      '/software-products': '/tech-products',
      '/it-solutions': '/tech-products',
      '/ms-group': '/ks-group',
      '/texel-group': '/ks-group',
      '/departments': '/ks-group',
      '/terms': '/terms-and-conditions',
      '/architectural-projects': '/projects',
    };
    const canonicalClean = aliasCanonicalMap[cleanPath] || cleanPath;
    let meta = ROUTE_META[cleanPath] || ROUTE_META[canonicalClean];
    if (!meta && cleanPath.startsWith('/services/')) {
      const slug = cleanPath.replace('/services/', '').replace(/\/$/, '');
      const titleWords = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      meta = {
        title: `${titleWords} | KS Chartered Engineers (IIT Roorkee)`,
        description: `Certified ${titleWords} by senior Chartered Engineers (IIT Roorkee alumni). 100% statutory acceptance across banks, government authorities & courts. Call +91 91586 58885.`,
        keywords: `${titleWords}, Chartered Engineer, statutory clearance, Rajasthan, Jaipur, Pan-India`,
        canonical: `https://www.mscharteredengineer.com${cleanPath}`,
        ogImage: 'https://www.mscharteredengineer.com/og-image-ks.png?v=2'
      };
    }

    if (fs.existsSync(path.join(clientDist, 'index.html'))) {
      fs.readFile(path.join(clientDist, 'index.html'), 'utf8', (err, html) => {
        if (err) return res.sendFile(path.join(clientDist, 'index.html'));
        let modifiedHtml = html;
        if (meta && meta.noindex) {
          modifiedHtml = modifiedHtml.replace(/<meta name="robots" content=".*?" \/>/i, `<meta name="robots" content="noindex, nofollow" />`);
        }
        if (meta && meta.title) {
          modifiedHtml = modifiedHtml.replace(/<title>.*?<\/title>/i, `<title>${meta.title}</title>`);
          modifiedHtml = modifiedHtml.replace(/<meta name="title" content=".*?" \/>/i, `<meta name="title" content="${meta.title}" />`);
        }
        if (meta && meta.description) {
          modifiedHtml = modifiedHtml.replace(/<meta name="description" content=".*?" \/>/i, `<meta name="description" content="${meta.description}" />`);
        }
        if (meta && meta.keywords) {
          modifiedHtml = modifiedHtml.replace(/<meta name="keywords" content=".*?" \/>/i, `<meta name="keywords" content="${meta.keywords}" />`);
        }

        // Canonical URL resolution for all indexable pages & aliases
        const pageCanonical = (meta && meta.canonical) || (canonicalClean === '/' ? 'https://www.mscharteredengineer.com/' : `https://www.mscharteredengineer.com${canonicalClean}`);
        modifiedHtml = modifiedHtml.replace(/<link rel="canonical" href=".*?" \/>/i, `<link rel="canonical" href="${pageCanonical}" />`);
        modifiedHtml = modifiedHtml.replace(/<meta property="og:url" content=".*?" \/>/i, `<meta property="og:url" content="${pageCanonical}" />`);

        if (meta && meta.title) {
          modifiedHtml = modifiedHtml.replace(/<meta property="og:title" content=".*?" \/>/i, `<meta property="og:title" content="${meta.title}" />`);
          modifiedHtml = modifiedHtml.replace(/<meta name="twitter:title" content=".*?" \/>/i, `<meta name="twitter:title" content="${meta.title}" />`);
        }
        if (meta && meta.description) {
          modifiedHtml = modifiedHtml.replace(/<meta property="og:description" content=".*?" \/>/i, `<meta property="og:description" content="${meta.description}" />`);
          modifiedHtml = modifiedHtml.replace(/<meta name="twitter:description" content=".*?" \/>/i, `<meta name="twitter:description" content="${meta.description}" />`);
        }
        if (meta && meta.ogImage) {
          modifiedHtml = modifiedHtml.replace(/<meta property="og:image" content=".*?" \/>/i, `<meta property="og:image" content="${meta.ogImage}" />`);
          modifiedHtml = modifiedHtml.replace(/<meta name="twitter:image" content=".*?" \/>/i, `<meta name="twitter:image" content="${meta.ogImage}" />`);
        }

        // ─────────────────────────────────────────────────────────────
        // Dynamic SEO & Bot Pre-rendering Architecture
        // ─────────────────────────────────────────────────────────────
        const userAgent = req.headers['user-agent'] || '';
        const isBot = prerenderService.isBot(userAgent) || req.query.bot === '1' || req.query.prerender === '1';

        // 1. Inject Route-Specific WebPage & BreadcrumbList Schema.org JSON-LD
        const jsonLd = prerenderService.generateJsonLd(canonicalClean, meta);
        modifiedHtml = modifiedHtml.replace('</head>', `${jsonLd}\n</head>`);

        // 2. If crawler detected, inject rich semantic pre-rendered HTML into #root
        if (isBot) {
          const prerenderedBody = prerenderService.getPrerenderedHtml(canonicalClean, meta);
          modifiedHtml = modifiedHtml.replace(/<div id="root">\s*<\/div>/i, `<div id="root">${prerenderedBody}</div>`);
          res.setHeader('X-Prerendered', 'true');
        }

        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
        return res.send(modifiedHtml);
      });
    } else {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.sendFile(path.join(clientDist, 'index.html'));
    }
  });
}

// Fallback error handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ success: false, message: 'Internal Server Error' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`KS Chartered Engineers API Server running on port ${PORT}`);
  console.log(`Jaipur, Rajasthan | Pan India Engineering Valuation`);
  console.log(`====================================================`);
});
