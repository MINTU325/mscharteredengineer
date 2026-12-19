const {
  COMPANY_PROFILE,
  WEBSITE_TOPICS,
  findMatchingTopics,
  buildSystemPrompt
} = require('./knowledgeBase');

function isHindiOrHinglish(text = '') {
  if (/[\u0900-\u097F]/.test(text)) return true;
  return /\b(kya|kaise|chahiye|btao|batao|mujhe|mujh|krna|karna|karo|kitna|lagta|hoga|hain|hai|ke liye|banwana|jaipur|valuation chahiye|madad)\b/i.test(
    text
  );
}

function buildActions(matchedTopics, queryText) {
  const actions = [];
  const primary = matchedTopics[0];

  if (primary) {
    actions.push({
      type: 'navigate',
      label: `Open ${primary.title}`,
      route: primary.route
    });
    actions.push({
      type: 'quote',
      label: 'Get Fast Quote',
      service: primary.quoteService
    });
  } else {
    actions.push({
      type: 'navigate',
      label: 'Explore All Services',
      route: '/services'
    });
    actions.push({
      type: 'quote',
      label: 'Request Consultation',
      service: 'Chartered Engineer Consultation'
    });
  }

  const waText = encodeURIComponent(
    `Hello Er. KS, I asked your website AI Assistant about: "${String(queryText || 'your services').slice(0, 180)}". Please share details.`
  );
  actions.push({
    type: 'whatsapp',
    label: 'WhatsApp Er. KS',
    href: `${COMPANY_PROFILE.whatsappUrl}?text=${waText}`
  });

  return actions;
}

function buildFallbackReply(query, matchedTopics, hindiMode) {
  if (matchedTopics.length > 0) {
    const primary = matchedTopics[0];
    const extra = matchedTopics[1];
    const mainText = hindiMode ? primary.answerHi : primary.answerEn;
    const secondaryLine = extra
      ? hindiMode
        ? ` Iske alawa hum ${extra.title} bhi cover karte hain.`
        : ` We also assist with ${extra.title}.`
      : '';
    const cta = hindiMode
      ? ` Exact fees aur document checklist ke liye niche "Get Fast Quote" ya WhatsApp (${COMPANY_PROFILE.phone}) par connect karein.`
      : ` Use "Get Fast Quote" below or call ${COMPANY_PROFILE.phone} for exact timelines and document checklists.`;
    return `${mainText}${secondaryLine}${cta}`;
  }

  return hindiMode
    ? `KS Chartered Engineers (Er. KS, IIT Roorkee) Valuation (IBBI & 50C), Chartered Engineer DGFT/Customs certificates, PESO/Explosive/Gas licenses, CEIG Electrical audits aur KS Tech Labs AI Business Automation provide karta hai. Aap apni exact requirement batayein ya seedha ${COMPANY_PROFILE.phone} par WhatsApp karein.`
    : `KS Chartered Engineers (led by Er. KS, IIT Roorkee) offers IBBI & 50C Valuations, DGFT/Customs Chartered Engineer certification, PESO & statutory licenses, CEIG electrical/solar engineering, and KS Tech Labs AI Business Automation across India. Tell me what requirement you have, or connect on ${COMPANY_PROFILE.phone}.`;
}

async function queryGemini(query, matchedTopics, history = []) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = [];
  const safeHistory = Array.isArray(history) ? history.slice(-6) : [];
  for (const item of safeHistory) {
    if (!item || !item.text) continue;
    contents.push({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(item.text).slice(0, 600) }]
    });
  }
  contents.push({ role: 'user', parts: [{ text: query }] });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);

  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: buildSystemPrompt(matchedTopics) }]
        },
        contents,
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 280
        }
      })
    });

    if (!resp.ok) {
      return null;
    }

    const data = await resp.json();
    const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return candidateText ? candidateText.trim() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

exports.getAssistantHealth = (req, res) => {
  res.status(200).json({
    success: true,
    feature: 'KS Voice & Text AI Assistant',
    geminiEnabled: Boolean(process.env.GEMINI_API_KEY),
    topicsCount: WEBSITE_TOPICS.length
  });
};

exports.handleAssistantQuery = async (req, res) => {
  try {
    const rawQuery = (req.body && req.body.query) || '';
    const langHint = (req.body && req.body.lang) || '';
    const history = (req.body && req.body.history) || [];
    const query = String(rawQuery).trim().slice(0, 600);

    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Please speak or type a question so I can help.'
      });
    }

    const matchedTopics = findMatchingTopics(query);
    const hindiMode = langHint.startsWith('hi') || isHindiOrHinglish(query);

    let reply = await queryGemini(query, matchedTopics, history);
    let source = 'gemini';

    if (!reply) {
      reply = buildFallbackReply(query, matchedTopics, hindiMode);
      source = 'website-knowledge';
    }

    return res.status(200).json({
      success: true,
      source,
      reply,
      lang: hindiMode ? 'hi-IN' : 'en-IN',
      matchedTopics: matchedTopics.map((t) => ({ id: t.id, title: t.title, route: t.route })),
      actions: buildActions(matchedTopics, query)
    });
  } catch (err) {
    console.error('KS AI Assistant error:', err);
    return res.status(500).json({
      success: false,
      message: 'Assistant temporarily unavailable. Please call +91 91586 58885.'
    });
  }
};
