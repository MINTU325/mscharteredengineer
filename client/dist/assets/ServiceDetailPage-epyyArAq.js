import{g as F,j as e,S as b}from"./index-X2s4LBlW.js";import{a as c,z as u,q as p,ad as v,k as o,t as j,D as y,ae as N,C as k,u as w,e as C,S,a5 as H,a1 as P,af as L,ag as O,A as J,h as $,a9 as M,ah as U,F as z,ai as _,T as G,d as K,B as Q,a7 as V,aj as Z,ak as Y,J as X,al as ee,am as se,w as ae,i as re,an as ie,ao as de,a3 as ne,Y as te,ap as le,aq as oe,ar as ce,as as pe,at as xe,f as he,au as me,j as ge,av as fe,aw as be,H as ue,ac as ve,ax as je,ay as ye,W as Ne,az as ke,Z as we}from"./icons-Dtw_tDhO.js";import"./react-vendor-Dh0PXM5t.js";const Ce={Zap:we,Boxes:ke,Wrench:Ne,Warehouse:ye,HeartPulse:je,Users:ve,AlertTriangle:ue,Server:be,ShieldAlert:fe,Flame:ge,Unlink:me,Cpu:he,Wind:xe,ShieldCheck:S,Droplet:pe,CloudRain:ce,Gauge:oe,Bell:le,Eye:te,Lightbulb:ne,DoorOpen:de,Link:ie,Scale:C,Activity:re,Layers:ae,Cog:se,Volume2:ee,Lock:X,CheckCircle:Y,Check:y,Calendar:Z,Building:V,Building2:Q,Landmark:K,TrendingUp:G,HardHat:_,FileText:u,FileCheck2:z,FileSpreadsheet:U,Compass:M,Sun:$,Award:J,ArrowRight:o,ArrowLeft:p,PhoneCall:w,MessageSquare:j,Share2:v,Camera:O,Laptop:L,GraduationCap:P,Factory:H,ChevronUp:N,ChevronDown:k},i=t=>String(t+1).padStart(2,"0");function Te({slug:t,onOpenQuote:x,onNavigateHome:h,onNavigateService:m}){const[A,g]=c.useState(!1),[T,q]=c.useState({0:!0}),s=F(t);c.useEffect(()=>{window.scrollTo({top:0,left:0,behavior:"instant"}),s&&(document.title=`${s.fullTitle||s.heroTitle} | KS Chartered Engineers`)},[t,s]);const W=a=>{q(r=>({...r,[a]:r[a]===!1}))},I=()=>{navigator.clipboard&&(navigator.clipboard.writeText(window.location.href),g(!0),setTimeout(()=>g(!1),2500))},l=(a,r)=>{r&&(r.preventDefault(),r.stopPropagation()),window.history.pushState({},"",a),m?m(a):window.dispatchEvent(new PopStateEvent("popstate")),window.scrollTo({top:0,left:0,behavior:"smooth"})},d=(a,r=18,n="#4b5565")=>{const R=Ce[a]||z;return e.jsx(R,{size:r,strokeWidth:1.5,color:n})};if(!s)return e.jsx("div",{style:{minHeight:"70vh",background:"#f5f7fa",color:"#111827",padding:"96px 24px",textAlign:"center"},children:e.jsxs("div",{style:{maxWidth:"520px",margin:"0 auto",background:"#ffffff",border:"1px solid rgba(17, 24, 39, 0.08)",borderRadius:"16px",padding:"32px"},children:[e.jsx("div",{style:{width:"40px",height:"40px",borderRadius:"8px",background:"#eceff4",border:"1px solid rgba(17, 24, 39, 0.08)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"},children:e.jsx(u,{size:18,strokeWidth:1.5,color:"#4b5565"})}),e.jsx("h1",{style:{fontSize:"24px",fontWeight:500,marginBottom:"8px",letterSpacing:"-0.015em"},children:"Service Not Found"}),e.jsx("p",{style:{color:"#4b5565",fontSize:"14px",marginBottom:"24px",lineHeight:1.6},children:"The requested engineering service page could not be located."}),e.jsxs("div",{style:{display:"flex",gap:"12px",justifyContent:"center",flexWrap:"wrap"},children:[e.jsxs("button",{onClick:a=>l("/services",a),style:{display:"inline-flex",alignItems:"center",gap:"8px",padding:"10px 16px",borderRadius:"8px",background:"#111827",color:"#ffffff",border:"none",fontSize:"14px",fontWeight:500,cursor:"pointer"},children:[e.jsx(p,{size:16,strokeWidth:1.5}),e.jsx("span",{children:"View All Services"})]}),e.jsx("button",{onClick:h,style:{padding:"10px 16px",borderRadius:"8px",background:"#eceff4",color:"#111827",border:"1px solid rgba(17, 24, 39, 0.08)",fontSize:"14px",fontWeight:500,cursor:"pointer"},children:"Back to Home"})]})]})});const f=(s.relatedSlugs||[]).map(a=>b[a]).filter(Boolean),B=Object.values(b).filter(a=>a.code!==s.code).slice(0,4),D=f.length>0?f:B,E=Array.isArray(s.grid4ACards)&&s.grid4ACards.some(a=>!!a.image);return e.jsxs("div",{className:"sd-page",children:[e.jsx("style",{children:`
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

        /* Related Services */
        .sd-rel-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .sd-rel-card {
          background: var(--sd-card);
          border: 1px solid var(--sd-hairline);
          border-radius: 12px;
          padding: 20px;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 16px;
          transition: border-color 160ms var(--sd-ease), box-shadow 160ms var(--sd-ease);
        }

        .sd-rel-card:hover {
          border-color: var(--sd-hairline-strong);
          box-shadow: 0 4px 12px rgba(17, 24, 39, 0.05);
        }

        .sd-rel-title {
          font-size: 15px;
          font-weight: 500;
          color: var(--sd-ink);
          line-height: 1.35;
          margin: 0;
        }

        .sd-rel-link {
          font-size: 13px;
          font-weight: 500;
          color: var(--sd-accent);
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        @media (max-width: 960px) {
          .sd-hero-grid,
          .sd-overview {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .sd-matrix-4,
          .sd-aux-grid,
          .sd-industry-grid,
          .sd-rel-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .sd-matrix-3 {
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
          .sd-rel-grid {
            grid-template-columns: 1fr;
          }
          .sd-cta-box {
            padding: 24px 20px;
          }
        }
      `}),e.jsx("div",{className:"sd-topbar",children:e.jsxs("div",{className:"sd-wrap sd-topbar-inner",children:[e.jsxs("nav",{className:"sd-breadcrumb","aria-label":"Breadcrumb",children:[e.jsx("a",{href:"/",onClick:a=>{a.preventDefault(),h()},children:"Home"}),e.jsx("span",{children:"/"}),e.jsx("a",{href:"/services",onClick:a=>l("/services",a),children:"Services"}),e.jsx("span",{children:"/"}),e.jsx("span",{style:{color:"var(--sd-ink)",fontWeight:500},children:s.heroTitle})]}),e.jsxs("div",{className:"sd-topbar-actions",children:[e.jsxs("button",{onClick:I,className:"sd-btn-quiet",type:"button",children:[e.jsx(v,{size:14,strokeWidth:1.5,color:"#4b5565"}),e.jsx("span",{children:A?"Link Copied":"Share"})]}),e.jsxs("a",{href:"/services",onClick:a=>l("/services",a),className:"sd-btn-quiet",children:[e.jsx(p,{size:14,strokeWidth:1.5,color:"#4b5565"}),e.jsx("span",{children:"All Services"})]})]})]})}),e.jsx("section",{className:"sd-hero",children:e.jsx("div",{className:"sd-wrap",children:e.jsxs("div",{className:s.heroImage?"sd-hero-grid":"sd-hero-single",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"sd-eyebrow",children:[e.jsx("span",{className:"sd-eyebrow-dot","aria-hidden":"true"}),e.jsx("span",{children:s.categoryTag})]}),e.jsx("h1",{className:"sd-hero-title",children:s.heroTitle}),e.jsx("p",{className:"sd-hero-sub",children:s.heroSubtitle}),e.jsxs("div",{className:"sd-hero-actions",children:[e.jsxs("button",{type:"button",onClick:()=>x(s.heroTitle,{category:s.categoryTag}),className:"sd-btn-primary",children:[e.jsx("span",{children:"Request Consultation"}),e.jsx(o,{size:16,strokeWidth:1.5})]}),e.jsxs("a",{href:`https://wa.me/919158658885?text=Hello%20Er.%20KS,%20I%20am%20interested%20in%20${encodeURIComponent(s.heroTitle)}`,target:"_blank",rel:"noopener noreferrer",className:"sd-btn-secondary",children:[e.jsx(j,{size:16,strokeWidth:1.5,color:"#4b5565"}),e.jsx("span",{children:"WhatsApp Expert"})]})]}),e.jsxs("div",{className:"sd-hero-meta",children:[e.jsxs("div",{className:"sd-meta-item",children:[e.jsx("span",{className:"sd-meta-label",children:"Jurisdiction"}),e.jsx("span",{className:"sd-meta-value",children:s.jurisdiction||"Jaipur HQ & Pan-India"})]}),s.turnaround&&e.jsxs("div",{className:"sd-meta-item",children:[e.jsx("span",{className:"sd-meta-label",children:"Typical Timeline"}),e.jsx("span",{className:"sd-meta-value sd-mono",children:s.turnaround})]}),e.jsxs("div",{className:"sd-meta-item",children:[e.jsx("span",{className:"sd-meta-label",children:"Direct Desk"}),e.jsx("span",{className:"sd-meta-value sd-mono",children:"+91 91586 58885"})]})]})]}),s.heroImage&&e.jsx("div",{className:"sd-hero-media",children:e.jsx("img",{src:s.heroImage,alt:s.heroImageAlt||s.heroTitle,loading:"eager",fetchPriority:"high",width:"1440",height:"900"})})]})})}),e.jsxs("main",{className:"sd-wrap sd-main",children:[e.jsxs("section",{className:"sd-overview",children:[e.jsxs("div",{children:[e.jsx("h2",{children:s.fullTitle}),e.jsx("p",{className:"sd-prose",children:s.lead}),e.jsx("p",{className:"sd-prose",children:s.whatIs})]}),e.jsxs("aside",{className:"sd-spec-rail","aria-label":"Consultancy Overview",children:[e.jsxs("div",{className:"sd-spec-row",children:[e.jsx("span",{className:"sd-meta-label",children:"Lead Consultant"}),e.jsx("span",{className:"sd-meta-value",children:"Er. KS, B.Tech (IIT Roorkee), CEng (India) MIE"})]}),e.jsxs("div",{className:"sd-spec-row",children:[e.jsx("span",{className:"sd-meta-label",children:"Scope Focus"}),e.jsx("span",{className:"sd-meta-value",children:s.whatIsHeading})]}),e.jsxs("div",{className:"sd-spec-row",children:[e.jsx("span",{className:"sd-meta-label",children:"Deliverables Included"}),e.jsx("span",{className:"sd-meta-value sd-mono",children:s.deliverables?`${s.deliverables.length} Statutory Items`:"Full Documentation"})]}),e.jsxs("div",{className:"sd-spec-row",children:[e.jsx("span",{className:"sd-meta-label",children:"Direct Contact"}),e.jsx("a",{href:"tel:+919158658885",style:{fontSize:"14px",fontWeight:500,color:"var(--sd-accent)",textDecoration:"none"},className:"sd-mono",children:"+91 91586 58885"})]})]})]}),s.grid4ACards&&s.grid4ACards.length>0&&e.jsxs("section",{children:[e.jsxs("div",{className:"sd-section-head",children:[e.jsx("h2",{className:"sd-section-title",children:s.grid4AHeading}),e.jsx("p",{className:"sd-section-note sd-mono",children:`${i(s.grid4ACards.length-1)} Core Categories`})]}),E?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"sd-photo-grid",children:s.grid4ACards.map((a,r)=>e.jsxs("article",{className:"sd-photo-card",children:[a.image&&e.jsx("div",{className:"sd-photo-frame",children:e.jsx("img",{src:a.image,alt:a.imageAlt||a.title,loading:"lazy",width:"960",height:"600"})}),e.jsxs("div",{className:"sd-photo-body",children:[e.jsxs("div",{className:"sd-photo-head",children:[e.jsx("span",{className:"sd-card-meta sd-mono",children:a.meta||s.categoryTag}),e.jsx("span",{className:"sd-index-num sd-mono",children:i(r)})]}),e.jsx("h3",{className:"sd-card-title",children:a.title}),e.jsx("p",{className:"sd-card-desc",children:a.desc})]})]},r))}),s.auxiliaryServices&&s.auxiliaryServices.length>0&&e.jsx("div",{className:"sd-aux-grid",children:s.auxiliaryServices.map((a,r)=>e.jsxs("div",{className:"sd-aux-card",children:[e.jsx("span",{className:"sd-index-num sd-mono",children:i(s.grid4ACards.length+r)}),e.jsx("h3",{children:a.title}),e.jsx("p",{children:a.desc})]},r))})]}):e.jsx("div",{className:"sd-matrix-4",children:s.grid4ACards.map((a,r)=>e.jsxs("div",{className:"sd-tech-card",children:[e.jsxs("div",{className:"sd-tech-top",children:[e.jsx("div",{className:"sd-icon-box",children:d(a.icon,18,"#4b5565")}),e.jsx("span",{className:"sd-index-num sd-mono",children:i(r)})]}),e.jsx("h3",{className:"sd-card-title",children:a.title}),e.jsx("p",{className:"sd-card-desc",children:a.desc})]},r))})]}),s.grid3Cards&&s.grid3Cards.length>0&&e.jsxs("section",{children:[e.jsxs("div",{className:"sd-section-head",children:[e.jsx("h2",{className:"sd-section-title",children:s.grid3Heading}),e.jsx("p",{className:"sd-section-note",children:"End-to-end approval lifecycle support"})]}),e.jsx("div",{className:"sd-matrix-3",children:s.grid3Cards.map((a,r)=>e.jsxs("div",{className:"sd-tech-card",children:[e.jsxs("div",{className:"sd-tech-top",children:[e.jsx("div",{className:"sd-icon-box",children:d(a.icon,18,"#4b5565")}),e.jsx("span",{className:"sd-index-num sd-mono",children:i(r)})]}),e.jsx("h3",{className:"sd-card-title",children:a.title}),e.jsx("p",{className:"sd-card-desc",children:a.desc})]},r))})]}),s.grid4BCards&&s.grid4BCards.length>0&&e.jsxs("section",{children:[e.jsx("div",{className:"sd-section-head",children:e.jsx("h2",{className:"sd-section-title",children:s.grid4BHeading})}),e.jsx("div",{className:"sd-matrix-4",children:s.grid4BCards.map((a,r)=>e.jsxs("div",{className:"sd-tech-card",children:[e.jsxs("div",{className:"sd-tech-top",children:[e.jsx("div",{className:"sd-icon-box",children:d(a.icon,18,"#4b5565")}),e.jsx("span",{className:"sd-index-num sd-mono",children:i(r)})]}),e.jsx("h3",{className:"sd-card-title",children:a.title}),e.jsx("p",{className:"sd-card-desc",children:a.desc})]},r))})]}),s.grid4CCards&&s.grid4CCards.length>0&&e.jsxs("section",{children:[e.jsxs("div",{className:"sd-section-head",children:[e.jsx("h2",{className:"sd-section-title",children:s.grid4CHeading}),s.grid4CSubtitle&&e.jsx("p",{className:"sd-section-note",children:s.grid4CSubtitle})]}),e.jsx("div",{className:"sd-matrix-4",children:s.grid4CCards.map((a,r)=>e.jsxs("div",{className:"sd-tech-card",children:[e.jsxs("div",{className:"sd-tech-top",children:[e.jsx("div",{className:"sd-icon-box",children:d(a.icon,18,"#4b5565")}),e.jsx("span",{className:"sd-index-num sd-mono",children:i(r)})]}),e.jsx("h3",{className:"sd-card-title",children:a.title}),e.jsx("p",{className:"sd-card-desc",children:a.desc})]},r))})]}),s.deliverables&&s.deliverables.length>0&&e.jsxs("section",{children:[e.jsxs("div",{className:"sd-section-head",children:[e.jsxs("h2",{className:"sd-section-title",children:[s.heroTitle," Deliverables"]}),e.jsx("p",{className:"sd-section-note sd-mono",children:`${s.deliverables.length} included items`})]}),e.jsx("ul",{className:"sd-deliverables",children:s.deliverables.map((a,r)=>e.jsxs("li",{children:[e.jsx("span",{className:"sd-check-wrap","aria-hidden":"true",children:e.jsx(y,{size:14,strokeWidth:2,color:"#16a34a"})}),e.jsx("span",{children:a})]},r))})]}),s.industries&&s.industries.length>0&&e.jsxs("section",{children:[e.jsx("div",{className:"sd-section-head",children:e.jsx("h2",{className:"sd-section-title",children:"Industries We Serve"})}),e.jsx("div",{className:"sd-industry-grid",children:s.industries.map((a,r)=>e.jsxs("div",{className:"sd-industry-row",children:[e.jsx("div",{className:"sd-icon-box",children:d(a.icon,18,"#4b5565")}),e.jsx("span",{className:"sd-industry-name",children:a.name})]},r))})]}),s.faqs&&s.faqs.length>0&&e.jsxs("section",{children:[e.jsx("div",{className:"sd-section-head",children:e.jsx("h2",{className:"sd-section-title",children:"Frequently Asked Questions"})}),e.jsx("div",{className:"sd-faq-list",children:s.faqs.map((a,r)=>{const n=T[r]!==!1;return e.jsxs("div",{className:"sd-faq-item",children:[e.jsxs("button",{type:"button",className:"sd-faq-btn",onClick:()=>W(r),"aria-expanded":n,children:[e.jsx("span",{children:a.q}),n?e.jsx(N,{size:18,strokeWidth:1.5,color:"#4b5565",style:{flexShrink:0}}):e.jsx(k,{size:18,strokeWidth:1.5,color:"#6b7487",style:{flexShrink:0}})]}),n&&e.jsx("div",{className:"sd-faq-ans",children:a.a})]},r)})})]}),e.jsxs("section",{className:"sd-cta-box",children:[e.jsxs("div",{className:"sd-cta-copy",children:[e.jsx("h2",{children:s.ctaTitle}),e.jsx("p",{children:s.ctaDesc})]}),e.jsxs("div",{className:"sd-hero-actions",children:[e.jsxs("button",{type:"button",onClick:()=>x(s.heroTitle,{category:s.categoryTag}),className:"sd-btn-primary",children:[e.jsx("span",{children:"Request Consultation"}),e.jsx(o,{size:16,strokeWidth:1.5})]}),e.jsxs("a",{href:`https://wa.me/919158658885?text=Hello%20Er.%20KS,%20I%20am%20interested%20in%20${encodeURIComponent(s.heroTitle)}`,target:"_blank",rel:"noopener noreferrer",className:"sd-btn-secondary",children:[e.jsx(w,{size:16,strokeWidth:1.5,color:"#4b5565"}),e.jsx("span",{className:"sd-mono",children:"+91 91586 58885"})]})]})]}),s.regulatoryActs&&s.regulatoryActs.length>0&&e.jsxs("section",{className:"sd-reg-box",children:[e.jsxs("div",{className:"sd-reg-head",children:[e.jsx(C,{size:18,strokeWidth:1.5,color:"#b45309"}),e.jsx("h3",{children:s.regulatoryHeading||"Applicable Acts & Statutory Standards"})]}),e.jsx("ul",{className:"sd-reg-list",children:s.regulatoryActs.map((a,r)=>e.jsxs("li",{children:[e.jsx("strong",{children:a.title}),e.jsx("span",{children:a.desc})]},r))})]}),e.jsxs("section",{children:[e.jsx("div",{className:"sd-section-head",children:e.jsx("h2",{className:"sd-section-title",children:"Related Engineering Services"})}),e.jsx("div",{className:"sd-rel-grid",children:D.map(a=>e.jsxs("a",{href:`/services/${a.code}`,onClick:r=>l(`/services/${a.code}`,r),className:"sd-rel-card",children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"12px"},children:[e.jsx("div",{className:"sd-icon-box",children:e.jsx(S,{size:18,strokeWidth:1.5,color:"#4b5565"})}),e.jsx("h3",{className:"sd-rel-title",children:a.heroTitle||a.title})]}),e.jsxs("span",{className:"sd-rel-link",children:[e.jsx("span",{children:"Explore service"}),e.jsx(o,{size:14,strokeWidth:1.5})]})]},a.code))})]})]})]})}export{Te as default};
