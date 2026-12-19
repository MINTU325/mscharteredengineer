import React, { useState, useEffect, lazy, Suspense } from 'react';
import AOS from 'aos';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import LazySection from './components/LazySection';
// Code-split heavy sub-pages & modals to minimize initial bundle size and maximize Core Web Vitals
import { getCityBySlug, PAN_INDIA_CITIES } from './data/cityHubData';
import { MessageSquare, PhoneCall, Lock } from 'lucide-react';
import WhatsAppIcon from './components/WhatsAppIcon';
const Credentials = lazy(() => import('./components/Credentials'));
const ArchitecturalProjects = lazy(() => import('./components/ArchitecturalProjects'));
const TexelGroupSection = lazy(() => import('./components/TexelGroupSection'));
const ServicesTeaser = lazy(() => import('./components/ServicesTeaser'));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs'));
const FounderProfile = lazy(() => import('./components/FounderProfile'));
const PanIndiaPresence = lazy(() => import('./components/PanIndiaPresence'));
const Footer = lazy(() => import('./components/Footer'));
const ValuationPurposeWizard = lazy(() => import('./components/ValuationPurposeWizard'));
const WhoWeServe = lazy(() => import('./components/WhoWeServe'));

// Code-split heavy sub-pages & modals to minimize initial bundle size and maximize Core Web Vitals
import { getServiceDetails } from './data/servicesDetailsData';
const ServicesPage = lazy(() => import('./components/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./components/ServiceDetailPage'));
const ToolsPage = lazy(() => import('./components/ToolsPage'));
const CityLandingPage = lazy(() => import('./components/CityLandingPage'));
const BlogPage = lazy(() => import('./components/BlogPage'));
const FAQPage = lazy(() => import('./components/FAQPage'));
const AdminDashboard = lazy(() => import('./components/AdminDashboard'));
const AdminLoginModal = lazy(() => import('./components/AdminLoginModal'));
const QuoteWizardModal = lazy(() => import('./components/QuoteWizardModal'));
const CharteredEngineerPage = lazy(() => import('./components/CharteredEngineerPage'));
const TechSolutionsPage = lazy(() => import('./components/TechSolutionsPage'));
const GovernmentSubsidiesPage = lazy(() => import('./components/GovernmentSubsidiesPage'));
const BusinessLoansPage = lazy(() => import('./components/BusinessLoansPage'));
const ElectricalServicesPage = lazy(() => import('./components/ElectricalServicesPage'));
const FabricationServicesPage = lazy(() => import('./components/FabricationServicesPage'));
const SolarStructuralAnalysisPage = lazy(() => import('./components/SolarStructuralAnalysisPage'));
import RegisteredValuersPage from './components/RegisteredValuersPage';
import CookieConsentBanner from './components/CookieConsentBanner';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import CookiePolicyPage from './components/CookiePolicyPage';
import DataPrincipalRightsPage from './components/DataPrincipalRightsPage';
import PrivacyGrievancePage from './components/PrivacyGrievancePage';
import TermsAndConditionsPage from './components/TermsAndConditionsPage';
import DpdpComplianceTool from './components/DpdpComplianceTool';
const KsVoiceAssistant = lazy(() => import('./features/ai-assistant/KsVoiceAssistant'));

