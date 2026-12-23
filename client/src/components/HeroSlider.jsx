import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Phone, FileCheck2 } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

const SLIDES = [
  {
    id: 1,
    image: '/slides/slide1.webp',
    link: '/registered-valuers',
    navLabel: 'Registered Valuers',
    badge: 'IEI Corporate Member (MIE) | Government Approved Valuers',
    title: 'Government Certified',
    titleHighlight: 'Chartered Engineer & Valuer',
    subtitle:
      'KS Chartered Engineers (IIT Roorkee) provides statutory DGFT certifications, plant & machinery valuation, bank appraisals, PESO licensing, and capital gains 50C reports across Jaipur & Pan-India.',
    tag: 'CHARTERED ENGINEER IN INDIA | IBBI VALUERS',
    accent: 'gold',
    cta: 'Explore Valuers Portal',
    ctaService: 'Property & Land Valuation',
    stats: [
      { value: 'JAIPUR', label: 'Central HQ (302019)' },
      { value: 'PAN-INDIA', label: 'Statutory Practice' },
      { value: 'IIT ROORKEE', label: 'Leadership' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(11,23,54,0.75) 50%, rgba(7,14,30,0.4) 100%)'
  },
  {
    id: 2,
    image: '/blog/dgft-engineer.webp',
    link: '/chartered-engineer',
    navLabel: 'CE DGFT & Customs',
    badge: 'Institution of Engineers (India) — Corporate Member CEng MIE',
    title: 'Chartered Engineer',
    titleHighlight: 'DGFT, SCOMET & Customs Clearance',
    subtitle:
      'Appendix 4E/4K Advance Authorisation, EPCG Nexus (5A/5B), SCOMET verification, Customs used machinery Form A (India & Load Port Abroad), SIIB/DRI opinion reports & uncleared cargo valuation.',
    tag: 'DGFT, SCOMET, FORM A & SIIB / DRI',
    accent: 'orange',
    cta: 'Explore CE Services',
    ctaService: 'Chartered Engineer Certification (IEI MIE)',
    stats: [
      { value: 'IEI MIE', label: 'Chartered Engineer' },
      { value: 'DGFT / SCOMET', label: 'Advance & EPCG' },
      { value: 'CUSTOMS', label: 'Form A & SIIB/DRI' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(20,10,5,0.72) 55%, rgba(7,14,30,0.32) 100%)'
  },
  {
    id: 3,
    image: '/projects/architectural/luxury-classical-villa.webp',
    link: '/property-valuation',
    navLabel: 'Property Valuation',
    badge: 'IBBI & Section 34 AB Registered Valuer | Real Estate',
    title: 'Property & Land',
    titleHighlight: 'Valuation (CPWD & State DLC)',
    subtitle:
      'Residential, commercial, and industrial real estate appraisal using CPWD Plinth Area Rates, State DLC / Circle rates, SEZ/MEPZ debonding, and verified municipal documentation.',
    tag: 'RESIDENTIAL, COMMERCIAL & INDUSTRIAL LAND',
    accent: 'gold',
    cta: 'View Property Valuation',
    ctaService: 'Property & Land Valuation',
    stats: [
      { value: 'CPWD PAR', label: 'Technical Costing' },
      { value: 'DLC / RERA', label: 'Verified Rates' },
      { value: '24–48h', label: 'Report Delivery' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(15,23,42,0.74) 55%, rgba(7,14,30,0.32) 100%)'
  },
  {
    id: 4,
    image: '/slides/slide3.webp',
    link: '/bank-valuation',
    navLabel: 'Bank & Mortgage',
    badge: 'Scheduled Commercial Banks & NBFCs Empanelled Standards',
    title: 'Bank & Mortgage Valuation',
    titleHighlight: 'Home Loan, LAP & Project Finance',
    subtitle:
      'Bank-compliant Fair Market Value (FMV) and Forced Sale Value (FSV) reports for mortgage collateral, commercial borrowing, SARFAESI auctions, and consortium finance.',
    tag: 'BANKABLE COLLATERAL & MORTGAGE VALUATION',
    accent: 'emerald',
    cta: 'View Bank Valuation',
    ctaService: 'Bank & Mortgage Valuation',
    stats: [
      { value: 'FMV + FSV', label: 'Dual Methodology' },
      { value: 'SARFAESI', label: 'Reserve Price' },
      { value: 'ALL BANKS', label: 'Standard Compliant' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.90) 0%, rgba(5,30,15,0.74) 55%, rgba(7,14,30,0.35) 100%)'
  },
  {
    id: 5,
    image: '/slides/slide2.webp',
    link: '/tax-valuation',
    navLabel: 'Capital Gains 50C',
    badge: 'Statutory CBDT & Direct Tax Valuers | Section 50C & 54',
    title: 'Statutory & Capital Gains',
    titleHighlight: 'Tax Valuation & 2001 Indexation',
    subtitle:
      'Authorized registered valuer reports for Fair Market Value (FMV) as on 01-04-2001 for ancestral properties, Section 50C stamp duty dispute defense, and ITAT scrutiny compliance.',
    tag: 'CAPITAL GAINS & CBDT STATUTORY VALUATION',
    accent: 'cyan',
    cta: 'View Tax Valuation',
    ctaService: 'Statutory & Capital Gains Tax Valuation',
    stats: [
      { value: 'SEC 50C', label: 'Stamp Duty Defense' },
      { value: '01-04-2001', label: 'Ancestral FMV' },
      { value: 'ITAT', label: 'Accepted Reports' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.90) 0%, rgba(6,26,70,0.72) 55%, rgba(7,14,30,0.35) 100%)'
  },
  {
    id: 6,
    image: '/slides/slide4.webp',
    link: '/ibc-valuation',
    navLabel: 'IBC & NCLT',
    badge: 'Insolvency & Bankruptcy Board of India (IBBI) Standards',
    title: 'IBC 2016, NCLT &',
    titleHighlight: 'Corporate Insolvency Valuation',
    subtitle:
      'Independent Fair Value, Orderly Liquidation Value (OLV), and IndAS 16 / 36 asset componentization dossiers for Resolution Professionals (RPs), CoC, and NCLT tribunals.',
    tag: 'IBBI CIRP & CORPORATE RESTRUCTURING',
    accent: 'amber',
    cta: 'View IBC Valuation',
    ctaService: 'IBC / NCLT / Corporate Valuation',
    stats: [
      { value: 'IBBI', label: 'CIRP Regulations' },
      { value: 'NCLT', label: 'Tribunal Ready' },
      { value: 'INDAS 16', label: 'Componentization' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(17,24,39,0.74) 55%, rgba(7,14,30,0.35) 100%)'
  },
  {
    id: 7,
    image: '/blog/valuation-machinery.webp',
    link: '/machinery-valuation',
    navLabel: 'Plant & Machinery',
    badge: 'Mechanical Asset Valuation | Depreciated Replacement Cost',
    title: 'Plant & Machinery',
    titleHighlight: 'Valuation & Balance Useful Life',
    subtitle:
      'Technical and economic valuation of CNC centers, boilers, rolling mills, textile looms, and factory lines using DRC, RUL assessment, and insurance reinstatement value.',
    tag: 'DRC APPRAISALS, RUL & AUCTION RESERVE',
    accent: 'orange',
    cta: 'View Machinery Valuation',
    ctaService: 'Plant & Machinery Valuation',
    stats: [
      { value: 'DRC', label: 'Depreciated Cost' },
      { value: 'RUL AUDIT', label: 'Schedule II Life' },
      { value: 'AUCTION', label: 'Salvage / Reserve' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(15,23,42,0.72) 52%, rgba(7,14,30,0.30) 100%)'
  },
  {
    id: 8,
    image: '/blog/electrical-cese.webp',
    link: '/electrical-services',
    navLabel: 'Electrical & HT EPC',
    badge: 'Turnkey 11kV to 220kV Substation & HV Testing',
    title: 'Substation Engineering,',
    titleHighlight: 'Transformer Oil & HV Testing',
    subtitle:
      '11kV–220kV substation erection, breaker CRM/timing, power transformer overhauling, BDV oil filtration, thermography scanning, APFC, and IEEE 519 power quality harmonic studies.',
    tag: 'SUBSTATION EPC, TESTING & HARMONICS',
    accent: 'cyan',
    cta: 'Explore Electrical EPC',
    ctaService: 'Electrical & Substation Engineering',
    stats: [
      { value: 'UP TO 220kV', label: 'Substation EPC' },
      { value: 'BDV & DGA', label: 'Transformer Health' },
      { value: 'IEEE 519', label: 'Harmonic Control' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(10,25,47,0.74) 52%, rgba(7,14,30,0.28) 100%)'
  },
  {
    id: 9,
    image: '/corridors/south_cleanroom_electronics.webp',
    link: '/ceig-approval',
    navLabel: 'CEIG & HT Grievance',
    badge: 'CEA Safety Regulations 2023 & RERC / Ombudsman Defense',
    title: 'CEIG Approvals,',
    titleHighlight: 'Contractor License & HT Relief',
    subtitle:
      'CEIG single-line drawing clearance, energization permission, Class A–D electrical contractor licensing, and DISCOM wrong-billing / MDI penalty defense before CGRF & RERC.',
    tag: 'CEIG INSPECTORATE, LICENSE & RERC',
    accent: 'gold',
    cta: 'View CEIG Consultancy',
    ctaService: 'CEIG Approval & Statutory Electrical Inspection',
    stats: [
      { value: 'CEA 2023', label: 'Safety Compliance' },
      { value: 'CLASS A–D', label: 'Contractor License' },
      { value: 'CGRF / RERC', label: 'HT Dispute Defense' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(15,23,42,0.75) 54%, rgba(7,14,30,0.34) 100%)'
  },
  {
    id: 10,
    image: '/blog/solar-ceig.webp',
    link: '/solar-structural-analysis',
    navLabel: 'Solar & STAAD.Pro',
    badge: 'IS 875 Part 3 Wind Load Simulation & PM Surya Ghar',
    title: 'Solar Structural Stability',
    titleHighlight: 'STAAD.Pro Form-B & Net Metering',
    subtitle:
      '3D STAAD.Pro MMS wind-load design verification, statutory Form-B stability certificates for rooftop & ground-mount solar parks, CEIG clearance, and PM Surya Ghar consultancy.',
    tag: 'SOLAR STRUCTURAL AUDIT & NET METERING',
    accent: 'amber',
    cta: 'View Solar Stability',
    ctaService: 'Solar Structural Stability Analysis',
    stats: [
      { value: 'STAAD.PRO', label: '3D Wind Analysis' },
      { value: 'FORM-B', label: 'Statutory Sign-Off' },
      { value: '450+ MW', label: 'Solar Clearances' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(15,23,42,0.72) 52%, rgba(7,14,30,0.28) 100%)'
  },
  {
    id: 11,
    image: '/services/peso/peso-hero-plant.webp',
    link: '/services/peso-license-consultancy',
    navLabel: 'PESO Petroleum',
    badge: 'DPIIT PESO Nagpur & Circle Offices | Petroleum Rules 2002',
    title: 'PESO License Consultancy',
    titleHighlight: 'Petroleum Form 15, 16 & Layouts',
    subtitle:
      'Turnkey PESO Prior Approval, AutoCAD site & safety distance drawings, Class A/B/C tank farm licensing (Form 14/15/16), consumer pumps, renewals, and license transfers across India.',
    tag: 'PETROLEUM RULES 2002 & PRIOR APPROVAL',
    accent: 'orange',
    cta: 'View PESO Consultancy',
    ctaService: 'PESO License Consultancy (Petroleum, Explosives, Gas & SMPV)',
    stats: [
      { value: 'FORM 15/16', label: 'Petroleum Rules' },
      { value: 'AUTOCAD', label: 'Safety Layouts' },
      { value: 'PAN-INDIA', label: 'PESO Liaison' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(15,23,42,0.75) 54%, rgba(7,14,30,0.34) 100%)'
  },
  {
    id: 12,
    image: '/services/peso/smpv-vessels.webp',
    link: '/services/smpv-licensing-consultant',
    navLabel: 'SMPV, Gas & Explosive',
    badge: 'SMPV(U) Rules 2016, Gas Cylinders 2016 & Explosives 2008',
    title: 'SMPV Vessels, Gas Cylinders',
    titleHighlight: 'Explosives, Poison & Prohibition',
    subtitle:
      'PESO Rule 33 pressure vessel design approval, Form AS LPG/CNG/cryogenic licensing, Form A/B gas filling & storage, LE-1 to LE-7 explosives, and state Poison / Prohibition permits.',
    tag: 'SMPV AS-1/2/3, GCR FORM A/B & LE-SERIES',
    accent: 'gold',
    cta: 'Explore Vessel & Gas Licensing',
    ctaService: 'SMPV, Gas Cylinder & Explosive Licensing',
    stats: [
      { value: 'RULE 33 / AS', label: 'SMPV Bullets' },
      { value: 'FORM A–D', label: 'Gas Cylinders' },
      { value: 'LE-1 TO 7', label: 'Explosives Act' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(15,23,42,0.75) 54%, rgba(7,14,30,0.34) 100%)'
  },
  {
    id: 13,
    image: '/fabrication/factory-tin-shed-peb-warehouse.webp',
    link: '/fabrication-services',
    navLabel: 'PEB & Fabrication',
    badge: 'AWS D1.1 Welding & IIT Roorkee Structural Engineering',
    title: 'Industrial Fabrication,',
    titleHighlight: 'PEB Factory Sheds & Chimneys',
    subtitle:
      'Turnkey erection of PEB industrial sheds, self-supporting boiler chimneys (15m–45m+), flue gas ducting, crane girders, heavy iron gates, and architectural glass/SS 304 railings.',
    tag: 'PEB WAREHOUSES, CHIMNEYS & IRON WORKS',
    accent: 'amber',
    cta: 'Explore Fabrication EPC',
    ctaService: 'Industrial Fabrication, PEB Shed & Iron Works',
    stats: [
      { value: '15M–45M+', label: 'Steel Chimneys' },
      { value: 'PEB SHEDS', label: 'Turnkey Erection' },
      { value: 'IS 2062', label: 'Certified Steel' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(15,23,42,0.74) 54%, rgba(7,14,30,0.30) 100%)'
  },
  {
    id: 14,
    image: '/corridors/chemical_refinery_plant.webp',
    link: '/services/oil-gas-pipeline-stress-analysis',
    navLabel: 'Pipeline Stress',
    badge: 'CAESAR II Simulation | ASME B31.3, B31.4 & B31.8',
    title: 'Oil & Gas Pipeline',
    titleHighlight: 'CAESAR II Stress Analysis',
    subtitle:
      'Flexibility calculations, thermal expansion stress modeling, rotating equipment nozzle load checks, and pipe support engineering compliant with ASME B31, PNGRB, and PESO norms.',
    tag: 'PROCESS PIPING, THERMAL & NOZZLE LOADS',
    accent: 'cyan',
    cta: 'View Pipeline Engineering',
    ctaService: 'Oil & Gas Pipeline Stress Analysis',
    stats: [
      { value: 'CAESAR II', label: 'Flexibility Study' },
      { value: 'ASME B31', label: 'Process Piping' },
      { value: 'PNGRB', label: 'PESO Compliant' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(6,26,70,0.74) 54%, rgba(7,14,30,0.32) 100%)'
  },
  {
    id: 15,
    image: '/corridors/mumbai_jnpt_port.webp',
    link: '/third-party-inspection',
    navLabel: 'TPI, PSIC & Surveys',
    badge: 'Independent Quality Surveillance, PMI & Port Inspections',
    title: 'Third-Party Inspection,',
    titleHighlight: 'PSIC, PMI & Cargo Surveys',
    subtitle:
      'Pre-Dispatch Inspection (PDI), Pre/Post-Shipment PSIC with radiation checks, furnace scrap & export inspections, PMI spectrometer alloy verification, DUPRO, CLS, and air/seaport surveys.',
    tag: 'PDI, PSIC RADIATION, PMI & PORT SURVEYS',
    accent: 'emerald',
    cta: 'Explore TPI & Surveys',
    ctaService: 'Third-Party Audit & Inspection Services',
    stats: [
      { value: 'PSIC / PMI', label: 'Scrap & Alloys' },
      { value: 'PDI / CLS', label: 'Factory & Ports' },
      { value: 'IRN / NCR', label: 'Audit Dossiers' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(5,30,25,0.74) 54%, rgba(7,14,30,0.30) 100%)'
  },
  {
    id: 16,
    image: '/blog/boilers-inspection.webp',
    link: '/safety-energy-audits',
    navLabel: 'Safety & Energy',
    badge: 'BEE Certified Energy Manager & Factories Act 1948',
    title: 'Industrial Safety,',
    titleHighlight: 'Form 1A & BEE Energy Audits',
    subtitle:
      'Statutory Form 1A factory structural stability, pressure vessel & EOT crane load testing (Competent Person), BEE industrial energy audits, CPCB/MOEFCC capacity & EPR verification.',
    tag: 'DISH FORM 1A, BEE AUDITS & MOEFCC EPR',
    accent: 'orange',
    cta: 'View Safety & Energy Audits',
    ctaService: 'Industrial Safety & Energy Audits',
    stats: [
      { value: 'FORM 1A', label: 'DISH Stability' },
      { value: 'BEE AUDIT', label: 'Energy Saving' },
      { value: 'NDT / EOT', label: 'Crane & Vessels' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(20,10,5,0.72) 54%, rgba(7,14,30,0.30) 100%)'
  },
  {
    id: 17,
    image: '/slides/fire-safety-banner.jpg',
    link: '/fire-safety-audit',
    navLabel: 'Fire Safety & NOC',
    badge: 'NBC 2016 Part IV & IS 14489 Fire Safety Compliance',
    title: 'Fire Safety Audits &',
    titleHighlight: 'Turnkey Fire NOC Clearances',
    subtitle:
      'Comprehensive fire hydrant, jockey pump, and sprinkler system testing, hazardous occupancy gap audits, mock drill compliance, and Fire Department NOC clearance for factories & buildings.',
    tag: 'NBC 2016, IS 14489 & FIRE NOC RENEWAL',
    accent: 'orange',
    cta: 'View Fire Safety Audit',
    ctaService: 'Fire Safety Audit & Fire NOC Consultancy',
    stats: [
      { value: 'NBC 2016', label: 'Part IV Norms' },
      { value: 'IS 14489', label: 'Safety Audit' },
      { value: 'FIRE NOC', label: 'Fresh & Renewal' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(15,23,42,0.72) 50%, rgba(7,14,30,0.28) 100%)'
  },
  {
    id: 18,
    image: '/corridors/hydraulic_forging_press.webp',
    link: '/government-subsidies',
    navLabel: 'Subsidies & Loans',
    badge: 'MSME Subsidies, RIPS Rajasthan, MoFPI & CGTMSE Loans',
    title: 'MSME Grants, DPR &',
    titleHighlight: 'Machinery Loan Appraisals',
    subtitle:
      'Chartered Engineer technical feasibility, Detailed Project Reports (DPR), MoFPI cold-chain grant certification, RIPS capital subsidy audits, and collateral-free CGTMSE / SME loan appraisals.',
    tag: 'RIPS, MOFPI GRANTS & SME PROJECT FINANCE',
    accent: 'gold',
    cta: 'Explore MSME Subsidies',
    ctaService: 'MSME Subsidies & Government Grants',
    stats: [
      { value: '₹650+ Cr', label: 'DPRs Financed' },
      { value: 'RIPS / MOFPI', label: 'Subsidy Audits' },
      { value: 'CGTMSE', label: 'MSME Loans' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(15,23,42,0.74) 54%, rgba(7,14,30,0.34) 100%)'
  },
  {
    id: 19,
    image: '/images/tech/tech-hero-workspace.webp',
    link: '/autocad-electrical-drafting',
    navLabel: 'AutoCAD & Arch',
    badge: 'CEA / NEC Compliant 2D Drafting & Architectural Design',
    title: 'AutoCAD 2D Drafting &',
    titleHighlight: 'Architectural Engineering',
    subtitle:
      'Precision AutoCAD HT/LT Single Line Diagrams (SLD), substation GA layouts, cable schedules, as-built PDF-to-DWG conversion, and JDA-compliant residential & commercial building designs.',
    tag: 'AUTOCAD SLD, PANEL LAYOUTS & ARCHITECTURE',
    accent: 'cyan',
    cta: 'Explore AutoCAD Services',
    ctaService: 'AutoCAD 2D Electrical Drafting Services',
    stats: [
      { value: 'SLD / GA', label: 'HT & LT Panels' },
      { value: 'PDF → DWG', label: 'As-Built CAD' },
      { value: 'IS / NEC', label: 'Drafting Norms' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(15,23,42,0.76) 54%, rgba(7,14,30,0.35) 100%)'
  },
  {
    id: 20,
    image: '/slides/fssai-plant-banner.jpg',
    link: '/fssai',
    navLabel: 'FSSAI & Capacity',
    badge: 'Food Safety Act 2006 & Plant Production Capacity Audits',
    title: 'FSSAI Advisory, Hygiene',
    titleHighlight: '& Plant Capacity Audits',
    subtitle:
      'Central & State FSSAI licensing, Form D1/D2 returns, third-party food GMP hygiene audits, suspension revocation defense, and statutory RSPCB/DIC plant throughput capacity certificates.',
    tag: 'FSSAI GMP, HYGIENE AUDITS & CAPACITY CERT',
    accent: 'emerald',
    cta: 'Explore FSSAI Advisory',
    ctaService: 'FSSAI Regulatory Advisory',
    stats: [
      { value: 'FORM D1/D2', label: 'Annual Returns' },
      { value: 'GMP AUDIT', label: 'Food & Cold Chain' },
      { value: 'THROUGHPUT', label: 'RSPCB / DIC Cert' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.92) 0%, rgba(5,30,20,0.72) 50%, rgba(7,14,30,0.28) 100%)'
  },
  {
    id: 21,
    image: '/images/tech/ai-automation-hero.jpg',
    link: '/tech-products',
    navLabel: 'AI & KS Tech Labs',
    badge: 'KS Tech Labs • Business AI Automation & KS Lab (Schools)',
    title: 'AI Business Automation &',
    titleHighlight: 'KS Lab STEAM Innovation',
    subtitle:
      'Turn WhatsApp leads into orders in seconds, generate rate-card quotations automatically, recover pending invoices, and deploy turnkey KS Lab AI & Robotics STEAM labs in schools.',
    tag: 'WHATSAPP CRM, INSTANT QUOTES & KS LAB',
    accent: 'gold',
    cta: 'Explore AI Automation',
    ctaService: 'KS Tech Labs — AI Business Automation',
    stats: [
      { value: '5–7 DAYS', label: 'System Setup' },
      { value: '100% OWNED', label: 'Client Code/Data' },
      { value: 'KS LAB', label: 'School AI & STEAM' }
    ],
    gradient: 'linear-gradient(105deg, rgba(7,14,30,0.94) 0%, rgba(15,23,42,0.76) 50%, rgba(7,14,30,0.22) 100%)'
  }
];

const ACCENT_COLORS = {
  gold: { primary: '#f59e0b', glow: 'rgba(245,158,11,0.5)', light: '#fbbf24' },
  cyan: { primary: '#06b6d4', glow: 'rgba(6,182,212,0.5)', light: '#22d3ee' },
  orange: { primary: '#f97316', glow: 'rgba(249,115,22,0.5)', light: '#fb923c' },
  emerald: { primary: '#10b981', glow: 'rgba(16,185,129,0.5)', light: '#34d399' },
  amber: { primary: '#f59e0b', glow: 'rgba(245,158,11,0.5)', light: '#fde047' }
};

const AUTOPLAY_DELAY = 5500;

export default function HeroSlider({ onOpenQuote }) {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState('next');
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const intervalRef = useRef(null);
  const progressRef = useRef(null);
  const startTimeRef = useRef(null);
  const sidenavRef = useRef(null);
  const total = SLIDES.length;

  const goTo = useCallback(
    (index, dir = 'next') => {
      if (animating) return;
      setAnimating(true);
      setDirection(dir);
      setProgress(0);
      startTimeRef.current = Date.now();
      setTimeout(() => {
        setCurrent(index);
        setAnimating(false);
      }, 620);
    },
    [animating]
  );

  const goNext = useCallback(() => {
    goTo((current + 1) % total, 'next');
  }, [current, goTo, total]);

  const goPrev = useCallback(() => {
    goTo((current - 1 + total) % total, 'prev');
  }, [current, goTo, total]);

  // Keep active right-rail item centered inside the scrollable rail ONLY (never scrolls main page)
  useEffect(() => {
    const rail = sidenavRef.current;
    if (!rail) return;
    const activeBtn = rail.children[current];
    if (!activeBtn) return;
    const targetTop =
      activeBtn.offsetTop - rail.clientHeight / 2 + activeBtn.clientHeight / 2;
    rail.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  }, [current]);

  // Progress bar tick
  useEffect(() => {
    if (isPaused) return;
    startTimeRef.current = Date.now();
    progressRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      setProgress(Math.min((elapsed / AUTOPLAY_DELAY) * 100, 100));
    }, 50);
    return () => clearInterval(progressRef.current);
  }, [current, isPaused]);

  // Autoplay
  useEffect(() => {
    if (isPaused) return;
    intervalRef.current = setTimeout(goNext, AUTOPLAY_DELAY);
    return () => clearTimeout(intervalRef.current);
  }, [current, isPaused, goNext]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev]);

  // Touch/swipe support
  const onTouchStart = (e) => setTouchStart(e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchStart === null) return;
    const delta = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) delta > 0 ? goNext() : goPrev();
    setTouchStart(null);
  };

  const slide = SLIDES[current];
  const color = ACCENT_COLORS[slide.accent];

  return (
    <section
      id="home"
      className="hero-slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-label="Hero Service Slider"
    >
      {/* ── Background Images ── */}
      {SLIDES.map((s, i) => (
        <img
          key={s.id}
          src={s.image}
          alt={`${s.title} ${s.titleHighlight} — KS Chartered Engineers`}
          loading={i === 0 ? 'eager' : 'lazy'}
          fetchPriority={i === 0 ? 'high' : 'auto'}
          decoding={i === 0 ? 'sync' : 'async'}
          width="1920"
          height="1080"
          className={`hs-bg ${i === current ? 'hs-bg--active' : ''} ${
            animating && i === current
              ? direction === 'next'
                ? 'hs-bg--enter-next'
                : 'hs-bg--enter-prev'
              : ''
          }`}
          aria-hidden={i !== current}
        />
      ))}

      {/* ── Dark Gradient Overlay ── */}
      <div className="hs-overlay" style={{ background: slide.gradient }} />

      {/* ── Decorative grid lines ── */}
      <div className="hs-grid-lines" />

      {/* ── Content ── */}
      <div className="hs-content">
        <div className="hs-inner">
          {/* Top Badge & Tag Row */}
          <div className="hs-top-row">
            <div
              className={`hs-badge ${animating ? 'hs-anim--out' : 'hs-anim--in'}`}
              style={{ borderColor: color.primary, color: color.light }}
            >
              <span className="hs-badge-dot" style={{ background: color.primary }} />
              {slide.badge}
            </div>

            <div
              className={`hs-tag ${animating ? 'hs-anim--out' : 'hs-anim--in'}`}
              style={{
                '--delay': '0.06s',
                background: `${color.primary}18`,
                borderColor: color.primary,
                color: color.light
              }}
            >
              {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} &bull; {slide.tag}
            </div>
          </div>

          {/* Title — Semantic canonical H1 */}
          <h1 className={`hs-title ${animating ? 'hs-anim--out' : 'hs-anim--in'}`} style={{ '--delay': '0.08s' }}>
            {slide.link ? (
              <a href={slide.link} style={{ color: 'inherit', textDecoration: 'none' }}>
                {slide.title}{' '}
                <span className="hs-title-hl" style={{ color: color.light }}>
                  {slide.titleHighlight}
                </span>
              </a>
            ) : (
              <>
                {slide.title}{' '}
                <span className="hs-title-hl" style={{ color: color.light }}>
                  {slide.titleHighlight}
                </span>
              </>
            )}
          </h1>

          {/* Subtitle */}
          <p className={`hs-subtitle ${animating ? 'hs-anim--out' : 'hs-anim--in'}`} style={{ '--delay': '0.14s' }}>
            {slide.subtitle}
          </p>

          {/* Stats row */}
          <div className={`hs-stats ${animating ? 'hs-anim--out' : 'hs-anim--in'}`} style={{ '--delay': '0.20s' }}>
            {slide.stats.map((st, i) => (
              <div key={i} className="hs-stat">
                <span className="hs-stat-value" style={{ color: color.light }}>
                  {st.value}
                </span>
                <span className="hs-stat-label">{st.label}</span>
              </div>
            ))}
          </div>

          {/* CTAs: View Service Page + Request Quote + Call + WhatsApp */}
          <div className={`hs-ctas ${animating ? 'hs-anim--out' : 'hs-anim--in'}`} style={{ '--delay': '0.26s' }}>
            {slide.link ? (
              <a
                href={slide.link}
                className="hs-cta-primary"
                style={{
                  background: color.primary,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <span>{slide.cta}</span>
                <ArrowRight size={18} />
              </a>
            ) : null}

            <button
              type="button"
              className="hs-cta-secondary"
              onClick={() => onOpenQuote && onOpenQuote(slide.ctaService)}
            >
              <FileCheck2 size={16} />
              <span>Request Quote</span>
            </button>

            <a href="tel:+919158658885" className="hs-cta-secondary">
              <Phone size={16} />
              <span>+91 91586 58885</span>
            </a>

            <a
              href="https://wa.me/919158658885"
              target="_blank"
              rel="noopener noreferrer"
              className="hs-cta-secondary hs-whatsapp-btn"
              style={{ borderColor: 'rgba(37, 211, 102, 0.35)', background: 'rgba(37, 211, 102, 0.12)' }}
            >
              <WhatsAppIcon size={18} color="#25D366" />
              <span style={{ color: '#ffffff' }}>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── Left / Right Arrows ── */}
      <button className="hs-arrow hs-arrow--left" onClick={goPrev} aria-label="Previous slide">
        <ChevronLeft size={28} />
      </button>
      <button className="hs-arrow hs-arrow--right" onClick={goNext} aria-label="Next slide">
        <ChevronRight size={28} />
      </button>

      {/* ── RIGHT SIDE: Scrollable All-Services Navigator ── */}
      <div ref={sidenavRef} className="hs-sidenav" aria-label="Service Banner Navigator">
        {SLIDES.map((s, i) => {
          const isActive = i === current;
          const slideColor = ACCENT_COLORS[s.accent];
          return (
            <button
              key={s.id}
              type="button"
              className={`hs-sidenav-item ${isActive ? 'hs-sidenav-item--active' : ''}`}
              onClick={() => goTo(i, i > current ? 'next' : 'prev')}
              aria-label={`Go to ${s.navLabel || s.titleHighlight}`}
            >
              <span
                className="hs-sidenav-line"
                style={{
                  background: isActive ? slideColor.primary : 'rgba(255,255,255,0.18)',
                  boxShadow: isActive ? `0 0 8px ${slideColor.glow}` : 'none'
                }}
              >
                {isActive && (
                  <span
                    className="hs-sidenav-line-fill"
                    style={{
                      transform: `scaleY(${progress / 100})`,
                      transformOrigin: 'top',
                      background: slideColor.light
                    }}
                  />
                )}
              </span>

              <span className="hs-sidenav-label">
                <span
                  className="hs-sidenav-num"
                  style={{ color: isActive ? slideColor.light : 'rgba(255,255,255,0.35)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className="hs-sidenav-title"
                  style={{ color: isActive ? '#ffffff' : 'rgba(255,255,255,0.52)' }}
                >
                  {s.navLabel || s.titleHighlight}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Bottom Progress Bar ── */}
      <div className="hs-progress-track">
        <div
          className="hs-progress-fill"
          style={{
            transform: `scaleX(${progress / 100})`,
            transformOrigin: 'left',
            background: `linear-gradient(90deg, ${color.primary}, ${color.light})`,
            boxShadow: `0 0 12px ${color.glow}`
          }}
        />
      </div>
    </section>
  );
}
