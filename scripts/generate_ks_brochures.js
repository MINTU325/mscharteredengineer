/**
 * Illustrated A4 Brochure Generator for KS Chartered Engineers / KS Tech Labs
 * Modeled on geometric multi-color collage & framed workflow brochure layout.
 * Produces strictly 3 vertical brochures:
 *   1. School & Coaching Institutes (KS VidyaOS AI)
 *   2. Hospitals, Clinics & Diagnostic Labs (KS MedFlow AI)
 *   3. Cloud Kitchens & Online Food Brands (KS KitchenOS AI)
 */

const fs = require('fs');
const path = require('path');
const PDFDocument = require(path.resolve(__dirname, '../whatsapp-crm-backend/node_modules/pdfkit/js/pdfkit.js'));

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'client', 'public', 'brochures');
const ASSETS_DIR = path.join(__dirname, 'brochure_assets');
const LOGO_PATH = path.join(ROOT, 'client', 'public', 'logo.png');

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

const BRAND = {
  company: 'KS CHARTERED ENGINEERS',
  division: 'KS TECH LABS  •  AI & SAAS DIVISION',
  lead: 'Er. KS  •  B.Tech (IIT Roorkee)  •  CEng (India) MIE',
  phone: '+91 91586 58885',
  email: 'ms.charteredengineer@gmail.com',
  address: 'Jaipur, Rajasthan - 302019 (Pan-India Deployment & Remote Training)',
  website: 'https://www.mscharteredengineer.com/tech-products',
  websiteShort: 'www.mscharteredengineer.com/tech-products',
  whatsappUrl: 'https://wa.me/919158658885',
};

const W = 595.28;
const H = 841.89;
const M = 32;

