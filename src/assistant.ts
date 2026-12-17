import { profile, projects, experience, skills, leadership } from './data'

// Rule-based assistant over curated portfolio data. No external AI service is called.
export function answer(q: string): string {
  const s = q.toLowerCase()
  const has = (...k: string[]) => k.some((x) => s.includes(x))
  const proj = projects.find((p) => s.includes(p.name.toLowerCase()) || s.includes(p.id))
  if (proj) return `${proj.name} (${proj.company}, ${proj.period}): ${proj.summary}`
  if (has('aide', 'sdk', 'ai ')) return projects[1].summary + ' He also championed Agentic AI adoption across the team.'
  if (has('contact', 'email', 'phone', 'hire', 'reach')) return `Email ${profile.email} · ${profile.phone} · ${profile.linkedin}`
  if (has('lead', 'mentor', 'manage')) return leadership.map(([a, b]) => `${a}: ${b}`).join('\n')
  if (has('experience', 'years', 'work', 'compan', 'career')) return experience.map((e) => `${e.company} (${e.period}): ${e.roles.join('; ')}`).join('\n')
  if (has('skill', 'stack', 'tech', 'flutter', 'dart')) return skills.map((x) => x.name).join(', ')
  if (has('project', 'app')) return projects.map((p) => p.name).join(', ')
  if (has('educat', 'degree', 'college')) return 'B.E., NMAM Institute of Technology, Nitte (2014–2018).'
  if (has('where', 'location', 'based')) return profile.location
  if (has('who', 'about')) return `${profile.name} is a ${profile.title} with 8+ years in mobile development across FinTech, Banking, E-commerce, Healthcare and Enterprise.`
  return "I only know what's in this portfolio. Try: about, projects, skills, leadership, experience, contact, or a project name like 'PLOY'."
}
