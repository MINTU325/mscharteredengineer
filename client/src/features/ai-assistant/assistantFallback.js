export const QUICK_PROMPTS = [
  {
    label: 'PESO Diesel Tank License',
    query: 'What does KS Chartered Engineers provide for PESO diesel tank license?'
  },
  {
    label: 'Plant & Property Valuation',
    query: 'Do you do IBBI Registered Valuation for bank loans and Capital Gains 50C?'
  },
  {
    label: 'AI Business Automation',
    query: 'How can KS Tech Labs automate WhatsApp leads, quotes, and payments?'
  },
  {
    label: 'CEIG & Solar Approval',
    query: 'Can you help with CEIG electrical approval and solar structural stability?'
  }
];

const FALLBACK_CATALOG = [
  {
    title: 'PESO License Consultancy',
    route: '/services/peso-license-consultancy',
    quoteService: 'PESO License Consultancy (Petroleum, Explosives, Gas & SMPV)',
    keywords: ['peso', 'petroleum', 'diesel', 'petrol', 'hsd', 'form 15', 'form 16', 'explosive', 'gas cylinder', 'smpv', 'lpg', 'cng', 'poison', 'prohibition'],
    replyEn:
      'KS Chartered Engineers handles complete PESO licensing for Petroleum storage (Form 15/16), Explosives, Gas Cylinders, SMPV vessels, and Poison/Prohibition permits—covering AutoCAD layout drawings, fresh approvals, and renewals across India.',
    replyHi:
      'KS Chartered Engineers Petroleum (Form 15/16), Explosives, Gas Cylinders aur SMPV ke liye AutoCAD drawings ke saath complete PESO licensing clearance deta hai.'
  },
  {
    title: 'Registered Valuers (IBBI & Sec 34 AB)',
    route: '/registered-valuers',
    quoteService: 'Registered Valuation (IBBI & Income Tax Sec 34 AB)',
    keywords: ['valuation', 'valuer', 'ibbi', '50c', 'capital gains', 'bank loan', 'mortgage', 'property', 'land', 'machinery', 'plant', 'nclt', 'ibc'],
    replyEn:
      'Er. KS (IIT Roorkee, IBBI Registered Valuer & Sec 34 AB) provides certified Valuation reports for Plant & Machinery, Property & Land, Bank Loans (FMV/FSV), Capital Gains Tax 50C, and IBC/NCLT proceedings.',
    replyHi:
      'Er. KS (IIT Roorkee, IBBI Registered Valuer & Sec 34 AB) Plant & Machinery, Property/Land, Bank Loan (FMV/FSV) aur Capital Gains 50C ke liye certified valuation reports dete hain.'
  },
  {
    title: 'Chartered Engineer Certification',
    route: '/chartered-engineer',
    quoteService: 'Chartered Engineer Certification (DGFT / Customs / PSIC)',
    keywords: ['chartered engineer', 'ceng', 'dgft', 'epcg', 'customs', 'import', 'used machinery', 'rul', 'capacity', 'scomet', 'psic', 'pmi', 'siib', 'dri', 'load port', 'abandoned', 'e-waste', 'survey', 'debonding'],
    replyEn:
      'We issue Chartered Engineer certificates (CEng India MIE) for DGFT EPCG/Advance Auth, SCOMET verification, Customs used machinery import/export, Load Port Form A, SIIB/DRI opinions, PSIC scrap/export inspections, PMI alloy testing, e-waste/gas checks, and port cargo surveys.',
    replyHi:
      'Hum DGFT EPCG/4K, SCOMET verification, Customs used machinery, Load Port Form A, SIIB/DRI opinion, PSIC inspection, PMI testing aur port cargo surveys ke liye Chartered Engineer certificates dete hain.'
  },
  {
    title: 'CEIG, Substation & Solar Engineering',
    route: '/electrical-services',
    quoteService: 'CEIG Approval & Electrical / Solar Consultancy',
    keywords: ['ceig', 'electrical', 'substation', 'transformer', 'solar', 'mms', 'staad', 'harmonics', 'energy audit', 'fire', 'noc'],
    replyEn:
      'Our engineering team manages CEIG approvals (CEA 2023), 11kV–132kV substation testing & overhauling, Solar Structural Stability (STAAD.Pro Form-B), BEE Energy Audits, and Fire Safety NOC audits.',
    replyHi:
      'Hum CEIG approval, Substation testing, Solar Structural Stability (Form-B), Energy Audits aur Fire Safety NOC services provide karte hain.'
  },
  {
    title: 'KS Tech Labs — AI Business Automation',
    route: '/tech-products',
    quoteService: 'AI Business Automation & KS Lab',
    keywords: ['ai', 'automation', 'whatsapp', 'crm', 'quote', 'quotation', 'invoice', 'reminder', 'tech', 'bot', 'school', 'ks lab'],
    replyEn:
      'KS Tech Labs builds client-owned AI automation in 5–7 days: automated WhatsApp lead replies, instant quotation drafting from your rate cards, and overdue payment reminders—plus KS Lab STEAM setup for schools.',
    replyHi:
      'KS Tech Labs 5–7 din mein WhatsApp lead auto-reply, instant rate-card quotation AI aur payment recovery deploy karta hai—saath hi schools ke liye KS Lab setup bhi available hai.'
  }
];

export function runClientFallback(query = '', lang = 'en-IN') {
  const q = String(query).toLowerCase();
  const isHi = lang.startsWith('hi') || /[\u0900-\u097F]|\b(kya|kaise|chahiye|btao|batao|mujhe|krna|karna)\b/i.test(q);
  const match = FALLBACK_CATALOG.find((item) => item.keywords.some((kw) => q.includes(kw)));

  const waUrl = `https://wa.me/919158658885?text=${encodeURIComponent(
    `Hello Er. KS, I need help with: ${query.slice(0, 160)}`
  )}`;

  if (match) {
    return {
      reply: `${isHi ? match.replyHi : match.replyEn} (+91 91586 58885)`,
      lang: isHi ? 'hi-IN' : 'en-IN',
      actions: [
        { type: 'navigate', label: `Open ${match.title}`, route: match.route },
        { type: 'quote', label: 'Get Fast Quote', service: match.quoteService },
        { type: 'whatsapp', label: 'WhatsApp Er. KS', href: waUrl }
      ]
    };
  }

  return {
    reply: isHi
      ? 'KS Chartered Engineers Valuation (IBBI/50C), Chartered Engineer DGFT/Customs, PESO Licenses, CEIG Electrical aur AI Business Automation provide karta hai. Kripya apni exact need batayein ya +91 91586 58885 par call karein.'
      : 'KS Chartered Engineers offers IBBI & 50C Valuations, DGFT/Customs Chartered Engineer certificates, PESO licenses, CEIG electrical audits, and AI Business Automation. Share your exact requirement or reach +91 91586 58885.',
    lang: isHi ? 'hi-IN' : 'en-IN',
    actions: [
      { type: 'navigate', label: 'Explore All Services', route: '/services' },
      { type: 'quote', label: 'Request Consultation', service: 'Chartered Engineer Consultation' },
      { type: 'whatsapp', label: 'WhatsApp Er. KS', href: waUrl }
    ]
  };
}
