import{j as e}from"./index-CGo6MBkJ.js";import{a as r,X as ae,aN as z,al as ne,aO as fe,aP as he,av as ge,R as be,t as xe,I as me,m as re,aQ as ye,N as ke}from"./icons-BdCu8waJ.js";import"./react-vendor-DY6iqWQq.js";const we=[{label:"PESO Diesel Tank License",query:"What does KS Chartered Engineers provide for PESO diesel tank license?"},{label:"Plant & Property Valuation",query:"Do you do IBBI Registered Valuation for bank loans and Capital Gains 50C?"},{label:"AI Business Automation",query:"How can KS Tech Labs automate WhatsApp leads, quotes, and payments?"},{label:"CEIG & Solar Approval",query:"Can you help with CEIG electrical approval and solar structural stability?"}],Se=[{title:"PESO License Consultancy",route:"/services/peso-license-consultancy",quoteService:"PESO License Consultancy (Petroleum, Explosives, Gas & SMPV)",keywords:["peso","petroleum","diesel","petrol","hsd","form 15","form 16","explosive","gas cylinder","smpv","lpg","cng","poison","prohibition"],replyEn:"KS Chartered Engineers handles complete PESO licensing for Petroleum storage (Form 15/16), Explosives, Gas Cylinders, SMPV vessels, and Poison/Prohibition permits—covering AutoCAD layout drawings, fresh approvals, and renewals across India.",replyHi:"KS Chartered Engineers Petroleum (Form 15/16), Explosives, Gas Cylinders aur SMPV ke liye AutoCAD drawings ke saath complete PESO licensing clearance deta hai."},{title:"Registered Valuers (IBBI & Sec 34 AB)",route:"/registered-valuers",quoteService:"Registered Valuation (IBBI & Income Tax Sec 34 AB)",keywords:["valuation","valuer","ibbi","50c","capital gains","bank loan","mortgage","property","land","machinery","plant","nclt","ibc"],replyEn:"Er. KS (IIT Roorkee, IBBI Registered Valuer & Sec 34 AB) provides certified Valuation reports for Plant & Machinery, Property & Land, Bank Loans (FMV/FSV), Capital Gains Tax 50C, and IBC/NCLT proceedings.",replyHi:"Er. KS (IIT Roorkee, IBBI Registered Valuer & Sec 34 AB) Plant & Machinery, Property/Land, Bank Loan (FMV/FSV) aur Capital Gains 50C ke liye certified valuation reports dete hain."},{title:"Chartered Engineer Certification",route:"/chartered-engineer",quoteService:"Chartered Engineer Certification (DGFT / Customs / PSIC)",keywords:["chartered engineer","ceng","dgft","epcg","customs","import","used machinery","rul","capacity","scomet","psic","pmi","siib","dri","load port","abandoned","e-waste","survey","debonding"],replyEn:"We issue Chartered Engineer certificates (CEng India MIE) for DGFT EPCG/Advance Auth, SCOMET verification, Customs used machinery import/export, Load Port Form A, SIIB/DRI opinions, PSIC scrap/export inspections, PMI alloy testing, e-waste/gas checks, and port cargo surveys.",replyHi:"Hum DGFT EPCG/4K, SCOMET verification, Customs used machinery, Load Port Form A, SIIB/DRI opinion, PSIC inspection, PMI testing aur port cargo surveys ke liye Chartered Engineer certificates dete hain."},{title:"CEIG, Substation & Solar Engineering",route:"/electrical-services",quoteService:"CEIG Approval & Electrical / Solar Consultancy",keywords:["ceig","electrical","substation","transformer","solar","mms","staad","harmonics","energy audit","fire","noc"],replyEn:"Our engineering team manages CEIG approvals (CEA 2023), 11kV–132kV substation testing & overhauling, Solar Structural Stability (STAAD.Pro Form-B), BEE Energy Audits, and Fire Safety NOC audits.",replyHi:"Hum CEIG approval, Substation testing, Solar Structural Stability (Form-B), Energy Audits aur Fire Safety NOC services provide karte hain."},{title:"KS Tech Labs — AI Business Automation",route:"/tech-products",quoteService:"AI Business Automation & KS Lab",keywords:["ai","automation","whatsapp","crm","quote","quotation","invoice","reminder","tech","bot","school","ks lab"],replyEn:"KS Tech Labs builds client-owned AI automation in 5–7 days: automated WhatsApp lead replies, instant quotation drafting from your rate cards, and overdue payment reminders—plus KS Lab STEAM setup for schools.",replyHi:"KS Tech Labs 5–7 din mein WhatsApp lead auto-reply, instant rate-card quotation AI aur payment recovery deploy karta hai—saath hi schools ke liye KS Lab setup bhi available hai."}];function ve(b="",A="en-IN"){const v=String(b).toLowerCase(),C=A.startsWith("hi")||/[\u0900-\u097F]|\b(kya|kaise|chahiye|btao|batao|mujhe|krna|karna)\b/i.test(v),c=Se.find(o=>o.keywords.some(h=>v.includes(h))),w=`https://wa.me/919158658885?text=${encodeURIComponent(`Hello Er. KS, I need help with: ${b.slice(0,160)}`)}`;return c?{reply:`${C?c.replyHi:c.replyEn} (+91 91586 58885)`,lang:C?"hi-IN":"en-IN",actions:[{type:"navigate",label:`Open ${c.title}`,route:c.route},{type:"quote",label:"Get Fast Quote",service:c.quoteService},{type:"whatsapp",label:"WhatsApp Er. KS",href:w}]}:{reply:C?"KS Chartered Engineers Valuation (IBBI/50C), Chartered Engineer DGFT/Customs, PESO Licenses, CEIG Electrical aur AI Business Automation provide karta hai. Kripya apni exact need batayein ya +91 91586 58885 par call karein.":"KS Chartered Engineers offers IBBI & 50C Valuations, DGFT/Customs Chartered Engineer certificates, PESO licenses, CEIG electrical audits, and AI Business Automation. Share your exact requirement or reach +91 91586 58885.",lang:C?"hi-IN":"en-IN",actions:[{type:"navigate",label:"Explore All Services",route:"/services"},{type:"quote",label:"Request Consultation",service:"Chartered Engineer Consultation"},{type:"whatsapp",label:"WhatsApp Er. KS",href:w}]}}function Ce({mode:b="idle",analyserRef:A=null,height:v=68}){const C=r.useRef(null),c=r.useRef(null),w=r.useRef(.18),o=r.useRef(null);return r.useEffect(()=>{const h=C.current;if(!h)return;const a=h.getContext("2d");let u=0;const g=()=>{const m=Math.min(window.devicePixelRatio||1,2),f=h.clientWidth||340,y=v;(h.width!==Math.floor(f*m)||h.height!==Math.floor(y*m))&&(h.width=Math.floor(f*m),h.height=Math.floor(y*m)),a.save(),a.scale(m,m),a.clearRect(0,0,f,y);let E=.08;if(b==="listening"){E=.34;const p=A&&A.current;if(p){(!o.current||o.current.length!==p.frequencyBinCount)&&(o.current=new Uint8Array(p.frequencyBinCount)),p.getByteFrequencyData(o.current);let j=0;const n=Math.min(36,o.current.length);for(let N=0;N<n;N++)j+=o.current[N];const d=j/(n*255);E=Math.max(.24,Math.min(1,d*2.4+.2))}else E=.36+.16*Math.sin(u*2.4)}else b==="speaking"&&(E=.42+.22*Math.sin(u*3.1)*Math.cos(u*1.4));w.current+=(E-w.current)*.16;const q=w.current,T=y*.54;(b==="speaking"?[{color:"rgba(245, 158, 11, 0.92)",width:2.2,freq:.022,speed:1.3,scale:1,fill:!0},{color:"rgba(56, 189, 248, 0.72)",width:1.6,freq:.031,speed:-.95,scale:.72,fill:!1},{color:"rgba(52, 211, 153, 0.52)",width:1.2,freq:.017,speed:.7,scale:.5,fill:!1}]:[{color:"rgba(56, 189, 248, 0.95)",width:2.2,freq:.024,speed:1.35,scale:1,fill:!0},{color:"rgba(245, 158, 11, 0.78)",width:1.6,freq:.034,speed:-1.05,scale:.74,fill:!1},{color:"rgba(52, 211, 153, 0.55)",width:1.2,freq:.018,speed:.75,scale:.48,fill:!1}]).forEach(p=>{a.beginPath();const j=y*.38*q*p.scale;for(let n=0;n<=f;n+=3){const d=n/f,N=Math.sin(d*Math.PI),x=Math.sin(n*p.freq+u*p.speed)*Math.cos(n*(p.freq*.45)-u*.6)*j*N,P=T+x;n===0?a.moveTo(n,P):a.lineTo(n,P)}if(p.fill){const n=a.createLinearGradient(0,T-j,0,y);n.addColorStop(0,b==="speaking"?"rgba(245, 158, 11, 0.22)":"rgba(56, 189, 248, 0.22)"),n.addColorStop(1,"rgba(11, 19, 36, 0)"),a.lineTo(f,y),a.lineTo(0,y),a.closePath(),a.fillStyle=n,a.fill(),a.beginPath();for(let d=0;d<=f;d+=3){const N=d/f,x=Math.sin(N*Math.PI),P=Math.sin(d*p.freq+u*p.speed)*Math.cos(d*(p.freq*.45)-u*.6)*j*x,B=T+P;d===0?a.moveTo(d,B):a.lineTo(d,B)}}a.strokeStyle=p.color,a.lineWidth=p.width,a.lineCap="round",a.stroke()}),a.restore(),u+=b==="idle"?.045:.095,c.current=requestAnimationFrame(g)};return c.current=requestAnimationFrame(g),()=>{c.current&&cancelAnimationFrame(c.current)}},[b,A,v]),e.jsx("canvas",{ref:C,style:{width:"100%",height:`${v}px`,display:"block"},"aria-hidden":"true"})}const Q={"en-IN":"How may I help you? Speak or type your requirement for Valuations, Chartered Engineer DGFT/Customs, PESO Licenses, CEIG Electrical, or AI Business Automation.","hi-IN":"Namaste! Aapko kis service ki zaroorat hai? Aap bolkar ya likhkar pooch sakte hain — Valuation, Chartered Engineer, PESO License, CEIG ya AI Business Automation."},oe=["neerja","heera","swara","kalpana","aditi","raveena","kavya","shruti","ananya","priya","veena","lekha","female","woman","girl","google हिन्दी","zira","aria","jenny","samantha","sonia","libby","hazel","susan","karen","emma","ava"],Ie=["ravi","prabhat","hemant","madhur","david","mark","george","daniel","alex","andrew","brian","ryan","male","guy"];function Ae(b,A){if(!Array.isArray(b)||b.length===0)return null;const v=String(A||"en-IN").toLowerCase(),C=v.slice(0,2);let c=null,w=-9999;for(const o of b){const h=String(o.name||"").toLowerCase(),a=String(o.lang||"").toLowerCase();let u=0;a===v?u+=45:a.startsWith(C)?u+=25:a.startsWith("en")&&(u+=10);const g=oe.some(f=>h.includes(f)),m=!g&&(Ie.some(f=>f!=="male"&&h.includes(f))||/\bmale\b/.test(h));g&&(u+=120),m&&(u-=120),(h.includes("natural")||h.includes("online")||h.includes("google"))&&(u+=15),u>w&&(w=u,c=o)}return c}function Pe({onNavigate:b,onOpenQuote:A,showFloatingButton:v=!0,defaultOpen:C=!1}){const[c,w]=r.useState(C),[o,h]=r.useState("en-IN"),[a,u]=r.useState(!0),[g,m]=r.useState(!1),[f,y]=r.useState(!1),[E,q]=r.useState(""),[T,D]=r.useState(""),[p,j]=r.useState(!1),[n,d]=r.useState("unknown"),[N,x]=r.useState(!1),[P,B]=r.useState(!1),[X,I]=r.useState(""),[K,W]=r.useState([{id:"welcome",role:"assistant",text:Q["en-IN"],actions:[]}]),L=r.useRef(null),O=r.useRef(null),J=r.useRef([]),G=r.useRef(null),H=r.useRef(null),$=r.useRef(null),Z=typeof window<"u"?window.SpeechRecognition||window.webkitSpeechRecognition:null;r.useEffect(()=>{O.current&&(O.current.scrollTop=O.current.scrollHeight)},[K,p,E,c]),r.useEffect(()=>{var s,i;if(typeof window<"u"&&"speechSynthesis"in window){const t=()=>{J.current=window.speechSynthesis.getVoices()||[]};return t(),(i=(s=window.speechSynthesis).addEventListener)==null||i.call(s,"voiceschanged",t),()=>{var k,l;(l=(k=window.speechSynthesis).removeEventListener)==null||l.call(k,"voiceschanged",t)}}},[]);const V=()=>{if(G.current&&(G.current.getTracks().forEach(s=>{try{s.stop()}catch{}}),G.current=null),H.current){try{H.current.close()}catch{}H.current=null}$.current=null};r.useEffect(()=>()=>{if(L.current)try{L.current.stop()}catch{}V(),typeof window<"u"&&"speechSynthesis"in window&&window.speechSynthesis.cancel()},[]);const le=async(s=!1)=>{if(typeof window>"u")return"unsupported";if(!window.isSecureContext&&window.location.hostname!=="localhost"&&window.location.hostname!=="127.0.0.1")return d("unsupported"),(!P||s)&&x(!0),"unsupported";if(!navigator.permissions||!navigator.permissions.query)return d("prompt"),(!P||s)&&x(!0),"prompt";try{const i=await navigator.permissions.query({name:"microphone"});return d(i.state),i.state==="granted"?(x(!1),I("")):(!P||s)&&x(!0),i.onchange=()=>{d(i.state),i.state==="granted"&&(x(!1),I(""))},i.state}catch{return d("prompt"),(!P||s)&&x(!0),"prompt"}};r.useEffect(()=>{c&&le(!1)},[c]);const R=()=>{y(!1),typeof window<"u"&&"speechSynthesis"in window&&window.speechSynthesis.cancel()},U=(s,i=o)=>{if(!(!a||typeof window>"u"||!("speechSynthesis"in window)))try{window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(s);t.lang=i,t.rate=1;const k=window.speechSynthesis.getVoices(),l=k.length?k:J.current,M=Ae(l,i);if(M){t.voice=M;const S=String(M.name||"").toLowerCase(),F=oe.some(ue=>S.includes(ue));t.pitch=F?1.06:1.24}else t.pitch=1.18;t.onstart=()=>y(!0),t.onend=()=>y(!1),t.onerror=()=>y(!1),window.speechSynthesis.speak(t)}catch{y(!1)}},ee=()=>{const s=!c;if(w(s),s&&K.length===1&&a&&U(Q[o],o),!s){if(R(),V(),g&&L.current)try{L.current.stop()}catch{}m(!1)}},ce=s=>{h(s),R(),W(i=>i.map((t,k)=>k===0?{...t,text:Q[s]}:t))},_=async(s=!1)=>{if(I(""),!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return d("unsupported"),x(!0),I("Microphone API unavailable here. Please use HTTPS on Chrome/Edge or type below."),!1;try{return(await navigator.mediaDevices.getUserMedia({audio:!0})).getTracks().forEach(t=>t.stop()),d("granted"),x(!1),B(!1),s&&se(),!0}catch(i){const t=i&&i.name;return t==="NotAllowedError"||t==="PermissionDeniedError"||t==="SecurityError"?(d("denied"),x(!0)):I("No microphone detected or device busy. You can still type below."),!1}},de=async()=>{if(V(),!(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia))try{const s=await navigator.mediaDevices.getUserMedia({audio:!0});G.current=s;const i=window.AudioContext||window.webkitAudioContext;if(i){const t=new i,k=t.createMediaStreamSource(s),l=t.createAnalyser();l.fftSize=128,l.smoothingTimeConstant=.78,k.connect(l),H.current=t,$.current=l}}catch{}},Y=async s=>{const i=String(s||"").trim();if(!i||p)return;I(""),D(""),q("");const t={id:`u-${Date.now()}`,role:"user",text:i},k=K.filter(S=>S.id!=="welcome").slice(-6).map(S=>({role:S.role,text:S.text}));W(S=>[...S,t]),j(!0);let l=null;try{const S=await fetch("/api/ai/assistant",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:i,lang:o,history:k})});if(S.ok){const F=await S.json();F&&F.reply&&(l=F)}}catch{}l||(l=ve(i,o));const M={id:`a-${Date.now()}`,role:"assistant",text:l.reply,lang:l.lang||o,actions:Array.isArray(l.actions)?l.actions:[]};W(S=>[...S,M]),j(!1),U(l.reply,l.lang||o)},se=async()=>{if(!Z){I("Speech recognition requires Chrome or Edge over HTTPS. Please type below.");return}R(),await de();const s=new Z;s.lang=o,s.interimResults=!0,s.maxAlternatives=1,s.continuous=!1;let i="";s.onstart=()=>{m(!0),q(""),I("")},s.onresult=t=>{let k="";for(let l=t.resultIndex;l<t.results.length;l++){const M=t.results[l][0].transcript;t.results[l].isFinal?i+=M+" ":k+=M}q((i+k).trim())},s.onerror=t=>{m(!1),V(),t.error==="not-allowed"||t.error==="service-not-allowed"?(d("denied"),x(!0)):t.error!=="aborted"&&t.error!=="no-speech"&&I("Could not hear clearly. Please try again or type below.")},s.onend=()=>{m(!1),V();const t=i.trim();q(""),t&&Y(t)},L.current=s;try{s.start()}catch{m(!1),V(),I("Unable to start microphone right now.")}},te=async()=>{if(I(""),g&&L.current){try{L.current.stop()}catch{}m(!1),V();return}n!=="granted"&&!await _(!1)||se()},ie=s=>{s&&(s.type==="navigate"&&s.route&&b?(w(!1),R(),b(s.route)):s.type==="quote"&&A&&(w(!1),R(),A(s.service||"KS AI Assistant Consultation",{category:"AI Assistant"})))},pe=g?"listening":f?"speaking":"idle";return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .ks-ai-fab {
          position: fixed;
          bottom: 94px;
          right: 24px;
          z-index: 1550;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          height: 46px;
          padding: 0 16px 0 12px;
          background: #0b1324;
          color: #f8fafc;
          border: 1px solid rgba(245, 158, 11, 0.45);
          border-radius: 9999px;
          box-shadow: 0 10px 28px rgba(2, 12, 32, 0.36);
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
        }

        .ks-ai-fab:hover {
          transform: translateY(-2px);
          border-color: #f59e0b;
          box-shadow: 0 14px 32px rgba(2, 12, 32, 0.46);
        }

        .ks-ai-fab-icon {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #f59e0b;
          color: #0b1324;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ks-ai-panel {
          position: fixed;
          bottom: 92px;
          right: 24px;
          z-index: 1600;
          width: 400px;
          max-width: calc(100vw - 24px);
          height: 580px;
          max-height: calc(100vh - 112px);
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 14px;
          box-shadow: 0 24px 64px rgba(2, 12, 32, 0.36);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
        }

        .ks-ai-hdr {
          background: #0b1324;
          color: #f8fafc;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .ks-ai-hdr-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .ks-ai-hdr-badge {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(245, 158, 11, 0.16);
          border: 1px solid rgba(245, 158, 11, 0.42);
          color: #fbbf24;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ks-ai-hdr-title {
          font-size: 14px;
          font-weight: 600;
          margin: 0;
          color: #ffffff;
        }

        .ks-ai-hdr-sub {
          font-size: 11px;
          color: #94a3b8;
          display: block;
          margin-top: 2px;
        }

        .ks-ai-hdr-controls {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .ks-ai-ctrl-btn {
          height: 28px;
          min-width: 28px;
          padding: 0 7px;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.08);
          color: #e2e8f0;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .ks-ai-ctrl-btn:hover {
          background: rgba(255, 255, 255, 0.16);
        }

        .ks-ai-ctrl-btn.is-on {
          border-color: rgba(245, 158, 11, 0.6);
          color: #fcd34d;
        }

        /* Live Flowing Audio Wave Stage */
        .ks-ai-wave-stage {
          position: relative;
          background: #0b1324;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
          padding: 6px 14px 8px;
        }

        .ks-ai-wave-status {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          font-size: 11.5px;
          color: #cbd5e1;
          margin-bottom: 2px;
        }

        .ks-ai-wave-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-weight: 500;
        }

        .ks-ai-wave-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #38bdf8;
        }

        .ks-ai-wave-dot.is-listening {
          background: #ef4444;
        }

        .ks-ai-wave-dot.is-speaking {
          background: #f59e0b;
        }

        .ks-ai-wave-stop {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 2px 8px;
          border-radius: 4px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
        }

        /* Inside-Panel Mic Permission Prompt Card */
        .ks-ai-perm-overlay {
          position: absolute;
          inset: 57px 0 0 0;
          z-index: 20;
          background: rgba(11, 19, 36, 0.72);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .ks-ai-perm-card {
          width: 100%;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-top: 3px solid #f59e0b;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 20px 44px rgba(2, 12, 32, 0.35);
          color: #0f172a;
        }

        .ks-ai-perm-title {
          margin: 0 0 8px 0;
          font-size: 16px;
          font-weight: 700;
          color: #0b1324;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ks-ai-perm-desc {
          margin: 0 0 16px 0;
          font-size: 13.5px;
          line-height: 1.55;
          color: #475569;
        }

        .ks-ai-perm-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .ks-ai-perm-primary {
          height: 40px;
          padding: 0 16px;
          border-radius: 8px;
          border: none;
          background: #0b1324;
          color: #ffffff;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .ks-ai-perm-secondary {
          height: 36px;
          padding: 0 12px;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #334155;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
        }

        .ks-ai-msgs {
          flex: 1;
          overflow-y: auto;
          padding: 14px 16px;
          background: #f8fafc;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .ks-ai-bubble-wrap {
          display: flex;
          flex-direction: column;
          gap: 8px;
          max-width: 90%;
        }

        .ks-ai-bubble-wrap.is-user {
          align-self: flex-end;
          align-items: flex-end;
        }

        .ks-ai-bubble-wrap.is-assistant {
          align-self: flex-start;
          align-items: flex-start;
        }

        .ks-ai-bubble {
          padding: 10px 14px;
          border-radius: 12px;
          font-size: 13.5px;
          line-height: 1.55;
        }

        .is-user .ks-ai-bubble {
          background: #0b1324;
          color: #ffffff;
          border-bottom-right-radius: 4px;
        }

        .is-assistant .ks-ai-bubble {
          background: #ffffff;
          color: #1e293b;
          border: 1px solid #e2e8f0;
          border-bottom-left-radius: 4px;
        }

        .ks-ai-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .ks-ai-act-btn {
          height: 30px;
          padding: 0 10px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          text-decoration: none;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #0f172a;
        }

        .ks-ai-act-btn--primary {
          background: #f59e0b;
          border-color: #f59e0b;
          color: #0b1324;
        }

        .ks-ai-act-btn--wa {
          border-color: #16a34a;
          color: #15803d;
        }

        .ks-ai-chips {
          padding: 8px 16px 10px;
          background: #f8fafc;
          border-top: 1px solid #e2e8f0;
          display: flex;
          gap: 6px;
          overflow-x: auto;
          scrollbar-width: none;
        }

        .ks-ai-chip {
          white-space: nowrap;
          height: 28px;
          padding: 0 10px;
          border-radius: 6px;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #334155;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
        }

        .ks-ai-chip:hover {
          background: #f1f5f9;
          border-color: #94a3b8;
        }

        .ks-ai-inputbar {
          padding: 12px;
          background: #ffffff;
          border-top: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ks-ai-mic-btn {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          background: #f8fafc;
          color: #0f172a;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
        }

        .ks-ai-mic-btn.is-listening {
          background: #dc2626;
          border-color: #dc2626;
          color: #ffffff;
        }

        .ks-ai-text-input {
          flex: 1;
          height: 40px;
          padding: 0 12px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          font-size: 13.5px;
          color: #0f172a;
          outline: none;
        }

        .ks-ai-text-input:focus {
          border-color: #0284c7;
        }

        .ks-ai-send-btn {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          border: none;
          background: #0b1324;
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
        }

        .ks-ai-send-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        @media (max-width: 480px) {
          .ks-ai-fab {
            bottom: 92px;
            right: 16px;
            height: 44px;
            padding: 0 14px 0 10px;
          }
          .ks-ai-panel {
            right: 12px;
            bottom: 88px;
            width: calc(100vw - 24px);
            height: min(540px, calc(100vh - 108px));
          }
        }
      `}),v&&e.jsxs("button",{type:"button",onClick:ee,className:"ks-ai-fab","aria-label":c?"Close KS AI Voice & Text Assistant":"Open KS AI Voice & Text Assistant",title:"Ask KS AI (Voice & Text)",children:[e.jsx("span",{className:"ks-ai-fab-icon",children:c?e.jsx(ae,{size:15,strokeWidth:2}):e.jsx(z,{size:15,strokeWidth:2})}),e.jsx("span",{children:c?"Close AI":"Ask KS AI"})]}),c&&e.jsxs("section",{className:"ks-ai-panel",role:"dialog","aria-label":"KS Chartered Engineers AI Voice & Text Assistant",children:[e.jsxs("header",{className:"ks-ai-hdr",children:[e.jsxs("div",{className:"ks-ai-hdr-left",children:[e.jsx("span",{className:"ks-ai-hdr-badge",children:e.jsx(z,{size:16,strokeWidth:1.75})}),e.jsxs("div",{children:[e.jsx("h3",{className:"ks-ai-hdr-title",children:"KS AI Assistant"}),e.jsx("span",{className:"ks-ai-hdr-sub",children:n==="granted"?"Voice & Text • Mic Ready":"Voice & Text • Website Grounded"})]})]}),e.jsxs("div",{className:"ks-ai-hdr-controls",children:[e.jsx("button",{type:"button",onClick:()=>ce(o==="en-IN"?"hi-IN":"en-IN"),className:"ks-ai-ctrl-btn is-on",title:"Switch Voice & Reply Language (English / Hindi)",children:o==="en-IN"?"EN":"HI"}),e.jsx("button",{type:"button",onClick:()=>{const s=!a;u(s),s||R()},className:`ks-ai-ctrl-btn ${a?"is-on":""}`,title:a?"Mute Voice Replies":"Enable Voice Replies","aria-label":a?"Mute Voice Replies":"Enable Voice Replies",children:a?e.jsx(ne,{size:14}):e.jsx(fe,{size:14})}),e.jsx("button",{type:"button",onClick:ee,className:"ks-ai-ctrl-btn","aria-label":"Close AI Assistant",children:e.jsx(ae,{size:14})})]})]}),e.jsxs("div",{className:"ks-ai-wave-stage",children:[e.jsxs("div",{className:"ks-ai-wave-status",children:[e.jsxs("span",{className:"ks-ai-wave-pill",children:[e.jsx("span",{className:`ks-ai-wave-dot ${g?"is-listening":f?"is-speaking":""}`}),e.jsx("span",{children:g?"Listening to your voice...":f?"KS AI speaking...":n==="granted"?"Mic ready — tap mic to speak":"Allow mic to speak or type below"})]}),g||f?e.jsxs("button",{type:"button",onClick:()=>{g&&te(),f&&R()},className:"ks-ai-wave-stop",children:[e.jsx(he,{size:10,fill:"currentColor"}),e.jsx("span",{children:"Stop"})]}):n!=="granted"&&e.jsxs("button",{type:"button",onClick:()=>x(!0),className:"ks-ai-wave-stop",children:[e.jsx(z,{size:11}),e.jsx("span",{children:"Enable Mic"})]})]}),e.jsx(Ce,{mode:pe,analyserRef:$,height:54})]}),N&&n!=="granted"&&e.jsx("div",{className:"ks-ai-perm-overlay",role:"dialog","aria-label":"Microphone Permission",children:e.jsxs("div",{className:"ks-ai-perm-card",children:[e.jsxs("h4",{className:"ks-ai-perm-title",children:[n==="denied"||n==="unsupported"?e.jsx(ge,{size:18,color:"#d97706"}):e.jsx(z,{size:18,color:"#0284c7"}),e.jsx("span",{children:n==="denied"?"Allow Microphone in Browser Settings":n==="unsupported"?"HTTPS Required for Voice Input":"Allow Voice Access for KS AI"})]}),e.jsx("p",{className:"ks-ai-perm-desc",children:n==="denied"?"Your browser or site header currently blocks the microphone. Click the lock/settings icon in your browser address bar, set Microphone to Allow, and tap Check Again.":n==="unsupported"?"Voice input works over HTTPS or localhost in Chrome/Edge. You can still use text chat and female voice replies below.":"Allow microphone permission so you can speak naturally in English or Hindi/Hinglish and get live voice replies from KS Chartered Engineers."}),e.jsxs("div",{className:"ks-ai-perm-actions",children:[n!=="unsupported"&&e.jsx("button",{type:"button",onClick:()=>_(n!=="denied"),className:"ks-ai-perm-primary",children:n==="denied"?e.jsxs(e.Fragment,{children:[e.jsx(be,{size:15}),e.jsx("span",{children:"Check Permission Again"})]}):e.jsxs(e.Fragment,{children:[e.jsx(z,{size:15}),e.jsx("span",{children:"Allow Microphone & Speak"})]})}),e.jsx("button",{type:"button",onClick:()=>{B(!0),x(!1)},className:"ks-ai-perm-secondary",children:"Continue with Text Chat"})]})]})}),e.jsxs("div",{ref:O,className:"ks-ai-msgs",children:[K.map(s=>e.jsxs("div",{className:`ks-ai-bubble-wrap ${s.role==="user"?"is-user":"is-assistant"}`,children:[e.jsxs("div",{className:"ks-ai-bubble",children:[s.text,s.role==="assistant"&&e.jsxs("button",{type:"button",onClick:()=>U(s.text,s.lang||o),title:"Listen aloud","aria-label":"Listen aloud",style:{display:"inline-flex",alignItems:"center",gap:"4px",marginLeft:"8px",background:"none",border:"none",color:"#0284c7",fontSize:"11.5px",fontWeight:600,cursor:"pointer",padding:0},children:[e.jsx(ne,{size:12}),e.jsx("span",{children:"Listen"})]})]}),s.actions&&s.actions.length>0&&e.jsx("div",{className:"ks-ai-actions",children:s.actions.map((i,t)=>i.type==="whatsapp"?e.jsxs("a",{href:i.href,target:"_blank",rel:"noopener noreferrer",className:"ks-ai-act-btn ks-ai-act-btn--wa",children:[e.jsx(xe,{size:12}),e.jsx("span",{children:i.label}),e.jsx(me,{size:11})]},t):i.type==="quote"?e.jsxs("button",{type:"button",onClick:()=>ie(i),className:"ks-ai-act-btn ks-ai-act-btn--primary",children:[e.jsx("span",{children:i.label}),e.jsx(re,{size:12})]},t):e.jsxs("button",{type:"button",onClick:()=>ie(i),className:"ks-ai-act-btn",children:[e.jsx("span",{children:i.label}),e.jsx(re,{size:12})]},t))})]},s.id)),g&&e.jsx("div",{className:"ks-ai-bubble-wrap is-user",children:e.jsx("div",{className:"ks-ai-bubble",style:{background:"#991b1b"},children:E?`Listening: "${E}"`:"Listening... Speak your need now"})}),p&&e.jsx("div",{className:"ks-ai-bubble-wrap is-assistant",children:e.jsx("div",{className:"ks-ai-bubble",style:{color:"#64748b"},children:"Checking KS Chartered Engineers knowledge base..."})}),X&&e.jsx("div",{style:{fontSize:"12px",color:"#b91c1c",padding:"4px 6px"},children:X})]}),e.jsx("div",{className:"ks-ai-chips","aria-label":"Quick prompts",children:we.map(s=>e.jsx("button",{type:"button",onClick:()=>Y(s.query),className:"ks-ai-chip",children:s.label},s.label))}),e.jsxs("form",{className:"ks-ai-inputbar",onSubmit:s=>{s.preventDefault(),Y(T)},children:[e.jsx("button",{type:"button",onClick:te,className:`ks-ai-mic-btn ${g?"is-listening":""}`,title:g?"Stop Listening":`Speak in ${o==="hi-IN"?"Hindi/Hinglish":"English"}`,"aria-label":g?"Stop Listening":"Start Voice Input",children:g?e.jsx(ye,{size:18}):e.jsx(z,{size:18})}),e.jsx("input",{type:"text",value:T,onChange:s=>D(s.target.value),placeholder:o==="hi-IN"?"Apni need bolein ya likhein...":"Speak or type: How may I help you?",className:"ks-ai-text-input"}),e.jsx("button",{type:"submit",disabled:!T.trim()||p,className:"ks-ai-send-btn","aria-label":"Send message",children:e.jsx(ke,{size:16})})]})]})]})}export{Pe as default};
