import {
  Activity,
  Award,
  BookOpen,
  Building2,
  Coins,
  Cpu,
  FileCheck2,
  Flame,
  HelpCircle,
  Landmark,
  Scale,
  ShieldCheck,
  Sun,
  Wrench,
  Zap
} from 'lucide-react';
import { LICENSE_QUICK_LINKS } from './servicesDetailsData';

const LICENSE_ICONS = [
  { Icon: Flame, color: '#0473ea' },
  { Icon: ShieldCheck, color: '#0473ea' },
  { Icon: FileCheck2, color: '#0473ea' },
  { Icon: Building2, color: '#0473ea' },
  { Icon: Activity, color: '#0473ea' },
  { Icon: Award, color: '#0473ea' }
];

const mappedLicenseLinks = LICENSE_QUICK_LINKS.map((item, idx) => ({
  label: item.label,
  desc: item.desc,
  href: item.href,
  Icon: LICENSE_ICONS[idx]?.Icon || ShieldCheck,
  color: LICENSE_ICONS[idx]?.color || '#0473ea'
}));

export const NAV_MENU_CONFIG = [
  {
    id: 'services',
    label: 'Engg Services',
    type: 'mega',
    activeMatch: [
      '/service',
      '/valuation',
      '/solar-structural-analysis',
      '/electrical-services',
      '/fabrication-services',
      '/registered-valuers',
      '/chartered-engineer',
      '/machinery-valuation',
      '/property-valuation',
      '/bank-valuation',
      '/tax-valuation',
      '/ibc-valuation'
    ],
    featuredHeading: 'Featured Practice Divisions',
    featuredTiles: [
      {
        title: 'Registered Valuers Portal',
        desc: '13 IBBI & Sec 34AB statutory valuation areas',
        href: '/registered-valuers',
        tag: 'IBBI & 34AB',
        Icon: Award
      },
      {
        title: 'Electrical & Substation EPC',
        desc: 'HV testing up to 220kV, oil BDV & CEIG approvals',
        href: '/electrical-services',
        tag: 'Up to 220kV',
        Icon: Zap
      },
      {
        title: 'Chartered Engineer & DGFT',
        desc: 'DGFT, SCOMET, Customs SIIB/DRI, Form A & PSIC',
        href: '/chartered-engineer',
        tag: 'CEng India',
        Icon: FileCheck2
      },
      {
        title: 'PESO & Pipeline Audits',
        desc: 'CAESAR II stress analysis & PESO clearances',
        href: '/services/oil-gas-pipeline-stress-analysis',
        tag: 'ASME B31',
        Icon: Activity
      }
    ],
    columns: [
      {
        id: 'valuations',
        heading: 'Valuations & Advisory',
        links: [
          { label: 'Property & Land Valuation', href: '/property-valuation', Icon: Building2 },
          { label: 'Bank & Mortgage Valuation', href: '/bank-valuation', Icon: Landmark },
          { label: 'Capital Gains Tax & 50C', href: '/tax-valuation', Icon: Scale },
          { label: 'Plant & Machinery Valuation', href: '/machinery-valuation', Icon: Cpu },
          { label: 'IBC / NCLT Asset Valuation', href: '/ibc-valuation', Icon: ShieldCheck }
        ]
      },
      {
        id: 'engineering',
        heading: 'Engineering & Safety',
        links: [
          { label: 'Fabrication & PEB Sheds', href: '/fabrication-services', Icon: Wrench },
          { label: 'Solar Structural Analysis', href: '/solar-structural-analysis', Icon: Sun },
          { label: 'CEIG Approval & Inspection', href: '/ceig-approval', Icon: Zap },
          { label: 'Fire Safety Audit & NOC', href: '/fire-safety-audit', Icon: Flame },
          { label: 'Third-Party Audit (TPI)', href: '/third-party-inspection', Icon: ShieldCheck }
        ]
      }
    ],
    bottomAction: {
      linkLabel: 'Explore All 24 Engineering Practice Areas',
      linkHref: '/services',
      ctaLabel: 'Request Engineering Quote',
      quoteTopic: 'Chartered Engineer & Valuation Consultation'
    }
  },
  {
    id: 'license',
    label: 'License',
    type: 'mega',
    activeMatch: [
      '/services/peso',
      '/peso-license',
      '/services/explosive-license',
      '/services/poison-license',
      '/services/prohibition-license',
      '/services/gas-cylinder-license',
      '/services/smpv-licensing'
    ],
    featuredHeading: 'Primary PESO & Statutory Licensing',
    featuredTiles: [
      {
        title: 'PESO License Consultant',
        desc: 'Petroleum Form 15/16, AutoCAD layouts & Prior Approval',
        href: '/services/peso-license-consultancy',
        tag: 'DPIIT PESO',
        Icon: Flame
      },
      {
        title: 'Explosive License Consultant',
        desc: 'Magazine layouts & Explosives Rules Form LE-1 to LE-7',
        href: '/services/explosive-license-consultant',
        tag: 'LE-1 to LE-7',
        Icon: ShieldCheck
      },
      {
        title: 'Gas Cylinder License Consultant',
        desc: 'Compressed gas filling, storage & Form A / B',
        href: '/services/gas-cylinder-license-consultant',
        tag: 'GCR 2016',
        Icon: Activity
      },
      {
        title: 'SMPV Licensing Consultant',
        desc: 'LPG / CNG / LNG bullets & cryogenic Form AS-1/2/3',
        href: '/services/smpv-licensing-consultant',
        tag: 'SMPV 2016',
        Icon: Award
      }
    ],
    columns: [
      {
        id: 'all-licenses-left',
        heading: 'PESO & Explosives Division',
        links: mappedLicenseLinks.slice(0, 3)
      },
      {
        id: 'all-licenses-right',
        heading: 'Allied & Gas Clearances',
        links: mappedLicenseLinks.slice(3, 6)
      }
    ],
    bottomAction: {
      linkLabel: 'View Complete PESO License Consultancy Guide',
      linkHref: '/services/peso-license-consultancy',
      ctaLabel: 'Book License Consultation',
      quoteTopic: 'PESO & Statutory License Consultancy'
    }
  },
  {
    id: 'it-services',
    label: 'IT Services',
    type: 'link',
    href: '/tech-products',
    Icon: Cpu,
    activeMatch: ['/tech-products', '/dpdp-compliance']
  },
  {
    id: 'subsidies',
    label: 'MSME Subsidies',
    type: 'mega',
    activeMatch: ['/government-subsidies', '/subsidies', '/business-loans', '/business-loan'],
    featuredHeading: 'MSME Capital Grants & Project Finance',
    featuredTiles: [
      {
        title: 'Government Subsidies & Grants',
        desc: 'RIPS 2024, PMEGP, PM-FME & capital investment schemes',
        href: '/government-subsidies',
        tag: '26+ Schemes',
        Icon: Coins
      },
      {
        title: 'Business & Machinery Loans',
        desc: 'CGTMSE collateral-free finance, term loans & DPRs',
        href: '/business-loans',
        tag: 'Bankable DPR',
        Icon: Landmark
      }
    ],
    columns: [
      {
        id: 'subsidy-links',
        heading: 'Incentives & Project Studies',
        links: [
          { label: 'State & Central MSME Subsidies', href: '/government-subsidies', Icon: Coins },
          { label: 'Machinery & Term Loan Appraisal', href: '/business-loans', Icon: Landmark },
          { label: 'Plant Production Capacity Cert', href: '/plant-capacity-certificate', Icon: FileCheck2 }
        ]
      }
    ],
    bottomAction: {
      linkLabel: 'Explore 26+ Active Subsidy Schemes & DPR Services',
      linkHref: '/government-subsidies',
      ctaLabel: 'Check Subsidy Eligibility',
      quoteTopic: 'MSME Subsidy & Business Loan DPR Consultation'
    }
  },
  {
    id: 'insights',
    label: 'Insights',
    type: 'mega',
    activeMatch: ['/blog', '/faq'],
    featuredHeading: 'Knowledge Desk & Clarifications',
    featuredTiles: [
      {
        title: 'Technical Blog & Circulars',
        desc: 'Guides on IndAS 16, DGFT norms, Sec 50C & PESO rules',
        href: '/blog',
        tag: 'Field Guides',
        Icon: BookOpen
      },
      {
        title: 'Frequently Asked Questions',
        desc: 'Direct answers on fees, timelines & statutory compliance',
        href: '/faq',
        tag: 'Help Desk',
        Icon: HelpCircle
      }
    ],
    columns: [
      {
        id: 'resource-links',
        heading: 'Quick Resources',
        links: [
          { label: 'Engineering & Valuation Blog', href: '/blog', Icon: BookOpen },
          { label: 'Valuation & Compliance FAQs', href: '/faq', Icon: HelpCircle },
          { label: 'All 24 Service Pages', href: '/services', Icon: FileCheck2 }
        ]
      }
    ],
    bottomAction: {
      linkLabel: 'Read All Technical Guides & Circulars',
      linkHref: '/blog',
      ctaLabel: 'Schedule Consultation',
      quoteTopic: 'General Engineering & Valuation Inquiry'
    }
  }
];
