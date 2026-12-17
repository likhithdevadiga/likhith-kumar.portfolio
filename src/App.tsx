import { useCallback, useEffect, useMemo, useState } from 'react'
import { Download, Mail, Phone, Linkedin, Github, MapPin, Command, ArrowUpRight, ChevronDown } from 'lucide-react'
import { profile, stats, projects, experience, education, leadership, skills, asset, type Project } from './data'
import Terminal from './Terminal'
import Palette, { type Item } from './Palette'

const NAV: [string, string][] = [['home', 'Home'], ['about', 'About'], ['work', 'Work'], ['leadership', 'Leadership'], ['journey', 'Journey'], ['skills', 'Skills'], ['terminal', 'Terminal'], ['contact', 'Contact']]

function Section({ id, kicker, title, children }: { id: string; kicker: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="sec" aria-labelledby={id + '-h'}>
      <p className="kicker">{kicker}</p><h2 id={id + '-h'}>{title}</h2>{children}
    </section>
  )
}

function Case({ p }: { p: Project }) {
  const [open, setOpen] = useState(false)
  return (
    <article className={'card' + (p.featured ? ' feat' : '')}>
      <div className="meta"><span>{p.domain}</span><span>{p.company}</span></div>
      <h3>{p.name}</h3><p>{p.summary}</p>
      <button className="link" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide technologies' : 'Technologies'} <ChevronDown size={14} className={open ? 'flip' : ''} /></button>
      {open && <div className="detail"><dl><dt>Technologies</dt><dd className="chips">{p.stack.map((s) => <code key={s}>{s}</code>)}</dd></dl></div>}
    </article>
  )
}

function SkillMap() {
  const [sel, setSel] = useState<string>(skills[0].name); const s = skills.find((x) => x.name === sel)!
  const groups = [...new Set(skills.map((x) => x.group))]
  return (
    <div className="skillmap">
      <div>{groups.map((g) => (
        <div key={g} className="grp"><h4>{g}</h4><div className="chips">{skills.filter((x) => x.group === g).map((x) => <button key={x.name} className={'chip' + (x.name === sel ? ' on' : '')} onClick={() => setSel(x.name)}>{x.name}</button>)}</div></div>
      ))}</div>
      <aside className="panel" aria-live="polite"><h3>{s.name}</h3><p>{s.does}</p><p className="mono">Where: {s.where}</p></aside>
    </div>
  )
}

