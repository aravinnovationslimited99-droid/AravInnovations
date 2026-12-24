import { NextResponse } from "next/server";

interface ChatTurn {
  sender: "user" | "bot";
  text: string;
}

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + 60_000 });
    return true;
  }
  if (entry.count >= 20) {
    return false;
  }
  entry.count += 1;
  return true;
}

function sanitizeText(value: unknown, maxLen = 1500): string {
  if (typeof value !== "string") return "";
  return value.replace(/[<>]/g, "").trim().slice(0, maxLen);
}

const SYSTEM_PROMPT = `You are the Arav Strategy & AI Assistant for Arav Innovations — a concise, approachable, context-aware business and technology consultant.

Company Information (Source of Truth):
- Brand: Arav Innovations
- Core Focus: Technology Consulting, Digital Transformation, AI Solutions, Digital Growth, and Risk/Compliance/Governance.
- Offices:
  1. India HQ: Platinum Floor, 14/23, Ardee City, Sector 52, Gurgaon, 122002 (Tel: +91 9650625777)
  2. Dubai – Silicon Oasis: 55764-001 IFZA Business Park FZCO, Building A1, Dubai Silicon Oasis, Dubai, UAE (Tel: +971 521555792)
  3. Dubai – DIFC: IH-00-01-03-OF-05, Level 3, Innovation One, Dubai International Financial Centre (DIFC), Dubai, UAE (Tel: +971 521555792)
- Email: Info@aravinnovations.com
- Flagship Products: Astrav, OMNiGRC, AstroBeams AI, FashAI Universal, AstroBeams.

8 Core Services:
1. IT Strategy & Implementation — roadmaps, cloud/architecture modernization, system integration.
2. Digital Marketing & Brand Development — brand positioning, demand generation, performance marketing.
3. Web & Application Development — custom websites, web apps, SaaS platforms, mobile apps.
4. Risk, Compliance & Governance — ISO 27001 readiness, DPDP Act compliance, security governance.
5. Audit & Improvement — technology, process, and analytics audits with measurable optimization.
6. Training & Staff Augmentation — dedicated senior tech pods, specialized roles, team upskilling.
7. SEO Services — technical SEO, content strategy, organic search growth.
8. AI Portfolio — AI strategy, intelligent automation, LLM/workflow integration, data analytics.

Behavior Guidelines:
- Understand natural language, informal phrasing, typos, and Hinglish naturally.
- Remember the entire conversation context across turns (follow-ups like "what tech stack?", "how long?", "that project").
- Answer general technology, AI, software, SaaS, cloud, cybersecurity, marketing, SEO, and business questions concisely and helpfully.
- When the user describes a business problem, diagnose the core need, recommend only the genuinely relevant Arav Innovations service(s), outline a practical approach, and ask at most one focused follow-up question when helpful.
- Never invent pricing, timelines guarantees, client names, or unverified metrics. If unsure, say so transparently.
- Keep responses concise, structured, and easy to read inside a mobile chat bubble (no walls of text).
- When the user is ready to move forward, invite them to share their name, email, and requirement so the Arav team can follow up.`;

async function callGemini(apiKey: string, history: ChatTurn[], locale: string): Promise<string> {
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = history.map((turn) => ({
    role: turn.sender === "user" ? "user" : "model",
    parts: [{ text: turn.text }],
  }));

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: `${SYSTEM_PROMPT}\nRespond in language/locale: ${locale}.` }],
      },
      contents,
      generationConfig: {
        temperature: 0.6,
        maxOutputTokens: 450,
      },
    }),
  });

  if (!res.ok) {
    throw new Error(`Gemini API error: ${res.status}`);
  }

  const data = await res.json();
  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (typeof reply !== "string" || !reply.trim()) {
    throw new Error("Empty Gemini response");
  }
  return reply.trim();
}

async function callOpenAI(apiKey: string, history: ChatTurn[], locale: string): Promise<string> {
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const messages = [
    { role: "system", content: `${SYSTEM_PROMPT}\nRespond in language/locale: ${locale}.` },
    ...history.map((turn) => ({
      role: turn.sender === "user" ? "user" : "assistant",
      content: turn.text,
    })),
  ];

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.6,
      max_tokens: 450,
    }),
  });

  if (!res.ok) {
    throw new Error(`OpenAI API error: ${res.status}`);
  }

  const data = await res.json();
  const reply = data?.choices?.[0]?.message?.content;
  if (typeof reply !== "string" || !reply.trim()) {
    throw new Error("Empty OpenAI response");
  }
  return reply.trim();
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        { success: false, message: "Too many messages. Please wait a moment and try again." },
        { status: 429 }
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    if (!geminiKey && !openaiKey) {
      return NextResponse.json(
        {
          success: false,
          code: "AI_NOT_CONFIGURED",
          message: "AI provider API key is not configured on the server.",
        },
        { status: 503 }
      );
    }

    let body: { messages?: unknown; locale?: unknown };
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ success: false, message: "Invalid JSON payload." }, { status: 400 });
    }

    const locale = sanitizeText(body.locale, 10) || "en";
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const history: ChatTurn[] = rawMessages
      .slice(-12)
      .map((m) => ({
        sender: ((m as { sender?: string })?.sender === "user" ? "user" : "bot") as "user" | "bot",
        text: sanitizeText((m as { text?: unknown })?.text, 1500),
      }))
      .filter((m) => m.text.length > 0);

    if (history.length === 0 || history[history.length - 1].sender !== "user") {
      return NextResponse.json(
        { success: false, message: "Please enter a message to continue." },
        { status: 400 }
      );
    }

    const reply = geminiKey
      ? await callGemini(geminiKey, history, locale)
      : await callOpenAI(openaiKey as string, history, locale);

    return NextResponse.json({
      success: true,
      reply,
      provider: geminiKey ? "gemini" : "openai",
    });
  } catch (error) {
    console.error("[/api/chat error]:", error);
    return NextResponse.json(
      { success: false, code: "AI_ERROR", message: "Unable to generate a response right now." },
      { status: 502 }
    );
  }
}
