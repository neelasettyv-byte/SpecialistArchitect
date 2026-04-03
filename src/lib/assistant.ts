import { profile } from '../data/profile'

type SimpleMsg = { role: 'user' | 'assistant'; text: string }

const apiKey = import.meta.env.VITE_OPENAI_API_KEY as string | undefined
const apiUrl =
  (import.meta.env.VITE_OPENAI_API_URL as string | undefined) ||
  'https://api.openai.com/v1/chat/completions'

function buildContext(): string {
  const h = profile.hero
  return [
    `Name: ${profile.name}`,
    `Title: ${profile.title}`,
    `Role: ${h.headlineRole} · ${h.headlineSubtitle}`,
    `Declaration: ${h.declaration}`,
    `Expertise: ${h.expertise.join(' ')}`,
    `About: ${profile.about.join(' ')}`,
    `Skills: ${profile.skills.map((s) => s.name).join(', ')}`,
    `Projects: ${profile.projects.map((p) => p.title).join('; ')}`,
    `Email: ${profile.email}`,
  ].join('\n')
}

function demoReply(userText: string): string {
  const q = userText.toLowerCase()
  if (/(hi|hello|hey)\b/.test(q)) {
    return `Hello! I'm a demo assistant for ${profile.name}. Ask about skills, projects, experience, or how to contact them.`
  }
  if (/skill|tech|stack/.test(q)) {
    return `Highlighted skills include: ${profile.skills.map((s) => s.name).join(', ')}. Details are in the Skills section.`
  }
  if (/project|portfolio|built/.test(q)) {
    return `Check the Projects section for: ${profile.projects.map((p) => `${p.title} (${p.tags.join(', ')})`).join('; ')}.`
  }
  if (/experience|work|job|career/.test(q)) {
    const jobs = profile.experience.map((e) => `${e.role} at ${e.company}`).join('; ')
    return `Experience includes: ${jobs}. See the timeline on this page for more.`
  }
  if (/contact|email|reach|hire/.test(q)) {
    return `You can email ${profile.name} at ${profile.email} or use the Contact section for social links.`
  }
  if (/who are you|about/.test(q)) {
    return profile.about[0] ?? `${profile.name} — ${profile.title}`
  }
  if (/architect|role|expert|b2b|disney/.test(q)) {
    const h = profile.hero
    return `${h.headlineRole} · ${h.headlineSubtitle}. ${h.declaration} Expertise highlights: ${h.expertise.map((e) => e.replace(/^\[Placeholder\]\s*/, '')).join(' ')}`
  }
  if (/api|openai|key/.test(q)) {
    return 'To use a real model, set VITE_OPENAI_API_KEY (and optionally VITE_OPENAI_API_URL) at build time. Note: the key is embedded in the static bundle—use a backend proxy for production secrets.'
  }
  return `I match simple questions about this portfolio. Try asking about skills, projects, experience, or contact info. You can also wire up OpenAI via environment variables—see the README.`
}

export async function getAssistantReply(
  userText: string,
  history: SimpleMsg[],
): Promise<string> {
  if (!apiKey?.trim()) {
    return demoReply(userText)
  }

  const system = `You are a helpful assistant for ${profile.name}'s personal portfolio site. Answer concisely using only this context when relevant:\n${buildContext()}\nIf asked something outside this context, say you don't know or suggest email: ${profile.email}.`

  const body = {
    model: import.meta.env.VITE_OPENAI_MODEL || 'gpt-4o-mini',
    messages: [
      { role: 'system' as const, content: system },
      ...history.slice(-8).map((m) => ({ role: m.role, content: m.text })),
      { role: 'user' as const, content: userText },
    ],
    max_tokens: 400,
  }

  const res = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const err = await res.text()
    return `The model request failed (${res.status}). Falling back to tips: check your API key and CORS. Details: ${err.slice(0, 200)}`
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>
  }
  const text = data.choices?.[0]?.message?.content?.trim()
  return text || demoReply(userText)
}