const ROUTE_CONFIG = {
  '/': { id: 'home', title: 'Chartered Engineer in Jaipur & India | KS Chartered Engineers (IIT Roorkee)' },
  '/ceig-approval': {
    id: 'services',
    title: 'CEIG Approval & Statutory Electrical Inspection | KS Chartered Engineers',
    description: 'Chief Electrical Inspector to Government (CEIG) drawing approval, safety inspection, energization permission under CEA 2023 for substations, transformers, and solar plants in Rajasthan & India.'
  },
  '/electrical-contractor-license': {
    id: 'services',
    title: 'Electrical Contractor License Consultancy (Class A, B, C, D) | Rajasthan CEIG',
    description: 'Expert consultancy for obtaining and renewing Class A, B, C, D Electrical Contractor License, supervisor competency permit, wireman permit, and testing equipment verification.'
  },
  '/ht-consumer-grievance': {
    id: 'services',
    title: 'HT Consumer Grievance & Regulatory Consultancy (RERC / Ombudsman) | KS Group',
    description: 'Techno-legal defense for industrial & HT electricity consumers against DISCOM wrongful billing, MDI excess penalty, and fuel surcharge disputes before CGRF, RERC & Electricity Ombudsman.'
  },
  '/fire-safety-audit': {
    id: 'services',
    title: 'Fire Safety Audit & Fire NOC Consultancy (NBC 2016) | KS Chartered Engineers',
    description: 'Statutory Fire Safety Audits, IS 14489 compliance, fire hydrant & sprinkler testing, and turnkey Fire Department NOC clearance for industrial plants and commercial high-rises.'
  },
  '/power-quality-analysis': {
    id: 'services',
    title: 'Power Quality Analysis, Harmonics (IEEE 519) & APFC Optimization | KS Group',
    description: 'On-site power quality logging, Total Harmonic Distortion (THD) testing, active harmonic filters, and APFC design to eliminate DISCOM kVAh penalties and earn power factor rebates.'
  },
  '/plant-capacity-certificate': {
    id: 'services',
    title: 'Plant Production Capacity Certification (RSPCB / DIC / MSME) | Chartered Engineer',
    description: 'Statutory production capacity computation, machine throughput audit, and Chartered Engineer certificate for RSPCB CTE/CTO, DIC subsidies, and customs duty remission.'
  },
  '/solar-consultancy': {
    id: 'services',
    title: 'PM Surya Ghar & Solar Rooftop Net-Metering Consultancy | KS Chartered Engineers',
    description: 'PM Surya Ghar vendor portal empanelment, DISCOM net-metering feasibility, bi-directional meter coordination, and solar rooftop subsidy documentation across Rajasthan.'
  },
  '/fabrication-services': { 
    id: 'fabrication-services', 
    title: 'Industrial Fabrication, PEB Shed & Iron Work Services | KS Group (IIT Roorkee)',
    description: 'Turnkey Industrial Chimney Fabrication, Flue Gas Ducting, Heavy Iron & MS Structural Works, Factory PEB Sheds, PEB Buildings, and Architectural Glass & Aluminium Works by IIT Roorkee Engineers. Call +91 91586 58885.'
  },
  '/fabrication': { 
    id: 'fabrication-services', 
    title: 'Industrial Fabrication, PEB Shed & Iron Work Services | KS Group (IIT Roorkee)',
    description: 'Turnkey Industrial Chimney Fabrication, Flue Gas Ducting, Heavy Iron & MS Structural Works, Factory PEB Sheds, PEB Buildings, and Architectural Glass & Aluminium Works by IIT Roorkee Engineers. Call +91 91586 58885.'
  },
  '/solar-structural-analysis': { 
    id: 'solar-structural-analysis', 
    title: 'Solar Structural Stability Analysis & MMS Certification | KS Chartered Engineers',
    description: 'Statutory Solar Structural Stability Certificates (Form-B), 3D STAAD.Pro wind load simulation (IS 875 Part 3), MMS design verification, and CEIG/DISCOM approvals by IIT Roorkee Chartered Engineers.'
  },
  '/oil-gas-pipeline-stress-analysis': {
    id: 'services',
    title: 'Oil & Gas Pipeline Stress Analysis (ASME B31.3 / B31.4 / B31.8) | KS Chartered Engineers',
    description: 'CAESAR II piping stress analysis, flexibility calculations, equipment nozzle loads, and pipe support engineering conforming to ASME B31, PESO & PNGRB by IIT Roorkee Chartered Engineers.'
  },
  '/pipeline-stress-analysis': {
    id: 'services',
    title: 'Oil & Gas Pipeline Stress Analysis (ASME B31.3 / B31.4 / B31.8) | KS Chartered Engineers',
    description: 'CAESAR II piping stress analysis, flexibility calculations, equipment nozzle loads, and pipe support engineering conforming to ASME B31, PESO & PNGRB by IIT Roorkee Chartered Engineers.'
  },
  '/services/peso-license-consultancy': {
    id: 'services',
    title: 'PESO License Consultancy (Petroleum, Explosives, Gas & SMPV) | KS Chartered Engineers',
    description: 'End-to-end PESO statutory licensing for Petroleum Rules 2002 (Form 15/16), Explosives Rules 2008 (LE-1 to LE-7), Gas Cylinders Rules 2016 (Form A/B) & SMPV Rules 2016 (AS-1/2/3). Fresh, Renewal, Amendment, Transfer & AutoCAD Layouts.'
  },
  '/services/explosive-license-consultant': {
    id: 'services',
    title: 'Explosive License Consultant | KS Chartered Engineers',
    description: 'Explosive License Consultant for magazine layout drawings, statutory approvals, renewals, and compliance under Explosives Rules by KS Chartered Engineers.'
  },
  '/services/poison-license-consultant': {
    id: 'services',
    title: 'Poison License Consultant | KS Chartered Engineers',
    description: 'Poison License Consultant for statutory possession, storage safety, and industrial compliance permits by KS Chartered Engineers.'
  },
  '/services/prohibition-license-consultant': {
    id: 'services',
    title: 'Prohibition License Consultant | KS Chartered Engineers',
    description: 'Prohibition License Consultant for industrial spirits, solvents, and regulated permit advisory by KS Chartered Engineers.'
  },
  '/services/gas-cylinder-license-consultant': {
    id: 'services',
    title: 'Gas Cylinder License Consultant | KS Chartered Engineers',
    description: 'Gas Cylinder License Consultant for filling plants, cylinder storage godowns, and Gas Cylinders Rules 2016 approvals by KS Chartered Engineers.'
  },
  '/services/smpv-licensing-consultant': {
    id: 'services',
    title: 'SMPV Licensing Consultant | KS Chartered Engineers',
    description: 'SMPV Licensing Consultant for Static & Mobile Pressure Vessels (Unfired) Rules 2016, LPG/CNG/LNG bullets, and cryogenic storage by KS Chartered Engineers.'
  },
  '/peso-license-consultancy': {
    id: 'services',
    title: 'PESO License Consultancy (Petroleum, Explosives, Gas & SMPV) | KS Chartered Engineers',
    description: 'End-to-end PESO statutory licensing for Petroleum Rules 2002 (Form 15/16), Explosives Rules 2008 (LE-1 to LE-7), Gas Cylinders Rules 2016 (Form A/B) & SMPV Rules 2016 (AS-1/2/3). Fresh, Renewal, Amendment, Transfer & AutoCAD Layouts.'
  },
  '/peso-license': {
    id: 'services',
    title: 'PESO License Consultancy (Petroleum, Explosives, Gas & SMPV) | KS Chartered Engineers',
    description: 'End-to-end PESO statutory licensing for Petroleum Rules 2002 (Form 15/16), Explosives Rules 2008 (LE-1 to LE-7), Gas Cylinders Rules 2016 (Form A/B) & SMPV Rules 2016 (AS-1/2/3).'
  },
  '/peso-license-consultant': {
    id: 'services',
    title: 'PESO License Consultancy (Petroleum, Explosives, Gas & SMPV) | KS Chartered Engineers',
    description: 'End-to-end PESO statutory licensing for Petroleum Rules 2002 (Form 15/16), Explosives Rules 2008 (LE-1 to LE-7), Gas Cylinders Rules 2016 (Form A/B) & SMPV Rules 2016 (AS-1/2/3).'
  },
  '/tin-shed-fabrication': { 
    id: 'fabrication-services', 
    title: 'Factory PEB Industrial Shed & Warehouse Fabrication | KS Group',
    description: 'Heavy duty factory PEB shed fabrication, warehouse roofing, PEB pre-engineered buildings, curved sheets, and turbo ventilator installations with structural engineering certification.'
  },
  '/iron-fabrication': { 
    id: 'fabrication-services', 
    title: 'Heavy Iron & MS Fabrication Services | KS Group',
    description: 'Custom heavy iron and mild steel fabrication, structural beams, columns, mezzanine floors, safety spiral staircases, and heavy machinery base frames.'
  },
  '/electrical-services': { 
    id: 'electrical-services', 
    title: 'High Voltage Testing, Transformer Services & Substation Engineering | KS Chartered Engineers',
    description: 'Turnkey 11kV to 132kV Substation Erection, High Voltage Breaker Testing, Power Transformer Overhauling, High-Vacuum Oil Filtration, Cable Jointing and CEA Safety Audits by IIT Roorkee alumni Chartered Engineers.'
  },
  '/substation-services': { 
    id: 'electrical-services', 
    title: 'High Voltage Testing, Transformer Services & Substation Engineering | KS Chartered Engineers',
    description: 'Turnkey 11kV to 132kV Substation Erection, High Voltage Breaker Testing, Power Transformer Overhauling, High-Vacuum Oil Filtration, Cable Jointing and CEA Safety Audits by IIT Roorkee alumni Chartered Engineers.'
  },
  '/tools': { id: 'tools', title: 'Interactive Engineering & Valuation Tools | KS Chartered Engineers' },
  '/purpose-selector': { id: 'purpose-selector', title: 'Valuation Purpose Selector | KS Chartered Engineers' },
  '/who-we-serve': { id: 'who-we-serve', title: 'Who We Serve | Banks, CAs, Advocates, Builders & MSMEs | KS Chartered Engineers' },
  '/services': { id: 'services', title: 'Services We Offer | KS Chartered Engineers' },
  '/property-valuation': { id: 'property-land-valuation', title: 'Property & Land Valuation Services | KS Chartered Engineers' },
  '/bank-valuation': { id: 'bank-mortgage-valuation', title: 'Bank Loan & Mortgage Valuation (FMV & FSV) | KS Chartered Engineers' },
  '/tax-valuation': { id: 'statutory-tax-valuation', title: 'Capital Gains & 2001 Fair Market Valuation | KS Chartered Engineers' },
  '/ibc-valuation': { id: 'ibc-nclt-corporate-valuation', title: 'IBC 2016 & NCLT Asset Valuation | KS Chartered Engineers' },
  '/machinery-valuation': { id: 'plant-machinery-valuation', title: 'Plant & Machinery Valuation | KS Chartered Engineers' },
  '/registered-valuers': {
    id: 'registered-valuers',
    title: 'Registered Valuers | Section 34 AB & IBBI Valuations | KS Chartered Engineers',
    description: 'Approved under Section 34 AB Wealth Tax Act & IBBI Registered Valuers under Companies Act 2013. Independent compliant valuation reports for capital gains, DCF share transfer, IBC, and commercial properties.'
  },
  '/registered-valuer': {
    id: 'registered-valuers',
    title: 'Registered Valuers | Section 34 AB & IBBI Valuations | KS Chartered Engineers',
    description: 'Approved under Section 34 AB Wealth Tax Act & IBBI Registered Valuers under Companies Act 2013. Independent compliant valuation reports for capital gains, DCF share transfer, IBC, and commercial properties.'
  },
  '/valuation-services': {
    id: 'registered-valuers',
    title: 'Registered Valuers | Section 34 AB & IBBI Valuations | KS Chartered Engineers',
    description: 'Approved under Section 34 AB Wealth Tax Act & IBBI Registered Valuers under Companies Act 2013. Independent compliant valuation reports for capital gains, DCF share transfer, IBC, and commercial properties.'
  },
  '/valuation': { id: 'registered-valuers', title: 'Registered Valuers & Assets Valuation | KS Chartered Engineers' },
  '/assets-valuation': { id: 'registered-valuers', title: 'Registered Valuers & Assets Valuation | KS Chartered Engineers' },
  '/chartered-engineer': { id: 'chartered-engineer', title: 'Chartered Engineer in Jaipur & India | DGFT, Customs & Machinery | KS Chartered Engineers' },
  '/safety-energy-audits': { id: 'safety-energy-audits', title: 'Industrial Safety & BEE Energy Audits | KS Chartered Engineers' },
  '/fssai': { id: 'fssai', title: 'FSSAI Compliance Services | KS Chartered Engineers' },
  '/advisory': { id: 'advisory', title: 'Technical Advisory & IndAS 16 | KS Chartered Engineers' },
  '/autocad-drafting': { id: 'autocad-electrical-drafting', title: 'AutoCAD 2D Electrical Drafting Services | SLD & Panel Drawings | KS Chartered Engineers' },
  '/autocad-electrical-drafting': { id: 'autocad-electrical-drafting', title: 'AutoCAD 2D Electrical Drafting Services | SLD & Panel Drawings | KS Chartered Engineers' },
  '/third-party-inspection': { id: 'third-party-audit-inspection', title: 'Third-Party Audit & Inspection Services (PDI, CLS, DUPRO) | KS Chartered Engineers' },
  '/inspection-services': { id: 'third-party-audit-inspection', title: 'Third-Party Audit & Inspection Services (PDI, CLS, DUPRO) | KS Chartered Engineers' },
  '/calculator': { id: 'calculator', title: 'Plant & Machinery Valuation Calculator | KS Chartered Engineers' },
  '/valuation-calculator': { id: 'calculator', title: 'Plant & Machinery Valuation Calculator | KS Chartered Engineers' },
  '/solar-checker': { id: 'solar-checker', title: 'Solar CEIG Compliance Checker | KS Chartered Engineers' },
  '/credentials': { id: 'credentials', title: 'Statutory Credentials & IEI Recognition | KS Chartered Engineers' },
  '/founder': { id: 'founder', title: 'Core Team & Leadership — IIT Roorkee | KS Chartered Engineers' },
  '/contact': { id: 'contact', title: 'Contact Us — Jaipur Head Office | KS Chartered Engineers' },
  '/blog': { id: 'blog', title: 'Technical Insights, Regulatory Guides & Blog | KS Chartered Engineers' },
  '/insights': { id: 'blog', title: 'Technical Insights, Regulatory Guides & Blog | KS Chartered Engineers' },
  '/faq': { id: 'faq', title: 'Frequently Asked Questions (FAQ) | Chartered Engineer & Valuers | KS Chartered Engineers' },
  '/faqs': { id: 'faq', title: 'Frequently Asked Questions (FAQ) | Chartered Engineer & Valuers | KS Chartered Engineers' },
  '/pan-india': { id: 'city-hub', title: 'Chartered Engineer Pan-India Corridors & Industrial Practice Hubs | KS Chartered Engineers' },
  '/chartered-engineer-delhi': { id: 'city-hub', title: 'Chartered Engineer Delhi NCR, Gurgaon & Noida | DGFT & Customs Valuer' },
  '/chartered-engineer-mumbai': { id: 'city-hub', title: 'Chartered Engineer Mumbai & Pune | JNPT Customs, EPCG & Plant Valuation' },
  '/chartered-engineer-ahmedabad': { id: 'city-hub', title: 'Chartered Engineer Ahmedabad, Gujarat & Surat | GIDC Industrial Valuer' },
  '/chartered-engineer-jaipur': { id: 'city-hub', title: 'Chartered Engineer Jaipur & Rajasthan | IIT Roorkee HQ | RIICO Approved' },
  '/chartered-engineer-bangalore': { id: 'city-hub', title: 'Chartered Engineer Bangalore, Chennai & Hyderabad | Tech & Industrial SEZ Valuer' },
  '/chartered-engineer-indore': { id: 'city-hub', title: 'Chartered Engineer Indore, Pithampur & Central India | Industrial Valuer' },
  '/ks-group': { id: 'ms-group', title: 'KS Group | Integrated Engineering Consultancy & Departments' },
  '/ms-group': { id: 'ms-group', title: 'KS Group | Integrated Engineering Consultancy & Departments' },
  '/texel-group': { id: 'ms-group', title: 'KS Group | Integrated Engineering Consultancy & Departments' },
  '/departments': { id: 'ms-group', title: 'Our Engineering Departments | KS Group' },
  '/tech-products': { 
    id: 'tech-products', 
    title: 'KS Tech Labs — AI Solutions, Mobile Apps & Enterprise Software Products | KS Group',
    description: 'Explore proprietary AI agents, RAG chatbots, native Android & iOS mobile applications, custom ERP software, and cloud SaaS products developed by KS Tech Labs (IIT Roorkee alumni). Call +91 91586 58885.'
  },
  '/tech': { 
    id: 'tech-products', 
    title: 'KS Tech Labs — AI Solutions, Mobile Apps & Enterprise Software Products | KS Group',
    description: 'Explore proprietary AI agents, RAG chatbots, native Android & iOS mobile applications, custom ERP software, and cloud SaaS products developed by KS Tech Labs (IIT Roorkee alumni). Call +91 91586 58885.'
  },
  '/software-products': { 
    id: 'tech-products', 
    title: 'KS Tech Labs — AI Solutions, Mobile Apps & Enterprise Software Products | KS Group',
    description: 'Explore proprietary AI agents, RAG chatbots, native Android & iOS mobile applications, custom ERP software, and cloud SaaS products developed by KS Tech Labs (IIT Roorkee alumni). Call +91 91586 58885.'
  },
  '/it-solutions': { 
    id: 'tech-products', 
    title: 'KS Tech Labs — AI Solutions, Mobile Apps & Enterprise Software Products | KS Group',
    description: 'Explore proprietary AI agents, RAG chatbots, native Android & iOS mobile applications, custom ERP software, and cloud SaaS products developed by KS Tech Labs (IIT Roorkee alumni). Call +91 91586 58885.'
  },
  '/bulk-messenger': { 
    id: 'tech-products', 
    title: 'KS Bulk WhatsApp Messenger | Outreach Automation Engine | KS Tech Labs',
    description: 'Explore KS Bulk WhatsApp Messenger platform. Send personalized WhatsApp messages with Excel import, anti-ban humanized delay, and zero Meta per-message charges.'
  },
  '/whatsapp-bulk-messenger': { 
    id: 'tech-products', 
    title: 'KS Bulk WhatsApp Messenger | Outreach Automation Engine | KS Tech Labs',
    description: 'Explore KS Bulk WhatsApp Messenger platform. Send personalized WhatsApp messages with Excel import, anti-ban humanized delay, and zero Meta per-message charges.'
  },
  '/government-subsidies': { 
    id: 'government-subsidies', 
    title: 'MSME Subsidies & Government Grants 2025 | Central & State Schemes | KS Group',
    description: 'Apply for MSME Subsidies, Central & State Government Grants: Rajasthan RIPS 2024, PMEGP, PM-FME, Dr. Ambedkar Scheme & Capital Subsidies with Chartered Engineer DPR.'
  },
  '/subsidies': { 
    id: 'government-subsidies', 
    title: 'MSME Subsidies & Government Grants 2025 | Central & State Schemes | KS Group',
    description: 'Apply for MSME Subsidies, Central & State Government Grants: Rajasthan RIPS 2024, PMEGP, PM-FME, Dr. Ambedkar Scheme & Capital Subsidies with Chartered Engineer DPR.'
  },
  '/business-loans': { 
    id: 'business-loans', 
    title: 'Business, MSME & Machinery Loans | CGTMSE & Term Finance | KS Group',
    description: 'Get Business Loans, Machinery Finance, CGTMSE Collateral-Free Loans up to ₹5 Cr & Working Capital with Bankable TEV Study & DPR by IIT Roorkee Engineers.'
  },
  '/business-loan': { 
    id: 'business-loans', 
    title: 'Business, MSME & Machinery Loans | CGTMSE & Term Finance | KS Group',
    description: 'Get Business Loans, Machinery Finance, CGTMSE Collateral-Free Loans up to ₹5 Cr & Working Capital with Bankable TEV Study & DPR by IIT Roorkee Engineers.'
  },
  '/loans': { 
    id: 'business-loans', 
    title: 'Business, MSME & Machinery Loans | CGTMSE & Term Finance | KS Group',
    description: 'Get Business Loans, Machinery Finance, CGTMSE Collateral-Free Loans up to ₹5 Cr & Working Capital with Bankable TEV Study & DPR by IIT Roorkee Engineers.'
  },
  '/admin': { 
    id: 'admin', 
    title: 'Admin Control Center & Lead Management | KS Group',
    description: 'Internal Administrative Console & Lead Management Engine.'
  },
  '/projects': { 
    id: 'projects', 
    title: 'Projects & Engineering Gallery | KS Chartered Engineers',
    description: 'Explore verified engineering audits, machinery certification, and architectural structural project gallery by IIT Roorkee Chartered Engineers.'
  },
  '/architectural-projects': { 
    id: 'projects', 
    title: 'Projects & Engineering Gallery | KS Chartered Engineers',
    description: 'Explore verified engineering audits, machinery certification, and architectural structural project gallery by IIT Roorkee Chartered Engineers.'
  },
  '/privacy-policy': {
    id: 'privacy-policy',
    title: 'Privacy Policy & DPDP Act 2023 Statutory Notice | KS Chartered Engineers',
    description: 'Statutory privacy notice under Section 5 of India’s Digital Personal Data Protection Act 2023. Disclosures regarding personal data collection, purpose, Data Principal rights, and grievance officer.'
  },
  '/cookie-policy': {
    id: 'cookie-policy',
    title: 'Cookie Policy & Consent Architecture | KS Chartered Engineers',
    description: 'Detailed disclosure of strictly necessary vs optional analytics cookies under DPDP Act 2023. Live preference controls.'
  },
  '/data-privacy-rights': {
    id: 'data-privacy-rights',
    title: 'Data Principal Rights Portal (Chapter III DPDP 2023) | KS Chartered Engineers',
    description: 'Exercise statutory rights under DPDP Act 2023: Right to access summary, correction, erasure, and nomination.'
  },
  '/privacy-grievance': {
    id: 'privacy-grievance',
    title: 'Privacy Grievance Redressal (Section 13 DPDP) | KS Chartered Engineers',
    description: 'Designated Data Protection Grievance Officer details, statutory 30-day SLA, and appellate escalation to Data Protection Board of India.'
  },
  '/terms-and-conditions': {
    id: 'terms-and-conditions',
    title: 'Terms & Conditions of Professional Practice | KS Chartered Engineers',
    description: 'Statutory terms governing engineering valuation, Chartered Engineer certificates, and initial advisory services.'
  },
  '/terms': {
    id: 'terms-and-conditions',
    title: 'Terms & Conditions of Professional Practice | KS Chartered Engineers',
    description: 'Statutory terms governing engineering valuation, Chartered Engineer certificates, and initial advisory services.'
  },
  '/dpdp-compliance': {
    id: 'dpdp-compliance',
    title: 'DPDP Act 2023 Compliance & Tick-Box Analysis Tool | KS Chartered Engineers',
    description: 'Interactive 31-point self-assessment audit for enterprises to evaluate statutory readiness under India’s Digital Personal Data Protection Act 2023.'
  },
};