const BROCHURES = [
  {
    code: 'KS-EDU-01',
    filename: 'ks-school-coaching-ai-brochure.pdf',
    theme: {
      primary: '#1E3A8A',
      accent: '#F59E0B',
      secondary: '#0EA5E9',
      dark: '#0F172A',
      coral: '#DC2626',
      teal: '#0D9488',
      softBg: '#EFF6FF',
      warmBg: '#FFFBEB',
    },
    images: {
      hero: path.join(ASSETS_DIR, 'school', '1-campus.jpg'),
      classroom: path.join(ASSETS_DIR, 'school', '2-classroom.jpg'),
      bus: path.join(ASSETS_DIR, 'school', '3-bus.jpg'),
      feeUi: path.join(ASSETS_DIR, 'school', '4-fee-ui.jpg'),
      desk: path.join(ASSETS_DIR, 'school', '5-tech-desk.jpg'),
    },
    cover: {
      titleLine1: 'KS VIDYAOS AI',
      titleLine2: 'SMART CAMPUS SUITE',
      ribbons: ['ADMISSIONS', 'FEES & EMI', 'BUS GPS', 'EXAM AI'],
      pillSubtitle: 'AI-POWERED SCHOOL, COLLEGE & COACHING OPERATING SYSTEM',
      highlights: [
        'Automated Admissions & Fee Recovery',
        'Live Bus GPS & Parent WhatsApp Alerts',
        'Instant Digital Report Cards & TC PDFs',
        'Zero Per-Student SaaS Lock-In',
      ],
      tagline: 'ENGINEERING PRECISION FOR MODERN SCHOOLS & COACHING INSTITUTES',
    },
    philosophy: {
      kicker: 'OUR PHILOSOPHY',
      headline: 'FROM MANUAL REGISTERS TO ZERO-LEAKAGE CAMPUS CLARITY',
      equation: ['ADMISSION CRM', 'AUTO FEE ENGINE', 'PARENT WHATSAPP', '100% COLLECTION'],
      mission:
        'KS Tech Labs builds practical, high-reliability school operating software engineered to eliminate fee leakage, register clutter, and parent communication gaps without per-student recurring penalties.',
      rows: [
        {
          label: 'Admissions',
          color: '#1E3A8A',
          provision: 'Enquiry funnel, follow-up reminders, digital document upload & seat allocation.',
          advantage: 'Higher enquiry-to-admission conversion with zero lost walk-in leads.',
        },
        {
          label: 'Fee & EMI',
          color: '#D97706',
          provision: 'Automated WhatsApp payment links, flexible EMI plans & instant GST-ready receipts.',
          advantage: 'Up to 35% faster fee recovery with zero awkward manual calling.',
        },
        {
          label: 'Transport',
          color: '#0284C7',
          provision: 'Route roster, bus GPS check-in logs & pickup/drop WhatsApp parent alerts.',
          advantage: 'Complete parent peace of mind and accurate fleet diesel/route audit.',
        },
        {
          label: 'Exams & TC',
          color: '#0D9488',
          provision: '1-click CBSE/RBSE marksheets, grade ranks, ID cards, bonafide & TC PDFs.',
          advantage: 'Saves 40+ teacher hours per exam cycle with error-free formatting.',
        },
        {
          label: 'Principal MIS',
          color: '#B91C1C',
          provision: 'Live daily collection dashboard, attendance heatmaps & class defaulter summary.',
          advantage: 'Trustees inspect total cashflow & campus pulse in 10 seconds from mobile.',
        },
      ],
    },
    comparison: {
      kicker: 'WHY UPGRADE TO KS VIDYAOS AI',
      calloutLeft: 'Digital Fee & WhatsApp Alerts',
      calloutRight: 'Live Interactive Classroom Sync',
      quote:
        'Schools do not fail from lack of effort — they lose revenue and parent trust due to disconnected Excel sheets, missed fee follow-ups, and delayed notices.',
      leftHeader: 'Manual / Legacy ERP',
      rightHeader: 'KS VidyaOS AI Platform',
      rows: [
        ['Fee Follow-Ups', 'Manual register checking & uncomfortable phone calls', 'Auto-scheduled WhatsApp EMI reminders + UPI pay link'],
        ['Attendance Alerts', 'Parents learn about absence only at month-end PTM', 'Instant Morning WhatsApp ping within 10 minutes of roll call'],
        ['Report Cards', 'Weeks of manual Excel typing & formatting errors', '1-Click branded PDF marksheets + bulk WhatsApp dispatch'],
        ['Enquiry Tracking', 'Paper diaries; 40% walk-in enquiries never called back', 'Automated CRM drip reminders until admission closes'],
        ['Transport Safety', 'Constant phone calls to driver & office reception', 'Route tracking + gate boarding ID verification alerts'],
        ['Certificate Issue', '3-day wait for TC, character or bonafide certificates', 'Instant QR-verified PDF generation in under 15 seconds'],
        ['Data Ownership', 'Expensive per-student annual vendor lock-in', 'Deployed on your domain with full database ownership'],
        ['Training & Support', 'Ticket portals with multi-day response delays', 'Direct Jaipur engineering desk + Hindi/English onboarding'],
      ],
    },
    architecture: {
      flow: ['Walk-In / Online Lead', 'Admission & Roll Sync', 'WhatsApp & Ledger AI', 'Trustee MIS Cockpit'],
      cards: [
        {
          title: 'ADMIN & REVENUE DESK',
          color: '#1E3A8A',
          bullets: [
            'Enquiry CRM & merit list workflows',
            'Split fee heads, late fine & scholarship rules',
            'Day-book, cash/UPI tally & defaulter lists',
          ],
          imgKey: 'feeUi',
        },
        {
          title: 'ACADEMICS & EXAMS',
          color: '#D97706',
          bullets: [
            'Daily timetable, homework & noticeboard',
            'CBSE/State Board marks entry & ranks',
            'Library accession, barcode & book ledger',
          ],
          imgKey: 'classroom',
        },
        {
          title: 'SAFETY & CAMPUS OPS',
          color: '#0D9488',
          bullets: [
            'Bus route mapping & attendant check-in',
            'Visitor gate pass & staff biometric sync',
            'Instant circular & PTM WhatsApp broadcast',
          ],
          imgKey: 'bus',
        },
      ],
      scopeLeftTitle: 'BUILT FOR ALL INDIAN CAMPUSES',
      scopeLeft: 'Supports K-12 CBSE/ICSE/State Board schools, NEET/JEE coaching batches, degree colleges, and multi-branch trust groups.',
      scopeRightTitle: 'FAST DATA MIGRATION GUARANTEE',
      scopeRight: 'Existing student rolls, fee balances, and parent phone lists are imported cleanly from Excel within 48 hours.',
    },
    modules: [
      {
        bandTitle: '01. ADMISSIONS, FEES & ZERO-LEAKAGE COLLECTION',
        bandColor: '#1E3A8A',
        items: [
          {
            title: 'Auto WhatsApp Fee Desk',
            desc: 'Send itemized fee slips, UPI links, and receipts directly on parents WhatsApp.',
            imgKey: 'feeUi',
            ring: '#1E3A8A',
          },
          {
            title: 'Smart Admission Funnel',
            desc: 'Capture web/walk-in enquiries, schedule counseling calls & track seat conversion.',
            imgKey: 'hero',
            ring: '#0284C7',
          },
        ],
      },
      {
        bandTitle: '02. CLASSROOM, EXAMS & LIBRARY AUTOMATION',
        bandColor: '#D97706',
        items: [
          {
            title: '1-Click Marksheets & TC',
            desc: 'Auto-calculate grades, ranks, attendance totals & generate QR-verifiable PDFs.',
            imgKey: 'classroom',
            ring: '#D97706',
          },
          {
            title: 'Digital Desk & Teacher Portal',
            desc: 'Fast mobile-friendly marks entry, homework push, and exam duty rosters.',
            imgKey: 'desk',
            ring: '#B45309',
          },
        ],
      },
      {
        bandTitle: '03. BUS SAFETY & TRUSTEE ANALYTICS',
        bandColor: '#0D9488',
        items: [
          {
            title: 'Bus Boarding & GPS Alerts',
            desc: 'Attendant tablet check-in triggers live pickup/drop confirmation for parents.',
            imgKey: 'bus',
            ring: '#0D9488',
          },
          {
            title: 'Multi-Branch Executive MIS',
            desc: 'Compare branch-wise fee recovery, admissions, and expense ratios in real time.',
            imgKey: 'hero',
            ring: '#DC2626',
          },
        ],
      },
    ],
    stakeholders: {
      columns: [
        {
          title: 'For Trustees & Principals',
          color: '#1E3A8A',
          points: [
            'Live daily collection & bank deposit reconciliation',
            'Zero receipt tampering with audit trail logs',
            'Higher retention via professional parent UX',
            'Branch-wise seat occupancy & revenue forecast',
            'Complete control without per-student fee bloat',
          ],
        },
        {
          title: 'For Teachers & Admin Staff',
          color: '#D97706',
          points: [
            '30-second class attendance on mobile or PC',
            'Zero manual marksheet calculation mistakes',
            'Instant ID card, admit card & TC printing',
            'Automated defaulter reminders without calling',
            'Clean bilingual Hindi/English staff training',
          ],
        },
        {
          title: 'For Parents & Students',
          color: '#0D9488',
          points: [
            'Zero standing in office queues for fee receipts',
            'Instant WhatsApp attendance & bus safety alerts',
            'All report cards & notices archived in one place',
            'Transparent fee breakup & upcoming due alerts',
            'Fast online inquiry & admission status updates',
          ],
        },
      ],
      quadCenter: 'KS VIDYAOS',
      quads: [
        { title: '35% Faster Fee Recovery', desc: 'Polite WhatsApp EMI reminders + one-tap UPI links accelerate fee collection effortlessly.', color: '#1E3A8A' },
        { title: 'Zero Register Chaos', desc: 'Audit-ready student rolls, daily day-book tallies, library ledgers & instant TC PDFs.', color: '#D97706' },
        { title: 'High Parent Trust', desc: 'Instant morning attendance pings, live bus boarding alerts & branded receipts build confidence.', color: '#0D9488' },
        { title: '5-Day Go-Live Guarantee', desc: 'Full Excel student data import and bilingual Hindi/English staff training handled end-to-end.', color: '#DC2626' },
      ],
    },
    roadmap: {
      steps: [
        { step: 'STEP 1', title: 'Campus Audit', desc: 'Review fee heads, bus routes & exam pattern' },
        { step: 'STEP 2', title: 'Brand Setup', desc: 'Configure school logo, domain & WhatsApp templates' },
        { step: 'STEP 3', title: 'Data Import', desc: 'Upload Excel student rolls & train office/teachers' },
        { step: 'STEP 4', title: 'Live Launch', desc: 'First automated fee run & ongoing KS SLA support' },
      ],
      requirements: [
        { title: 'Student Excel Sheet', desc: 'Existing class rolls & parent mobile numbers', color: '#1E3A8A' },
        { title: 'Fee Structure PDF', desc: 'Term/monthly heads & transport slabs', color: '#D97706' },
        { title: 'School Logo & Header', desc: 'For branded receipts, IDs & report cards', color: '#0D9488' },
        { title: 'Official WhatsApp No.', desc: 'Dedicated number for automated parent alerts', color: '#DC2626' },
      ],
      pricing: [
        { tier: 'Ready-Deploy School Kit', scope: 'Admissions, Fees, Attendance, Receipts & WhatsApp Alerts', timeline: '5 - 7 Days', invest: 'Rs. 25,000 - Rs. 45,000 (One-Time)' },
        { tier: 'Custom Campus AI Suite', scope: 'Multi-Branch ERP + Bus GPS + Exam Marksheets + Custom Portal', timeline: '2 - 4 Weeks', invest: 'Rs. 75,000 - Rs. 2.50 Lakh' },
        { tier: 'Managed Cloud & SLA', scope: 'Backups, WhatsApp template tuning & quarterly upgrades', timeline: 'Monthly', invest: 'Rs. 12,000 - Rs. 35,000 / month' },
      ],
    },
  },
  {
    code: 'KS-MED-02',
    filename: 'ks-hospital-lab-ai-brochure.pdf',
    theme: {
      primary: '#0F766E',
      accent: '#F59E0B',
      secondary: '#0284C7',
      dark: '#0F172A',
      coral: '#E11D48',
      teal: '#0D9488',
      softBg: '#F0FDFA',
      warmBg: '#FFFBEB',
    },
    images: {
      hero: path.join(ASSETS_DIR, 'hospital', '1-reception.jpg'),
      lab: path.join(ASSETS_DIR, 'hospital', '2-pathology.jpg'),
      doctor: path.join(ASSETS_DIR, 'hospital', '3-doctor.jpg'),
      qrReport: path.join(ASSETS_DIR, 'hospital', '4-lab-qr.jpg'),
      desk: path.join(ASSETS_DIR, 'hospital', '5-tech-desk.jpg'),
    },
    cover: {
      titleLine1: 'KS MEDFLOW AI',
      titleLine2: 'HOSPITAL & LAB SUITE',
      ribbons: ['OPD QUEUE', 'PATHOLOGY', 'QR REPORTS', 'PHARMACY'],
      pillSubtitle: 'ZERO-WAIT HOSPITALS, CLINICS & DIAGNOSTIC PATHOLOGY SOFTWARE',
      highlights: [
        'Instant OPD Token & IPD Bed Management',
        'QR-Verified Pathology Reports on WhatsApp',
        'Doctor E-Prescription & Referral Ledger',
        'DPDP-Ready Patient Records & Pharmacy Billing',
      ],
      tagline: 'CLINICAL PRECISION FOR MODERN HOSPITALS & DIAGNOSTIC CENTERS',
    },
    philosophy: {
      kicker: 'OUR PHILOSOPHY',
      headline: 'ELIMINATE WAITING-ROOM BOTTLENECKS & REPORT DELAYS',
      equation: ['OPD / SAMPLE IN', 'AUTO VALIDATION', 'QR WHATSAPP PDF', 'PATIENT TRUST'],
      mission:
        'KS MedFlow AI digitizes the entire clinical journey from reception token and sample barcoding to doctor prescription and WhatsApp lab report delivery — built with engineering rigor and zero per-doctor fee surprises.',
      rows: [
        {
          label: 'OPD & Tokens',
          color: '#0F766E',
          provision: '30-second patient UHID registration, smart token screen & appointment WhatsApp confirmation.',
          advantage: 'Cuts front-desk queue congestion by up to 50% during peak OPD hours.',
        },
        {
          label: 'Pathology LIMS',
          color: '#0284C7',
          provision: 'Auto normal/abnormal range flagging, technician review & pathologist digital signature.',
          advantage: 'Zero manual transcription errors and instant TAT tracking per sample.',
        },
        {
          label: 'QR Reports',
          color: '#D97706',
          provision: 'Branded PDF lab reports & prescriptions with tamper-proof QR code sent on WhatsApp.',
          advantage: 'Saves Rs. 15,000+/mo in paper, folders & follow-up desk phone calls.',
        },
        {
          label: 'IPD & Pharmacy',
          color: '#E11D48',
          provision: 'Bed occupancy board, nursing charge sheet, batch/expiry pharmacy POS & GST bill.',
          advantage: 'Zero missed ward consumables or expired stock write-offs.',
        },
        {
          label: 'Doctor MIS',
          color: '#1E3A8A',
          provision: 'Referring doctor payout ledger, test-wise profitability & daily cash/card/UPI close.',
          advantage: 'Transparent partner settlements and instant director mobile summary.',
        },
      ],
    },
    comparison: {
      kicker: 'WHY UPGRADE TO KS MEDFLOW AI',
      calloutLeft: 'QR-Verified WhatsApp Lab PDF',
      calloutRight: 'Automated Hematology & Lab Sync',
      quote:
        'Patients judge clinical quality by how smoothly their visit, billing, and report delivery feel. One delayed or lost lab report costs a lifelong family patient.',
      leftHeader: 'Manual Registers / Legacy Software',
      rightHeader: 'KS MedFlow AI Platform',
      rows: [
        ['Report Delivery', 'Patients wait hours or return next day for paper printouts', 'Verified QR PDF delivered on WhatsApp the moment approved'],
        ['Lab Reference Ranges', 'Manual bolding of abnormal CBC/LFT/KFT values', 'Auto age/gender flagging with one-click doctor sign-off'],
        ['OPD Patient Queue', 'Crowded reception & shouting names in waiting lobby', 'Digital token display + WhatsApp live turn notification'],
        ['Patient History', 'Lost paper files; doctor cannot see previous visits', 'Lifetime UHID timeline accessible in 2 seconds on tablet'],
        ['Referral Accounting', 'Disputes and Excel guesswork at month-end payout', 'Automated doctor/center commission ledger per test code'],
        ['Pharmacy Expiry', 'Manual shelf checks; hidden losses from expired strips', '90/60/30-day expiry alerts + GST batch-wise billing'],
        ['Pre-Printed Formats', 'Dependent on costly pre-printed stationery stocks', 'Dynamic digital letterhead or exact pre-printed calibration'],
        ['Vendor Support', 'Foreign software with zero local customization', 'Direct Indian engineering team customizing to your workflow'],
      ],
    },
    architecture: {
      flow: ['Reception UHID', 'Doctor / Lab Sample', 'Digital Sign & Pharmacy', 'WhatsApp & Director MIS'],
      cards: [
        {
          title: 'RECEPTION & OPD QUEUE',
          color: '#0F766E',
          bullets: [
            'Fast mobile-number UHID lookup & repeat visit',
            'Consultation slips, vitals & token TV display',
            'Cash / UPI / TPA split billing & day close',
          ],
          imgKey: 'hero',
        },
        {
          title: 'DIAGNOSTIC LIMS ENGINE',
          color: '#0284C7',
          bullets: [
            '350+ preloaded pathology test templates',
            'Sample barcode labels & home collection tracking',
            'Pathologist e-sign & instant QR PDF dispatch',
          ],
          imgKey: 'lab',
        },
        {
          title: 'DOCTOR & CLINICAL DESK',
          color: '#D97706',
          bullets: [
            'Tablet-ready E-prescription with drug search',
            'Instant comparison of past lab trends',
            'IPD bed notes, discharge summary & follow-up alerts',
          ],
          imgKey: 'doctor',
        },
      ],
      scopeLeftTitle: 'MULTI-CLINIC & LAB COLLECTION NETWORK',
      scopeLeft: 'Connect main diagnostic hubs with satellite collection centers, home phlebotomy staff, and visiting specialists on one portal.',
      scopeRightTitle: 'PATIENT DATA PRIVACY (DPDP ALIGNED)',
      scopeRight: 'Role-based staff permissions, full bill edit audit trails, and encrypted cloud backups owned strictly by your hospital.',
    },
    modules: [
      {
        bandTitle: '01. INSTANT DIAGNOSTIC REPORTING & DOCTOR ACCESS',
        bandColor: '#0F766E',
        items: [
          {
            title: 'QR-Verified WhatsApp PDFs',
            desc: 'Patients receive branded lab reports automatically once verified by the pathologist.',
            imgKey: 'qrReport',
            ring: '#0F766E',
          },
          {
            title: 'Tablet Doctor Consultation',
            desc: 'Review patient vitals, past investigations & print clean bilingual prescriptions.',
            imgKey: 'doctor',
            ring: '#0284C7',
          },
        ],
      },
      {
        bandTitle: '02. PATHOLOGY LAB & RECEPTION WORKFLOWS',
        bandColor: '#0284C7',
        items: [
          {
            title: 'Automated Lab Result Entry',
            desc: 'Built-in normal range validation, calculated formulas & repeat-sample flagging.',
            imgKey: 'lab',
            ring: '#0284C7',
          },
          {
            title: 'Zero-Wait OPD Front Desk',
            desc: '30-second patient registration, appointment slots & smart reception billing.',
            imgKey: 'hero',
            ring: '#D97706',
          },
        ],
      },
      {
        bandTitle: '03. PHARMACY, REFERRALS & HOSPITAL MIS',
        bandColor: '#E11D48',
        items: [
          {
            title: 'Director Revenue Cockpit',
            desc: 'Track OPD count, pathology margin, IPD occupancy & referral share daily.',
            imgKey: 'desk',
            ring: '#E11D48',
          },
          {
            title: 'Smart Recall & Health Camp CRM',
            desc: 'Automated 6-month diabetes/thyroid re-test reminders & post-visit review links.',
            imgKey: 'qrReport',
            ring: '#0D9488',
          },
        ],
      },
    ],
    stakeholders: {
      columns: [
        {
          title: 'For Hospital Directors',
          color: '#0F766E',
          points: [
            '100% billing transparency across OPD, Lab & IPD',
            'Zero silent discounts or unbilled tests',
            'Automated referral doctor incentive statements',
            'Higher Google reviews via automated WhatsApp flow',
            'Branch/department-wise daily profit visibility',
          ],
        },
        {
          title: 'For Doctors & Lab Techs',
          color: '#0284C7',
          points: [
            '2x faster reporting with pre-built test formulas',
            'Clean tablet interface with past history timeline',
            'Instant abnormal value alerts before sign-off',
            'Zero legible-handwriting complaints from pharmacy',
            'One-click discharge summary & follow-up templates',
          ],
        },
        {
          title: 'For Patients & Families',
          color: '#D97706',
          points: [
            'No waiting hours at lab counter for reports',
            'Permanent digital family report archive on WhatsApp',
            'QR verification accepted by specialists & TPAs',
            'Clear itemized hospital & pharmacy GST bills',
            'Timely appointment & follow-up reminders',
          ],
        },
      ],
      quadCenter: 'KS MEDFLOW',
      quads: [
        { title: '50% Shorter OPD Queues', desc: '30-second UHID lookup, smart lobby token screens & split reception billing clear bottlenecks.', color: '#0F766E' },
        { title: 'Instant QR Lab Reports', desc: 'Verified CBC/LFT/KFT PDFs reach patient WhatsApp automatically — zero waiting-room delays.', color: '#0284C7' },
        { title: 'Clean Referral Ledger', desc: 'Accurate test-wise doctor & collection center incentive statements with zero month-end disputes.', color: '#D97706' },
        { title: 'Audit-Ready Compliance', desc: 'Batch/expiry alerts, role-locked permissions, edit trails & DPDP-aligned hospital data ownership.', color: '#E11D48' },
      ],
    },
    roadmap: {
      steps: [
        { step: 'STEP 1', title: 'Clinical Mapping', desc: 'Audit OPD/IPD rooms, lab test list & rate cards' },
        { step: 'STEP 2', title: 'Format Setup', desc: 'Configure letterhead, QR template & GST pharmacy' },
        { step: 'STEP 3', title: 'Staff Training', desc: 'Hands-on desk, lab tech & doctor tablet demo' },
        { step: 'STEP 4', title: 'Go-Live & SLA', desc: 'Live launch with priority engineering support' },
      ],
      requirements: [
        { title: 'Hospital Letterhead', desc: 'Logo, doctor signatures & clinic address', color: '#0F766E' },
        { title: 'Test & Tariff Rate Card', desc: 'OPD, pathology & procedure price list', color: '#0284C7' },
        { title: 'GST & Pharmacy List', desc: 'Medicine stock Excel if using pharmacy module', color: '#D97706' },
        { title: 'WhatsApp Business No.', desc: 'For patient reports & appointment reminders', color: '#E11D48' },
      ],
      pricing: [
        { tier: 'Clinic & Lab Starter Kit', scope: 'OPD Queue, Pathology LIMS, QR Reports & WhatsApp Dispatch', timeline: '5 - 7 Days', invest: 'Rs. 25,000 - Rs. 45,000 (One-Time)' },
        { tier: 'Full Hospital HMS + AI', scope: 'OPD + IPD + Lab + Pharmacy + Referral MIS + Custom Portal', timeline: '2 - 4 Weeks', invest: 'Rs. 75,000 - Rs. 2.50 Lakh' },
        { tier: 'Managed Cloud & SLA', scope: '24x7 monitoring, encrypted backups & DPDP audit logs', timeline: 'Monthly', invest: 'Rs. 12,000 - Rs. 35,000 / month' },
      ],
    },
  },
  {
    code: 'KS-CK-03',
    filename: 'ks-cloud-kitchen-ai-brochure.pdf',
    theme: {
      primary: '#B45309',
      accent: '#0D9488',
      secondary: '#DC2626',
      dark: '#111827',
      coral: '#BE123C',
      teal: '#0F766E',
      softBg: '#FFF7ED',
      warmBg: '#FEF2F2',
    },
    images: {
      hero: path.join(ASSETS_DIR, 'cloud-kitchen', '1-kitchen.jpg'),
      kds: path.join(ASSETS_DIR, 'cloud-kitchen', '2-kds.jpg'),
      packaging: path.join(ASSETS_DIR, 'cloud-kitchen', '3-packaging.jpg'),
      dispatch: path.join(ASSETS_DIR, 'cloud-kitchen', '4-dispatch.jpg'),
      desk: path.join(ASSETS_DIR, 'cloud-kitchen', '5-tech-desk.jpg'),
    },
    cover: {
      titleLine1: 'KS KITCHENOS AI',
      titleLine2: 'CLOUD KITCHEN SUITE',
      ribbons: ['MULTI-BRAND', 'SMART KDS', 'RECIPE COST', 'DIRECT D2C'],
      pillSubtitle: 'OPERATING SYSTEM FOR CLOUD KITCHENS, DARK KITCHENS & QSR BRANDS',
      highlights: [
        'Unified Multi-Brand Zomato / Swiggy KDS',
        'Real-Time Recipe Costing & Stock Control',
        'Tamper-Proof QR Seals & Rider Sync',
        'Commission-Free WhatsApp Reorder Flow',
      ],
      tagline: 'PROTECT MARGINS & SCALE MULTI-BRAND KITCHENS WITH PRECISION',
    },
    philosophy: {
      kicker: 'OUR PHILOSOPHY',
      headline: 'CONTROL FOOD COST, KILL COMMISSION DRAIN & SPEED DISPATCH',
      equation: ['UNIFIED KDS', 'BOM RECIPE COST', 'TAMPER QR SEAL', 'DIRECT REORDERS'],
      mission:
        'Cloud kitchens survive on speed, portion consistency, and unit economics. KS KitchenOS AI unifies virtual brands onto one screen, guards raw material margins per dish, and turns aggregator buyers into direct repeat customers.',
      rows: [
        {
          label: 'Multi-Brand',
          color: '#B45309',
          provision: 'Manage 3 to 15 virtual food brands from one kitchen tablet & unified menu toggle.',
          advantage: 'Multiply revenue per square foot of kitchen rent without hiring extra cashiers.',
        },
        {
          label: 'Smart KDS',
          color: '#DC2626',
          provision: 'Color-coded prep timers, station routing (tandoor/curry/pack) & KOT rush alerts.',
          advantage: 'Drops average kitchen prep-to-pack time under 11 minutes and cuts late penalties.',
        },
        {
          label: 'Recipe BOM',
          color: '#0D9488',
          provision: 'Automatic gram-level ingredient deduction (paneer, oil, boxes) on every billed item.',
          advantage: 'Spots kitchen wastage, theft, and vendor price spikes immediately — saves 6-9% margin.',
        },
        {
          label: 'Direct D2C',
          color: '#1E3A8A',
          provision: 'QR flyers inside kraft boxes driving repeat orders directly to your WhatsApp/web store.',
          advantage: 'Eliminates 25-32% aggregator commissions on repeat neighborhood orders.',
        },
        {
          label: 'Settlements',
          color: '#7C2D12',
          provision: 'Payout reconciliation against aggregator deductions, ads, discounts & cancelled orders.',
          advantage: 'Never lose money to unflagged commission discrepancies or packaging disputes.',
        },
      ],
    },
    comparison: {
      kicker: 'WHY UPGRADE TO KS KITCHENOS AI',
      calloutLeft: 'Live Touchscreen KDS & Prep Timers',
      calloutRight: 'QR-Sealed Packaging & Rider Sync',
      quote:
        'Most cloud kitchens stay busy all evening yet barely break even — because 30% goes to commissions and another 8% leaks quietly in unmeasured raw materials.',
      leftHeader: 'Multiple Tablets & Guesswork',
      rightHeader: 'KS KitchenOS AI Platform',
      rows: [
        ['Order Entry', '4 tablets beeping; manual re-typing leads to wrong dishes', 'Single unified KDS screen + auto station KOT printing'],
        ['Food Cost Tracking', 'Only noticed at month-end when bank balance looks low', 'Live daily variance between theoretical recipe BOM & stock'],
        ['Packaging Errors', 'Missing raita/chutney/spoon triggers 1-star ratings & refunds', 'Digital packing checklist & QR weight/seal verification'],
        ['Repeat Customers', 'Pay 28% commission every single time the same customer orders', 'Box-insert QR -> Direct WhatsApp menu + loyalty wallet'],
        ['Rider Handover', 'Chaos at dispatch counter; wrong bag handed to wrong rider', 'Order token barcode scan + sealed thermal bag handover'],
        ['Payout Audit', 'Blindly trusting weekly aggregator settlement PDFs', 'Automated invoice-vs-payout variance & GST report'],
        ['Menu Stock-Outs', 'Dishes go out of stock manually too late; cancellations spike', '1-tap global stock-off across all virtual brands simultaneously'],
        ['POS Pricing', 'High annual subscription per virtual brand name', 'Flat brand-owned licensing across all your virtual brands'],
      ],
    },
    architecture: {
      flow: ['Online / Direct Order', 'Station KDS Routing', 'BOM Stock & Pack QR', 'Payout & Margin MIS'],
      cards: [
        {
          title: 'UNIFIED KDS & PREP TIMERS',
          color: '#B45309',
          bullets: [
            'Green/Amber/Red countdown SLA per order',
            'Split routing for curry, tandoor & beverage',
            'Instant out-of-stock toggle across brands',
          ],
          imgKey: 'kds',
        },
        {
          title: 'TAMPER-PROOF DISPATCH',
          color: '#0D9488',
          bullets: [
            'Printed QR tamper sticker & item checklist',
            'Photo/timestamp proof before rider pickup',
            'Direct WhatsApp menu QR on every box',
          ],
          imgKey: 'packaging',
        },
        {
          title: 'RIDER & AGGREGATOR SYNC',
          color: '#DC2626',
          bullets: [
            'Clean pickup queue at dispatch pass window',
            'Zero wrong-bag handover via OTP/QR match',
            'Automated direct delivery & Dunzo/Porter hook',
          ],
          imgKey: 'dispatch',
        },
      ],
      scopeLeftTitle: 'SINGLE BASE KITCHEN TO MULTI-CITY FRANCHISE',
      scopeLeft: 'Manage central base kitchens supplying semi-finished gravies to satellite micro-kitchens with built-in indent & dispatch invoicing.',
      scopeRightTitle: 'FSSAI & ENGINEERING ADVISORY ADVANTAGE',
      scopeRight: 'Backed by KS Chartered Engineers for FSSAI layout planning, kitchen ventilation/LPG safety compliance, and valuation support.',
    },
    modules: [
      {
        bandTitle: '01. HIGH-SPEED KITCHEN & DISPATCH EXECUTION',
        bandColor: '#B45309',
        items: [
          {
            title: 'Multi-Station Touchscreen KDS',
            desc: 'Route combo items automatically to hot line, cold bar & packing counter with SLA alerts.',
            imgKey: 'kds',
            ring: '#B45309',
          },
          {
            title: 'Rider Window & Bag Handover',
            desc: 'Verify sealed thermal bags against rider token IDs to eliminate missing-order disputes.',
            imgKey: 'dispatch',
            ring: '#DC2626',
          },
        ],
      },
      {
        bandTitle: '02. RECIPE COSTING & TAMPER-PROOF BRANDING',
        bandColor: '#0D9488',
        items: [
          {
            title: 'QR Packaging & Checklist Flow',
            desc: 'Ensure 100% accuracy on add-ons while putting your direct-order QR inside every meal.',
            imgKey: 'packaging',
            ring: '#0D9488',
          },
          {
            title: 'Live Culinary Margin Control',
            desc: 'Track exact plate cost, oil/dairy variance & vendor rate creep across every virtual brand.',
            imgKey: 'hero',
            ring: '#1E3A8A',
          },
        ],
      },
      {
        bandTitle: '03. COMMISSION-FREE DIRECT WHATSAPP GROWTH',
        bandColor: '#1E3A8A',
        items: [
          {
            title: 'Direct WhatsApp Reorder Engine',
            desc: 'Turn first-time aggregator customers into zero-commission weekly WhatsApp subscribers.',
            imgKey: 'desk',
            ring: '#1E3A8A',
          },
          {
            title: 'Aggregator Payout Reconciliation',
            desc: 'Audit net settlement, ad ROAS & GST liabilities per brand every Monday morning.',
            imgKey: 'hero',
            ring: '#D97706',
          },
        ],
      },
    ],
    stakeholders: {
      columns: [
        {
          title: 'For Kitchen Founders',
          color: '#B45309',
          points: [
            'Brand-wise net contribution & food cost % daily',
            'Save 6-9% COGS via strict BOM recipe control',
            'Build high-margin direct WhatsApp customer list',
            'Detect aggregator commission leaks instantly',
            'Launch new virtual brands in 1 day with zero fee',
          ],
        },
        {
          title: 'For Chefs & Dispatch Staff',
          color: '#0D9488',
          points: [
            'Zero shouting over paper slips during peak rush',
            'Clear visual KDS cards with modification highlights',
            'Quick item-out toggle stops angry cancellations',
            'Pack checklist reduces missing-item penalties',
            'Faster rider clearance at pass-through window',
          ],
        },
        {
          title: 'For Hungry Customers',
          color: '#DC2626',
          points: [
            'Piping-hot food packed fast without missing sides',
            'Hygienic tamper-evident QR seal confidence',
            'Instant UPI & WhatsApp direct reorder convenience',
            'Direct loyalty cashback instead of inflated prices',
            'Consistent taste & portion across every order',
          ],
        },
      ],
      quadCenter: 'KS KITCHENOS',
      quads: [
        { title: 'Save 25%+ Commission', desc: 'Box-insert QR flyers convert aggregator buyers into direct repeat WhatsApp diners.', color: '#B45309' },
        { title: '6-9% Lower Food Cost', desc: 'Gram-level recipe BOM deduction flags kitchen theft, wastage & rate spikes daily.', color: '#0D9488' },
        { title: '<11 Min Prep SLA', desc: 'Color-coded KDS timers eliminate kitchen delays and protect 4.5+ star ratings.', color: '#DC2626' },
        { title: 'Unlimited Virtual Brands', desc: 'Launch and manage 3 to 15 virtual food brands cleanly from one unified kitchen screen.', color: '#1E3A8A' },
      ],
    },
    roadmap: {
      steps: [
        { step: 'STEP 1', title: 'Menu & BOM Audit', desc: 'Import virtual brand menus & portion recipes' },
        { step: 'STEP 2', title: 'KDS & Printer Sync', desc: 'Setup kitchen screen, KOT printer & QR stickers' },
        { step: 'STEP 3', title: 'Direct D2C Setup', desc: 'Launch WhatsApp menu + box QR reorder flyer' },
        { step: 'STEP 4', title: 'Live Peak Shift', desc: 'Go live before Friday rush with KS engineer support' },
      ],
      requirements: [
        { title: 'Brand Menus & Rates', desc: 'Excel/PDF of dishes, combos & modifiers', color: '#B45309' },
        { title: 'Kitchen Touch / PC', desc: 'Existing POS terminal, tablet, or thermal printer', color: '#0D9488' },
        { title: 'Brand Logos & QR Art', desc: 'For tamper sticker & box insert reorder card', color: '#DC2626' },
        { title: 'WhatsApp Business No.', desc: 'For direct order flow & automated loyalty pings', color: '#1E3A8A' },
      ],
      pricing: [
        { tier: 'Cloud Kitchen Launch Kit', scope: 'Unified KDS, Billing, QR Packing & WhatsApp Direct Menu', timeline: '5 - 7 Days', invest: 'Rs. 25,000 - Rs. 45,000 (One-Time)' },
        { tier: 'Multi-Brand + BOM AI Suite', scope: 'Unlimited Brands + Recipe Costing + Central Base Kitchen + MIS', timeline: '2 - 4 Weeks', invest: 'Rs. 75,000 - Rs. 2.50 Lakh' },
        { tier: 'Managed Cloud & SLA', scope: 'Uptime support, menu/campaign tuning & payout audit tools', timeline: 'Monthly', invest: 'Rs. 12,000 - Rs. 35,000 / month' },
      ],
    },
  },
];