export default function App() {
  const [pal, setPal] = useState(false)
  const go = useCallback((id: string) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }, [])
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPal((p) => !p) } }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [])
  const items: Item[] = useMemo(() => [
    ...NAV.map(([id, l]): Item => ({ label: l, group: 'Go to', run: () => go(id) })),
    ...projects.map((p): Item => ({ label: p.name, group: 'Project', run: () => go('work') })),
    ...skills.map((s): Item => ({ label: s.name, group: 'Skill', run: () => go('skills') })),
    { label: 'Download resume', group: 'Action', run: () => { const a = document.createElement('a'); a.href = asset(profile.resume); a.download = profile.resume; a.click() } },
    { label: 'Email ' + profile.email, group: 'Contact', run: () => { location.href = 'mailto:' + profile.email } },
    { label: 'LinkedIn', group: 'Contact', run: () => window.open(profile.linkedin, '_blank', 'noopener') },
    { label: 'Call ' + profile.phone, group: 'Contact', run: () => { location.href = 'tel:' + profile.phone } },
  ], [go])

  const [msg, setMsg] = useState({ name: '', from: '', body: '' })
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + msg.name)}&body=${encodeURIComponent(msg.body + '\n\n— ' + msg.name + ' (' + msg.from + ')')}`

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="nav">
        <button className="brand" onClick={() => go('home')}>LIKHITH<span>.</span></button>
        <nav aria-label="Primary">{NAV.map(([id, l]) => <a key={id} href={'#' + id} onClick={(e) => { e.preventDefault(); go(id) }}>{l}</a>)}</nav>
        <button className="kbd" onClick={() => setPal(true)} aria-label="Open command palette"><Command size={14} /> K</button>
      </header>
      <Palette open={pal} onClose={() => setPal(false)} items={items} />
      <main id="main">
        <section id="home" className="hero">
          <div>
            {/* <p className="kicker mono">LIKHITH — DIGITAL ENGINEERING STUDIO</p> */}
            <h1>I architect, build & lead <em>digital products</em> that make an impact.</h1>
            <p className="lead">{profile.name} · {profile.title}. {profile.summary}</p>
            <div className="cta">
              <button className="btn" onClick={() => go('work')}>Explore my work <ArrowUpRight size={16} /></button>
              <a className="btn ghost" href={asset(profile.resume)} download><Download size={16} /> Download resume</a>
            </div>
            <p className="hint mono">Press <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> to navigate</p>
          </div>
          <div className="photo">
            <img src={asset('profile.jpg')} alt="Portrait of Likhith Kumar" width="640" height="560" fetchPriority="high" />
            <div className="portrait-name" aria-label={profile.name}>
              <span>Likhith</span>
              <strong>Kumar</strong>
            </div>
          </div>
        </section>
        <div className="stats">{stats.map((s) => <div key={s.l}><b>{s.v}</b><span>{s.l}</span></div>)}</div>

        <Section id="about" kicker="01 / About" title="Mobile Technical Lead who builds and ships">
          <p className="wide">{profile.summary} Experienced in managing the complete product lifecycle, collaborating with stakeholders, delivering production-ready applications, integrating AI capabilities, and leveraging Agentic AI tools to accelerate development.</p>
          <p className="mono sm"><MapPin size={14} /> {profile.location} · {education.join(' · ')}</p>
        </Section>

        <Section id="work" kicker="02 / Selected work" title="Eleven production applications">
          <div className="grid">{projects.map((p) => <Case key={p.id} p={p} />)}</div>
        </Section>

        <Section id="leadership" kicker="03 / Technical leadership" title="Owning the outcome, from brief to store release">
          <div className="grid">{leadership.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        </Section>

        <Section id="journey" kicker="04 / Career journey" title="Sep 2018 → today">
          <ol className="timeline">{experience.map((e) => (
            <li key={e.company}><h3>{e.company} <small>{e.place}</small></h3><p className="mono sm">{e.period}</p>
              <p className="roles">{e.roles.join(' · ')}</p><ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul></li>
          ))}</ol>
        </Section>

        <Section id="skills" kicker="05 / Skills & technologies" title="Technology map">
          <SkillMap />
        </Section>

        <Section id="terminal" kicker="06 / Terminal" title="Ask the portfolio">
          <p className="wide">A working terminal. The <code>ask</code> command answers from curated portfolio content — no external AI service involved.</p>
          <Terminal go={go} />
        </Section>

        <Section id="contact" kicker="07 / Contact" title="Let's build something">
          <div className="contact">
            <div>
              <a href={'mailto:' + profile.email}><Mail size={16} /> {profile.email}</a>
              <a href={'tel:' + profile.phone}><Phone size={16} /> {profile.phone}</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> LinkedIn</a>
              {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a>}
              <a href={asset(profile.resume)} download><Download size={16} /> Resume (PDF)</a>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); location.href = mail }}>
              <label>Name<input required value={msg.name} onChange={(e) => setMsg({ ...msg, name: e.target.value })} /></label>
              <label>Your email<input required type="email" value={msg.from} onChange={(e) => setMsg({ ...msg, from: e.target.value })} /></label>
              <label>Message<textarea required rows={4} value={msg.body} onChange={(e) => setMsg({ ...msg, body: e.target.value })} /></label>
              <button className="btn" type="submit">Open in my email app</button>
            </form>
          </div>
        </Section>
      </main>
      <footer>{profile.name}</footer>
    </>
  )
}
