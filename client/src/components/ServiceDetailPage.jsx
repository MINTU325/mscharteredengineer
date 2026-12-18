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
        <div style={{ maxWidth: '520px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '26px', fontWeight: 600, marginBottom: '8px', letterSpacing: '-0.02em' }}>Service Not Found</h1>
          <p style={{ color: '#4b5565', fontSize: '15px', marginBottom: '24px', lineHeight: 1.6 }}>
            The requested engineering service page could not be located.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={(e) => navigateTo('/services', e)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 18px', borderRadius: '8px', background: '#111827', color: '#ffffff', border: 'none', fontSize: '14px', fontWeight: 500, cursor: 'pointer' }}
            >
              <ArrowLeft size={16} strokeWidth={1.5} />
              <span>View All Services</span>
            </button>
            <button
              onClick={onNavigateHome}
              style={{ padding: '10px 18px', borderRadius: '8px', background: '#e2e6ee', color: '#111827', border: 'none', fontSize: '14px', fontWeight: 500, cursor: 'pointer' }}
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
          --sd-navy: #0b1324;
          --sd-navy-soft: #131f38;
          --sd-white: #ffffff;
          --sd-tint: #f4f6f9;
          --sd-ink: #111827;
          --sd-secondary: #475569;
          --sd-muted: #64748b;
          --sd-accent: #d97706;
          --sd-accent-bright: #f59e0b;
          --sd-hairline: rgba(17, 24, 39, 0.1);
          --sd-hairline-dark: rgba(255, 255, 255, 0.14);
          --sd-ease: cubic-bezier(0.22, 1, 0.36, 1);

          background: var(--sd-white);
          color: var(--sd-ink);
          min-height: 100vh;
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
          font-feature-settings: "cv02", "cv03", "cv04", "cv11";
        }

        .sd-wrap {
          max-width: 1140px;
          margin: 0 auto;
          padding-left: 24px;
          padding-right: 24px;
        }

        .sd-mono {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
          font-variant-numeric: tabular-nums;
        }

        /* Quiet Top Breadcrumb Bar */
        .sd-topbar {
          background: var(--sd-navy);
          border-bottom: 1px solid var(--sd-hairline-dark);
          padding: 12px 0;
        }

        .sd-topbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
        }

        .sd-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #94a3b8;
        }

        .sd-breadcrumb a {
          color: #cbd5e1;
          text-decoration: none;
          transition: color 160ms var(--sd-ease);
        }

        .sd-breadcrumb a:hover {
          color: #ffffff;
        }

        .sd-topbar-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .sd-btn-top {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          height: 32px;
          padding: 0 12px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 6px;
          color: #f8fafc;
          font-size: 12px;
          font-weight: 500;
          text-decoration: none;
          cursor: pointer;
          transition: background-color 160ms var(--sd-ease);
        }

        .sd-btn-top:hover {
          background: rgba(255, 255, 255, 0.16);
        }

        /* 1. Full-Bleed Architectural Hero (Dark Navy + Integrated Photo, zero outer card) */
        .sd-hero {
          position: relative;
          background: var(--sd-navy);
          color: #f8fafc;
          overflow: hidden;
        }

        .sd-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          align-items: stretch;
          min-height: 440px;
        }

        .sd-hero-copy {
          padding: 52px 40px 52px 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          z-index: 2;
        }

        .sd-hero-copy--solo {
          max-width: 780px;
          padding: 56px 0;
        }

        .sd-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          color: var(--sd-accent-bright);
          margin-bottom: 14px;
        }

        .sd-eyebrow-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--sd-accent-bright);
          flex-shrink: 0;
        }

        .sd-hero-title {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(30px, 3.8vw, 46px);
          font-weight: 500;
          letter-spacing: -0.025em;
          line-height: 1.08;
          color: #ffffff;
          margin: 0 0 16px 0;
        }

        .sd-hero-sub {
          font-size: 16px;
          line-height: 1.6;
          color: #cbd5e1;
          max-width: 54ch;
          margin: 0 0 28px 0;
        }

        .sd-hero-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .sd-btn-amber {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 44px;
          padding: 0 20px;
          background: var(--sd-accent-bright);
          color: #0b1324;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          transition: background-color 160ms var(--sd-ease), transform 140ms var(--sd-ease);
        }

        .sd-btn-amber:hover {
          background: #fbbf24;
        }

        .sd-btn-amber:active {
          transform: scale(0.98);
        }

        .sd-btn-ghost-dark {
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
          text-decoration: none;
          cursor: pointer;
          transition: background-color 160ms var(--sd-ease), transform 140ms var(--sd-ease);
        }

        .sd-btn-ghost-dark:hover {
          background: rgba(255, 255, 255, 0.14);
        }

        .sd-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 28px;
          margin-top: 28px;
          padding-top: 20px;
          border-top: 1px solid var(--sd-hairline-dark);
        }

        .sd-hero-meta-label {
          display: block;
          font-size: 12px;
          color: #94a3b8;
          margin-bottom: 2px;
        }

        .sd-hero-meta-val {
          font-size: 14px;
          font-weight: 500;
          color: #f8fafc;
        }

        .sd-hero-photo {
          position: relative;
          min-height: 360px;
          overflow: hidden;
        }

        .sd-hero-photo img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .sd-hero-photo::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, var(--sd-navy) 0%, rgba(11, 19, 36, 0.32) 28%, rgba(11, 19, 36, 0.08) 100%);
          pointer-events: none;
        }

        .sd-hero-photo--framed {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px 0 32px 16px;
          min-height: 0;
          overflow: visible;
        }

        .sd-hero-photo--framed::after {
          display: none;
        }

        .sd-hero-photo--framed img {
          position: relative;
          inset: auto;
          width: 100%;
          height: auto;
          aspect-ratio: 16 / 10;
          object-fit: cover;
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.38);
        }

        /* Alternating Full-Width Editorial Bands (No repetitive card wrappers!) */
        .sd-band-white {
          background: var(--sd-white);
          padding: 56px 0;
          border-bottom: 1px solid var(--sd-hairline);
        }

        .sd-band-tint {
          background: var(--sd-tint);
          padding: 56px 0;
          border-bottom: 1px solid var(--sd-hairline);
        }

        .sd-section-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 28px;
        }

        .sd-section-kicker {
          display: block;
          font-size: 12px;
          font-weight: 500;
          color: var(--sd-accent);
          margin-bottom: 6px;
        }

        .sd-section-title {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(22px, 2.5vw, 30px);
          font-weight: 500;
          letter-spacing: -0.02em;
          line-height: 1.2;
          color: var(--sd-ink);
          margin: 0;
        }

        .sd-section-note {
          font-size: 13px;
          color: var(--sd-muted);
          margin: 0;
        }

        /* 2. Open Architectural Overview (Pure prose + thin left spec hairline, zero box!) */
        .sd-overview-split {
          display: grid;
          grid-template-columns: 1.45fr 0.85fr;
          gap: 48px;
          align-items: start;
        }

        .sd-prose {
          font-size: 15px;
          line-height: 1.72;
          color: var(--sd-secondary);
          max-width: 64ch;
          margin: 0 0 16px 0;
        }

        .sd-prose:last-child {
          margin-bottom: 0;
        }

        .sd-spec-column {
          border-left: 2px solid var(--sd-accent);
          padding-left: 24px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .sd-spec-row {
          padding-bottom: 14px;
          border-bottom: 1px solid var(--sd-hairline);
        }

        .sd-spec-row:last-child {
          padding-bottom: 0;
          border-bottom: none;
        }

        .sd-spec-label {
          display: block;
          font-size: 12px;
          color: var(--sd-muted);
          margin-bottom: 4px;
        }

        .sd-spec-val {
          font-size: 14px;
          font-weight: 500;
          color: var(--sd-ink);
        }

        /* 3. PESO Photo Showcase (Editorial photo rows on desktop, horizontal swipe on mobile!) */
        .sd-showcase-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px 32px;
        }

        .sd-showcase-item {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .sd-showcase-img {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          background: #e2e8f0;
          aspect-ratio: 16 / 10;
        }

        .sd-showcase-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 360ms var(--sd-ease);
        }

        .sd-showcase-item:hover .sd-showcase-img img {
          transform: scale(1.02);
        }

        .sd-showcase-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          font-size: 12px;
        }

        .sd-showcase-rule {
          color: var(--sd-accent);
          font-weight: 500;
        }

        .sd-showcase-idx {
          color: var(--sd-muted);
        }

        .sd-showcase-title {
          font-size: 18px;
          font-weight: 500;
          color: var(--sd-ink);
          line-height: 1.3;
          margin: 0;
        }

        .sd-showcase-desc {
          font-size: 14px;
          line-height: 1.58;
          color: var(--sd-secondary);
          margin: 0;
        }

        /* Mobile swipe hint */
        .sd-swipe-hint {
          display: none;
          font-size: 12px;
          color: var(--sd-muted);
        }

        /* Allied Services: Borderless 4-column hairline strip (NOT boxed cards!) */
        .sd-allied-strip {
          margin-top: 36px;
          padding-top: 28px;
          border-top: 1px solid var(--sd-hairline);
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .sd-allied-col h3 {
          font-size: 15px;
          font-weight: 500;
          color: var(--sd-ink);
          margin: 0 0 6px 0;
        }

        .sd-allied-col p {
          font-size: 13px;
          line-height: 1.55;
          color: var(--sd-secondary);
          margin: 0;
        }

        /* Fallback flat hairline rows for non-photo services */
        .sd-flat-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0 40px;
          border-top: 1px solid var(--sd-hairline);
        }

        .sd-flat-row {
          padding: 18px 0;
          border-bottom: 1px solid var(--sd-hairline);
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }

        /* 4. Lifecycle Process Stepper (Clean Timeline — ZERO card boxes!) */
        .sd-steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px 36px;
        }

        .sd-step-item {
          position: relative;
          padding-top: 16px;
          border-top: 2px solid var(--sd-hairline);
          transition: border-color 180ms var(--sd-ease);
        }

        .sd-step-item:hover {
          border-top-color: var(--sd-accent);
        }

        .sd-step-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .sd-step-num {
          font-size: 13px;
          font-weight: 600;
          color: var(--sd-accent);
        }

        .sd-step-title {
          font-size: 16px;
          font-weight: 500;
          color: var(--sd-ink);
          line-height: 1.35;
          margin: 0 0 6px 0;
        }

        .sd-step-desc {
          font-size: 14px;
          line-height: 1.58;
          color: var(--sd-secondary);
          margin: 0;
        }

        /* 5. Deliverables & Industries Open Split (No wrapper boxes!) */
        .sd-deliv-split {
          display: grid;
          grid-template-columns: 1.35fr 0.9fr;
          gap: 48px;
          align-items: start;
        }

        .sd-checklist {
          list-style: none;
          margin: 0;
          padding: 0;
          border-top: 1px solid var(--sd-hairline);
        }

        .sd-checklist li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 13px 0;
          border-bottom: 1px solid var(--sd-hairline);
          font-size: 14px;
          line-height: 1.55;
          color: var(--sd-secondary);
        }

        .sd-check-icon {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: rgba(22, 163, 74, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .sd-chip-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .sd-industry-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px;
          background: var(--sd-white);
          border: 1px solid var(--sd-hairline);
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          color: var(--sd-ink);
        }

        /* 6. Minimal Open FAQ Accordion */
        .sd-faq-wrap {
          max-width: 820px;
        }

        .sd-faq-row {
          border-bottom: 1px solid var(--sd-hairline);
        }

        .sd-faq-row:first-child {
          border-top: 1px solid var(--sd-hairline);
        }

        .sd-faq-trigger {
          width: 100%;
          min-height: 56px;
          padding: 16px 0;
          background: transparent;
          border: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          text-align: left;
          cursor: pointer;
          font-size: 16px;
          font-weight: 500;
          line-height: 1.4;
          color: var(--sd-ink);
        }

        .sd-faq-trigger:hover {
          color: var(--sd-accent);
        }

        .sd-faq-body {
          padding: 0 0 18px 0;
          font-size: 14px;
          line-height: 1.68;
          color: var(--sd-secondary);
          max-width: 68ch;
        }

        /* 7. Full-Width Dark Navy Consultation Strip */
        .sd-band-cta {
          background: var(--sd-navy);
          color: #ffffff;
          padding: 48px 0;
        }

        .sd-cta-flex {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }

        .sd-cta-text {
          max-width: 58ch;
        }

        .sd-cta-text h2 {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(22px, 2.5vw, 28px);
          font-weight: 500;
          letter-spacing: -0.015em;
          color: #ffffff;
          margin: 0 0 8px 0;
        }

        .sd-cta-text p {
          font-size: 15px;
          line-height: 1.6;
          color: #cbd5e1;
          margin: 0;
        }

        /* Statutory Note + Collapsible Directory Links */
        .sd-reg-inline {
          border-left: 2px solid var(--sd-accent);
          padding-left: 20px;
          margin-bottom: 44px;
        }

        .sd-reg-inline-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
          font-weight: 500;
          color: var(--sd-ink);
          margin: 0 0 14px 0;
        }

        .sd-reg-cols {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px 32px;
        }

        .sd-reg-cols li {
          font-size: 14px;
          line-height: 1.55;
          color: var(--sd-secondary);
        }

        .sd-reg-cols strong {
          display: block;
          color: var(--sd-ink);
          font-weight: 500;
          margin-bottom: 2px;
        }

        .sd-links-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0 28px;
          border-top: 1px solid var(--sd-hairline);
        }

        .sd-service-link-row {
          padding: 14px 4px;
          min-height: 46px;
          border-bottom: 1px solid var(--sd-hairline);
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          color: var(--sd-ink);
          font-size: 14px;
          font-weight: 500;
          transition: color 160ms var(--sd-ease), padding-left 160ms var(--sd-ease);
        }

        .sd-service-link-row:hover {
          color: var(--sd-accent);
          padding-left: 4px;
        }

        .sd-btn-light {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 40px;
          padding: 0 16px;
          background: #ffffff;
          color: var(--sd-ink);
          border: 1px solid var(--sd-hairline);
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 160ms var(--sd-ease), border-color 160ms var(--sd-ease);
        }

        .sd-btn-light:hover {
          background: #eceff4;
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

        /* Responsive Mobile & Tablet Design */
        @media (max-width: 960px) {
          .sd-hero-grid {
            grid-template-columns: 1fr;
          }
          .sd-hero-copy {
            padding: 36px 0 28px;
          }
          .sd-hero-photo {
            min-height: 240px;
            order: -1;
            margin: 0 -24px;
          }
          .sd-hero-photo--framed {
            min-height: 0;
            margin: 20px 0 0 0;
            padding: 0;
          }
          .sd-hero-photo::after {
            background: linear-gradient(180deg, rgba(11, 19, 36, 0.1) 0%, rgba(11, 19, 36, 0.55) 75%, var(--sd-navy) 100%);
          }
          .sd-overview-split,
          .sd-deliv-split {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .sd-steps-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .sd-allied-strip,
          .sd-links-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .sd-wrap {
            padding-left: 16px;
            padding-right: 16px;
          }
          .sd-hero-photo {
            min-height: 210px;
            margin: 0 -16px;
          }
          .sd-hero-photo--framed {
            min-height: 0;
            margin: 16px 0 0 0;
          }
          .sd-hero-copy {
            padding: 20px 0 32px;
          }
          .sd-hero-actions {
            flex-direction: column;
            align-items: stretch;
          }
          .sd-btn-amber,
          .sd-btn-ghost-dark {
            width: 100%;
          }
          .sd-hero-meta {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
          }
          .sd-band-white,
          .sd-band-tint {
            padding: 36px 0;
          }
          .sd-spec-column {
            border-left: none;
            border-top: 2px solid var(--sd-accent);
            padding-left: 0;
            padding-top: 20px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
          }
          .sd-spec-row {
            border-bottom: none;
            padding-bottom: 0;
          }

          /* Mobile Horizontal Snap Carousel for Photo Services (avoids boring card stack!) */
          .sd-swipe-hint {
            display: inline-block;
          }
          .sd-showcase-grid {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 16px;
            padding-bottom: 8px;
            margin-right: -16px;
            padding-right: 16px;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }
          .sd-showcase-grid::-webkit-scrollbar {
            display: none;
          }
          .sd-showcase-item {
            flex: 0 0 82vw;
            scroll-snap-align: start;
          }

          .sd-allied-strip {
            grid-template-columns: 1fr 1fr;
            gap: 16px;
            margin-top: 24px;
            padding-top: 20px;
          }
          .sd-steps-grid,
          .sd-flat-grid,
          .sd-reg-cols,
          .sd-links-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .sd-links-grid {
            gap: 0;
          }
          .sd-step-item {
            padding-top: 0;
            padding-left: 20px;
            border-top: none;
            border-left: 2px solid var(--sd-hairline);
          }
          .sd-step-item:hover {
            border-top-color: transparent;
            border-left-color: var(--sd-accent);
          }
          .sd-cta-flex {
            flex-direction: column;
            align-items: stretch;
          }
        }
      `}</style>

      {/* Quiet Top Breadcrumb Bar */}
      <div className="sd-topbar">
        <div className="sd-wrap sd-topbar-inner">
          <nav className="sd-breadcrumb" aria-label="Breadcrumb">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigateHome(); }}>Home</a>
            <span>/</span>
            <a href="/services" onClick={(e) => navigateTo('/services', e)}>Services</a>
            <span>/</span>
            <span style={{ color: '#ffffff', fontWeight: 500 }}>{service.heroTitle}</span>
          </nav>

          <div className="sd-topbar-actions">
            <button onClick={handleShare} className="sd-btn-top" type="button">
              <Share2 size={13} strokeWidth={1.5} />
              <span>{copiedLink ? 'Copied' : 'Share'}</span>
            </button>
            <a href="/services" onClick={(e) => navigateTo('/services', e)} className="sd-btn-top">
              <ArrowLeft size={13} strokeWidth={1.5} />
              <span>All Services</span>
            </a>
          </div>
        </div>
      </div>

      {/* 1. Full-Bleed Architectural Hero */}
      <section className="sd-hero">
        <div className="sd-wrap">
          <div className={service.heroImage ? 'sd-hero-grid' : ''}>
            <div className={service.heroImage ? 'sd-hero-copy' : 'sd-hero-copy sd-hero-copy--solo'}>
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
                  className="sd-btn-amber"
                >
                  <span>Request Consultation</span>
                  <ArrowRight size={16} strokeWidth={1.75} />
                </button>

                <a
                  href={`https://wa.me/919158658885?text=Hello%20Er.%20KS,%20I%20am%20interested%20in%20${encodeURIComponent(service.heroTitle)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sd-btn-ghost-dark"
                >
                  <MessageSquare size={16} strokeWidth={1.5} />
                  <span>WhatsApp Expert</span>
                </a>
              </div>

              <div className="sd-hero-meta">
                <div>
                  <span className="sd-hero-meta-label">Jurisdiction</span>
                  <span className="sd-hero-meta-val">{service.jurisdiction || 'Jaipur HQ & Pan-India'}</span>
                </div>
                {service.turnaround && (
                  <div>
                    <span className="sd-hero-meta-label">Typical Timeline</span>
                    <span className="sd-hero-meta-val sd-mono">{service.turnaround}</span>
                  </div>
                )}
                <div>
                  <span className="sd-hero-meta-label">Direct Desk</span>
                  <span className="sd-hero-meta-val sd-mono">+91 91586 58885</span>
                </div>
              </div>
            </div>

            {service.heroImage && (
              <div className={`sd-hero-photo ${service.heroBannerMode === 'framed' ? 'sd-hero-photo--framed' : ''}`}>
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

      {/* 2. Open White Editorial Overview (No Cards) */}
      <section className="sd-band-white">
        <div className="sd-wrap">
          <div className="sd-overview-split">
            <div>
              <span className="sd-section-kicker">{service.whatIsHeading}</span>
              <h2 className="sd-section-title" style={{ marginBottom: '18px' }}>{service.fullTitle}</h2>
              <p className="sd-prose">{service.lead}</p>
              <p className="sd-prose">{service.whatIs}</p>
            </div>

            <aside className="sd-spec-column" aria-label="Consultancy Overview">
              <div className="sd-spec-row">
                <span className="sd-spec-label">Principal Engineer</span>
                <span className="sd-spec-val">Er. KS, B.Tech (IIT Roorkee), CEng (India) MIE</span>
              </div>
              <div className="sd-spec-row">
                <span className="sd-spec-label">Statutory Scope</span>
                <span className="sd-spec-val">{service.categoryTag}</span>
              </div>
              <div className="sd-spec-row">
                <span className="sd-spec-label">Documentation</span>
                <span className="sd-spec-val sd-mono">
                  {service.deliverables ? `${service.deliverables.length} Deliverables` : 'End-to-End Dossier'}
                </span>
              </div>
              <div className="sd-spec-row">
                <span className="sd-spec-label">Direct Line</span>
                <a href="tel:+919158658885" className="sd-spec-val sd-mono" style={{ color: 'var(--sd-accent)', textDecoration: 'none' }}>
                  +91 91586 58885
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. Visual Service Showcase / Statutory Frameworks (Swipeable on Mobile, Clean Editorial Grid on Desktop) */}
      {service.grid4ACards && service.grid4ACards.length > 0 && (
        <section className="sd-band-tint">
          <div className="sd-wrap">
            <div className="sd-section-head">
              <div>
                <span className="sd-section-kicker sd-mono">
                  {`${formatIndex(service.grid4ACards.length - 1)} Regulatory Categories`}
                </span>
                <h2 className="sd-section-title">{service.grid4AHeading}</h2>
              </div>
              {hasPhotoServices && (
                <span className="sd-swipe-hint">Swipe to explore &rarr;</span>
              )}
            </div>

            {hasPhotoServices ? (
              <>
                <div className="sd-showcase-grid">
                  {service.grid4ACards.map((c, i) => (
                    <article key={i} className="sd-showcase-item">
                      {c.image && (
                        <div className="sd-showcase-img">
                          <img
                            src={c.image}
                            alt={c.imageAlt || c.title}
                            loading="lazy"
                            width="960"
                            height="600"
                          />
                        </div>
                      )}
                      <div className="sd-showcase-meta">
                        <span className="sd-showcase-rule sd-mono">{c.meta || service.categoryTag}</span>
                        <span className="sd-showcase-idx sd-mono">{formatIndex(i)}</span>
                      </div>
                      <h3 className="sd-showcase-title">{c.title}</h3>
                      <p className="sd-showcase-desc">{c.desc}</p>
                    </article>
                  ))}
                </div>

                {service.auxiliaryServices && service.auxiliaryServices.length > 0 && (
                  <div className="sd-allied-strip">
                    {service.auxiliaryServices.map((aux, i) => (
                      <div key={i} className="sd-allied-col">
                        <h3>{aux.title}</h3>
                        <p>{aux.desc}</p>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="sd-flat-grid">
                {service.grid4ACards.map((c, i) => (
                  <div key={i} className="sd-flat-row">
                    <span className="sd-step-num sd-mono" style={{ paddingTop: '2px' }}>{formatIndex(i)}</span>
                    <div>
                      <h3 className="sd-step-title">{c.title}</h3>
                      <p className="sd-step-desc">{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. Lifecycle Services Stepper Timeline (Open White Canvas, NO Card Boxes) */}
      {service.grid3Cards && service.grid3Cards.length > 0 && (
        <section className="sd-band-white">
          <div className="sd-wrap">
            <div className="sd-section-head">
              <div>
                <span className="sd-section-kicker">Workflow &amp; Scope</span>
                <h2 className="sd-section-title">{service.grid3Heading}</h2>
              </div>
              <p className="sd-section-note">End-to-end statutory support</p>
            </div>

            <div className="sd-steps-grid">
              {service.grid3Cards.map((c, i) => (
                <div key={i} className="sd-step-item">
                  <div className="sd-step-top">
                    <span className="sd-step-num sd-mono">{formatIndex(i)}</span>
                    {renderIcon(c.icon, 18, '#64748b')}
                  </div>
                  <h3 className="sd-step-title">{c.title}</h3>
                  <p className="sd-step-desc">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Secondary Rows for Non-PESO Services */}
      {service.grid4BCards && service.grid4BCards.length > 0 && (
        <section className="sd-band-tint">
          <div className="sd-wrap">
            <div className="sd-section-head">
              <h2 className="sd-section-title">{service.grid4BHeading}</h2>
            </div>
            <div className="sd-flat-grid">
              {service.grid4BCards.map((c, i) => (
                <div key={i} className="sd-flat-row">
                  <span className="sd-step-num sd-mono" style={{ paddingTop: '2px' }}>{formatIndex(i)}</span>
                  <div>
                    <h3 className="sd-step-title">{c.title}</h3>
                    <p className="sd-step-desc">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.grid4CCards && service.grid4CCards.length > 0 && (
        <section className="sd-band-white">
          <div className="sd-wrap">
            <div className="sd-section-head">
              <div>
                <h2 className="sd-section-title">{service.grid4CHeading}</h2>
                {service.grid4CSubtitle && <p className="sd-section-note" style={{ marginTop: '6px' }}>{service.grid4CSubtitle}</p>}
              </div>
            </div>
            <div className="sd-flat-grid">
              {service.grid4CCards.map((c, i) => (
                <div key={i} className="sd-flat-row">
                  <span className="sd-step-num sd-mono" style={{ paddingTop: '2px' }}>{formatIndex(i)}</span>
                  <div>
                    <h3 className="sd-step-title">{c.title}</h3>
                    <p className="sd-step-desc">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Deliverables Checklist + Compact Industry Chips (Split Tinted Band) */}
      {((service.deliverables && service.deliverables.length > 0) || (service.industries && service.industries.length > 0)) && (
        <section className="sd-band-tint">
          <div className="sd-wrap">
            <div className="sd-deliv-split">
              {service.deliverables && service.deliverables.length > 0 && (
                <div>
                  <span className="sd-section-kicker sd-mono">{`${service.deliverables.length} Included Deliverables`}</span>
                  <h2 className="sd-section-title" style={{ marginBottom: '20px' }}>{service.heroTitle} Deliverables</h2>
                  <ul className="sd-checklist">
                    {service.deliverables.map((item, i) => (
                      <li key={i}>
                        <span className="sd-check-icon" aria-hidden="true">
                          <Check size={13} strokeWidth={2} color="#16a34a" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {service.industries && service.industries.length > 0 && (
                <div>
                  <span className="sd-section-kicker">Sectors &amp; Facilities</span>
                  <h2 className="sd-section-title" style={{ marginBottom: '20px' }}>Industries We Serve</h2>
                  <div className="sd-chip-wrap">
                    {service.industries.map((ind, i) => (
                      <span key={i} className="sd-industry-chip">
                        {renderIcon(ind.icon, 16, '#475569')}
                        <span>{ind.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 6. Minimal Auto-Hide FAQs (White Band, All Collapsed Initially) */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="sd-band-white">
          <div className="sd-wrap">
            <div className="sd-faq-wrap">
              <div className="sd-section-head" style={{ marginBottom: '20px' }}>
                <div>
                  <span className="sd-section-kicker">Clarifications</span>
                  <h2 className="sd-section-title">Frequently Asked Questions</h2>
                </div>
              </div>

              <div>
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={idx} className="sd-faq-row">
                      <button
                        type="button"
                        className="sd-faq-trigger"
                        onClick={() => toggleFaq(idx)}
                        aria-expanded={isOpen}
                      >
                        <span>{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp size={18} strokeWidth={1.5} color="#d97706" style={{ flexShrink: 0 }} />
                        ) : (
                          <ChevronDown size={18} strokeWidth={1.5} color="#64748b" style={{ flexShrink: 0 }} />
                        )}
                      </button>
                      {isOpen && <div className="sd-faq-body">{faq.a}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. Full-Bleed Dark Consultation Strip */}
      <section className="sd-band-cta">
        <div className="sd-wrap sd-cta-flex">
          <div className="sd-cta-text">
            <h2>{service.ctaTitle}</h2>
            <p>{service.ctaDesc}</p>
          </div>

          <div className="sd-hero-actions">
            <button
              type="button"
              onClick={() => onOpenQuote(service.heroTitle, { category: service.categoryTag })}
              className="sd-btn-amber"
            >
              <span>Request Consultation</span>
              <ArrowRight size={16} strokeWidth={1.75} />
            </button>

            <a
              href={`https://wa.me/919158658885?text=Hello%20Er.%20KS,%20I%20am%20interested%20in%20${encodeURIComponent(service.heroTitle)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="sd-btn-ghost-dark"
            >
              <PhoneCall size={16} strokeWidth={1.5} />
              <span className="sd-mono">+91 91586 58885</span>
            </a>
          </div>
        </div>
      </section>

      {/* 8. Statutory Acts + Collapsible Directory (3 visible + Show More) */}
      <section className="sd-band-tint" style={{ borderBottom: 'none' }}>
        <div className="sd-wrap">
          {service.regulatoryActs && service.regulatoryActs.length > 0 && (
            <div className="sd-reg-inline">
              <h3 className="sd-reg-inline-title">
                <Scale size={17} strokeWidth={1.5} color="#d97706" />
                <span>{service.regulatoryHeading || 'Applicable Acts & Statutory Standards'}</span>
              </h3>
              <ul className="sd-reg-cols">
                {service.regulatoryActs.map((act, i) => (
                  <li key={i}>
                    <strong>{act.title}</strong>
                    <span>{act.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {service.quickLinks && service.quickLinks.length > 0 && (
            <div style={{ marginBottom: '44px' }}>
              <div className="sd-section-head" style={{ marginBottom: '16px' }}>
                <div>
                  <span className="sd-section-kicker">PESO &amp; Allied Licensing</span>
                  <h2 className="sd-section-title" style={{ fontSize: '20px' }}>
                    {service.quickLinksHeading || 'Quick Links'}
                  </h2>
                </div>
              </div>

              <div className="sd-links-grid">
                {service.quickLinks.map((ql) => (
                  <a
                    key={ql.href + ql.label}
                    href={ql.href}
                    onClick={(e) => navigateTo(ql.href, e)}
                    className="sd-service-link-row"
                  >
                    <span>{ql.label}</span>
                    <ArrowRight size={15} strokeWidth={1.5} color="#64748b" style={{ flexShrink: 0 }} />
                  </a>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="sd-section-head" style={{ marginBottom: '16px' }}>
              <h2 className="sd-section-title" style={{ fontSize: '20px' }}>Explore All Existing Service Pages</h2>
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
                  <ArrowRight size={15} strokeWidth={1.5} color="#64748b" style={{ flexShrink: 0 }} />
                </a>
              ))}
            </div>

            {displayServiceLinks.length > 3 && (
              <div style={{ marginTop: '16px' }}>
                <button
                  type="button"
                  onClick={() => setShowAllServiceLinks((prev) => !prev)}
                  className="sd-btn-light"
                  aria-expanded={showAllServiceLinks}
                >
                  <span>
                    {showAllServiceLinks
                      ? 'Show less'
                      : `Show more (${displayServiceLinks.length - 3} more)`}
                  </span>
                  {showAllServiceLinks ? (
                    <ChevronUp size={15} strokeWidth={1.5} color="#475569" />
                  ) : (
                    <ChevronDown size={15} strokeWidth={1.5} color="#475569" />
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