// ---- Vector & Layout Drawing Primitives ----

function hexPoints(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 6; i += 1) {
    const angle = (Math.PI / 180) * (60 * i - 30); // pointy-top hex
    pts.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }
  return pts;
}

function drawHexSolid(doc, cx, cy, r, fillColor, strokeColor = null, lineWidth = 2) {
  const pts = hexPoints(cx, cy, r);
  doc.save();
  if (strokeColor) {
    doc.lineWidth(lineWidth).polygon(...pts).fillAndStroke(fillColor, strokeColor);
  } else {
    doc.polygon(...pts).fill(fillColor);
  }
  doc.restore();
}

function drawHexPhoto(doc, cx, cy, r, imgPath, borderColor, borderWidth = 4) {
  const pts = hexPoints(cx, cy, r);
  doc.save();
  doc.polygon(...pts).clip();
  doc.image(imgPath, cx - r - 2, cy - r - 2, {
    cover: [r * 2 + 4, r * 2 + 4],
    align: 'center',
    valign: 'center',
  });
  doc.restore();

  doc.save();
  doc.lineWidth(borderWidth).lineJoin('round').polygon(...pts).stroke(borderColor);
  doc.restore();
}

function drawRoundedPhoto(doc, x, y, w, h, radius, imgPath, borderColor = null, borderWidth = 2) {
  doc.save();
  doc.roundedRect(x, y, w, h, radius).clip();
  doc.image(imgPath, x, y, {
    cover: [w, h],
    align: 'center',
    valign: 'center',
  });
  doc.restore();

  if (borderColor) {
    doc.save();
    doc.lineWidth(borderWidth).roundedRect(x, y, w, h, radius).stroke(borderColor);
    doc.restore();
  }
}

