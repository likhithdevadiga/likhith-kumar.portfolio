import { useEffect, useRef, useState } from 'react'
import { profile, projects, skills, experience, asset } from './data'
import { answer } from './assistant'

type Line = { k: 'in' | 'out'; t: string }
const HELP = 'Commands: help, about, projects, skills, experience, resume, contact, ask <question>, open <section>, clear'

export default function Terminal({ go }: { go: (id: string) => void }) {
  const [lines, setLines] = useState<Line[]>([{ k: 'out', t: "Welcome. Type 'help' to begin." }])
  const [val, setVal] = useState('')
  const hist = useRef<string[]>([]); const idx = useRef(0)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }) }, [lines])

  const run = (raw: string): string | null => {
    const [cmd, ...rest] = raw.trim().split(/\s+/); const arg = rest.join(' ')
    switch (cmd.toLowerCase()) {
      case 'help': return HELP
      case 'about': return `${profile.name} — ${profile.title}\n${profile.summary}`
      case 'projects': return projects.map((p) => `• ${p.name.padEnd(18)} ${p.domain}`).join('\n')
      case 'skills': return skills.map((s) => s.name).join(' · ')
      case 'experience': return experience.map((e) => `${e.company} · ${e.period}\n   ${e.roles.join('\n   ')}`).join('\n')
      case 'resume': { const a = document.createElement('a'); a.href = asset(profile.resume); a.download = profile.resume; a.click(); return 'Downloading resume…' }
      case 'contact': return `${profile.email}\n${profile.phone}\n${profile.linkedin}`
      case 'ask': return arg ? answer(arg) : 'Usage: ask <question>'
      case 'open': { const ok = ['home','about','work','leadership','journey','skills','terminal','contact']; if (ok.includes(arg)) { go(arg); return `Navigating to ${arg}` } return 'Sections: ' + ok.join(', ') }
      case 'clear': setLines([]); return null
      case '': return null
      default: return `Command not found: ${cmd}. ${HELP}`
    }
  }
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); const v = val; setVal('')
    if (v.trim()) { hist.current.push(v); idx.current = hist.current.length }
    const out = run(v)
    if (v.trim().toLowerCase() === 'clear') return
    setLines((l) => [...l, { k: 'in', t: v }, ...(out ? [{ k: 'out' as const, t: out }] : [])])
  }
  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp' && idx.current > 0) { e.preventDefault(); setVal(hist.current[--idx.current]) }
    if (e.key === 'ArrowDown') { e.preventDefault(); idx.current = Math.min(idx.current + 1, hist.current.length); setVal(hist.current[idx.current] ?? '') }
  }
  return (
    <div className="term" onClick={() => document.getElementById('term-in')?.focus()}>
      <div className="term-bar"><i /><i /><i /><span>likhith@portfolio ~</span></div>
      <div className="term-body" ref={box} role="log" aria-live="polite">
        {lines.map((l, i) => <pre key={i} className={l.k}>{l.k === 'in' ? '$ ' + l.t : l.t}</pre>)}
      </div>
      <form onSubmit={submit} className="term-form">
        <span>$</span>
        <input id="term-in" value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={key} aria-label="Terminal command" autoComplete="off" spellCheck={false} placeholder="help" />
      </form>
    </div>
  )
}
