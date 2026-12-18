import React, { useState, useMemo, useEffect } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Cpu,
  Flame,
  MessageSquare,
  Phone,
  Search,
  ShieldCheck,
  X
} from 'lucide-react';
import { SERVICE_CATEGORIES, ELECTRICAL_SERVICES_LIST } from '../data/electricalServicesData';
import { LICENSE_QUICK_LINKS } from '../data/servicesDetailsData';

const HERO_SUBSTATION_IMAGE =
  'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=80';

const SHORT_CATEGORY_LABELS = {
  all: 'All Services',
  testing: 'Testing & Calibration',
  installation: 'Substation Erection',
  maintenance: 'Maintenance & AMC',
  filtration: 'Oil & OLTC',
  cable: 'HT/LT Cabling',
  safety: 'Safety & CEIG',
  contracting: 'Turnkey EPC'
};

const INSTRUMENT_SPEC_ROWS = [
  {
    code: 'INST-01',
    icon: Cpu,
    title: 'High-Speed Breaker Analyzers',
    spec: '100A / 200A DCRM',
    detail:
      'Multi-channel digital timing and dynamic contact resistance meters verifying millisecond closing/opening sync and contact bounce.'
  },
  {
    code: 'INST-02',
    icon: Flame,
    title: 'FLIR Radiometric Thermography',
    spec: 'NETA Delta-T Class',
    detail:
      'Non-contact live infrared scanning across switchboards, busbars, and cable terminations to flag loose joints before failure.'
  },
  {
    code: 'INST-03',
    icon: Activity,
    title: '100kV Automatic Oil BDV Kits',
    spec: 'IS 6792 / IEC 60156',
    detail:
      'Microprocessor breakdown voltage test sets paired with 6,000 LPH high-vacuum dehydration rigs to restore oil dielectric > 70 kV.'
  },
  {
    code: 'INST-04',
    icon: ShieldCheck,
    title: 'CEIG & DISCOM Statutory Liaisoning',
    spec: 'CEA Regs 2010 / 2023',
    detail:
      'Chartered Engineer certification, SLD verification, and energization clearances before the Chief Electrical Inspector to Government.'
  }
];

const ELECTRICAL_FAQS = [
  {
    q: 'How frequently should industrial transformer oil filtration be carried out?',
    a: 'As per IS 1866 and CBIP guidelines, transformer oil should be tested annually for Breakdown Voltage (BDV) and moisture content. If BDV falls below 40 kV for 11kV/33kV transformers or moisture exceeds 20 ppm, high-vacuum filtration is required to prevent internal flashover and insulation degradation.'
  },
  {
    q: 'What instruments and standards do you follow for High Voltage Circuit Breaker testing?',
    a: 'We deploy NABL-calibrated 100A/200A digital contact resistance meters, multi-channel circuit breaker timing analyzers, and 80kV AC Hi-Pot test sets complying with IEC 62271-100 and IS 13118. Complete timing, bounce, and dynamic resistance reports are issued.'
  },
  {
    q: 'Can you assist in statutory CEIG approval for new substation installations?',
    a: 'Yes. As Corporate Members of the Institution of Engineers (India) and registered Chartered Engineers, we prepare compliant Single Line Diagrams (SLD), verify earthing step and touch potentials, conduct pre-commissioning tests, and manage Chief Electrical Inspector (CEIG) energization filings.'
  },
  {
    q: 'Do you offer emergency mobile transformer oil filtration and repair support?',
    a: 'Yes. Our mobile high-vacuum oil dehydration plants (up to 6,000 LPH) mobilize directly to factories and substations across Rajasthan, Delhi NCR, Gujarat, and neighboring industrial belts on rapid turnaround notice.'
  }
];