function drawCirclePhoto(doc, cx, cy, r, imgPath, ringColor, outerRingColor = '#FFFFFF') {
  doc.save();
  doc.circle(cx, cy, r + 3).fill(outerRingColor);
  doc.restore();

  doc.save();
  doc.circle(cx, cy, r).clip();
  doc.image(imgPath, cx - r, cy - r, {
    cover: [r * 2, r * 2],
    align: 'center',
    valign: 'center',
  });
  doc.restore();

  doc.save();
  doc.lineWidth(2.5).circle(cx, cy, r).stroke(ringColor);
  doc.restore();
}

function drawCircuitBackdrop(doc, accent) {
  doc.save();
  doc.rect(0, 0, W, H).fill('#F6F8FC');
  doc.strokeColor('#E2E8F0').lineWidth(0.8);

  // Subtle corner circuit traces matching Padmanabh reference aesthetic
  doc.moveTo(0, 58).lineTo(70, 58).lineTo(95, 83).lineTo(190, 83).stroke();
  doc.circle(190, 83, 2.5).fill('#CBD5E1');

  doc.moveTo(W, 110).lineTo(W - 85, 110).lineTo(W - 115, 140).lineTo(W - 210, 140).stroke();
  doc.circle(W - 210, 140, 2.5).fill('#CBD5E1');

  doc.moveTo(0, H - 95).lineTo(95, H - 95).lineTo(125, H - 125).lineTo(220, H - 125).stroke();
  doc.circle(220, H - 125, 2.5).fill('#CBD5E1');

  doc.moveTo(W, H - 70).lineTo(W - 110, H - 70).lineTo(W - 135, H - 95).stroke();
  doc.circle(W - 135, H - 95, 2.5).fill(accent);
  doc.restore();
}

function drawNodeFrame(doc, x, y, w, h, strokeColor, radius = 14) {
  doc.save();
  doc.lineWidth(1.8).roundedRect(x, y, w, h, radius).stroke(strokeColor);
  // Signature o---o node markers on left & right midpoints + top corners
  const nodes = [
    [x + 28, y],
    [x + w - 28, y],
    [x + 28, y + h],
    [x + w - 28, y + h],
  ];
  nodes.forEach(([nx, ny]) => {
    doc.circle(nx, ny, 4).fillAndStroke('#FFFFFF', strokeColor);
  });
  doc.restore();
}

