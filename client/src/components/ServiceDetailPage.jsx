import React, { useState, useEffect } from 'react';
import {
  Zap,
  Boxes,
  Wrench,
  Warehouse,
  HeartPulse,
  Users,
  AlertTriangle,
  Server,
  ShieldAlert,
  Flame,
  Unlink,
  Cpu,
  Wind,
  ShieldCheck,
  Droplet,
  CloudRain,
  Gauge,
  Bell,
  Eye,
  Lightbulb,
  DoorOpen,
  Link,
  Scale,
  Activity,
  Layers,
  Cog,
  Volume2,
  Lock,
  CheckCircle,
  Check,
  Calendar,
  Building,
  Building2,
  Landmark,
  TrendingUp,
  HardHat,
  FileText,
  FileCheck2,
  FileSpreadsheet,
  Compass,
  Sun,
  Award,
  ArrowRight,
  ArrowLeft,
  PhoneCall,
  MessageSquare,
  Share2,
  Camera,
  Laptop,
  GraduationCap,
  Factory,
  ChevronUp,
  ChevronDown
} from 'lucide-react';
import { getServiceDetails } from '../data/servicesDetailsData';

const ICON_MAP = {
  Zap,
  Boxes,
  Wrench,
  Warehouse,
  HeartPulse,
  Users,
  AlertTriangle,
  Server,
  ShieldAlert,
  Flame,
  Unlink,
  Cpu,
  Wind,
  ShieldCheck,
  Droplet,
  CloudRain,
  Gauge,
  Bell,
  Eye,
  Lightbulb,
  DoorOpen,
  Link,
  Scale,
  Activity,
  Layers,
  Cog,
  Volume2,
  Lock,
  CheckCircle,
  Check,
  Calendar,
  Building,
  Building2,
  Landmark,
  TrendingUp,
  HardHat,
  FileText,
  FileCheck2,
  FileSpreadsheet,
  Compass,
  Sun,
  Award,
  ArrowRight,
  ArrowLeft,
  PhoneCall,
  MessageSquare,
  Share2,
  Camera,
  Laptop,
  GraduationCap,
  Factory,
  ChevronUp,
  ChevronDown
};

const EXISTING_SERVICE_PAGES = [
  { href: '/registered-valuers', code: 'registered-valuers', label: 'Registered Valuers (IBBI & Sec 34 AB)' },
  { href: '/chartered-engineer', code: 'chartered-engineer-certification', label: 'Chartered Engineer Certification & DGFT' },
  { href: '/electrical-services', code: 'electrical-services', label: 'Electrical & Substation Engineering' },
  { href: '/fabrication-services', code: 'fabrication-services', label: 'Industrial Fabrication & PEB Sheds' },
  { href: '/solar-structural-analysis', code: 'solar-structural-analysis', label: 'Solar Structural Analysis & MMS' },
  { href: '/oil-gas-pipeline-stress-analysis', code: 'oil-gas-pipeline-stress-analysis', label: 'Oil & Gas Pipeline Stress Analysis' },
  { href: '/ceig-approval', code: 'ceig-approval-consultancy', label: 'CEIG Approval & Electrical Inspection' },
  { href: '/fire-safety-audit', code: 'fire-safety-audit', label: 'Fire Safety Audit & Fire NOC' },
  { href: '/third-party-inspection', code: 'third-party-audit-inspection', label: 'Third-Party Audit & Inspection (TPI)' },
  { href: '/autocad-drafting', code: 'autocad-electrical-drafting', label: 'AutoCAD 2D Electrical Drafting' },
  { href: '/safety-energy-audits', code: 'safety-energy-audits', label: 'Industrial Safety & BEE Energy Audits' },
  { href: '/plant-capacity-certificate', code: 'plant-capacity-certificate', label: 'Plant Production Capacity Certificate' },
  { href: '/machinery-valuation', code: 'plant-machinery-valuation', label: 'Plant & Machinery Valuation' },
  { href: '/property-valuation', code: 'property-land-valuation', label: 'Property & Land Valuation' },
  { href: '/bank-valuation', code: 'bank-mortgage-valuation', label: 'Bank Loan & Mortgage Valuation' },
  { href: '/tax-valuation', code: 'statutory-tax-valuation', label: 'Capital Gains Tax & 50C Valuation' },
  { href: '/ibc-valuation', code: 'ibc-nclt-corporate-valuation', label: 'IBC 2016 & NCLT Asset Valuation' },
  { href: '/fssai', code: 'fssai-compliance-services', label: 'FSSAI Regulatory Advisory' },
  { href: '/government-subsidies', code: 'government-subsidies', label: 'MSME Subsidies & Government Grants' },
  { href: '/business-loans', code: 'business-loans', label: 'Business & Machinery Loans (CGTMSE)' }
];