const ALIAS_CANONICAL_MAP = {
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
  '/substation-services': '/electrical-services',
  '/pipeline-stress-analysis': '/oil-gas-pipeline-stress-analysis',
  '/peso-license-consultancy': '/services/peso-license-consultancy',
  '/peso-license': '/services/peso-license-consultancy',
  '/peso-license-consultant': '/services/peso-license-consultancy',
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

const updateSeoMeta = (config, pathname) => {
  if (!config) return;
  if (config.title) {
    document.title = config.title;
    const metaTitle = document.querySelector('meta[name="title"]');
    if (metaTitle) metaTitle.setAttribute('content', config.title);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', config.title);
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', config.title);
  }

  if (config.description) {
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', config.description);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', config.description);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', config.description);
  }

  const targetPath = ALIAS_CANONICAL_MAP[pathname] || pathname;
  const canonicalUrl = `https://www.mscharteredengineer.com${targetPath === '/' ? '/' : targetPath}`;

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
};

const FULL_PAGE_IDS = new Set([
  'home', 'admin', 'projects', 'faq', 'blog', 'services', 'tools', 'city-hub',
  'chartered-engineer', 'tech-products',
  'government-subsidies', 'business-loans', 'electrical-services', 'fabrication-services',
  'solar-structural-analysis', 'registered-valuers',
  'privacy-policy', 'cookie-policy', 'data-privacy-rights', 'privacy-grievance', 'terms-and-conditions', 'dpdp-compliance'
]);