function drawSlantedHeader(doc, x, y, w, h, text, bgColor, stripeColors) {
  doc.save();
  // Main skewed banner polygon
  doc.polygon([x, y], [x + w, y], [x + w - 16, y + h], [x, y + h]).fill(bgColor);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(14).text(text, x + 16, y + (h - 15) / 2 + 1, {
    width: w - 36,
    lineBreak: false,
  });

  // 4 slanted diagonal accent bars to the right
  let sx = x + w + 8;
  stripeColors.forEach((col) => {
    doc.polygon([sx + 10, y + 3], [sx + 20, y + 3], [sx + 8, y + h - 3], [sx - 2, y + h - 3]).fill(col);
    sx += 15;
  });
  doc.restore();
}

function drawCheckIcon(doc, cx, cy, circleColor) {
  doc.save();
  doc.circle(cx, cy, 5.5).fill(circleColor);
  doc.strokeColor('#FFFFFF').lineWidth(1.5).lineCap('round').lineJoin('round');
  doc.moveTo(cx - 2.6, cy + 0.1).lineTo(cx - 0.6, cy + 2.2).lineTo(cx + 3.0, cy - 2.1).stroke();
  doc.restore();
}

function drawInnerChrome(doc, b, pageNum, totalPages) {
  const { primary, accent } = b.theme;
  drawCircuitBackdrop(doc, accent);

  // Top Header Strip
  doc.save();
  doc.rect(0, 0, W, 32).fill('#FFFFFF');
  doc.moveTo(0, 32).lineTo(W, 32).lineWidth(1).stroke('#E2E8F0');
  if (fs.existsSync(LOGO_PATH)) {
    doc.image(LOGO_PATH, M, 5, { height: 22 });
  }
  doc.fillColor(primary).font('Helvetica-Bold').fontSize(8.5).text(`${BRAND.company}  |  ${b.cover.titleLine1}`, M + 28, 12, {
    width: 280,
    lineBreak: false,
  });
  doc.fillColor('#475569').font('Helvetica').fontSize(8).text(`${BRAND.lead}   |   ${BRAND.phone}`, M + 250, 12, {
    width: W - M * 2 - 250,
    align: 'right',
    lineBreak: false,
  });
  doc.restore();

  // Bottom Footer Strip
  const fy = H - 28;
  doc.save();
  doc.rect(0, fy, W, 28).fill(primary);
  doc.rect(0, fy, 110, 28).fill(accent);
  doc.fillColor('#0F172A').font('Helvetica-Bold').fontSize(8).text(b.code, 12, fy + 10, {
    width: 86,
    align: 'center',
    lineBreak: false,
  });
  doc.fillColor('#FFFFFF').font('Helvetica').fontSize(8).text(`${BRAND.websiteShort}   •   ${BRAND.email}`, 120, fy + 10, {
    width: W - 210,
    align: 'center',
    lineBreak: false,
  });
  doc.fillColor('#FDE68A').font('Helvetica-Bold').fontSize(8).text(`Page ${pageNum} / ${totalPages}`, W - 88, fy + 10, {
    width: 60,
    align: 'right',
    lineBreak: false,
  });
  doc.restore();
}

// ---- Individual Pages ----

function buildPage1Cover(doc, b) {
  const { primary, accent, secondary, coral, teal, dark } = b.theme;
  drawCircuitBackdrop(doc, accent);

  // Top Header Lockup
  if (fs.existsSync(LOGO_PATH)) {
    doc.image(LOGO_PATH, M, 24, { height: 42 });
  }
  doc.fillColor(primary).font('Helvetica-Bold').fontSize(13).text(BRAND.company, M + 50, 27, { width: 290 });
  doc.fillColor('#475569').font('Helvetica-Bold').fontSize(8.5).text(BRAND.division, M + 50, 44, { width: 290 });

  // Top-right vertical code badge
  doc.save();
  doc.roundedRect(W - M - 150, 26, 150, 32, 16).fillAndStroke('#FFFFFF', primary);
  doc.fillColor(primary).font('Helvetica-Bold').fontSize(8.5).text(`BROCHURE ${b.code}  •  INDIA`, W - M - 146, 38, {
    width: 142,
    align: 'center',
    lineBreak: false,
  });
  doc.restore();

  // Hero Headline
  doc.fillColor(dark).font('Helvetica-Bold').fontSize(31).text(b.cover.titleLine1, M, 84, { width: 330 });
  doc.fillColor(primary).font('Helvetica-Bold').fontSize(20).text(b.cover.titleLine2, M, 120, { width: 330 });

  // Right-side stacked slanted keyword ribbons (matching Padmanabh Page 1!)
  const ribbonCols = [primary, accent, secondary, teal];
  b.cover.ribbons.forEach((lbl, idx) => {
    const rx = W - M - 146;
    const ry = 84 + idx * 19;
    doc.save();
    doc.polygon([rx + 10, ry], [rx + 146, ry], [rx + 136, ry + 15], [rx, ry + 15]).fill(ribbonCols[idx % ribbonCols.length]);
    doc.fillColor(idx === 1 ? '#0F172A' : '#FFFFFF').font('Helvetica-Bold').fontSize(8).text(lbl, rx + 8, ry + 4, {
      width: 126,
      align: 'center',
      lineBreak: false,
    });
    doc.restore();
  });

  // Outlined pill sub-banner
  doc.save();
  doc.lineWidth(1.5).roundedRect(M, 164, W - M * 2, 26, 13).fillAndStroke('#FFFFFF', primary);
  doc.fillColor(primary).font('Helvetica-Bold').fontSize(9.5).text(b.cover.pillSubtitle, M + 12, 173, {
    width: W - M * 2 - 24,
    align: 'center',
    lineBreak: false,
  });
  doc.restore();

  // Signature Hexagon Photo Collage (Center Hero + Surrounding 5 Hexagons + Accent Solid Hexes)
  const imgs = Object.values(b.images);
  // Decorative solid hexes & circuit lines behind photo hexes
  doc.save();
  doc.strokeColor('#CBD5E1').lineWidth(1.2);
  doc.moveTo(85, 290).lineTo(290, 390).lineTo(475, 280).stroke();
  doc.moveTo(145, 535).lineTo(290, 390).lineTo(470, 520).stroke();
  doc.restore();

  drawHexSolid(doc, 108, 250, 34, accent);
  drawHexSolid(doc, 495, 240, 28, secondary);
  drawHexSolid(doc, 502, 465, 36, primary);
  drawHexSolid(doc, 82, 560, 26, teal);

  // 5 Distinct Photo Hexagons + 1 Brand Metric Hexagon (zero duplicate photos on cover)
  drawHexPhoto(doc, 165, 325, 72, imgs[1], accent, 4);
  drawHexPhoto(doc, 320, 265, 62, imgs[2], primary, 4);
  drawHexPhoto(doc, 455, 340, 68, imgs[3], teal, 4);
  drawHexPhoto(doc, 148, 470, 62, imgs[4], coral, 4);

  // Bottom-right KPI Typographic Hexagon
  drawHexSolid(doc, 432, 502, 62, primary, accent, 4);
  doc.fillColor('#FDE68A').font('Helvetica-Bold').fontSize(15).text('5-7 DAYS', 382, 483, {
    width: 100,
    align: 'center',
  });
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(8.5).text('GO-LIVE\nZERO LOCK-IN', 382, 504, {
    width: 100,
    align: 'center',
  });

  // Large Focal Hero Hexagon slightly overlapping center
  drawHexPhoto(doc, 298, 412, 98, imgs[0], primary, 5.5);

  // Bottom Slanted Callout Polygon (matching Padmanabh Page 1 bottom-right polygon)
  const polyY = 626;
  doc.save();
  doc.polygon([M, polyY + 8], [W - M - 26, polyY], [W - M, polyY + 126], [M, polyY + 126]).fill(dark);
  // Colored top edge stripe on polygon
  doc.polygon([M, polyY + 8], [W - M - 26, polyY], [W - M - 24, polyY + 6], [M, polyY + 14]).fill(accent);
  doc.restore();

  doc.fillColor(accent).font('Helvetica-Bold').fontSize(10).text('KEY DELIVERABLES & GUARANTEES', M + 20, polyY + 22, { width: 260 });

  b.cover.highlights.forEach((item, i) => {
    const col = i < 2 ? 0 : 1;
    const row = i % 2;
    const ix = M + 20 + col * 255;
    const iy = polyY + 46 + row * 32;
    drawCheckIcon(doc, ix + 6, iy + 6, accent);
    doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(9.5).text(item, ix + 18, iy + 1, { width: 230 });
  });

  // Lead Engineer signature block inside dark polygon bottom right
  doc.fillColor('#CBD5E1').font('Helvetica').fontSize(7.8).text(
    `Architected by Er. KS (IIT Roorkee, CEng MIE)  •  ${BRAND.phone}  •  ${BRAND.websiteShort}`,
    M + 20,
    polyY + 104,
    { width: W - M * 2 - 36, lineBreak: false }
  );

  // Bottom Tagline Banner
  const tagY = H - 56;
  doc.save();
  doc.rect(M, tagY, W - M * 2, 26).fill('#FFFFFF');
  doc.rect(M, tagY + 24, W - M * 2, 3.5).fill(coral);
  doc.fillColor(dark).font('Helvetica-Bold').fontSize(9.5).text(b.cover.tagline, M + 8, tagY + 8, {
    width: W - M * 2 - 16,
    align: 'center',
    lineBreak: false,
  });
  doc.restore();
}