export default function ElectricalServicesPage({ onOpenQuote, onNavigateHome }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeServiceId, setActiveServiceId] = useState(ELECTRICAL_SERVICES_LIST[0]?.id || null);
  const [expandedMobileId, setExpandedMobileId] = useState(ELECTRICAL_SERVICES_LIST[0]?.id || null);
  const [expandedFaq, setExpandedFaq] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.title = 'Electrical & Substation Engineering Services | KS Chartered Engineers';
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { all: ELECTRICAL_SERVICES_LIST.length };
    ELECTRICAL_SERVICES_LIST.forEach((s) => {
      counts[s.category] = (counts[s.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ELECTRICAL_SERVICES_LIST.filter((service) => {
      const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        service.title.toLowerCase().includes(q) ||
        service.shortDesc.toLowerCase().includes(q) ||
        service.standards.toLowerCase().includes(q) ||
        service.suitableFor.toLowerCase().includes(q) ||
        service.features.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeService = useMemo(() => {
    return (
      filteredServices.find((s) => s.id === activeServiceId) ||
      filteredServices[0] ||
      null
    );
  }, [filteredServices, activeServiceId]);

  useEffect(() => {
    if (filteredServices.length > 0 && !filteredServices.some((s) => s.id === expandedMobileId)) {
      setExpandedMobileId(filteredServices[0].id);
    }
  }, [filteredServices, expandedMobileId]);

  const handleRowSelect = (serviceId) => {
    setActiveServiceId(serviceId);
    setExpandedMobileId((prev) => (prev === serviceId ? null : serviceId));
  };

  const handleWhatsAppInquiry = (serviceName) => {
    const message = encodeURIComponent(
      `Hello Er. KS, I want details and a quotation for "${serviceName}".`
    );
    window.open(`https://wa.me/919158658885?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const getCategoryName = (catId) => {
    return SERVICE_CATEGORIES.find((c) => c.id === catId)?.name || 'Electrical Engineering';
  };

  return (
    <div className="es-page">
      <style>{`
        .es-page {
          --es-navy: #0b1324;
          --es-navy-raised: #131f38;
          --es-white: #ffffff;
          --es-slate: #f5f7fa;
          --es-raised: #eceff4;
          --es-ink: #111827;
          --es-secondary: #475569;
          --es-muted: #64748b;
          --es-accent: #0284c7;
          --es-accent-dark: #0369a1;
          --es-sky: #38bdf8;
          --es-hairline: rgba(17, 24, 39, 0.1);
          --es-hairline-dark: rgba(255, 255, 255, 0.14);
          --es-ease: cubic-bezier(0.22, 1, 0.36, 1);

          background: var(--es-white);
          color: var(--es-ink);
          min-height: 100vh;
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
          font-feature-settings: "cv02", "cv03", "cv04", "cv11";
          overflow-x: clip;
        }

        .es-wrap {
          max-width: 1140px;
          margin: 0 auto;
          padding-left: 24px;
          padding-right: 24px;
        }

        .es-mono {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
          font-variant-numeric: tabular-nums;
        }

        /* Top Bar */
        .es-topbar {
          background: var(--es-navy);
          border-bottom: 1px solid var(--es-hairline-dark);
          padding: 12px 0;
        }

        .es-topbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .es-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #94a3b8;
        }

        .es-breadcrumb button {
          background: none;
          border: none;
          padding: 0;
          color: #cbd5e1;
          font-size: 13px;
          cursor: pointer;
          transition: color 160ms var(--es-ease);
        }

        .es-breadcrumb button:hover {
          color: #ffffff;
        }

        .es-btn-top {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 32px;
          padding: 0 12px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid var(--es-hairline-dark);
          border-radius: 6px;
          color: #f8fafc;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 160ms var(--es-ease);
        }

        .es-btn-top:hover {
          background: rgba(255, 255, 255, 0.14);
        }

        /* 1. Asymmetric Dark Architectural Hero */
        .es-hero {
          background: var(--es-navy);
          color: #f8fafc;
          border-bottom: 1px solid var(--es-hairline-dark);
          overflow: hidden;
        }

        .es-hero-grid {
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          align-items: stretch;
          min-height: 440px;
        }

        .es-hero-copy {
          padding: 48px 40px 48px 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          z-index: 2;
        }

        .es-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          color: var(--es-sky);
          margin-bottom: 16px;
        }

        .es-eyebrow-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--es-sky);
          flex-shrink: 0;
        }

        .es-hero-title {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(32px, 3.8vw, 48px);
          font-weight: 500;
          line-height: 1.08;
          letter-spacing: -0.025em;
          color: #ffffff;
          margin: 0 0 16px 0;
        }

        .es-hero-sub {
          font-size: 16px;
          line-height: 1.6;
          color: #cbd5e1;
          max-width: 54ch;
          margin: 0 0 28px 0;
        }

        .es-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .es-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 44px;
          padding: 0 20px;
          background: var(--es-sky);
          color: var(--es-navy);
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          transition: background-color 160ms var(--es-ease), transform 140ms var(--es-ease);
        }

        .es-btn-primary:hover {
          background: #7dd3fc;
        }

        .es-btn-primary:active {
          transform: scale(0.98);
        }

        .es-btn-ghost-dark {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 44px;
          padding: 0 16px;
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
          border: 1px solid var(--es-hairline-dark);
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          transition: background-color 160ms var(--es-ease), transform 140ms var(--es-ease);
        }

        .es-btn-ghost-dark:hover {
          background: rgba(255, 255, 255, 0.14);
        }

        .es-btn-ghost-dark:active {
          transform: scale(0.98);
        }

        .es-hero-meta {
          display: grid;
          grid-template-columns: repeat(3, auto);
          justify-content: start;
          gap: 28px;
          margin-top: 28px;
          padding-top: 20px;
          border-top: 1px solid var(--es-hairline-dark);
        }

        .es-meta-label {
          display: block;
          font-size: 12px;
          color: #94a3b8;
          margin-bottom: 4px;
        }

        .es-meta-val {
          font-size: 14px;
          font-weight: 500;
          color: #f8fafc;
          text-decoration: none;
        }

        .es-hero-photo {
          position: relative;
          min-height: 360px;
          overflow: hidden;
          background: var(--es-navy-raised);
        }

        .es-hero-photo img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .es-hero-photo::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, var(--es-navy) 0%, rgba(11, 19, 36, 0.36) 32%, rgba(11, 19, 36, 0.1) 100%);
          pointer-events: none;
        }

        .es-hero-caption {
          position: absolute;
          bottom: 16px;
          right: 16px;
          z-index: 2;
          background: rgba(11, 19, 36, 0.88);
          border: 1px solid var(--es-hairline-dark);
          border-radius: 6px;
          padding: 8px 12px;
          font-size: 12px;
          color: #e2e8f0;
        }

        /* Editorial Bands */
        .es-band-white {
          background: var(--es-white);
          padding: 56px 0;
          border-bottom: 1px solid var(--es-hairline);
        }

        .es-band-slate {
          background: var(--es-slate);
          padding: 56px 0;
          border-bottom: 1px solid var(--es-hairline);
        }

        .es-section-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 24px;
        }

        .es-kicker {
          display: block;
          font-size: 12px;
          font-weight: 500;
          color: var(--es-accent-dark);
          margin-bottom: 8px;
        }

        .es-title {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(24px, 2.8vw, 32px);
          font-weight: 500;
          line-height: 1.16;
          letter-spacing: -0.02em;
          color: var(--es-ink);
          margin: 0;
        }

        .es-count-note {
          font-size: 13px;
          color: var(--es-muted);
          margin: 0;
        }

        /* 2. Quiet Filter Toolbar */
        .es-toolbar {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 28px;
        }

        .es-search-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .es-search-box {
          position: relative;
          flex: 1 1 320px;
          max-width: 440px;
        }

        .es-search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--es-muted);
          pointer-events: none;
        }

        .es-search-input {
          width: 100%;
          height: 40px;
          padding: 0 36px 0 36px;
          background: var(--es-slate);
          border: 1px solid var(--es-hairline);
          border-radius: 8px;
          font-size: 14px;
          color: var(--es-ink);
          outline: none;
          transition: border-color 160ms var(--es-ease), background-color 160ms var(--es-ease);
        }

        .es-search-input:focus {
          background: var(--es-white);
          border-color: var(--es-accent);
        }

        .es-search-clear {
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          width: 28px;
          height: 28px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: var(--es-muted);
          cursor: pointer;
          border-radius: 4px;
        }

        .es-search-clear:hover {
          color: var(--es-ink);
          background: var(--es-raised);
        }

        .es-tabs {
          display: flex;
          align-items: center;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 4px;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }

        .es-tabs::-webkit-scrollbar {
          display: none;
        }

        .es-tab {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 36px;
          padding: 0 12px;
          background: var(--es-slate);
          border: 1px solid var(--es-hairline);
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          color: var(--es-secondary);
          white-space: nowrap;
          cursor: pointer;
          flex-shrink: 0;
          transition: background-color 160ms var(--es-ease), border-color 160ms var(--es-ease), color 160ms var(--es-ease);
        }

        .es-tab:hover {
          background: var(--es-raised);
          color: var(--es-ink);
        }

        .es-tab--active {
          background: var(--es-ink);
          border-color: var(--es-ink);
          color: #ffffff;
        }

        .es-tab--active:hover {
          background: var(--es-ink);
          color: #ffffff;
        }

        .es-tab-count {
          font-size: 12px;
          opacity: 0.72;
        }

        /* 3. Master-Detail Service Index (No 20 Card Stack!) */
        .es-workbench {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 32px;
          align-items: start;
        }

        .es-index-list {
          border-top: 1px solid var(--es-hairline);
        }

        .es-index-item {
          border-bottom: 1px solid var(--es-hairline);
        }

        .es-index-trigger {
          width: 100%;
          padding: 16px 12px;
          background: transparent;
          border: none;
          border-left: 2px solid transparent;
          display: grid;
          grid-template-columns: 32px 1fr auto;
          align-items: start;
          gap: 12px;
          text-align: left;
          cursor: pointer;
          transition: background-color 140ms var(--es-ease), border-color 140ms var(--es-ease);
        }

        .es-index-trigger:hover {
          background: var(--es-slate);
        }

        .es-index-trigger--active {
          background: var(--es-slate);
          border-left-color: var(--es-accent);
        }

        .es-idx-num {
          font-size: 12px;
          color: var(--es-muted);
          padding-top: 4px;
        }

        .es-index-trigger--active .es-idx-num {
          color: var(--es-accent-dark);
          font-weight: 500;
        }

        .es-idx-title {
          display: block;
          font-size: 15px;
          font-weight: 500;
          line-height: 1.4;
          color: var(--es-ink);
          margin-bottom: 4px;
        }

        .es-idx-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px 12px;
          font-size: 12px;
          color: var(--es-muted);
        }

        .es-idx-chevron {
          color: var(--es-muted);
          padding-top: 4px;
          display: none;
          transition: transform 180ms var(--es-ease);
        }

        .es-idx-arrow {
          color: var(--es-muted);
          padding-top: 4px;
          opacity: 0;
          transition: opacity 140ms var(--es-ease);
        }

        .es-index-trigger--active .es-idx-arrow {
          opacity: 1;
          color: var(--es-accent);
        }

        /* Desktop Sticky Inspection Panel */
        .es-detail-pane {
          position: sticky;
          top: 84px;
          background: var(--es-slate);
          border: 1px solid var(--es-hairline);
          border-radius: 12px;
          overflow: hidden;
        }

        .es-detail-photo {
          position: relative;
          width: 100%;
          height: 220px;
          background: var(--es-navy);
          overflow: hidden;
        }

        .es-detail-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .es-detail-body {
          padding: 24px;
        }

        .es-detail-kicker {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          font-size: 12px;
          color: var(--es-accent-dark);
          margin-bottom: 8px;
        }

        .es-detail-title {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: 22px;
          font-weight: 500;
          line-height: 1.25;
          letter-spacing: -0.015em;
          color: var(--es-ink);
          margin: 0 0 12px 0;
        }

        .es-detail-desc {
          font-size: 14px;
          line-height: 1.65;
          color: var(--es-secondary);
          margin: 0 0 20px 0;
        }

        .es-scope-label {
          font-size: 12px;
          font-weight: 500;
          color: var(--es-muted);
          margin: 0 0 10px 0;
        }

        .es-scope-list {
          list-style: none;
          padding: 0;
          margin: 0 0 20px 0;
          border-top: 1px solid var(--es-hairline);
        }

        .es-scope-list li {
          display: grid;
          grid-template-columns: 16px 1fr;
          gap: 10px;
          align-items: start;
          padding: 10px 0;
          border-bottom: 1px solid var(--es-hairline);
          font-size: 13px;
          line-height: 1.5;
          color: var(--es-ink);
        }

        .es-suitable {
          font-size: 13px;
          line-height: 1.55;
          color: var(--es-secondary);
          padding-left: 12px;
          border-left: 2px solid var(--es-accent);
          margin-bottom: 20px;
        }

        .es-detail-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .es-btn-dark {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 40px;
          padding: 0 16px;
          background: var(--es-ink);
          color: #ffffff;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 160ms var(--es-ease), transform 140ms var(--es-ease);
        }

        .es-btn-dark:hover {
          background: #1e293b;
        }

        .es-btn-dark:active {
          transform: scale(0.98);
        }

        .es-btn-light {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 40px;
          padding: 0 14px;
          background: var(--es-white);
          color: var(--es-ink);
          border: 1px solid var(--es-hairline);
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          transition: background-color 160ms var(--es-ease);
        }

        .es-btn-light:hover {
          background: var(--es-raised);
        }

        /* Mobile Inline Accordion Drawer (Hidden on Desktop) */
        .es-mobile-drawer {
          display: none;
        }

        /* Empty State */
        .es-empty {
          padding: 40px 24px;
          border-top: 1px solid var(--es-hairline);
          border-bottom: 1px solid var(--es-hairline);
          text-align: left;
        }

        /* 4. Calibrated Testing Infrastructure (Open Architectural Ledger) */
        .es-infra-split {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 48px;
          align-items: start;
        }

        .es-infra-intro p {
          font-size: 15px;
          line-height: 1.68;
          color: var(--es-secondary);
          margin: 16px 0 24px 0;
          max-width: 44ch;
        }

        .es-spec-metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          border-top: 1px solid var(--es-hairline);
          padding-top: 20px;
        }

        .es-spec-metric-val {
          display: block;
          font-size: 18px;
          font-weight: 500;
          color: var(--es-ink);
          margin-bottom: 2px;
        }

        .es-spec-metric-lbl {
          font-size: 12px;
          color: var(--es-muted);
        }

        .es-infra-list {
          border-top: 1px solid var(--es-hairline);
        }

        .es-infra-row {
          display: grid;
          grid-template-columns: 32px 1fr;
          gap: 16px;
          padding: 20px 0;
          border-bottom: 1px solid var(--es-hairline);
        }

        .es-infra-row-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 6px;
        }

        .es-infra-row-title {
          font-size: 16px;
          font-weight: 500;
          color: var(--es-ink);
          margin: 0;
        }

        .es-infra-row-spec {
          font-size: 12px;
          color: var(--es-accent-dark);
        }

        .es-infra-row-desc {
          font-size: 14px;
          line-height: 1.6;
          color: var(--es-secondary);
          margin: 0;
        }

        /* 5. Hairline FAQ List */
        .es-faq-wrap {
          max-width: 820px;
        }

        .es-faq-row {
          border-bottom: 1px solid var(--es-hairline);
        }

        .es-faq-row:first-child {
          border-top: 1px solid var(--es-hairline);
        }

        .es-faq-trigger {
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
          font-size: 15px;
          font-weight: 500;
          line-height: 1.45;
          color: var(--es-ink);
          transition: color 160ms var(--es-ease);
        }

        .es-faq-trigger:hover {
          color: var(--es-accent-dark);
        }

        .es-faq-answer {
          padding: 0 0 18px 0;
          font-size: 14px;
          line-height: 1.68;
          color: var(--es-secondary);
          max-width: 68ch;
        }

        /* 6. Full-Width Dark Consultation Band */
        .es-band-cta {
          background: var(--es-navy);
          color: #ffffff;
          padding: 48px 0;
        }

        .es-cta-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 40px;
          align-items: start;
        }

        .es-cta-title {
          font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(22px, 2.5vw, 28px);
          font-weight: 500;
          line-height: 1.2;
          letter-spacing: -0.015em;
          color: #ffffff;
          margin: 0 0 8px 0;
        }

        .es-cta-sub {
          font-size: 15px;
          line-height: 1.6;
          color: #cbd5e1;
          max-width: 54ch;
          margin: 0 0 24px 0;
        }

        .es-cta-links {
          border-left: 1px solid var(--es-hairline-dark);
          padding-left: 32px;
        }

        .es-cta-links-head {
          font-size: 13px;
          font-weight: 500;
          color: var(--es-sky);
          margin: 0 0 12px 0;
        }

        .es-cta-links-list {
          display: grid;
          grid-template-columns: 1fr;
          border-top: 1px solid var(--es-hairline-dark);
        }

        .es-cta-link-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 10px 4px;
          border-bottom: 1px solid var(--es-hairline-dark);
          color: #e2e8f0;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          transition: color 160ms var(--es-ease), padding-left 160ms var(--es-ease);
        }

        .es-cta-link-row:hover {
          color: var(--es-sky);
          padding-left: 4px;
        }

        /* Responsive Mobile & Tablet */
        @media (max-width: 960px) {
          .es-hero-grid {
            grid-template-columns: 1fr;
            min-height: 0;
          }

          .es-hero-photo {
            min-height: 220px;
            order: -1;
            margin: 0 -24px;
          }

          .es-hero-photo::after {
            background: linear-gradient(180deg, rgba(11, 19, 36, 0.12) 0%, rgba(11, 19, 36, 0.65) 75%, var(--es-navy) 100%);
          }

          .es-hero-copy {
            padding: 24px 0 36px;
          }

          .es-workbench {
            grid-template-columns: 1fr;
          }

          .es-detail-pane,
          .es-idx-arrow {
            display: none;
          }

          .es-idx-chevron {
            display: flex;
          }

          .es-mobile-drawer {
            display: block;
            padding: 0 12px 20px 12px;
            background: var(--es-slate);
            border-left: 2px solid var(--es-accent);
          }

          .es-mobile-drawer-img {
            width: 100%;
            aspect-ratio: 16 / 9;
            object-fit: cover;
            border-radius: 8px;
            margin-bottom: 12px;
            display: block;
          }

          .es-infra-split {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .es-cta-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .es-cta-links {
            border-left: none;
            border-top: 1px solid var(--es-hairline-dark);
            padding-left: 0;
            padding-top: 24px;
          }
        }

        @media (max-width: 640px) {
          .es-wrap {
            padding-left: 16px;
            padding-right: 16px;
          }

          .es-hero-photo {
            min-height: 200px;
            margin: 0 -16px;
          }

          .es-hero-caption {
            display: none;
          }

          .es-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .es-btn-primary,
          .es-btn-ghost-dark {
            width: 100%;
          }

          .es-hero-meta {
            grid-template-columns: 1fr 1fr;
            gap: 16px;
          }

          .es-band-white,
          .es-band-slate,
          .es-band-cta {
            padding: 36px 0;
          }

          .es-index-trigger {
            padding: 14px 8px;
            grid-template-columns: 28px 1fr auto;
            gap: 10px;
          }

          .es-mobile-drawer {
            padding: 0 10px 16px 10px;
          }

          .es-detail-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .es-btn-dark,
          .es-btn-light {
            width: 100%;
          }
        }
      `}</style>

      {/* Top Breadcrumb Bar */}
      <div className="es-topbar">
        <div className="es-wrap es-topbar-inner">
          <nav className="es-breadcrumb" aria-label="Breadcrumb">
            <button type="button" onClick={onNavigateHome}>
              Home
            </button>
            <span>/</span>
            <span>Services</span>
            <span>/</span>
            <span style={{ color: '#ffffff', fontWeight: 500 }}>Electrical &amp; Substation Engineering</span>
          </nav>

          <button type="button" onClick={onNavigateHome} className="es-btn-top">
            <ArrowLeft size={14} strokeWidth={1.5} />
            <span>Back to Home</span>
          </button>
        </div>
      </div>

      {/* 1. Asymmetric Dark Architectural Hero */}
      <section className="es-hero">
        <div className="es-wrap">
          <div className="es-hero-grid">
            <div className="es-hero-copy">
              <div className="es-eyebrow">
                <span className="es-eyebrow-dot" aria-hidden="true" />
                <span>Class-A Electrical Testing &amp; Substation Division</span>
              </div>

              <h1 className="es-hero-title">
                High Voltage Testing, Transformer Care &amp; Substation EPC
              </h1>

              <p className="es-hero-sub">
                On-site breaker, transformer, relay, and earth pit testing up to 220kV alongside turnkey 11kV/33kV substation erection, 6,000 LPH mobile oil filtration, and CEIG statutory clearances.
              </p>

              <div className="es-actions">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote('Electrical & Substation Engineering Services', {
                      isElectrical: true,
                      title: 'Electrical & Substation Engineering Services'
                    })
                  }
                  className="es-btn-primary"
                >
                  <span>Request Testing Quote</span>
                  <ArrowRight size={16} strokeWidth={1.75} />
                </button>

                <button
                  type="button"
                  onClick={() => handleWhatsAppInquiry('Substation & Electrical Services')}
                  className="es-btn-ghost-dark"
                >
                  <MessageSquare size={16} strokeWidth={1.5} />
                  <span>WhatsApp Desk</span>
                </button>
              </div>

              <div className="es-hero-meta">
                <div>
                  <span className="es-meta-label">Voltage Scope</span>
                  <span className="es-meta-val es-mono">11kV – 220kV</span>
                </div>
                <div>
                  <span className="es-meta-label">Mobile Oil Rig</span>
                  <span className="es-meta-val es-mono">6,000 LPH</span>
                </div>
                <div>
                  <span className="es-meta-label">Chief Engineer Desk</span>
                  <a href="tel:+919158658885" className="es-meta-val es-mono">
                    +91 91586 58885
                  </a>
                </div>
              </div>
            </div>

            <div className="es-hero-photo">
              <img
                src={HERO_SUBSTATION_IMAGE}
                alt="High-voltage power substation transformers and switchyard lines"
                loading="eager"
                fetchPriority="high"
                width="1400"
                height="933"
                onError={(e) => {
                  e.currentTarget.src = '/slides/slide3.jpg';
                }}
              />
              <div className="es-hero-caption es-mono">
                NABL-Traceable Field Kit &bull; Pan-India Mobilization
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Service Directory (Master-Detail on Desktop, Clean Accordion on Mobile) */}
      <section className="es-band-white">
        <div className="es-wrap">
          <div className="es-section-head">
            <div>
              <span className="es-kicker es-mono">
                {`${String(ELECTRICAL_SERVICES_LIST.length).padStart(2, '0')} Field & Statutory Capabilities`}
              </span>
              <h2 className="es-title">Engineering &amp; Testing Directory</h2>
            </div>
            <p className="es-count-note es-mono">
              Showing {filteredServices.length} of {ELECTRICAL_SERVICES_LIST.length} services
            </p>
          </div>

          <div className="es-toolbar">
            <div className="es-search-row">
              <div className="es-search-box">
                <Search size={16} strokeWidth={1.5} className="es-search-icon" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by service, IS/IEC standard, or kV"
                  aria-label="Search electrical services"
                  className="es-search-input"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="es-search-clear"
                  >
                    <X size={16} strokeWidth={1.5} />
                  </button>
                )}
              </div>
            </div>

            <div className="es-tabs" role="tablist" aria-label="Filter by electrical discipline">
              {SERVICE_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                const count = categoryCounts[cat.id] || 0;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`es-tab ${isSelected ? 'es-tab--active' : ''}`}
                  >
                    <span>{SHORT_CATEGORY_LABELS[cat.id] || cat.name}</span>
                    <span className="es-tab-count es-mono">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredServices.length === 0 ? (
            <div className="es-empty">
              <h3 style={{ fontSize: '18px', fontWeight: 500, margin: '0 0 8px 0' }}>
                No matching engineering services found
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--es-secondary)', margin: '0 0 16px 0' }}>
                Try another standard code (such as IS 1866, IEC 62271, CEIG) or reset filters to view all 20 services.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="es-btn-dark"
                style={{ flex: 'none', width: 'auto' }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="es-workbench">
              {/* Left Index List (Also Serves as Mobile Hairline Accordion) */}
              <div className="es-index-list">
                {filteredServices.map((service, index) => {
                  const isDesktopActive = activeService?.id === service.id;
                  const isMobileOpen = expandedMobileId === service.id;
                  const indexCode = String(index + 1).padStart(2, '0');

                  return (
                    <div key={service.id} className="es-index-item">
                      <button
                        type="button"
                        onClick={() => handleRowSelect(service.id)}
                        aria-expanded={isMobileOpen}
                        className={`es-index-trigger ${isDesktopActive ? 'es-index-trigger--active' : ''}`}
                      >
                        <span className="es-idx-num es-mono">{indexCode}</span>

                        <div>
                          <span className="es-idx-title">{service.title}</span>
                          <span className="es-idx-meta">
                            <span>{getCategoryName(service.category)}</span>
                            <span aria-hidden="true">&bull;</span>
                            <span className="es-mono">{service.standards}</span>
                          </span>
                        </div>

                        <span className="es-idx-arrow" aria-hidden="true">
                          <ArrowRight size={16} strokeWidth={1.5} />
                        </span>

                        <span
                          className="es-idx-chevron"
                          style={{ transform: isMobileOpen ? 'rotate(180deg)' : 'none' }}
                          aria-hidden="true"
                        >
                          <ChevronDown size={16} strokeWidth={1.5} />
                        </span>
                      </button>

                      {/* Mobile Inline Detail Drawer */}
                      {isMobileOpen && (
                        <div className="es-mobile-drawer">
                          <img
                            src={service.image}
                            alt={service.title}
                            loading="lazy"
                            className="es-mobile-drawer-img"
                            onError={(e) => {
                              e.currentTarget.src = '/slides/slide3.jpg';
                            }}
                          />
                          <p className="es-detail-desc">{service.shortDesc}</p>

                          <p className="es-scope-label">Scope &amp; Deliverables</p>
                          <ul className="es-scope-list">
                            {service.features.map((feat, i) => (
                              <li key={i}>
                                <Check
                                  size={16}
                                  strokeWidth={1.5}
                                  color="#0284c7"
                                  style={{ marginTop: '2px' }}
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="es-suitable">
                            <strong style={{ color: 'var(--es-ink)', fontWeight: 500 }}>
                              Suitable for:{' '}
                            </strong>
                            {service.suitableFor}
                          </div>

                          <div className="es-detail-actions">
                            <button
                              type="button"
                              onClick={() => onOpenQuote(service.title, { isElectrical: true, ...service })}
                              className="es-btn-dark"
                            >
                              <span>Request Service Quote</span>
                              <ArrowRight size={16} strokeWidth={1.5} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleWhatsAppInquiry(service.title)}
                              className="es-btn-light"
                            >
                              <MessageSquare size={16} strokeWidth={1.5} />
                              <span>WhatsApp</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right Sticky Detail Inspection Panel (Desktop >= 960px) */}
              {activeService && (
                <aside className="es-detail-pane" aria-label="Selected electrical service specification">
                  <div className="es-detail-photo">
                    <img
                      src={activeService.image}
                      alt={activeService.title}
                      onError={(e) => {
                        e.currentTarget.src = '/slides/slide3.jpg';
                      }}
                    />
                  </div>

                  <div className="es-detail-body">
                    <div className="es-detail-kicker">
                      <span>{activeService.badge}</span>
                      <span className="es-mono" style={{ color: 'var(--es-muted)' }}>
                        {activeService.standards}
                      </span>
                    </div>

                    <h3 className="es-detail-title">{activeService.title}</h3>
                    <p className="es-detail-desc">{activeService.shortDesc}</p>

                    <p className="es-scope-label">Scope &amp; Deliverables</p>
                    <ul className="es-scope-list">
                      {activeService.features.map((feat, idx) => (
                        <li key={idx}>
                          <Check
                            size={16}
                            strokeWidth={1.5}
                            color="#0284c7"
                            style={{ marginTop: '2px' }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="es-suitable">
                      <strong style={{ color: 'var(--es-ink)', fontWeight: 500 }}>
                        Suitable for:{' '}
                      </strong>
                      {activeService.suitableFor}
                    </div>

                    <div className="es-detail-actions">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenQuote(activeService.title, { isElectrical: true, ...activeService })
                        }
                        className="es-btn-dark"
                      >
                        <span>Request Service Quote</span>
                        <ArrowRight size={16} strokeWidth={1.5} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleWhatsAppInquiry(activeService.title)}
                        className="es-btn-light"
                      >
                        <MessageSquare size={16} strokeWidth={1.5} />
                        <span>WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </aside>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 3. Calibrated Testing Infrastructure (Open Architectural Ledger — Zero Card Boxes) */}
      <section className="es-band-slate">
        <div className="es-wrap">
          <div className="es-infra-split">
            <div className="es-infra-intro">
              <span className="es-kicker">Testing Infrastructure</span>
              <h2 className="es-title">Calibrated Field Instruments &amp; Statutory Rigor</h2>
              <p>
                Every on-site test is carried out with NABL-calibrated field instrumentation conforming to Indian Electricity Rules, CEA Safety Regulations, and IEC/IEEE test procedures.
              </p>

              <div className="es-spec-metrics">
                <div>
                  <span className="es-spec-metric-val es-mono">220 kV</span>
                  <span className="es-spec-metric-lbl">Switchgear &amp; relay limit</span>
                </div>
                <div>
                  <span className="es-spec-metric-val es-mono">&gt; 70 kV</span>
                  <span className="es-spec-metric-lbl">Post-filtration oil BDV</span>
                </div>
                <div>
                  <span className="es-spec-metric-val es-mono">&lt; 1.0 Ohm</span>
                  <span className="es-spec-metric-lbl">Substation earth pit target</span>
                </div>
                <div>
                  <span className="es-spec-metric-val es-mono">CEIG / CEA</span>
                  <span className="es-spec-metric-lbl">Statutory sign-off</span>
                </div>
              </div>
            </div>

            <div className="es-infra-list">
              {INSTRUMENT_SPEC_ROWS.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div key={item.code} className="es-infra-row">
                    <div style={{ paddingTop: '2px' }}>
                      <IconComponent size={18} strokeWidth={1.5} color="#0284c7" />
                    </div>
                    <div>
                      <div className="es-infra-row-head">
                        <h3 className="es-infra-row-title">{item.title}</h3>
                        <span className="es-infra-row-spec es-mono">{item.spec}</span>
                      </div>
                      <p className="es-infra-row-desc">{item.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Hairline FAQ Accordion */}
      <section className="es-band-white">
        <div className="es-wrap">
          <div className="es-faq-wrap">
            <span className="es-kicker">Technical Clarifications</span>
            <h2 className="es-title" style={{ marginBottom: '24px' }}>
              Frequently Asked Questions
            </h2>

            <div>
              {ELECTRICAL_FAQS.map((faq, idx) => {
                const isOpen = expandedFaq === idx;
                return (
                  <div key={idx} className="es-faq-row">
                    <button
                      type="button"
                      onClick={() => setExpandedFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="es-faq-trigger"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={16}
                        strokeWidth={1.5}
                        color="#64748b"
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'none',
                          transition: 'transform 180ms var(--es-ease)',
                          flexShrink: 0
                        }}
                      />
                    </button>

                    {isOpen && <div className="es-faq-answer">{faq.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Full-Width Dark Consultation Strip */}
      <section className="es-band-cta">
        <div className="es-wrap es-cta-grid">
          <div>
            <h2 className="es-cta-title">
              Need Substation Testing, Overhauling, or CEIG Clearance?
            </h2>
            <p className="es-cta-sub">
              Connect directly with Er. KS (B.Tech IIT Roorkee, CEng MIE) for mobilization timelines, technical feasibility, and pan-India quotations.
            </p>

            <div className="es-actions">
              <button
                type="button"
                onClick={() =>
                  onOpenQuote('Turnkey Electrical & Substation Inquiry', {
                    isElectrical: true,
                    title: 'Turnkey Electrical & Substation Inquiry'
                  })
                }
                className="es-btn-primary"
              >
                <span>Request Fast Quote</span>
                <ArrowRight size={16} strokeWidth={1.75} />
              </button>

              <a href="tel:+919158658885" className="es-btn-ghost-dark">
                <Phone size={16} strokeWidth={1.5} />
                <span className="es-mono">+91 91586 58885</span>
              </a>
            </div>
          </div>

          <aside className="es-cta-links" aria-label="PESO and statutory license quick links">
            <h3 className="es-cta-links-head">Quick Links &bull; Statutory Licensing</h3>
            <div className="es-cta-links-list">
              {LICENSE_QUICK_LINKS.map((item) => (
                <a key={item.href} href={item.href} className="es-cta-link-row">
                  <span>{item.label}</span>
                  <ArrowRight size={15} strokeWidth={1.5} color="#94a3b8" style={{ flexShrink: 0 }} />
                </a>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
