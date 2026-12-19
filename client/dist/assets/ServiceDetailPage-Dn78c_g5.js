import{g as P,j as e}from"./index-CJphZjN_.js";import{a as p,q as h,ad as k,m as t,t as N,D as S,ae as x,l as g,u as C,e as z,a5 as D,a1 as F,af as L,ag as q,c as H,f as M,a9 as O,ah as R,b as A,z as G,ai as V,T as J,d as $,B as U,a7 as _,aj as K,ak as Q,J as Z,al as X,am as Y,w as ee,A as se,an as ae,ao as ie,a3 as re,Y as te,ap as de,aq as ne,ar as le,as as oe,S as ce,at as pe,C as he,au as xe,F as ge,av as me,aw as fe,H as be,ac as ve,ax as ue,ay as je,W as ye,az as we,Z as ke}from"./icons-BdCu8waJ.js";import"./react-vendor-DY6iqWQq.js";const Ne={Zap:ke,Boxes:we,Wrench:ye,Warehouse:je,HeartPulse:ue,Users:ve,AlertTriangle:be,Server:fe,ShieldAlert:me,Flame:ge,Unlink:xe,Cpu:he,Wind:pe,ShieldCheck:ce,Droplet:oe,CloudRain:le,Gauge:ne,Bell:de,Eye:te,Lightbulb:re,DoorOpen:ie,Link:ae,Scale:z,Activity:se,Layers:ee,Cog:Y,Volume2:X,Lock:Z,CheckCircle:Q,Check:S,Calendar:K,Building:_,Building2:U,Landmark:$,TrendingUp:J,HardHat:V,FileText:G,FileCheck2:A,FileSpreadsheet:R,Compass:O,Sun:M,Award:H,ArrowRight:t,ArrowLeft:h,PhoneCall:C,MessageSquare:N,Share2:k,Camera:q,Laptop:L,GraduationCap:F,Factory:D,ChevronUp:x,ChevronDown:g},Se=[{href:"/registered-valuers",code:"registered-valuers",label:"Registered Valuers (IBBI & Sec 34 AB)"},{href:"/chartered-engineer",code:"chartered-engineer-certification",label:"Chartered Engineer Certification & DGFT"},{href:"/electrical-services",code:"electrical-services",label:"Electrical & Substation Engineering"},{href:"/fabrication-services",code:"fabrication-services",label:"Industrial Fabrication & PEB Sheds"},{href:"/solar-structural-analysis",code:"solar-structural-analysis",label:"Solar Structural Analysis & MMS"},{href:"/oil-gas-pipeline-stress-analysis",code:"oil-gas-pipeline-stress-analysis",label:"Oil & Gas Pipeline Stress Analysis"},{href:"/ceig-approval",code:"ceig-approval-consultancy",label:"CEIG Approval & Electrical Inspection"},{href:"/fire-safety-audit",code:"fire-safety-audit",label:"Fire Safety Audit & Fire NOC"},{href:"/third-party-inspection",code:"third-party-audit-inspection",label:"Third-Party Audit & Inspection (TPI)"},{href:"/autocad-drafting",code:"autocad-electrical-drafting",label:"AutoCAD 2D Electrical Drafting"},{href:"/safety-energy-audits",code:"safety-energy-audits",label:"Industrial Safety & BEE Energy Audits"},{href:"/plant-capacity-certificate",code:"plant-capacity-certificate",label:"Plant Production Capacity Certificate"},{href:"/machinery-valuation",code:"plant-machinery-valuation",label:"Plant & Machinery Valuation"},{href:"/property-valuation",code:"property-land-valuation",label:"Property & Land Valuation"},{href:"/bank-valuation",code:"bank-mortgage-valuation",label:"Bank Loan & Mortgage Valuation"},{href:"/tax-valuation",code:"statutory-tax-valuation",label:"Capital Gains Tax & 50C Valuation"},{href:"/ibc-valuation",code:"ibc-nclt-corporate-valuation",label:"IBC 2016 & NCLT Asset Valuation"},{href:"/fssai",code:"fssai-compliance-services",label:"FSSAI Regulatory Advisory"},{href:"/government-subsidies",code:"government-subsidies",label:"MSME Subsidies & Government Grants"},{href:"/business-loans",code:"business-loans",label:"Business & Machinery Loans (CGTMSE)"}],r=l=>String(l+1).padStart(2,"0");function Te({slug:l,onOpenQuote:m,onNavigateHome:f,onNavigateService:b}){const[T,v]=p.useState(!1),[B,u]=p.useState(null),[o,j]=p.useState(!1),s=P(l);p.useEffect(()=>{window.scrollTo({top:0,left:0,behavior:"instant"}),u(null),j(!1),s&&(document.title=`${s.fullTitle||s.heroTitle} | KS Chartered Engineers`)},[l,s]);const E=a=>{u(i=>i===a?null:a)},I=()=>{navigator.clipboard&&(navigator.clipboard.writeText(window.location.href),v(!0),setTimeout(()=>v(!1),2500))},d=(a,i)=>{i&&(i.preventDefault(),i.stopPropagation()),window.history.pushState({},"",a),b?b(a):window.dispatchEvent(new PopStateEvent("popstate")),window.scrollTo({top:0,left:0,behavior:"smooth"})},y=(a,i=18,n="#4b5565")=>{const W=Ne[a]||A;return e.jsx(W,{size:i,strokeWidth:1.5,color:n})};if(!s)return e.jsx("div",{style:{minHeight:"70vh",background:"#f5f7fa",color:"#111827",padding:"96px 24px",textAlign:"center"},children:e.jsxs("div",{style:{maxWidth:"520px",margin:"0 auto"},children:[e.jsx("h1",{style:{fontSize:"26px",fontWeight:600,marginBottom:"8px",letterSpacing:"-0.02em"},children:"Service Not Found"}),e.jsx("p",{style:{color:"#4b5565",fontSize:"15px",marginBottom:"24px",lineHeight:1.6},children:"The requested engineering service page could not be located."}),e.jsxs("div",{style:{display:"flex",gap:"12px",justifyContent:"center",flexWrap:"wrap"},children:[e.jsxs("button",{onClick:a=>d("/services",a),style:{display:"inline-flex",alignItems:"center",gap:"8px",padding:"10px 18px",borderRadius:"8px",background:"#111827",color:"#ffffff",border:"none",fontSize:"14px",fontWeight:500,cursor:"pointer"},children:[e.jsx(h,{size:16,strokeWidth:1.5}),e.jsx("span",{children:"View All Services"})]}),e.jsx("button",{onClick:f,style:{padding:"10px 18px",borderRadius:"8px",background:"#e2e6ee",color:"#111827",border:"none",fontSize:"14px",fontWeight:500,cursor:"pointer"},children:"Back to Home"})]})]})});const c=Se.filter(a=>a.code!==s.code),w=Array.isArray(s.grid4ACards)&&s.grid4ACards.some(a=>!!a.image);return e.jsxs("div",{className:"sd-page",children:[e.jsx("style",{children:`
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
      `}),e.jsx("div",{className:"sd-topbar",children:e.jsxs("div",{className:"sd-wrap sd-topbar-inner",children:[e.jsxs("nav",{className:"sd-breadcrumb","aria-label":"Breadcrumb",children:[e.jsx("a",{href:"/",onClick:a=>{a.preventDefault(),f()},children:"Home"}),e.jsx("span",{children:"/"}),e.jsx("a",{href:"/services",onClick:a=>d("/services",a),children:"Services"}),e.jsx("span",{children:"/"}),e.jsx("span",{style:{color:"#ffffff",fontWeight:500},children:s.heroTitle})]}),e.jsxs("div",{className:"sd-topbar-actions",children:[e.jsxs("button",{onClick:I,className:"sd-btn-top",type:"button",children:[e.jsx(k,{size:13,strokeWidth:1.5}),e.jsx("span",{children:T?"Copied":"Share"})]}),e.jsxs("a",{href:"/services",onClick:a=>d("/services",a),className:"sd-btn-top",children:[e.jsx(h,{size:13,strokeWidth:1.5}),e.jsx("span",{children:"All Services"})]})]})]})}),e.jsx("section",{className:"sd-hero",children:e.jsx("div",{className:"sd-wrap",children:e.jsxs("div",{className:s.heroImage?"sd-hero-grid":"",children:[e.jsxs("div",{className:s.heroImage?"sd-hero-copy":"sd-hero-copy sd-hero-copy--solo",children:[e.jsxs("div",{className:"sd-eyebrow",children:[e.jsx("span",{className:"sd-eyebrow-dot","aria-hidden":"true"}),e.jsx("span",{children:s.categoryTag})]}),e.jsx("h1",{className:"sd-hero-title",children:s.heroTitle}),e.jsx("p",{className:"sd-hero-sub",children:s.heroSubtitle}),e.jsxs("div",{className:"sd-hero-actions",children:[e.jsxs("button",{type:"button",onClick:()=>m(s.heroTitle,{category:s.categoryTag}),className:"sd-btn-amber",children:[e.jsx("span",{children:"Request Consultation"}),e.jsx(t,{size:16,strokeWidth:1.75})]}),e.jsxs("a",{href:`https://wa.me/919158658885?text=Hello%20Er.%20KS,%20I%20am%20interested%20in%20${encodeURIComponent(s.heroTitle)}`,target:"_blank",rel:"noopener noreferrer",className:"sd-btn-ghost-dark",children:[e.jsx(N,{size:16,strokeWidth:1.5}),e.jsx("span",{children:"WhatsApp Expert"})]})]}),e.jsxs("div",{className:"sd-hero-meta",children:[e.jsxs("div",{children:[e.jsx("span",{className:"sd-hero-meta-label",children:"Jurisdiction"}),e.jsx("span",{className:"sd-hero-meta-val",children:s.jurisdiction||"Jaipur HQ & Pan-India"})]}),s.turnaround&&e.jsxs("div",{children:[e.jsx("span",{className:"sd-hero-meta-label",children:"Typical Timeline"}),e.jsx("span",{className:"sd-hero-meta-val sd-mono",children:s.turnaround})]}),e.jsxs("div",{children:[e.jsx("span",{className:"sd-hero-meta-label",children:"Direct Desk"}),e.jsx("span",{className:"sd-hero-meta-val sd-mono",children:"+91 91586 58885"})]})]})]}),s.heroImage&&e.jsx("div",{className:`sd-hero-photo ${s.heroBannerMode==="framed"?"sd-hero-photo--framed":""}`,children:e.jsx("img",{src:s.heroImage,alt:s.heroImageAlt||s.heroTitle,loading:"eager",fetchPriority:"high",width:"1440",height:"900"})})]})})}),e.jsx("section",{className:"sd-band-white",children:e.jsx("div",{className:"sd-wrap",children:e.jsxs("div",{className:"sd-overview-split",children:[e.jsxs("div",{children:[e.jsx("span",{className:"sd-section-kicker",children:s.whatIsHeading}),e.jsx("h2",{className:"sd-section-title",style:{marginBottom:"18px"},children:s.fullTitle}),e.jsx("p",{className:"sd-prose",children:s.lead}),e.jsx("p",{className:"sd-prose",children:s.whatIs})]}),e.jsxs("aside",{className:"sd-spec-column","aria-label":"Consultancy Overview",children:[e.jsxs("div",{className:"sd-spec-row",children:[e.jsx("span",{className:"sd-spec-label",children:"Principal Engineer"}),e.jsx("span",{className:"sd-spec-val",children:"Er. KS, B.Tech (IIT Roorkee), CEng (India) MIE"})]}),e.jsxs("div",{className:"sd-spec-row",children:[e.jsx("span",{className:"sd-spec-label",children:"Statutory Scope"}),e.jsx("span",{className:"sd-spec-val",children:s.categoryTag})]}),e.jsxs("div",{className:"sd-spec-row",children:[e.jsx("span",{className:"sd-spec-label",children:"Documentation"}),e.jsx("span",{className:"sd-spec-val sd-mono",children:s.deliverables?`${s.deliverables.length} Deliverables`:"End-to-End Dossier"})]}),e.jsxs("div",{className:"sd-spec-row",children:[e.jsx("span",{className:"sd-spec-label",children:"Direct Line"}),e.jsx("a",{href:"tel:+919158658885",className:"sd-spec-val sd-mono",style:{color:"var(--sd-accent)",textDecoration:"none"},children:"+91 91586 58885"})]})]})]})})}),s.grid4ACards&&s.grid4ACards.length>0&&e.jsx("section",{className:"sd-band-tint",children:e.jsxs("div",{className:"sd-wrap",children:[e.jsxs("div",{className:"sd-section-head",children:[e.jsxs("div",{children:[e.jsx("span",{className:"sd-section-kicker sd-mono",children:`${r(s.grid4ACards.length-1)} Regulatory Categories`}),e.jsx("h2",{className:"sd-section-title",children:s.grid4AHeading})]}),w&&e.jsx("span",{className:"sd-swipe-hint",children:"Swipe to explore →"})]}),w?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"sd-showcase-grid",children:s.grid4ACards.map((a,i)=>e.jsxs("article",{className:"sd-showcase-item",children:[a.image&&e.jsx("div",{className:"sd-showcase-img",children:e.jsx("img",{src:a.image,alt:a.imageAlt||a.title,loading:"lazy",width:"960",height:"600"})}),e.jsxs("div",{className:"sd-showcase-meta",children:[e.jsx("span",{className:"sd-showcase-rule sd-mono",children:a.meta||s.categoryTag}),e.jsx("span",{className:"sd-showcase-idx sd-mono",children:r(i)})]}),e.jsx("h3",{className:"sd-showcase-title",children:a.title}),e.jsx("p",{className:"sd-showcase-desc",children:a.desc})]},i))}),s.auxiliaryServices&&s.auxiliaryServices.length>0&&e.jsx("div",{className:"sd-allied-strip",children:s.auxiliaryServices.map((a,i)=>e.jsxs("div",{className:"sd-allied-col",children:[e.jsx("h3",{children:a.title}),e.jsx("p",{children:a.desc})]},i))})]}):e.jsx("div",{className:"sd-flat-grid",children:s.grid4ACards.map((a,i)=>e.jsxs("div",{className:"sd-flat-row",children:[e.jsx("span",{className:"sd-step-num sd-mono",style:{paddingTop:"2px"},children:r(i)}),e.jsxs("div",{children:[e.jsx("h3",{className:"sd-step-title",children:a.title}),e.jsx("p",{className:"sd-step-desc",children:a.desc})]})]},i))})]})}),s.grid3Cards&&s.grid3Cards.length>0&&e.jsx("section",{className:"sd-band-white",children:e.jsxs("div",{className:"sd-wrap",children:[e.jsxs("div",{className:"sd-section-head",children:[e.jsxs("div",{children:[e.jsx("span",{className:"sd-section-kicker",children:"Workflow & Scope"}),e.jsx("h2",{className:"sd-section-title",children:s.grid3Heading})]}),e.jsx("p",{className:"sd-section-note",children:"End-to-end statutory support"})]}),e.jsx("div",{className:"sd-steps-grid",children:s.grid3Cards.map((a,i)=>e.jsxs("div",{className:"sd-step-item",children:[e.jsxs("div",{className:"sd-step-top",children:[e.jsx("span",{className:"sd-step-num sd-mono",children:r(i)}),y(a.icon,18,"#64748b")]}),e.jsx("h3",{className:"sd-step-title",children:a.title}),e.jsx("p",{className:"sd-step-desc",children:a.desc})]},i))})]})}),s.grid4BCards&&s.grid4BCards.length>0&&e.jsx("section",{className:"sd-band-tint",children:e.jsxs("div",{className:"sd-wrap",children:[e.jsx("div",{className:"sd-section-head",children:e.jsx("h2",{className:"sd-section-title",children:s.grid4BHeading})}),e.jsx("div",{className:"sd-flat-grid",children:s.grid4BCards.map((a,i)=>e.jsxs("div",{className:"sd-flat-row",children:[e.jsx("span",{className:"sd-step-num sd-mono",style:{paddingTop:"2px"},children:r(i)}),e.jsxs("div",{children:[e.jsx("h3",{className:"sd-step-title",children:a.title}),e.jsx("p",{className:"sd-step-desc",children:a.desc})]})]},i))})]})}),s.grid4CCards&&s.grid4CCards.length>0&&e.jsx("section",{className:"sd-band-white",children:e.jsxs("div",{className:"sd-wrap",children:[e.jsx("div",{className:"sd-section-head",children:e.jsxs("div",{children:[e.jsx("h2",{className:"sd-section-title",children:s.grid4CHeading}),s.grid4CSubtitle&&e.jsx("p",{className:"sd-section-note",style:{marginTop:"6px"},children:s.grid4CSubtitle})]})}),e.jsx("div",{className:"sd-flat-grid",children:s.grid4CCards.map((a,i)=>e.jsxs("div",{className:"sd-flat-row",children:[e.jsx("span",{className:"sd-step-num sd-mono",style:{paddingTop:"2px"},children:r(i)}),e.jsxs("div",{children:[e.jsx("h3",{className:"sd-step-title",children:a.title}),e.jsx("p",{className:"sd-step-desc",children:a.desc})]})]},i))})]})}),(s.deliverables&&s.deliverables.length>0||s.industries&&s.industries.length>0)&&e.jsx("section",{className:"sd-band-tint",children:e.jsx("div",{className:"sd-wrap",children:e.jsxs("div",{className:"sd-deliv-split",children:[s.deliverables&&s.deliverables.length>0&&e.jsxs("div",{children:[e.jsx("span",{className:"sd-section-kicker sd-mono",children:`${s.deliverables.length} Included Deliverables`}),e.jsxs("h2",{className:"sd-section-title",style:{marginBottom:"20px"},children:[s.heroTitle," Deliverables"]}),e.jsx("ul",{className:"sd-checklist",children:s.deliverables.map((a,i)=>e.jsxs("li",{children:[e.jsx("span",{className:"sd-check-icon","aria-hidden":"true",children:e.jsx(S,{size:13,strokeWidth:2,color:"#16a34a"})}),e.jsx("span",{children:a})]},i))})]}),s.industries&&s.industries.length>0&&e.jsxs("div",{children:[e.jsx("span",{className:"sd-section-kicker",children:"Sectors & Facilities"}),e.jsx("h2",{className:"sd-section-title",style:{marginBottom:"20px"},children:"Industries We Serve"}),e.jsx("div",{className:"sd-chip-wrap",children:s.industries.map((a,i)=>e.jsxs("span",{className:"sd-industry-chip",children:[y(a.icon,16,"#475569"),e.jsx("span",{children:a.name})]},i))})]})]})})}),s.faqs&&s.faqs.length>0&&e.jsx("section",{className:"sd-band-white",children:e.jsx("div",{className:"sd-wrap",children:e.jsxs("div",{className:"sd-faq-wrap",children:[e.jsx("div",{className:"sd-section-head",style:{marginBottom:"20px"},children:e.jsxs("div",{children:[e.jsx("span",{className:"sd-section-kicker",children:"Clarifications"}),e.jsx("h2",{className:"sd-section-title",children:"Frequently Asked Questions"})]})}),e.jsx("div",{children:s.faqs.map((a,i)=>{const n=B===i;return e.jsxs("div",{className:"sd-faq-row",children:[e.jsxs("button",{type:"button",className:"sd-faq-trigger",onClick:()=>E(i),"aria-expanded":n,children:[e.jsx("span",{children:a.q}),n?e.jsx(x,{size:18,strokeWidth:1.5,color:"#d97706",style:{flexShrink:0}}):e.jsx(g,{size:18,strokeWidth:1.5,color:"#64748b",style:{flexShrink:0}})]}),n&&e.jsx("div",{className:"sd-faq-body",children:a.a})]},i)})})]})})}),e.jsx("section",{className:"sd-band-cta",children:e.jsxs("div",{className:"sd-wrap sd-cta-flex",children:[e.jsxs("div",{className:"sd-cta-text",children:[e.jsx("h2",{children:s.ctaTitle}),e.jsx("p",{children:s.ctaDesc})]}),e.jsxs("div",{className:"sd-hero-actions",children:[e.jsxs("button",{type:"button",onClick:()=>m(s.heroTitle,{category:s.categoryTag}),className:"sd-btn-amber",children:[e.jsx("span",{children:"Request Consultation"}),e.jsx(t,{size:16,strokeWidth:1.75})]}),e.jsxs("a",{href:`https://wa.me/919158658885?text=Hello%20Er.%20KS,%20I%20am%20interested%20in%20${encodeURIComponent(s.heroTitle)}`,target:"_blank",rel:"noopener noreferrer",className:"sd-btn-ghost-dark",children:[e.jsx(C,{size:16,strokeWidth:1.5}),e.jsx("span",{className:"sd-mono",children:"+91 91586 58885"})]})]})]})}),e.jsx("section",{className:"sd-band-tint",style:{borderBottom:"none"},children:e.jsxs("div",{className:"sd-wrap",children:[s.regulatoryActs&&s.regulatoryActs.length>0&&e.jsxs("div",{className:"sd-reg-inline",children:[e.jsxs("h3",{className:"sd-reg-inline-title",children:[e.jsx(z,{size:17,strokeWidth:1.5,color:"#d97706"}),e.jsx("span",{children:s.regulatoryHeading||"Applicable Acts & Statutory Standards"})]}),e.jsx("ul",{className:"sd-reg-cols",children:s.regulatoryActs.map((a,i)=>e.jsxs("li",{children:[e.jsx("strong",{children:a.title}),e.jsx("span",{children:a.desc})]},i))})]}),s.quickLinks&&s.quickLinks.length>0&&e.jsxs("div",{style:{marginBottom:"44px"},children:[e.jsx("div",{className:"sd-section-head",style:{marginBottom:"16px"},children:e.jsxs("div",{children:[e.jsx("span",{className:"sd-section-kicker",children:"PESO & Allied Licensing"}),e.jsx("h2",{className:"sd-section-title",style:{fontSize:"20px"},children:s.quickLinksHeading||"Quick Links"})]})}),e.jsx("div",{className:"sd-links-grid",children:s.quickLinks.map(a=>e.jsxs("a",{href:a.href,onClick:i=>d(a.href,i),className:"sd-service-link-row",children:[e.jsx("span",{children:a.label}),e.jsx(t,{size:15,strokeWidth:1.5,color:"#64748b",style:{flexShrink:0}})]},a.href+a.label))})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"sd-section-head",style:{marginBottom:"16px"},children:[e.jsx("h2",{className:"sd-section-title",style:{fontSize:"20px"},children:"Explore All Existing Service Pages"}),e.jsxs("a",{href:"/services",onClick:a=>d("/services",a),className:"sd-all-services-link",children:[e.jsx("span",{children:"View all 24 services"}),e.jsx(t,{size:15,strokeWidth:1.5})]})]}),e.jsx("div",{className:"sd-links-grid",children:(o?c:c.slice(0,3)).map(a=>e.jsxs("a",{href:a.href,className:"sd-service-link-row",children:[e.jsx("span",{children:a.label}),e.jsx(t,{size:15,strokeWidth:1.5,color:"#64748b",style:{flexShrink:0}})]},a.href))}),c.length>3&&e.jsx("div",{style:{marginTop:"16px"},children:e.jsxs("button",{type:"button",onClick:()=>j(a=>!a),className:"sd-btn-light","aria-expanded":o,children:[e.jsx("span",{children:o?"Show less":`Show more (${c.length-3} more)`}),o?e.jsx(x,{size:15,strokeWidth:1.5,color:"#475569"}):e.jsx(g,{size:15,strokeWidth:1.5,color:"#475569"})]})})]})]})})]})}export{Te as default};