function buildPage2Philosophy(doc, b) {
  const { primary, accent, secondary, teal, coral, softBg } = b.theme;
  drawInnerChrome(doc, b, 2, 8);

  drawSlantedHeader(doc, M, 50, 225, 32, b.philosophy.kicker, accent, [primary, secondary, teal, coral]);
  doc.fillColor('#0F172A').font('Helvetica-Bold').fontSize(15).text(b.philosophy.headline, M, 94, { width: W - M * 2 });

  // Visual Formula Equation (4 boxes joined by + and =)
  const eqY = 128;
  const eqColors = [primary, secondary, teal, accent];
  const boxW = 114;
  const gap = 25;
  b.philosophy.equation.forEach((lbl, i) => {
    const bx = M + i * (boxW + gap);
    doc.save();
    doc.roundedRect(bx, eqY, boxW, 38, 8).fill(eqColors[i]);
    doc.fillColor(i === 3 ? '#0F172A' : '#FFFFFF').font('Helvetica-Bold').fontSize(8.5).text(lbl, bx + 6, eqY + 14, {
      width: boxW - 12,
      align: 'center',
    });
    doc.restore();

    if (i < 3) {
      doc.fillColor('#334155').font('Helvetica-Bold').fontSize(15).text(i === 2 ? '=' : '+', bx + boxW + 7, eqY + 11, {
        width: 14,
        align: 'center',
        lineBreak: false,
      });
    }
  });

  // Circular MISSION badge overlapping slanted yellow/warm banner
  const mY = 186;
  doc.save();
  doc.polygon([M + 40, mY + 8], [W - M, mY + 4], [W - M - 14, mY + 72], [M + 40, mY + 68]).fillAndStroke('#FEF3C7', accent);
  doc.circle(M + 42, mY + 38, 38).fillAndStroke(primary, '#FFFFFF');
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(10).text('OUR\nMISSION', M + 10, mY + 25, {
    width: 64,
    align: 'center',
  });
  doc.fillColor('#1E293B').font('Helvetica').fontSize(9.3).text(b.philosophy.mission, M + 92, mY + 19, {
    width: W - M * 2 - 114,
    lineGap: 2,
  });
  doc.restore();

  // o---o Framed 3-Column Feature -> Provision -> Advantage Table
  const tX = M;
  const tY = 282;
  const tW = W - M * 2;
  const col1 = 104;
  const col2 = 216;
  const col3 = tW - col1 - col2 - 20;
  const rowH = 88;
  const totalH = 38 + b.philosophy.rows.length * rowH + 14;

  drawNodeFrame(doc, tX, tY, tW, totalH, primary, 14);

  // Table Headers
  const hdrY = tY + 12;
  doc.fillColor(primary).font('Helvetica-Bold').fontSize(9.5).text('CORE MODULE', tX + 10, hdrY, { width: col1, align: 'center' });
  doc.fillColor('#334155').font('Helvetica-Bold').fontSize(9.5).text('WHAT KS DEPLOYS', tX + 16 + col1, hdrY, { width: col2, align: 'center' });
  doc.fillColor(coral).font('Helvetica-Bold').fontSize(9.5).text('YOUR BUSINESS ADVANTAGE', tX + 20 + col1 + col2, hdrY, { width: col3, align: 'center' });

  b.philosophy.rows.forEach((row, idx) => {
    const ry = tY + 38 + idx * rowH;
    // Left solid color feature pill
    doc.save();
    doc.roundedRect(tX + 10, ry + 4, col1 - 4, rowH - 12, 8).fill(row.color);
    doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(10).text(row.label.toUpperCase(), tX + 14, ry + 34, {
      width: col1 - 12,
      align: 'center',
    });
    // Middle provision box
    doc.roundedRect(tX + col1 + 12, ry + 4, col2 - 4, rowH - 12, 8).fill('#F1F5F9');
    doc.fillColor('#1E293B').font('Helvetica').fontSize(8.8).text(row.provision, tX + col1 + 20, ry + 18, {
      width: col2 - 20,
      lineGap: 2,
    });
    // Right advantage box
    doc.roundedRect(tX + col1 + col2 + 14, ry + 4, col3 - 2, rowH - 12, 8).fill(softBg);
    doc.fillColor('#0F172A').font('Helvetica-Bold').fontSize(8.8).text(row.advantage, tX + col1 + col2 + 22, ry + 18, {
      width: col3 - 18,
      lineGap: 2,
    });
    doc.restore();
  });
}

function buildPage3Comparison(doc, b) {
  const { primary, accent, secondary, coral, teal } = b.theme;
  drawInnerChrome(doc, b, 3, 8);

  drawSlantedHeader(doc, M, 50, 348, 32, b.comparison.kicker, primary, [accent, secondary, teal, coral]);

  // Top 2 Rounded Photo Showcase Cards with Circuit Callout Pill
  const imgs = Object.values(b.images);
  const pW = (W - M * 2 - 16) / 2;
  const pY = 96;
  drawRoundedPhoto(doc, M, pY, pW, 132, 12, imgs[3], primary, 2.5);
  drawRoundedPhoto(doc, M + pW + 16, pY, pW, 132, 12, imgs[1], accent, 2.5);

  // Caption badges below top photos
  doc.save();
  doc.roundedRect(M + 14, pY + 104, pW - 28, 22, 11).fill(primary);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(8.5).text(b.comparison.calloutLeft, M + 18, pY + 111, {
    width: pW - 36,
    align: 'center',
    lineBreak: false,
  });

  doc.roundedRect(M + pW + 30, pY + 104, pW - 28, 22, 11).fill(accent);
  doc.fillColor('#0F172A').font('Helvetica-Bold').fontSize(8.5).text(b.comparison.calloutRight, M + pW + 34, pY + 111, {
    width: pW - 36,
    align: 'center',
    lineBreak: false,
  });
  doc.restore();

  // Slanted Golden Quote Ribbon
  const qY = 244;
  doc.save();
  doc.polygon([M + 10, qY], [W - M, qY + 4], [W - M - 12, qY + 54], [M, qY + 50]).fillAndStroke('#FEF3C7', accent);
  doc.fillColor('#1E293B').font('Helvetica-BoldOblique').fontSize(9.3).text(`"${b.comparison.quote}"`, M + 22, qY + 14, {
    width: W - M * 2 - 48,
    align: 'center',
    lineGap: 2,
  });
  doc.restore();

  // o---o Framed 8-Row Comparison Table
  const tX = M;
  const tY = 314;
  const tW = W - M * 2;
  const c1 = 114;
  const c2 = (tW - c1 - 22) / 2;
  const c3 = c2;
  const rH = 54;
  const frameH = 42 + b.comparison.rows.length * rH + 14;

  drawNodeFrame(doc, tX, tY, tW, frameH, coral, 14);

  // Header Pills
  doc.save();
  doc.roundedRect(tX + 10, tY + 10, c1 - 4, 24, 6).fill('#1E293B');
  doc.roundedRect(tX + 12 + c1, tY + 10, c2 - 2, 24, 6).fill('#E2E8F0');
  doc.roundedRect(tX + 16 + c1 + c2, tY + 10, c3 - 2, 24, 6).fill(primary);

  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(8.5).text('AREA', tX + 10, tY + 18, { width: c1 - 4, align: 'center' });
  doc.fillColor('#334155').font('Helvetica-Bold').fontSize(8.5).text(b.comparison.leftHeader.toUpperCase(), tX + 12 + c1, tY + 18, {
    width: c2 - 2,
    align: 'center',
  });
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(8.5).text(b.comparison.rightHeader.toUpperCase(), tX + 16 + c1 + c2, tY + 18, {
    width: c3 - 2,
    align: 'center',
  });
  doc.restore();

  b.comparison.rows.forEach(([area, legacy, modern], idx) => {
    const ry = tY + 42 + idx * rH;
    const tint = idx % 2 === 0 ? '#FFFFFF' : '#F8FAFC';
    doc.save();
    doc.roundedRect(tX + 10, ry + 2, c1 - 4, rH - 6, 6).fill('#F1F5F9');
    doc.roundedRect(tX + 12 + c1, ry + 2, c2 - 2, rH - 6, 6).fill('#FEF2F2');
    doc.roundedRect(tX + 16 + c1 + c2, ry + 2, c3 - 2, rH - 6, 6).fill(tint === '#FFFFFF' ? '#F0FDFA' : '#EFF6FF');

    doc.fillColor(primary).font('Helvetica-Bold').fontSize(8.4).text(area, tX + 15, ry + 15, { width: c1 - 14 });
    doc.fillColor('#7F1D1D').font('Helvetica').fontSize(8.2).text(legacy, tX + 18 + c1, ry + 11, { width: c2 - 14, lineGap: 1.5 });
    doc.fillColor('#0F172A').font('Helvetica-Bold').fontSize(8.2).text(modern, tX + 22 + c1 + c2, ry + 11, { width: c3 - 14, lineGap: 1.5 });
    doc.restore();
  });
}

function buildPage4Architecture(doc, b) {
  const { primary, accent, secondary, coral, teal } = b.theme;
  drawInnerChrome(doc, b, 4, 8);

  drawSlantedHeader(doc, M, 50, 352, 32, 'SYSTEM ARCHITECTURE & DELIVERY', primary, [accent, secondary, teal, coral]);

  // Top Horizontal 4-Stage Process Flow Diagram
  const fY = 98;
  const fW = 118;
  const fGap = 18;
  const flowColors = [primary, secondary, teal, accent];
  b.architecture.flow.forEach((step, idx) => {
    const fx = M + idx * (fW + fGap);
    doc.save();
    doc.roundedRect(fx, fY, fW, 48, 10).fill(flowColors[idx]);
    doc.fillColor(idx === 3 ? '#0F172A' : '#FFFFFF').font('Helvetica-Bold').fontSize(8.8).text(step.toUpperCase(), fx + 8, fY + 15, {
      width: fW - 16,
      align: 'center',
    });
    if (idx < 3) {
      // Arrow connector
      const ax = fx + fW + 2;
      const ay = fY + 24;
      doc.strokeColor('#64748B').lineWidth(2).moveTo(ax, ay).lineTo(ax + 12, ay).stroke();
      doc.polygon([ax + 9, ay - 4], [ax + 15, ay], [ax + 9, ay + 4]).fill('#64748B');
    }
    doc.restore();
  });

  doc.fillColor('#0F172A').font('Helvetica-Bold').fontSize(13).text('THREE-PILLAR INTEGRATED PLATFORM', M, 164, { width: W - M * 2 });

  // 3 Tall Vertical Colored Photo Cards (matching Padmanabh Page 4!)
  const cW = (W - M * 2 - 24) / 3;
  const cY = 190;
  const cH = 385;
  b.architecture.cards.forEach((card, idx) => {
    const cx = M + idx * (cW + 12);
    doc.save();
    doc.roundedRect(cx, cY, cW, cH, 14).fillAndStroke('#FFFFFF', card.color);
    doc.roundedRect(cx, cY, cW, 44, 14).fill(card.color);
    doc.rect(cx, cY + 24, cW, 20).fill(card.color);
    doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(9.5).text(card.title, cx + 8, cY + 15, {
      width: cW - 16,
      align: 'center',
    });
    doc.restore();

    // Bullets in top-middle area
    card.bullets.forEach((bul, bi) => {
      const by = cY + 60 + bi * 52;
      drawCheckIcon(doc, cx + 16, by + 6, card.color);
      doc.fillColor('#1E293B').font('Helvetica').fontSize(8.7).text(bul, cx + 28, by, {
        width: cW - 38,
        lineGap: 1.8,
      });
    });

    // Real photo occupying bottom third of card cleanly clipped
    drawRoundedPhoto(doc, cx + 8, cY + 224, cW - 16, 152, 10, b.images[card.imgKey], card.color, 1.5);
  });

  // Bottom o---o Framed 2-Column Deployment Guarantee Box
  const bY = 594;
  drawNodeFrame(doc, M, bY, W - M * 2, 198, primary, 14);
  const halfW = (W - M * 2 - 36) / 2;

  doc.save();
  doc.roundedRect(M + 12, bY + 16, halfW, 166, 10).fill('#F8FAFC');
  doc.roundedRect(M + 24 + halfW, bY + 16, halfW, 166, 10).fill('#FFFBEB');

  doc.fillColor(primary).font('Helvetica-Bold').fontSize(10.5).text(b.architecture.scopeLeftTitle, M + 24, bY + 30, { width: halfW - 24 });
  doc.fillColor('#334155').font('Helvetica').fontSize(9.3).text(b.architecture.scopeLeft, M + 24, bY + 56, {
    width: halfW - 24,
    lineGap: 3,
  });

  doc.fillColor(accent).font('Helvetica-Bold').fontSize(10.5).text(b.architecture.scopeRightTitle, M + 36 + halfW, bY + 30, {
    width: halfW - 24,
  });
  doc.fillColor('#334155').font('Helvetica').fontSize(9.3).text(b.architecture.scopeRight, M + 36 + halfW, bY + 56, {
    width: halfW - 24,
    lineGap: 3,
  });
  doc.restore();
}