const formatIndex = (idx) => String(idx + 1).padStart(2, '0');

export default function ServiceDetailPage({
  slug,
  onOpenQuote,
  onNavigateHome,
  onNavigateService
}) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(null);
  const [showAllServiceLinks, setShowAllServiceLinks] = useState(false);

  const service = getServiceDetails(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    setOpenFaqIdx(null);
    setShowAllServiceLinks(false);
    if (service) {
      document.title = `${service.fullTitle || service.heroTitle} | KS Chartered Engineers`;
    }
  }, [slug, service]);

  const toggleFaq = (idx) => {
    setOpenFaqIdx((prev) => (prev === idx ? null : idx));
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const navigateTo = (path, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    window.history.pushState({}, '', path);
    if (onNavigateService) {
      onNavigateService(path);
    } else {
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const renderIcon = (name, size = 18, color = '#4b5565') => {
    const Component = ICON_MAP[name] || FileCheck2;
    return <Component size={size} strokeWidth={1.5} color={color} />;
  };

  if (!service) {
    return (
      <div style={{ minHeight: '70vh', background: '#f5f7fa', color: '#111827', padding: '96px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '520px', margin: '0 auto', background: '#ffffff', border: '1px solid rgba(17, 24, 39, 0.08)', borderRadius: '16px', padding: '32px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#eceff4', border: '1px solid rgba(17, 24, 39, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <FileText size={18} strokeWidth={1.5} color="#4b5565" />
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: 500, marginBottom: '8px', letterSpacing: '-0.015em' }}>Service Not Found</h1>
          <p style={{ color: '#4b5565', fontSize: '14px', marginBottom: '24px', lineHeight: 1.6 }}>
            The requested engineering service page could not be located.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={(e) => navigateTo('/services', e)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '8px', background: '#111827', color: '#ffffff', border: 'none', fontSize: '14px', fontWeight: 500, cursor: 'pointer' }}
            >
              <ArrowLeft size={16} strokeWidth={1.5} />
              <span>View All Services</span>
            </button>
            <button
              onClick={onNavigateHome}
              style={{ padding: '10px 16px', borderRadius: '8px', background: '#eceff4', color: '#111827', border: '1px solid rgba(17, 24, 39, 0.08)', fontSize: '14px', fontWeight: 500, cursor: 'pointer' }}
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const displayServiceLinks = EXISTING_SERVICE_PAGES.filter((item) => item.code !== service.code);
  const hasPhotoServices = Array.isArray(service.grid4ACards) && service.grid4ACards.some((c) => Boolean(c.image));

  return (
    <div className="sd-page">
      <style>{`
        .sd-page {
          --sd-bg: #f5f7fa;
          --sd-card: #ffffff;
          --sd-raised: #eceff4;
          --sd-ink: #111827;
          --sd-secondary: #4b5565;
          --sd-muted: #6b7487;
          --sd-accent: #b45309;
          --sd-accent-soft: rgba(180, 83, 9, 0.08);
          --sd-hairline: rgba(17, 24, 39, 0.08);
          --sd-hairline-strong: rgba(17, 24, 39, 0.16);
          --sd-ease: cubic-bezier(0.22, 1, 0.36, 1);

          background: var(--sd-bg);
          color: var(--sd-ink);
          min-height: 100vh;
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
          font-feature-settings: "cv02", "cv03", "cv04", "cv11";
        }

        .sd-wrap {
          max-width: 1120px;
          margin: 0 auto;
          padding-left: 24px;
          padding-right: 24px;
        }

        .sd-mono {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
          font-variant-numeric: tabular-nums;
        }

        .sd-topbar {
          background: var(--sd-card);
          border-bottom: 1px solid var(--sd-hairline);
          padding: 12px 0;
        }

        .sd-topbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .sd-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: var(--sd-muted);
        }

        .sd-breadcrumb a {
          color: var(--sd-secondary);
          text-decoration: none;
          transition: color 160ms var(--sd-ease);
        }

        .sd-breadcrumb a:hover {
          color: var(--sd-ink);
        }

        .sd-topbar-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .sd-btn-quiet {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 32px;
          padding: 0 12px;
          background: var(--sd-raised);
          border: 1px solid var(--sd-hairline);
          border-radius: 8px;
          color: var(--sd-ink);
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          cursor: pointer;
          transition: background-color 160ms var(--sd-ease), border-color 160ms var(--sd-ease);
        }

        .sd-btn-quiet:hover {
          background: #e2e6ee;
          border-color: var(--sd-hairline-strong);
        }

        .sd-btn-quiet:focus-visible,
        .sd-btn-primary:focus-visible,
        .sd-btn-secondary:focus-visible {
          outline: 2px solid var(--sd-ink);
          outline-offset: 2px;
        }

        /* Hero */
        .sd-hero {
          background: var(--sd-card);
          border-bottom: 1px solid var(--sd-hairline);
          padding: 48px 0;
        }

        .sd-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 40px;
          align-items: center;
        }

        .sd-hero-single {
          max-width: 760px;
        }

        .sd-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          color: var(--sd-accent);
          margin-bottom: 16px;
        }

        .sd-eyebrow-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--sd-accent);
          flex-shrink: 0;
        }

        .sd-hero-title {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(32px, 4vw, 48px);
          font-weight: 500;
          letter-spacing: -0.025em;
          line-height: 1.08;
          color: var(--sd-ink);
          margin: 0 0 16px 0;
        }

        .sd-hero-sub {
          font-size: 16px;
          line-height: 1.6;
          color: var(--sd-secondary);
          max-width: 56ch;
          margin: 0 0 24px 0;
        }

        .sd-hero-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .sd-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 44px;
          padding: 0 20px;
          background: var(--sd-ink);
          color: #ffffff;
          border: 1px solid var(--sd-ink);
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
          transition: background-color 160ms var(--sd-ease), transform 140ms var(--sd-ease);
        }

        .sd-btn-primary:hover {
          background: #1f2937;
        }

        .sd-btn-primary:active {
          transform: scale(0.98);
        }

        .sd-btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 44px;
          padding: 0 16px;
          background: var(--sd-raised);
          color: var(--sd-ink);
          border: 1px solid var(--sd-hairline);
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          cursor: pointer;
          transition: background-color 160ms var(--sd-ease), border-color 160ms var(--sd-ease), transform 140ms var(--sd-ease);
        }

        .sd-btn-secondary:hover {
          background: #e2e6ee;
          border-color: var(--sd-hairline-strong);
        }

        .sd-btn-secondary:active {
          transform: scale(0.98);
        }

        .sd-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          margin-top: 24px;
          padding-top: 20px;
          border-top: 1px solid var(--sd-hairline);
        }

        .sd-meta-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .sd-meta-label {
          font-size: 12px;
          color: var(--sd-muted);
        }

        .sd-meta-value {
          font-size: 14px;
          font-weight: 500;
          color: var(--sd-ink);
        }

        .sd-hero-media {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid var(--sd-hairline);
          background: var(--sd-raised);
          box-shadow: 0 8px 24px rgba(17, 24, 39, 0.06);
        }

        .sd-hero-media img {
          display: block;
          width: 100%;
          aspect-ratio: 16 / 10;
          object-fit: cover;
        }

        /* Main body rhythm */
        .sd-main {
          padding-top: 48px;
          padding-bottom: 64px;
          display: flex;
          flex-direction: column;
          gap: 48px;
        }

        .sd-section-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }

        .sd-section-title {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(22px, 2.4vw, 28px);
          font-weight: 500;
          letter-spacing: -0.015em;
          line-height: 1.2;
          color: var(--sd-ink);
          margin: 0;
        }

        .sd-section-note {
          font-size: 13px;
          color: var(--sd-muted);
          margin: 0;
        }

        /* Overview Band */
        .sd-overview {
          display: grid;
          grid-template-columns: 1.4fr 0.85fr;
          gap: 32px;
          align-items: start;
          background: var(--sd-card);
          border: 1px solid var(--sd-hairline);
          border-radius: 16px;
          padding: 32px;
        }

        .sd-overview h2 {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: 24px;
          font-weight: 500;
          letter-spacing: -0.015em;
          line-height: 1.25;
          margin: 0 0 12px 0;
          color: var(--sd-ink);
        }

        .sd-prose {
          font-size: 15px;
          line-height: 1.65;
          color: var(--sd-secondary);
          max-width: 64ch;
          margin: 0 0 16px 0;
        }

        .sd-prose:last-child {
          margin-bottom: 0;
        }

        .sd-spec-rail {
          background: var(--sd-raised);
          border: 1px solid var(--sd-hairline);
          border-radius: 12px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .sd-spec-row {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--sd-hairline);
        }

        .sd-spec-row:last-child {
          padding-bottom: 0;
          border-bottom: none;
        }

        /* Photo-backed Service Cards (2x2 editorial showcase) */
        .sd-photo-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .sd-photo-card {
          background: var(--sd-card);
          border: 1px solid var(--sd-hairline);
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: border-color 160ms var(--sd-ease), box-shadow 160ms var(--sd-ease);
        }

        .sd-photo-card:hover {
          border-color: var(--sd-hairline-strong);
          box-shadow: 0 8px 24px rgba(17, 24, 39, 0.06);
        }

        .sd-photo-frame {
          position: relative;
          background: var(--sd-raised);
          border-bottom: 1px solid var(--sd-hairline);
          overflow: hidden;
        }

        .sd-photo-frame img {
          display: block;
          width: 100%;
          aspect-ratio: 16 / 10;
          object-fit: cover;
        }

        .sd-photo-body {
          padding: 20px 24px 24px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex: 1;
        }

        .sd-photo-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .sd-card-meta {
          font-size: 12px;
          color: var(--sd-accent);
          font-weight: 500;
        }

        .sd-card-title {
          font-size: 17px;
          font-weight: 500;
          color: var(--sd-ink);
          line-height: 1.3;
          margin: 0;
        }

        .sd-card-desc {
          font-size: 14px;
          line-height: 1.55;
          color: var(--sd-secondary);
          margin: 0;
        }

        /* Auxiliary 4-item strip under photo services */
        .sd-aux-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-top: 16px;
        }

        .sd-aux-card {
          background: var(--sd-card);
          border: 1px solid var(--sd-hairline);
          border-radius: 12px;
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .sd-aux-card h3 {
          font-size: 14px;
          font-weight: 500;
          color: var(--sd-ink);
          margin: 0;
        }

        .sd-aux-card p {
          font-size: 13px;
          line-height: 1.5;
          color: var(--sd-secondary);
          margin: 0;
        }

        /* Core Technical Lifecycle Grid (3x2 clean left-aligned hairline matrix) */
        .sd-matrix-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        .sd-matrix-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .sd-tech-card {
          background: var(--sd-card);
          border: 1px solid var(--sd-hairline);
          border-radius: 12px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: border-color 160ms var(--sd-ease), background-color 160ms var(--sd-ease);
        }

        .sd-tech-card:hover {
          border-color: var(--sd-hairline-strong);
        }

        .sd-tech-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .sd-icon-box {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: var(--sd-raised);
          border: 1px solid var(--sd-hairline);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .sd-index-num {
          font-size: 12px;
          color: var(--sd-muted);
          font-weight: 500;
        }

        /* Deliverables 2-col checklist */
        .sd-deliverables {
          background: var(--sd-card);
          border: 1px solid var(--sd-hairline);
          border-radius: 16px;
          padding: 24px 28px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px 32px;
          list-style: none;
          margin: 0;
        }

        .sd-deliverables li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          font-size: 14px;
          line-height: 1.55;
          color: var(--sd-secondary);
        }

        .sd-check-wrap {
          width: 20px;
          height: 20px;
          border-radius: 6px;
          background: rgba(22, 163, 74, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        /* Industries Grid */
        .sd-industry-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }

        .sd-industry-row {
          background: var(--sd-card);
          border: 1px solid var(--sd-hairline);
          border-radius: 12px;
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .sd-industry-name {
          font-size: 14px;
          font-weight: 500;
          color: var(--sd-ink);
          line-height: 1.35;
        }

        /* FAQ List */
        .sd-faq-list {
          background: var(--sd-card);
          border: 1px solid var(--sd-hairline);
          border-radius: 16px;
          overflow: hidden;
        }

        .sd-faq-item {
          border-bottom: 1px solid var(--sd-hairline);
        }

        .sd-faq-item:last-child {
          border-bottom: none;
        }

        .sd-faq-btn {
          width: 100%;
          padding: 20px 24px;
          background: transparent;
          border: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          text-align: left;
          cursor: pointer;
          color: var(--sd-ink);
          font-size: 15px;
          font-weight: 500;
          line-height: 1.4;
          transition: background-color 160ms var(--sd-ease);
        }

        .sd-faq-btn:hover {
          background: #fafbfc;
        }

        .sd-faq-ans {
          padding: 0 24px 20px;
          font-size: 14px;
          line-height: 1.65;
          color: var(--sd-secondary);
          max-width: 72ch;
        }

        /* Quiet Editorial Consultation Box */
        .sd-cta-box {
          background: var(--sd-card);
          border: 1px solid var(--sd-hairline);
          border-radius: 16px;
          padding: 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }

        .sd-cta-copy {
          max-width: 56ch;
        }

        .sd-cta-copy h2 {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: 24px;
          font-weight: 500;
          letter-spacing: -0.015em;
          color: var(--sd-ink);
          margin: 0 0 8px 0;
        }

        .sd-cta-copy p {
          font-size: 15px;
          line-height: 1.6;
          color: var(--sd-secondary);
          margin: 0;
        }

        /* Statutory Box */
        .sd-reg-box {
          background: var(--sd-raised);
          border: 1px solid var(--sd-hairline);
          border-left: 3px solid var(--sd-accent);
          border-radius: 12px;
          padding: 24px;
        }

        .sd-reg-head {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .sd-reg-head h3 {
          font-size: 16px;
          font-weight: 500;
          color: var(--sd-ink);
          margin: 0;
        }

        .sd-reg-list {
          margin: 0;
          padding: 0;
          list-style: none;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px 24px;
        }

        .sd-reg-list li {
          font-size: 14px;
          line-height: 1.55;
          color: var(--sd-secondary);
        }

        .sd-reg-list strong {
          color: var(--sd-ink);
          font-weight: 500;
          display: block;
          margin-bottom: 2px;
        }

        /* Existing Service Page Links */
        .sd-links-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .sd-service-link-row {
          background: var(--sd-card);
          border: 1px solid var(--sd-hairline);
          border-radius: 10px;
          padding: 12px 16px;
          min-height: 44px;
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          color: var(--sd-ink);
          font-size: 14px;
          font-weight: 500;
          line-height: 1.35;
          transition: border-color 160ms var(--sd-ease), background-color 160ms var(--sd-ease);
        }

        .sd-service-link-row:hover {
          border-color: var(--sd-hairline-strong);
          background: var(--sd-raised);
        }

        .sd-service-link-row:focus-visible {
          outline: 2px solid var(--sd-ink);
          outline-offset: 2px;
        }

        .sd-all-services-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 500;
          color: var(--sd-accent);
          text-decoration: none;
        }

        .sd-all-services-link:hover {
          text-decoration: underline;
        }

        @media (max-width: 960px) {
          .sd-hero-grid,
          .sd-overview {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .sd-matrix-4,
          .sd-aux-grid,
          .sd-industry-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .sd-matrix-3,
          .sd-links-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .sd-wrap {
            padding-left: 16px;
            padding-right: 16px;
          }
          .sd-hero {
            padding: 32px 0;
          }
          .sd-main {
            padding-top: 32px;
            padding-bottom: 56px;
            gap: 32px;
          }
          .sd-overview {
            padding: 20px;
          }
          .sd-photo-grid,
          .sd-matrix-3,
          .sd-matrix-4,
          .sd-aux-grid,
          .sd-deliverables,
          .sd-industry-grid,
          .sd-reg-list,
          .sd-links-grid {
            grid-template-columns: 1fr;
          }
          .sd-cta-box {
            padding: 24px 20px;
          }
        }
      `}</style>

      {/* Quiet Top Breadcrumb & Actions */}
      <div className="sd-topbar">
        <div className="sd-wrap sd-topbar-inner">
          <nav className="sd-breadcrumb" aria-label="Breadcrumb">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigateHome(); }}>Home</a>
            <span>/</span>
            <a href="/services" onClick={(e) => navigateTo('/services', e)}>Services</a>
            <span>/</span>
            <span style={{ color: 'var(--sd-ink)', fontWeight: 500 }}>{service.heroTitle}</span>
          </nav>

          <div className="sd-topbar-actions">
            <button onClick={handleShare} className="sd-btn-quiet" type="button">
              <Share2 size={14} strokeWidth={1.5} color="#4b5565" />
              <span>{copiedLink ? 'Link Copied' : 'Share'}</span>
            </button>
            <a href="/services" onClick={(e) => navigateTo('/services', e)} className="sd-btn-quiet">
              <ArrowLeft size={14} strokeWidth={1.5} color="#4b5565" />
              <span>All Services</span>
            </a>
          </div>
        </div>
      </div>

      {/* Asymmetric Split Hero (with Visual when present) */}
      <section className="sd-hero">
        <div className="sd-wrap">
          <div className={service.heroImage ? 'sd-hero-grid' : 'sd-hero-single'}>
            <div>
              <div className="sd-eyebrow">
                <span className="sd-eyebrow-dot" aria-hidden="true" />
                <span>{service.categoryTag}</span>
              </div>

              <h1 className="sd-hero-title">{service.heroTitle}</h1>
              <p className="sd-hero-sub">{service.heroSubtitle}</p>

              <div className="sd-hero-actions">
                <button
                  type="button"
                  onClick={() => onOpenQuote(service.heroTitle, { category: service.categoryTag })}
                  className="sd-btn-primary"
                >
                  <span>Request Consultation</span>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </button>

                <a
                  href={`https://wa.me/919158658885?text=Hello%20Er.%20KS,%20I%20am%20interested%20in%20${encodeURIComponent(service.heroTitle)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sd-btn-secondary"
                >
                  <MessageSquare size={16} strokeWidth={1.5} color="#4b5565" />
                  <span>WhatsApp Expert</span>
                </a>
              </div>

              <div className="sd-hero-meta">
                <div className="sd-meta-item">
                  <span className="sd-meta-label">Jurisdiction</span>
                  <span className="sd-meta-value">{service.jurisdiction || 'Jaipur HQ & Pan-India'}</span>
                </div>
                {service.turnaround && (
                  <div className="sd-meta-item">
                    <span className="sd-meta-label">Typical Timeline</span>
                    <span className="sd-meta-value sd-mono">{service.turnaround}</span>
                  </div>
                )}
                <div className="sd-meta-item">
                  <span className="sd-meta-label">Direct Desk</span>
                  <span className="sd-meta-value sd-mono">+91 91586 58885</span>
                </div>
              </div>
            </div>

            {service.heroImage && (
              <div className="sd-hero-media">
                <img
                  src={service.heroImage}
                  alt={service.heroImageAlt || service.heroTitle}
                  loading="eager"
                  fetchPriority="high"
                  width="1440"
                  height="900"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="sd-wrap sd-main">

        {/* Overview & Engineering Spec Rail */}
        <section className="sd-overview">
          <div>
            <h2>{service.fullTitle}</h2>
            <p className="sd-prose">{service.lead}</p>
            <p className="sd-prose">{service.whatIs}</p>
          </div>

          <aside className="sd-spec-rail" aria-label="Consultancy Overview">
            <div className="sd-spec-row">
              <span className="sd-meta-label">Lead Consultant</span>
              <span className="sd-meta-value">Er. KS, B.Tech (IIT Roorkee), CEng (India) MIE</span>
            </div>
            <div className="sd-spec-row">
              <span className="sd-meta-label">Scope Focus</span>
              <span className="sd-meta-value">{service.whatIsHeading}</span>
            </div>
            <div className="sd-spec-row">
              <span className="sd-meta-label">Deliverables Included</span>
              <span className="sd-meta-value sd-mono">
                {service.deliverables ? `${service.deliverables.length} Statutory Items` : 'Full Documentation'}
              </span>
            </div>
            <div className="sd-spec-row">
              <span className="sd-meta-label">Direct Contact</span>
              <a href="tel:+919158658885" style={{ fontSize: '14px', fontWeight: 500, color: 'var(--sd-accent)', textDecoration: 'none' }} className="sd-mono">
                +91 91586 58885
              </a>
            </div>
          </aside>
        </section>

        {/* Visual Service Cards Section (e.g. Four Primary PESO Services with Photos) */}
        {service.grid4ACards && service.grid4ACards.length > 0 && (
          <section>
            <div className="sd-section-head">
              <h2 className="sd-section-title">{service.grid4AHeading}</h2>
              <p className="sd-section-note sd-mono">{`${formatIndex(service.grid4ACards.length - 1)} Core Categories`}</p>
            </div>

            {hasPhotoServices ? (
              <>
                <div className="sd-photo-grid">
                  {service.grid4ACards.map((c, i) => (
                    <article key={i} className="sd-photo-card">
                      {c.image && (
                        <div className="sd-photo-frame">
                          <img
                            src={c.image}
                            alt={c.imageAlt || c.title}
                            loading="lazy"
                            width="960"
                            height="600"
                          />
                        </div>
                      )}
                      <div className="sd-photo-body">
                        <div className="sd-photo-head">
                          <span className="sd-card-meta sd-mono">{c.meta || service.categoryTag}</span>
                          <span className="sd-index-num sd-mono">{formatIndex(i)}</span>
                        </div>
                        <h3 className="sd-card-title">{c.title}</h3>
                        <p className="sd-card-desc">{c.desc}</p>
                      </div>
                    </article>
                  ))}
                </div>

                {service.auxiliaryServices && service.auxiliaryServices.length > 0 && (
                  <div className="sd-aux-grid">
                    {service.auxiliaryServices.map((aux, i) => (
                      <div key={i} className="sd-aux-card">
                        <span className="sd-index-num sd-mono">{formatIndex(service.grid4ACards.length + i)}</span>
                        <h3>{aux.title}</h3>
                        <p>{aux.desc}</p>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="sd-matrix-4">
                {service.grid4ACards.map((c, i) => (
                  <div key={i} className="sd-tech-card">
                    <div className="sd-tech-top">
                      <div className="sd-icon-box">{renderIcon(c.icon, 18, '#4b5565')}</div>
                      <span className="sd-index-num sd-mono">{formatIndex(i)}</span>
                    </div>
                    <h3 className="sd-card-title">{c.title}</h3>
                    <p className="sd-card-desc">{c.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Lifecycle Services Architectural Grid */}
        {service.grid3Cards && service.grid3Cards.length > 0 && (
          <section>
            <div className="sd-section-head">
              <h2 className="sd-section-title">{service.grid3Heading}</h2>
              <p className="sd-section-note">End-to-end approval lifecycle support</p>
            </div>
            <div className="sd-matrix-3">
              {service.grid3Cards.map((c, i) => (
                <div key={i} className="sd-tech-card">
                  <div className="sd-tech-top">
                    <div className="sd-icon-box">{renderIcon(c.icon, 18, '#4b5565')}</div>
                    <span className="sd-index-num sd-mono">{formatIndex(i)}</span>
                  </div>
                  <h3 className="sd-card-title">{c.title}</h3>
                  <p className="sd-card-desc">{c.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Optional Secondary Grids (only rendered for services that still define grid4BCards / grid4CCards) */}
        {service.grid4BCards && service.grid4BCards.length > 0 && (
          <section>
            <div className="sd-section-head">
              <h2 className="sd-section-title">{service.grid4BHeading}</h2>
            </div>
            <div className="sd-matrix-4">
              {service.grid4BCards.map((c, i) => (
                <div key={i} className="sd-tech-card">
                  <div className="sd-tech-top">
                    <div className="sd-icon-box">{renderIcon(c.icon, 18, '#4b5565')}</div>
                    <span className="sd-index-num sd-mono">{formatIndex(i)}</span>
                  </div>
                  <h3 className="sd-card-title">{c.title}</h3>
                  <p className="sd-card-desc">{c.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {service.grid4CCards && service.grid4CCards.length > 0 && (
          <section>
            <div className="sd-section-head">
              <h2 className="sd-section-title">{service.grid4CHeading}</h2>
              {service.grid4CSubtitle && <p className="sd-section-note">{service.grid4CSubtitle}</p>}
            </div>
            <div className="sd-matrix-4">
              {service.grid4CCards.map((c, i) => (
                <div key={i} className="sd-tech-card">
                  <div className="sd-tech-top">
                    <div className="sd-icon-box">{renderIcon(c.icon, 18, '#4b5565')}</div>
                    <span className="sd-index-num sd-mono">{formatIndex(i)}</span>
                  </div>
                  <h3 className="sd-card-title">{c.title}</h3>
                  <p className="sd-card-desc">{c.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Deliverables Checklist */}
        {service.deliverables && service.deliverables.length > 0 && (
          <section>
            <div className="sd-section-head">
              <h2 className="sd-section-title">{service.heroTitle} Deliverables</h2>
              <p className="sd-section-note sd-mono">{`${service.deliverables.length} included items`}</p>
            </div>
            <ul className="sd-deliverables">
              {service.deliverables.map((item, i) => (
                <li key={i}>
                  <span className="sd-check-wrap" aria-hidden="true">
                    <Check size={14} strokeWidth={2} color="#16a34a" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Industries We Serve */}
        {service.industries && service.industries.length > 0 && (
          <section>
            <div className="sd-section-head">
              <h2 className="sd-section-title">Industries We Serve</h2>
            </div>
            <div className="sd-industry-grid">
              {service.industries.map((ind, i) => (
                <div key={i} className="sd-industry-row">
                  <div className="sd-icon-box">{renderIcon(ind.icon, 18, '#4b5565')}</div>
                  <span className="sd-industry-name">{ind.name}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        {service.faqs && service.faqs.length > 0 && (
          <section>
            <div className="sd-section-head">
              <h2 className="sd-section-title">Frequently Asked Questions</h2>
            </div>
            <div className="sd-faq-list">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} className="sd-faq-item">
                    <button
                      type="button"
                      className="sd-faq-btn"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp size={18} strokeWidth={1.5} color="#4b5565" style={{ flexShrink: 0 }} />
                      ) : (
                        <ChevronDown size={18} strokeWidth={1.5} color="#6b7487" style={{ flexShrink: 0 }} />
                      )}
                    </button>
                    {isOpen && <div className="sd-faq-ans">{faq.a}</div>}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Editorial Consultation Callout */}
        <section className="sd-cta-box">
          <div className="sd-cta-copy">
            <h2>{service.ctaTitle}</h2>
            <p>{service.ctaDesc}</p>
          </div>

          <div className="sd-hero-actions">
            <button
              type="button"
              onClick={() => onOpenQuote(service.heroTitle, { category: service.categoryTag })}
              className="sd-btn-primary"
            >
              <span>Request Consultation</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>

            <a
              href={`https://wa.me/919158658885?text=Hello%20Er.%20KS,%20I%20am%20interested%20in%20${encodeURIComponent(service.heroTitle)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="sd-btn-secondary"
            >
              <PhoneCall size={16} strokeWidth={1.5} color="#4b5565" />
              <span className="sd-mono">+91 91586 58885</span>
            </a>
          </div>
        </section>

        {/* Statutory Regulatory Framework */}
        {service.regulatoryActs && service.regulatoryActs.length > 0 && (
          <section className="sd-reg-box">
            <div className="sd-reg-head">
              <Scale size={18} strokeWidth={1.5} color="#b45309" />
              <h3>{service.regulatoryHeading || 'Applicable Acts & Statutory Standards'}</h3>
            </div>
            <ul className="sd-reg-list">
              {service.regulatoryActs.map((act, i) => (
                <li key={i}>
                  <strong>{act.title}</strong>
                  <span>{act.desc}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Existing Service Pages Directory */}
        <section>
          <div className="sd-section-head">
            <h2 className="sd-section-title">Explore All Existing Service Pages</h2>
            <a
              href="/services"
              onClick={(e) => navigateTo('/services', e)}
              className="sd-all-services-link"
            >
              <span>View all 24 services</span>
              <ArrowRight size={15} strokeWidth={1.5} />
            </a>
          </div>
          <div className="sd-links-grid">
            {(showAllServiceLinks ? displayServiceLinks : displayServiceLinks.slice(0, 3)).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="sd-service-link-row"
              >
                <span>{item.label}</span>
                <ArrowRight size={15} strokeWidth={1.5} color="#6b7487" style={{ flexShrink: 0 }} />
              </a>
            ))}
          </div>
          {displayServiceLinks.length > 3 && (
            <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-start' }}>
              <button
                type="button"
                onClick={() => setShowAllServiceLinks((prev) => !prev)}
                className="sd-btn-secondary"
                aria-expanded={showAllServiceLinks}
              >
                <span>
                  {showAllServiceLinks
                    ? 'Show less'
                    : `Show more (${displayServiceLinks.length - 3} more)`}
                </span>
                {showAllServiceLinks ? (
                  <ChevronUp size={16} strokeWidth={1.5} color="#4b5565" />
                ) : (
                  <ChevronDown size={16} strokeWidth={1.5} color="#4b5565" />
                )}
              </button>
            </div>
          )}
        </section>

      </main>
    </div>
  );
}