const SERVICES_ROUTES = new Set([
  '/services', '/property-valuation', '/bank-valuation', '/tax-valuation',
  '/ibc-valuation', '/machinery-valuation', '/valuation', '/assets-valuation',
  '/safety-energy-audits', '/fssai', '/advisory', '/autocad-drafting',
  '/autocad-electrical-drafting', '/third-party-inspection', '/inspection-services',
  '/ceig-approval', '/ceig-approval-consultancy', '/ceig',
  '/electrical-contractor-license', '/contractor-license',
  '/ht-consumer-grievance', '/fire-safety-audit',
  '/power-quality-analysis', '/plant-capacity-certificate',
  '/solar-consultancy', '/pm-surya-ghar',
  '/oil-gas-pipeline-stress-analysis', '/pipeline-stress-analysis',
  '/services/peso-license-consultancy', '/peso-license-consultancy', '/peso-license', '/peso-license-consultant',
  '/services/explosive-license-consultant', '/services/poison-license-consultant',
  '/services/prohibition-license-consultant', '/services/gas-cylinder-license-consultant',
  '/services/smpv-licensing-consultant'
]);

const TOOLS_ROUTES = new Set([
  '/tools', '/calculator', '/valuation-calculator', '/solar-checker'
]);

const scrollToRouteTarget = (config) => {
  if (!config) return;
  if (!config.id || FULL_PAGE_IDS.has(config.id)) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return;
  }
  const el = document.getElementById(config.id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  } else {
    setTimeout(() => {
      document.getElementById(config.id)?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  }
};

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [quotePrefill, setQuotePrefill] = useState(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    return sessionStorage.getItem('ms_admin_auth') === 'true';
  });
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [currentRoute, setCurrentRoute] = useState(() => window.location.pathname.replace(/\/$/, '') || '/');

  // Initialize Animate On Scroll (AOS) for smooth scroll motion transitions
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 40,
      delay: 50,
    });
    window.AOS = AOS;
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      AOS.refresh();
    }, 120);
    return () => clearTimeout(timer);
  }, [currentRoute]);

  // Handle direct clean URL navigation on initial load & browser Back/Forward
  useEffect(() => {
    const handleRoute = () => {
      const pathname = window.location.pathname.replace(/\/$/, '') || '/';
      setCurrentRoute(pathname);
      const config = ROUTE_CONFIG[pathname];
      if (pathname === '/admin') {
        if (sessionStorage.getItem('ms_admin_auth') === 'true') {
          setIsAdminOpen(true);
        } else {
          setIsLoginModalOpen(true);
        }
      }
      if (config) {
        updateSeoMeta(config, pathname);
        scrollToRouteTarget(config);
      } else if (pathname.startsWith('/blog/') || pathname.startsWith('/chartered-engineer-')) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    };

    handleRoute();
    window.addEventListener('popstate', handleRoute);

    // Intercept internal routing links to provide seamless SPA navigation while keeping real HTML hrefs for Googlebot
    const handleLinkClick = (e) => {
      const anchor = e.target.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (href && href.startsWith('/') && !href.startsWith('//') && !anchor.getAttribute('target')) {
        const cleanPath = href.replace(/\/$/, '') || '/';
        const config = ROUTE_CONFIG[cleanPath];
        if (config || cleanPath === '/admin' || cleanPath.startsWith('/blog') || cleanPath.startsWith('/insights') || cleanPath.startsWith('/chartered-engineer-') || cleanPath === '/pan-india') {
          e.preventDefault();
          window.history.pushState({}, '', href);
          setCurrentRoute(cleanPath);
          if (cleanPath === '/admin') {
            if (sessionStorage.getItem('ms_admin_auth') === 'true') {
              setIsAdminOpen(true);
            } else {
              setIsLoginModalOpen(true);
            }
          }
          if (config) {
            updateSeoMeta(config, cleanPath);
            scrollToRouteTarget(config);
          } else {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          }
        }
      }
    };

    document.addEventListener('click', handleLinkClick);
    return () => {
      window.removeEventListener('popstate', handleRoute);
      document.removeEventListener('click', handleLinkClick);
    };
  }, []);

  // Synchronize document canonical tag with active route for search engine indexation
  useEffect(() => {
    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag && !currentRoute.startsWith('/blog/')) {
      const aliasCanonicalMap = {
        '/assets-valuation': '/valuation',
        '/autocad-electrical-drafting': '/autocad-drafting',
        '/faqs': '/faq',
        '/insights': '/blog',
        '/valuation-calculator': '/calculator',
        '/peso-license-consultancy': '/services/peso-license-consultancy',
        '/peso-license': '/services/peso-license-consultancy',
        '/peso-license-consultant': '/services/peso-license-consultancy',
      };
      const cleanTarget = aliasCanonicalMap[currentRoute] || currentRoute;
      const canonicalUrl = cleanTarget === '/' ? 'https://www.mscharteredengineer.com/' : `https://www.mscharteredengineer.com${cleanTarget}`;
      canonicalTag.setAttribute('href', canonicalUrl);
    }
  }, [currentRoute]);

  const handleOpenQuote = (serviceName = null, prefillData = null) => {
    setSelectedService(serviceName);
    setQuotePrefill(prefillData);
    setIsQuoteOpen(true);
  };

  const handleToggleAdmin = () => {
    if (isAdminOpen) {
      setIsAdminOpen(false);
    } else {
      if (isAdminAuthenticated) {
        setIsAdminOpen(true);
      } else {
        setIsLoginModalOpen(true);
      }
    }
  };

  const handleLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    setIsLoginModalOpen(false);
    setIsAdminOpen(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('ms_admin_auth');
    sessionStorage.removeItem('ms_admin_token');
    setIsAdminAuthenticated(false);
    setIsAdminOpen(false);
    if (currentRoute === '/admin') {
      window.history.pushState({}, '', '/');
      setCurrentRoute('/');
      document.title = ROUTE_CONFIG['/'].title;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isServicesRoute = SERVICES_ROUTES.has(currentRoute);
  const isToolsRoute = TOOLS_ROUTES.has(currentRoute);

  const isCityRoute = currentRoute.startsWith('/chartered-engineer-') || currentRoute === '/pan-india';
  const citySlug = currentRoute === '/pan-india' ? 'chartered-engineer-jaipur' : currentRoute.replace(/^\//, '');
  const activeCityData = getCityBySlug(citySlug);

  const handleNavigateHome = () => {
    window.history.pushState({}, '', '/');
    setCurrentRoute('/');
    document.title = ROUTE_CONFIG['/']?.title || 'KS Chartered Engineers';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentConfig = ROUTE_CONFIG[currentRoute];
  const routeId = currentConfig?.id;

  // Dynamic route page renderer - replaces fragile 180-line nested ternaries
  const renderCurrentPage = () => {
    if (isAdminOpen || (currentRoute === '/admin' && isAdminAuthenticated)) {
      return (
        <AdminDashboard 
          onClose={() => {
            setIsAdminOpen(false);
            if (currentRoute === '/admin') {
              handleNavigateHome();
            }
          }} 
          onLogout={handleLogout}
        />
      );
    }
    if (currentRoute === '/admin' && !isAdminAuthenticated) {
      return (
        <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-dark)', padding: '60px 20px' }}>
          <div className="glass-card" style={{ maxWidth: '440px', width: '100%', padding: '40px 30px', textAlign: 'center', borderRadius: '16px', border: '1px solid rgba(245, 158, 11, 0.3)' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: '#f59e0b' }}>
              <Lock size={32} />
            </div>
            <h2 style={{ fontSize: '1.6rem', color: '#ffffff', marginBottom: '10px' }}>Admin Control Center</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '28px', lineHeight: '1.6' }}>
              Please enter your administrator passkey to access client consultation requests and website inquiries.
            </p>
            <button 
              onClick={() => setIsLoginModalOpen(true)}
              className="btn btn-primary"
              style={{ width: '100%', padding: '14px', fontSize: '1rem', fontWeight: '600' }}
            >
              Enter Admin Passkey
            </button>
          </div>
        </div>
      );
    }

    if (routeId === 'chartered-engineer') {
      return <CharteredEngineerPage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'tech-products') {
      return <TechSolutionsPage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'government-subsidies') {
      return <GovernmentSubsidiesPage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'business-loans') {
      return <BusinessLoansPage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'electrical-services') {
      return <ElectricalServicesPage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'fabrication-services') {
      return <FabricationServicesPage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'solar-structural-analysis') {
      return <SolarStructuralAnalysisPage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'registered-valuers') {
      return <RegisteredValuersPage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'projects') {
      return <ArchitecturalProjects onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'privacy-policy') {
      return <PrivacyPolicyPage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'cookie-policy') {
      return <CookiePolicyPage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'data-privacy-rights') {
      return <DataPrincipalRightsPage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'privacy-grievance') {
      return <PrivacyGrievancePage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'terms-and-conditions') {
      return <TermsAndConditionsPage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'dpdp-compliance') {
      return <DpdpComplianceTool onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    // Check if the route is a dedicated Service Detail Page (/services/:slug or /service-details?slug=...)
    let serviceDetailSlug = null;
    if (currentRoute.startsWith('/services/') && currentRoute.length > 10) {
      serviceDetailSlug = currentRoute.replace('/services/', '').replace(/\/$/, '');
    } else if (window.location.search && window.location.search.includes('slug=')) {
      const params = new URLSearchParams(window.location.search);
      serviceDetailSlug = params.get('slug');
    } else if (currentRoute.includes('service-details')) {
      const params = new URLSearchParams(window.location.search);
      serviceDetailSlug = params.get('slug');
    } else if (currentRoute !== '/' && currentRoute !== '/services' && !isToolsRoute && !isCityRoute) {
      const cleanSlug = currentRoute.replace(/^\//, '').replace(/\/$/, '');
      if (getServiceDetails(cleanSlug)) {
        serviceDetailSlug = cleanSlug;
      }
    }

    if (serviceDetailSlug) {
      return (
        <ServiceDetailPage 
          slug={serviceDetailSlug}
          onOpenQuote={handleOpenQuote}
          onNavigateHome={handleNavigateHome}
          onNavigateService={(path) => {
            window.history.pushState({}, '', path);
            setCurrentRoute(path);
            const slug = path.replace('/services/', '').replace(/\/$/, '');
            const details = getServiceDetails(slug);
            if (details) {
              document.title = `${details.title} | KS Chartered Engineers`;
            }
          }}
        />
      );
    }

    if (isServicesRoute || routeId === 'services') {
      return (
        <ServicesPage 
          onOpenQuote={handleOpenQuote} 
          onNavigateHome={handleNavigateHome} 
          onNavigateService={(path) => {
            window.history.pushState({}, '', path);
            setCurrentRoute(path);
            const slug = path.replace('/services/', '').replace(/\/$/, '');
            const details = getServiceDetails(slug);
            if (details) {
              document.title = `${details.title} | KS Chartered Engineers`;
            }
          }}
          currentRoute={currentRoute} 
        />
      );
    }
    if (isToolsRoute) {
      return <ToolsPage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} currentRoute={currentRoute} />;
    }
    if (isCityRoute) {
      return (
        <CityLandingPage 
          cityData={activeCityData}
          onOpenQuote={handleOpenQuote}
          onNavigateHome={handleNavigateHome}
          onSelectCity={(slug) => {
            const nextPath = '/' + slug;
            window.history.pushState({}, '', nextPath);
            setCurrentRoute(nextPath);
            const cfg = ROUTE_CONFIG[nextPath];
            if (cfg) document.title = cfg.title;
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          }}
        />
      );
    }
    if (routeId === 'faq') {
      return <FAQPage onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }
    if (routeId === 'blog' || currentRoute.startsWith('/blog') || currentRoute.startsWith('/insights')) {
      const initialSlug = currentRoute.startsWith('/blog/') 
        ? currentRoute.replace('/blog/', '') 
        : currentRoute.startsWith('/insights/') 
          ? currentRoute.replace('/insights/', '') 
          : null;
      return <BlogPage initialSlug={initialSlug} onOpenQuote={handleOpenQuote} onNavigateHome={handleNavigateHome} />;
    }

    return (
      <main>
        <HeroSlider onOpenQuote={handleOpenQuote} />
        <LazySection minHeight="420px"><TexelGroupSection onOpenQuote={handleOpenQuote} /></LazySection>
        <LazySection minHeight="400px"><Credentials /></LazySection>
        <LazySection minHeight="500px"><ValuationPurposeWizard onOpenQuote={handleOpenQuote} /></LazySection>
        <LazySection minHeight="500px"><WhoWeServe onOpenQuote={handleOpenQuote} /></LazySection>
        <LazySection minHeight="500px"><ServicesTeaser onOpenQuote={handleOpenQuote} /></LazySection>
        <LazySection minHeight="500px"><WhyChooseUs onOpenQuote={handleOpenQuote} /></LazySection>
        <LazySection minHeight="400px"><FounderProfile onOpenQuote={handleOpenQuote} /></LazySection>
        <LazySection minHeight="400px"><PanIndiaPresence onOpenQuote={handleOpenQuote} /></LazySection>
      </main>
    );
  };



  return (
    <div className="app-container">
      {/* Top Sticky Navbar */}
      <Navbar 
        onOpenQuote={handleOpenQuote}
      />

      {/* Main View: Admin Portal OR Services Page OR Tools Page OR Blog Page OR FAQ Page OR City Landing Page OR Main Home Page */}
      <Suspense fallback={<div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }} />}>
        {renderCurrentPage()}
      </Suspense>

      {/* Footer */}
      <LazySection minHeight="400px"><Footer onOpenQuote={handleOpenQuote} /></LazySection>

      {/* Interactive Quotation / Lead Wizard Modal */}
      {isQuoteOpen && (
        <Suspense fallback={null}>
          <QuoteWizardModal 
            isOpen={isQuoteOpen}
            onClose={() => {
              setIsQuoteOpen(false);
              setQuotePrefill(null);
            }}
            initialService={selectedService}
            prefillData={quotePrefill}
            currentRoute={currentRoute}
          />
        </Suspense>
      )}

      {/* Admin Login & Security Modal */}
      {isLoginModalOpen && (
        <Suspense fallback={null}>
          <AdminLoginModal
            isOpen={isLoginModalOpen}
            onClose={() => setIsLoginModalOpen(false)}
            onLoginSuccess={handleLoginSuccess}
          />
        </Suspense>
      )}

      {/* Floating Action Button: Official WhatsApp Icon Only (No Circular Border Wrapper) */}
      <a 
        href="https://wa.me/919158658885?text=Hello%20KS%20Chartered%20Engineers,%20I%20would%20like%20to%20consult%20regarding%20Chartered%20Engineer%20services."
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp-btn"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '58px',
          height: '58px',
          background: 'transparent',
          border: 'none',
          padding: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          filter: 'drop-shadow(0 6px 18px rgba(0, 0, 0, 0.35))',
          zIndex: 1500,
          transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), filter 0.22s ease',
          cursor: 'pointer'
        }}
        title="Chat on WhatsApp (+91 91586 58885)"
        aria-label="Chat on WhatsApp with KS Chartered Engineers"
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.12)';
          e.currentTarget.style.filter = 'drop-shadow(0 10px 26px rgba(37, 211, 102, 0.65))';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.filter = 'drop-shadow(0 6px 18px rgba(0, 0, 0, 0.35))';
        }}
      >
        <WhatsAppIcon size={58} />
      </a>

      {/* KS Voice & Text AI Assistant (Separate Feature Module — Floating Trigger) */}
      <Suspense fallback={null}>
        <KsVoiceAssistant
          onOpenQuote={handleOpenQuote}
          onNavigate={(path) => {
            window.history.pushState({}, '', path);
            setCurrentRoute(path);
            const cfg = ROUTE_CONFIG[path];
            if (cfg) {
              updateSeoMeta(cfg, path);
              scrollToRouteTarget(cfg);
            } else {
              window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
            }
          }}
        />
      </Suspense>

      {/* Statutory DPDP Act 2023 Cookie Consent Banner & Floating Preferences */}
      <CookieConsentBanner
        onNavigate={(path) => {
          window.history.pushState({}, '', path);
          setCurrentRoute(path);
          const cfg = ROUTE_CONFIG[path];
          if (cfg) document.title = cfg.title;
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