function buildPage5Modules(doc, b) {
  const { primary, accent, secondary, coral, teal } = b.theme;
  drawInnerChrome(doc, b, 5, 8);

  drawSlantedHeader(doc, M, 50, 290, 32, 'SIGNATURE LIVE MODULES', accent, [primary, secondary, teal, coral]);
  doc.fillColor('#475569').font('Helvetica').fontSize(9.5).text(
    'Ready-to-deploy operational modules tailored cleanly to Indian ground workflows and bilingual staff.',
    M,
    90,
    { width: W - M * 2 }
  );

  // 3 Category Ribbons with Overlapping Circular Photo Pill Cards (matching Padmanabh Page 5!)
  let curY = 118;
  b.modules.forEach((group) => {
    // Slanted Category Header Bar
    doc.save();
    doc.polygon([M, curY], [W - M - 40, curY], [W - M - 52, curY + 26], [M, curY + 26]).fill(group.bandColor);
    doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(9.5).text(group.bandTitle, M + 14, curY + 8, {
      width: W - M * 2 - 70,
      lineBreak: false,
    });
    doc.restore();

    const pillW = (W - M * 2 - 16) / 2;
    const pillY = curY + 40;
    const pillH = 148;

    group.items.forEach((item, ii) => {
      const px = M + ii * (pillW + 16);
      // Bordered white rounded card shifted right slightly for circular photo overlap
      doc.save();
      doc.roundedRect(px + 26, pillY, pillW - 26, pillH, 16).fillAndStroke('#FFFFFF', item.ring);
      doc.roundedRect(px + 26, pillY, pillW - 26, 36, 16).fill('#F8FAFC');
      doc.restore();

      // Overlapping Circular Photo Badge on left
      drawCirclePhoto(doc, px + 44, pillY + 74, 42, b.images[item.imgKey], item.ring, '#FFFFFF');

      // Feature Title & Text inside right side of pill
      doc.fillColor(item.ring).font('Helvetica-Bold').fontSize(10.5).text(item.title, px + 96, pillY + 22, {
        width: pillW - 106,
      });
      doc.fillColor('#334155').font('Helvetica').fontSize(9).text(item.desc, px + 96, pillY + 56, {
        width: pillW - 108,
        lineGap: 2.5,
      });
    });

    curY += 224;
  });
}

function buildPage6Stakeholders(doc, b) {
  const { primary, accent, secondary, coral, teal } = b.theme;
  drawInnerChrome(doc, b, 6, 8);

  drawSlantedHeader(doc, M, 50, 295, 32, 'EVERY STAKEHOLDER WINS', primary, [accent, secondary, teal, coral]);

  // Top 3 Tall Rounded Stakeholder Columns (matching Padmanabh Page 9)
  const colW = (W - M * 2 - 20) / 3;
  const colY = 98;
  const colH = 318;
  b.stakeholders.columns.forEach((col, ci) => {
    const cx = M + ci * (colW + 10);
    doc.save();
    doc.roundedRect(cx, colY, colW, colH, 14).fillAndStroke('#FFFFFF', col.color);
    doc.roundedRect(cx, colY, colW, 44, 14).fill(col.color);
    doc.rect(cx, colY + 24, colW, 20).fill(col.color);
    doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(10).text(col.title, cx + 8, colY + 15, {
      width: colW - 16,
      align: 'center',
    });
    doc.restore();

    col.points.forEach((pt, pi) => {
      const py = colY + 58 + pi * 50;
      drawCheckIcon(doc, cx + 15, py + 5, col.color);
      doc.fillColor('#1E293B').font('Helvetica').fontSize(8.7).text(pt, cx + 26, py, {
        width: colW - 35,
        lineGap: 1.8,
      });
    });
  });

  // Bottom 4-Quadrant Impact Wheel radiating from Central Circle (matching Padmanabh Page 7)
  doc.fillColor('#0F172A').font('Helvetica-Bold').fontSize(13).text('MEASURABLE OUTCOMES AFTER DEPLOYMENT', M, 434, {
    width: W - M * 2,
  });

  const qBaseY = 462;
  const qW = (W - M * 2 - 26) / 2;
  const qH = 148;
  const qPositions = [
    [M, qBaseY],
    [M + qW + 26, qBaseY],
    [M, qBaseY + qH + 22],
    [M + qW + 26, qBaseY + qH + 22],
  ];

  b.stakeholders.quads.forEach((qd, qi) => {
    const [qx, qy] = qPositions[qi];
    doc.save();
    doc.roundedRect(qx, qy, qW, qH, 14).fillAndStroke('#FFFFFF', qd.color);
    doc.roundedRect(qx, qy, qW, 38, 14).fill(qd.color);
    doc.rect(qx, qy + 20, qW, 18).fill(qd.color);
    doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(10.5).text(qd.title, qx + 14, qy + 13, {
      width: qW - 28,
      align: qi % 2 === 0 ? 'left' : 'right',
    });
    doc.fillColor('#334155').font('Helvetica').fontSize(9.5).text(qd.desc, qx + 18, qy + 56, {
      width: qW - 36,
      lineGap: 3,
      align: qi % 2 === 0 ? 'left' : 'right',
    });
    doc.restore();
  });

  // Central overlapping Circle Badge bridging all 4 quadrants
  const centerX = W / 2;
  const centerY = qBaseY + qH + 11;
  doc.save();
  doc.circle(centerX, centerY, 54).fillAndStroke(primary, '#FFFFFF');
  doc.lineWidth(3).circle(centerX, centerY, 50).stroke(accent);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(10).text(b.stakeholders.quadCenter, centerX - 42, centerY - 12, {
    width: 84,
    align: 'center',
  });
  doc.fillColor('#FDE68A').font('Helvetica-Bold').fontSize(7.5).text('IMPACT HUB', centerX - 42, centerY + 6, {
    width: 84,
    align: 'center',
  });
  doc.restore();
}

function buildPage7Roadmap(doc, b) {
  const { primary, accent, secondary, coral, teal } = b.theme;
  drawInnerChrome(doc, b, 7, 8);

  drawSlantedHeader(doc, M, 50, 295, 32, 'ROLLOUT ROADMAP & INVESTMENT', accent, [primary, secondary, teal, coral]);

  // 1) o---o Framed 4-Step Colored Chevron Timeline (matching Padmanabh Page 11)
  const rY = 98;
  drawNodeFrame(doc, M, rY, W - M * 2, 168, primary, 14);
  doc.fillColor(primary).font('Helvetica-Bold').fontSize(11).text('HOW WE LAUNCH YOUR SYSTEM IN 4 CLEAN STEPS', M + 16, rY + 14, {
    width: W - M * 2 - 32,
  });

  const chColors = [primary, secondary, teal, accent];
  const chW = 122;
  const chGap = 6;
  b.roadmap.steps.forEach((st, idx) => {
    const sx = M + 14 + idx * (chW + chGap);
    const sy = rY + 42;
    const sh = 108;
    const tip = 14;
    doc.save();
    if (idx === 0) {
      doc.polygon([sx, sy], [sx + chW - tip, sy], [sx + chW, sy + sh / 2], [sx + chW - tip, sy + sh], [sx, sy + sh]).fill(chColors[idx]);
    } else {
      doc
        .polygon(
          [sx, sy],
          [sx + chW - tip, sy],
          [sx + chW, sy + sh / 2],
          [sx + chW - tip, sy + sh],
          [sx, sy + sh],
          [sx + tip, sy + sh / 2]
        )
        .fill(chColors[idx]);
    }
    const textCol = idx === 3 ? '#0F172A' : '#FFFFFF';
    const textX = idx === 0 ? sx + 8 : sx + 16;
    const textW = chW - (idx === 0 ? 22 : 30);
    doc.fillColor(textCol).font('Helvetica-Bold').fontSize(8.5).text(st.step, textX, sy + 14, { width: textW });
    doc.fillColor(textCol).font('Helvetica-Bold').fontSize(10).text(st.title, textX, sy + 30, { width: textW });
    doc.fillColor(textCol).font('Helvetica').fontSize(8).text(st.desc, textX, sy + 52, { width: textW, lineGap: 1.5 });
    doc.restore();
  });

  // 2) o---o Framed 4 Requirement Tiles ("WHAT YOU NEED TO GET STARTED")
  const reqY = 286;
  drawNodeFrame(doc, M, reqY, W - M * 2, 174, accent, 14);
  doc.fillColor('#0F172A').font('Helvetica-Bold').fontSize(11).text('SIMPLE PREREQUISITES TO START THIS WEEK', M + 16, reqY + 14, {
    width: W - M * 2 - 32,
  });

  const tW = (W - M * 2 - 58) / 4;
  b.roadmap.requirements.forEach((rq, idx) => {
    const rx = M + 14 + idx * (tW + 10);
    const ry = reqY + 42;
    doc.save();
    doc.roundedRect(rx, ry, tW, 114, 12).fill(rq.color);
    doc.circle(rx + tW / 2, ry + 26, 15).fill('#FFFFFF');
    doc.fillColor(rq.color).font('Helvetica-Bold').fontSize(11).text(`0${idx + 1}`, rx + tW / 2 - 14, ry + 21, {
      width: 28,
      align: 'center',
      lineBreak: false,
    });
    doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(9).text(rq.title, rx + 8, ry + 50, {
      width: tW - 16,
      align: 'center',
    });
    doc.fillColor('#F8FAFC').font('Helvetica').fontSize(8).text(rq.desc, rx + 8, ry + 76, {
      width: tW - 16,
      align: 'center',
      lineGap: 1.5,
    });
    doc.restore();
  });

  // 3) Transparent Engagement & Investment Models
  const prY = 480;
  doc.fillColor('#0F172A').font('Helvetica-Bold').fontSize(12).text('ENGAGEMENT & COMMERCIAL MODELS (ZERO PER-SEAT LOCK-IN)', M, prY, {
    width: W - M * 2,
  });

  b.roadmap.pricing.forEach((row, idx) => {
    const py = prY + 26 + idx * 92;
    const isHighlight = idx === 1;
    doc.save();
    doc.roundedRect(M, py, W - M * 2, 80, 12).fillAndStroke(isHighlight ? '#EFF6FF' : '#FFFFFF', isHighlight ? primary : '#CBD5E1');
    doc.roundedRect(M, py, 165, 80, 12).fill(idx === 0 ? primary : idx === 1 ? accent : teal);
    doc.rect(M + 145, py, 20, 80).fill(idx === 0 ? primary : idx === 1 ? accent : teal);

    doc.fillColor(idx === 1 ? '#0F172A' : '#FFFFFF').font('Helvetica-Bold').fontSize(10).text(row.tier, M + 12, py + 24, {
      width: 142,
    });

    doc.fillColor('#334155').font('Helvetica-Bold').fontSize(9).text('INCLUDED SCOPE', M + 180, py + 14, { width: 200 });
    doc.fillColor('#0F172A').font('Helvetica').fontSize(9).text(row.scope, M + 180, py + 30, { width: 210, lineGap: 2 });

    doc.fillColor(primary).font('Helvetica-Bold').fontSize(10).text(row.invest, M + 395, py + 20, {
      width: W - M * 2 - 405,
      align: 'right',
    });
    doc.fillColor('#64748B').font('Helvetica-Bold').fontSize(8.5).text(`Delivery: ${row.timeline}`, M + 395, py + 50, {
      width: W - M * 2 - 405,
      align: 'right',
    });
    doc.restore();
  });
}

function buildPage8BackCover(doc, b) {
  const { primary, accent, secondary, coral, teal, dark } = b.theme;
  drawCircuitBackdrop(doc, accent);

  // Top Bold Slanted Amber / Primary Demo Banner (matching Padmanabh Page 12)
  doc.save();
  doc.rect(0, 0, W, 112).fill(primary);
  doc.polygon([0, 96], [W, 74], [W, 112], [0, 112]).fill(accent);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(20).text('CONTACT US TO SCHEDULE A LIVE DEMO', M, 28, {
    width: W - M * 2,
    align: 'center',
  });
  doc.fillColor('#FDE68A').font('Helvetica-Bold').fontSize(10.5).text(
    `${b.cover.titleLine1}  •  ${b.cover.titleLine2}`,
    M,
    58,
    { width: W - M * 2, align: 'center' }
  );
  doc.restore();

  // Brand Centerpiece Card
  const cY = 140;
  doc.save();
  doc.roundedRect(M, cY, W - M * 2, 118, 16).fillAndStroke('#FFFFFF', primary);
  if (fs.existsSync(LOGO_PATH)) {
    doc.image(LOGO_PATH, M + 22, cY + 24, { height: 68 });
  }
  doc.fillColor(primary).font('Helvetica-Bold').fontSize(16).text(BRAND.company, M + 108, cY + 24, { width: 390 });
  doc.fillColor('#334155').font('Helvetica-Bold').fontSize(10).text(BRAND.division, M + 108, cY + 48, { width: 390 });
  doc.fillColor('#0F172A').font('Helvetica-Bold').fontSize(9.5).text(BRAND.lead, M + 108, cY + 70, { width: 390 });
  doc.fillColor('#64748B').font('Helvetica').fontSize(8.8).text(
    'Chartered Engineering Practice + Practical AI & SaaS Automation Systems across India',
    M + 108,
    cY + 88,
    { width: 390 }
  );
  doc.restore();

  // 3 Bordered Info Boxes (Head Office, Mobile/WhatsApp, Email & Web — matching Padmanabh Page 12)
  const infoCards = [
    { label: 'HEAD OFFICE & DELIVERY', value: BRAND.address, color: primary, url: null },
    { label: 'DIRECT MOBILE & WHATSAPP DEMO DESK', value: `${BRAND.phone}   (Tap to Message on WhatsApp)`, color: teal, url: BRAND.whatsappUrl },
    { label: 'OFFICIAL EMAIL & TECH PRODUCTS PORTAL', value: `${BRAND.email}   |   ${BRAND.websiteShort}`, color: coral, url: BRAND.website },
  ];

  infoCards.forEach((card, i) => {
    const iy = 282 + i * 74;
    doc.save();
    doc.roundedRect(M, iy, W - M * 2, 58, 12).fillAndStroke('#FFFFFF', card.color);
    doc.roundedRect(M, iy, 12, 58, 6).fill(card.color);
    doc.fillColor(card.color).font('Helvetica-Bold').fontSize(8.8).text(card.label, M + 26, iy + 13, { width: W - M * 2 - 40 });
    doc.fillColor('#0F172A').font('Helvetica-Bold').fontSize(10.8).text(card.value, M + 26, iy + 30, { width: W - M * 2 - 40 });
    if (card.url) {
      doc.link(M, iy, W - M * 2, 58, card.url);
    }
    doc.restore();
  });

  // Interactive Digital Action Cards (Website Link + Direct WhatsApp Callout + Engineering Desk Photo)
  const aY = 516;
  const aW = (W - M * 2 - 20) / 3;
  // Photo preview card in center-right
  drawRoundedPhoto(doc, M, aY, aW, 134, 12, b.images.desk, primary, 2);

  // Card 2: Product Portal Link
  doc.save();
  doc.roundedRect(M + aW + 10, aY, aW, 134, 12).fillAndStroke('#EFF6FF', primary);
  doc.fillColor(primary).font('Helvetica-Bold').fontSize(10).text('VIEW ALL TECH BROCHURES', M + aW + 20, aY + 24, {
    width: aW - 20,
    align: 'center',
  });
  doc.fillColor('#1E293B').font('Helvetica').fontSize(8.5).text(
    'Explore live School, Hospital & Cloud Kitchen architectures on our official portal.',
    M + aW + 20,
    aY + 54,
    { width: aW - 20, align: 'center', lineGap: 2 }
  );
  doc.roundedRect(M + aW + 24, aY + 98, aW - 28, 24, 12).fill(primary);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(8.5).text('OPEN TECH PORTAL ->', M + aW + 24, aY + 106, {
    width: aW - 28,
    align: 'center',
    lineBreak: false,
  });
  doc.link(M + aW + 10, aY, aW, 134, BRAND.website);
  doc.restore();

  // Card 3: WhatsApp Live Demo
  doc.save();
  doc.roundedRect(M + (aW + 10) * 2, aY, aW, 134, 12).fillAndStroke('#F0FDFA', teal);
  doc.fillColor(teal).font('Helvetica-Bold').fontSize(10).text('BOOK 20-MIN LIVE DEMO', M + (aW + 10) * 2 + 10, aY + 24, {
    width: aW - 20,
    align: 'center',
  });
  doc.fillColor('#1E293B').font('Helvetica').fontSize(8.5).text(
    'Direct engineering walkthrough with Er. KS — zero sales fluff, clear pricing.',
    M + (aW + 10) * 2 + 10,
    aY + 54,
    { width: aW - 20, align: 'center', lineGap: 2 }
  );
  doc.roundedRect(M + (aW + 10) * 2 + 14, aY + 98, aW - 28, 24, 12).fill(teal);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(8.5).text('WHATSAPP NOW ->', M + (aW + 10) * 2 + 14, aY + 106, {
    width: aW - 28,
    align: 'center',
    lineBreak: false,
  });
  doc.link(M + (aW + 10) * 2, aY, aW, 134, BRAND.whatsappUrl);
  doc.restore();

  // 4 Circular Guarantee Badges Row (matching Padmanabh Page 12 bottom icons)
  const badges = [
    { lbl: '5-7 DAY\nGO-LIVE', col: primary },
    { lbl: 'BRAND\nOWNED', col: accent },
    { lbl: 'ZERO SEAT\nLOCK-IN', col: teal },
    { lbl: 'IIT ROORKEE\nLED SLA', col: coral },
  ];
  badges.forEach((bg, idx) => {
    const bx = M + 68 + idx * 124;
    const by = 708;
    doc.save();
    doc.circle(bx, by, 30).fillAndStroke('#FFFFFF', bg.col);
    doc.lineWidth(2).circle(bx, by, 26).stroke(bg.col);
    doc.fillColor(bg.col).font('Helvetica-Bold').fontSize(7.8).text(bg.lbl, bx - 24, by - 9, {
      width: 48,
      align: 'center',
    });
    doc.restore();
  });

  // Bottom Gradient / Multi-Band Strip
  doc.save();
  doc.rect(0, H - 54, W, 54).fill(dark);
  doc.rect(0, H - 54, W / 2, 6).fill(accent);
  doc.rect(W / 2, H - 54, W / 2, 6).fill(secondary);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(9.5).text(
    `${BRAND.company}  •  ${BRAND.lead}  •  ${BRAND.phone}`,
    M,
    H - 34,
    { width: W - M * 2, align: 'center', lineBreak: false }
  );
  doc.restore();
}

function generateBrochure(b) {
  return new Promise((resolve, reject) => {
    const outPath = path.join(OUT_DIR, b.filename);
    const doc = new PDFDocument({
      size: 'A4',
      margin: 0,
      info: {
        Title: `${b.cover.titleLine1} - ${b.cover.titleLine2}`,
        Author: `${BRAND.company} (${BRAND.lead})`,
        Subject: b.cover.pillSubtitle,
      },
    });

    const stream = fs.createWriteStream(outPath);
    doc.pipe(stream);

    buildPage1Cover(doc, b);
    doc.addPage();
    buildPage2Philosophy(doc, b);
    doc.addPage();
    buildPage3Comparison(doc, b);
    doc.addPage();
    buildPage4Architecture(doc, b);
    doc.addPage();
    buildPage5Modules(doc, b);
    doc.addPage();
    buildPage6Stakeholders(doc, b);
    doc.addPage();
    buildPage7Roadmap(doc, b);
    doc.addPage();
    buildPage8BackCover(doc, b);

    doc.end();
    stream.on('finish', () => {
      const sizeKb = Math.round(fs.statSync(outPath).size / 1024);
      console.log(`Generated ${b.filename} (${sizeKb} KB)`);
      resolve(outPath);
    });
    stream.on('error', reject);
  });
}

(async () => {
  try {
    for (const b of BROCHURES) {
      await generateBrochure(b);
    }
    console.log('Successfully generated all 3 illustrated KS Tech brochures.');
  } catch (err) {
    console.error('Failed to generate brochures:', err);
    process.exit(1);
  }
})();
