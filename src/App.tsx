import { lazy, Suspense, useMemo, useState } from 'react'
import { BrowserRouter, Link, Route, Routes as RouterRoutes, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, Copy, Facebook, GraduationCap, Menu, Share2, Sparkles, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import type { ExperienceData, ThemeId } from './types'
import { createExperienceUrl, decodeExperience, defaultExperience, FIELD_LIMITS, validateExperience } from './utils/experience'
import { copyText, nativeShare, socialUrl } from './utils/share'
import ThreeFallback from './components/ThreeFallback'

const HologramScene = lazy(() => import('./components/HologramScene'))

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20l1-4.2A8.5 8.5 0 1 1 20.5 11.7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M8.2 7.6c.2-.4.4-.4.7-.4h.5c.2 0 .3.1.4.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.1.2-.2.3 0 .6.4.7 1 1.3 1.6 1.7.6.4 1.1.7 1.5.9.2.1.4.1.5-.1l.7-1c.2-.2.4-.3.6-.2l1.7.8c.3.1.5.2.5.4.1.2 0 1-.2 1.4-.3.5-.9.9-1.5 1-.4.1-.9.2-2.9-.6-2.4-1-4-3.3-4.1-3.5-.2-.2-1-1.3-1-2.5 0-1.2.6-1.8.9-1.9Z" fill="currentColor" />
    </svg>
  )
}

const themes: Array<{ id: ThemeId; name: string; description: string }> = [
  { id: 'royal', name: 'Royal Purple & Gold', description: 'Cinematic and majestic' },
  { id: 'pink', name: 'Pink Champagne', description: 'Elegant and luminous' },
  { id: 'blue', name: 'Electric Blue', description: 'Bold and futuristic' },
  { id: 'cosmic', name: 'Cosmic Holographic', description: 'Dreamlike and celestial' },
]

function Brand() {
  return <Link className="brand" to="/" aria-label="HoloGrad home"><GraduationCap size={24} /><span>HOLO<span>GRAD</span></span></Link>
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <Brand />
      <button className="menu-button" type="button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
        <a href="/#experience" onClick={() => setOpen(false)}>Experience</a>
        <a href="/#how" onClick={() => setOpen(false)}>How it works</a>
        <a href="/#themes" onClick={() => setOpen(false)}>Themes</a>
        <Link className="nav-cta" to="/create" onClick={() => setOpen(false)}>Create yours</Link>
      </nav>
    </header>
  )
}

function HomePage() {
  return (
    <main>
      <Header />
      <section className="hero-section">
        <div className="hero-orb" aria-hidden="true" />
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="eyebrow"><Sparkles size={14} /> A moment worthy of you</div>
          <h1>Your Graduation<br />Deserves <em>Something Magical.</em></h1>
          <p>Celebrate your journey with an extraordinary 3D holographic graduation experience. Personalize it, reveal it, and share your magic with the world.</p>
          <div className="hero-actions">
            <Link className="button primary" to="/create">Create My Graduation Surprise <ArrowRight size={18} /></Link>
            <a className="button ghost" href="#experience">Explore the Experience</a>
          </div>
        </motion.div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.8, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.2 }}>
          <div className="cap-visual" aria-label="Animated holographic graduation cap">
            <div className="cap-board"><div className="cap-tassel" /></div>
            <div className="cap-crown" />
          </div>
        </motion.div>
      </section>

      <section className="story-strip" id="experience">
        <span>Personalized</span><i /> <span>Cinematic</span><i /> <span>Shareable</span><i /> <span>Yours Forever</span>
      </section>

      <section className="section" id="how">
        <div className="section-heading"><div className="eyebrow">Four simple moments</div><h2>Turn achievement into<br /><em>a lasting celebration.</em></h2></div>
        <div className="steps">
          {[
            ['01', 'Make it yours', 'Add your name, degree, institution, and a message from the heart.'],
            ['02', 'Choose a world', 'Select a visual theme that matches your personality and moment.'],
            ['03', 'Reveal the magic', 'Watch your personalized graduation story unfold in 3D.'],
            ['04', 'Share the moment', 'Send one beautiful link anywhere, without creating an account.'],
          ].map(([number, title, text]) => (
            <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>

      <section className="section themes-section" id="themes">
        <div className="section-heading"><div className="eyebrow">Choose your atmosphere</div><h2>Four worlds.<br /><em>One unforgettable moment.</em></h2></div>
        <div className="theme-grid">
          {themes.map((theme) => <Link className={`theme-card ${theme.id}`} to="/create" key={theme.id}>
            <div className="theme-sphere" /><span>{theme.name}</span><small>{theme.description}</small>
          </Link>)}
        </div>
      </section>

      <section className="section faq">
        <div className="section-heading"><div className="eyebrow">Good to know</div><h2>Questions,<br /><em>beautifully answered.</em></h2></div>
        <div className="faq-list">
          {[
            ['Do I need an account?', 'No. HoloGrad works directly in your browser and the personalized details live inside the shareable link.'],
            ['Can friends open it on another device?', 'Yes. The generated link restores the complete experience on any modern browser.'],
            ['Is it free to create?', 'Yes. Your first and every graduation experience is free to create and share.'],
          ].map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>

      <section className="final-cta">
        <div className="eyebrow">Your achievement, celebrated</div>
        <h2>Ready to make<br /><em>your moment magical?</em></h2>
        <Link className="button primary" to="/create">Create My Graduation Surprise <ArrowRight size={18} /></Link>
      </section>
      <footer><Brand /><p>© 2026 HoloGrad. Your achievement. Your moment. Your magic.</p></footer>
    </main>
  )
}

function PreviewCard({ value }: { value: ExperienceData }) {
  return (
    <div className={`preview-card ${value.theme}`}>
      <div className="preview-stars" />
      <div className="preview-cap"><div /></div>
      <div className="preview-copy">
        <small>CONGRATULATIONS</small>
        <strong>{value.name || 'Your Name'}</strong>
        <span>{value.degree || 'Your Degree'}</span>
        <p>{value.institution || 'Your Institution'} · {value.year || 'Year'}</p>
      </div>
    </div>
  )
}

function CustomizePage() {
  const navigate = useNavigate()
  const [value, setValue] = useState<ExperienceData>({ ...defaultExperience })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [step, setStep] = useState(1)
  const [linkError, setLinkError] = useState('')

  const update = (field: keyof ExperienceData, text: string) => {
    setValue((current) => ({ ...current, [field]: text }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const generate = () => {
    const validation = validateExperience(value)
    setErrors(validation)
    if (Object.keys(validation).length) return
    try {
      const url = createExperienceUrl(value)
      navigate(`/g?data=${url.split('data=')[1]}`)
    } catch (error) {
      setLinkError(error instanceof Error ? error.message : 'Unable to create this link.')
    }
  }

  return (
    <main className="studio-page">
      <Header />
      <div className="studio-shell">
        <section className="studio-form">
          <div className="studio-heading">
            <span>PERSONALIZATION STUDIO</span>
            <h1>Create your magic.</h1>
            <div className="step-track"><i className={step >= 1 ? 'active' : ''} /><i className={step >= 2 ? 'active' : ''} /></div>
          </div>
          {step === 1 ? (
            <div className="form-grid">
              {[
                ['name', 'Graduate’s full name', 'Taufeeq Abdurrahman'],
                ['nickname', 'Nickname or subtitle', 'The Graduate'],
                ['degree', 'Degree or qualification', 'Bachelor of Science'],
                ['institution', 'Institution name', 'Bayero University Kano'],
                ['year', 'Graduation year', '2026'],
              ].map(([field, label, placeholder]) => (
                <label className={field === 'year' ? 'field short' : 'field'} key={field}>
                  <span>{label} <small>{String(value[field as keyof ExperienceData]).length}/{FIELD_LIMITS[field as keyof typeof FIELD_LIMITS]}</small></span>
                  <input
                    value={String(value[field as keyof ExperienceData])}
                    maxLength={FIELD_LIMITS[field as keyof typeof FIELD_LIMITS]}
                    placeholder={placeholder}
                    onChange={(event) => update(field as keyof ExperienceData, event.target.value)}
                  />
                  {errors[field] && <b>{errors[field]}</b>}
                </label>
              ))}
              <label className="field full">
                <span>Personal congratulations message <small>{value.message.length}/{FIELD_LIMITS.message}</small></span>
                <textarea value={value.message} maxLength={FIELD_LIMITS.message} onChange={(event) => update('message', event.target.value)} />
                {errors.message && <b>{errors.message}</b>}
              </label>
            </div>
          ) : (
            <div className="studio-themes">
              {themes.map((theme) => (
                <button type="button" className={value.theme === theme.id ? `theme-choice ${theme.id} selected` : `theme-choice ${theme.id}`} key={theme.id} onClick={() => setValue((current) => ({ ...current, theme: theme.id }))}>
                  <i /><span>{theme.name}<small>{theme.description}</small></span>{value.theme === theme.id && <Check size={18} />}
                </button>
              ))}
            </div>
          )}
          {linkError && <p className="form-error">{linkError}</p>}
          <div className="form-actions">
            {step === 2 && <button className="button ghost" type="button" onClick={() => setStep(1)}>Back</button>}
            {step === 1 ? <button className="button primary" type="button" onClick={() => setStep(2)}>Continue <ArrowRight size={18} /></button> :
              <button className="button primary" type="button" onClick={generate}>Preview My Magic <Sparkles size={18} /></button>}
          </div>
        </section>
        <aside className="preview-panel">
          <div className="preview-label"><span>LIVE PREVIEW</span><small>Sample experience</small></div>
          <PreviewCard value={value} />
        </aside>
      </div>
    </main>
  )
}

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')))
  } catch {
    return false
  }
}

function ExperiencePage() {
  const [params] = useSearchParams()
  const decoded = useMemo(() => decodeExperience(params.get('data') ?? ''), [params])
  const [stage, setStage] = useState(0)
  const [webgl] = useState(hasWebGL)
  const [feedback, setFeedback] = useState('')

  if (!decoded) return (
    <main className="error-page">
      <Header />
      <div><Sparkles /><h1>This link needs a little repair.</h1><p>The graduation link is invalid or incomplete.</p><Link className="button primary" to="/">Return Home</Link></div>
    </main>
  )

  const link = window.location.href
  const copy = async () => {
    const copied = await copyText(link)
    setFeedback(copied ? 'Graduation link copied!' : 'Copy failed. Please use the share button.')
  }
  const share = async () => {
    try {
      const shared = await nativeShare(link)
      setFeedback(shared ? 'Experience shared!' : 'Choose an option below to share.')
    } catch {
      setFeedback('Sharing could not be completed.')
    }
  }

  const advance = () => setStage((current) => Math.min(current + 1, 5))

  return (
    <main className={`experience-page ${decoded.theme}`}>
      <div className="experience-progress">{[0, 1, 2, 3, 4, 5].map((item) => <i key={item} className={stage >= item ? 'active' : ''} />)}</div>
      <div className="experience-canvas" aria-hidden={stage === 5}>
        {webgl ? (
          <Suspense fallback={<div className="canvas-loading">Preparing your magic…</div>}>
            <HologramScene theme={decoded.theme} stage={stage} />
          </Suspense>
        ) : <ThreeFallback name={decoded.name} theme={decoded.theme} stage={stage} />}
      </div>
      <AnimatePresence mode="wait">
        {stage === 0 && (
          <motion.section className="experience-center intro" key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="eyebrow">A personal celebration for</div><h1>Something extraordinary<br /><em>awaits...</em></h1>
            <button className="reveal-button" type="button" onClick={advance}><span>Reveal The Magic</span><Sparkles /></button>
          </motion.section>
        )}
        {stage === 1 && (
          <motion.section className="experience-center cap-stage" key="cap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p>Your achievement is in the making</p><button className="stage-next" type="button" onClick={advance}>Continue <ArrowRight /></button>
          </motion.section>
        )}
        {stage === 2 && (
          <motion.section className="experience-center name-stage" key="name" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <small>{decoded.nickname}</small><h1>{decoded.name}</h1><p>{decoded.degree} · {decoded.institution}</p><button className="stage-next" type="button" onClick={advance}>The moment blooms <ArrowRight /></button>
          </motion.section>
        )}
        {stage === 3 && (
          <motion.section className="experience-center flower-stage" key="flower" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <h1>Flowers for<br /><em>the work you gave.</em></h1><button className="stage-next" type="button" onClick={advance}>Celebrate <ArrowRight /></button>
          </motion.section>
        )}
        {stage === 4 && (
          <motion.section className="experience-center celebration-stage" key="celebration" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <small>CONGRATULATIONS</small><h1>{decoded.name}</h1><p>{decoded.message}</p><span>{decoded.degree} · {decoded.year}</span><button className="stage-next" type="button" onClick={advance}>Open Your Final Moment <ArrowRight /></button>
          </motion.section>
        )}
        {stage === 5 && (
          <motion.section className="experience-center final-stage" key="final" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="eyebrow">Love this graduation experience?</div><h1>Your journey deserves<br /><em>to be celebrated.</em></h1>
            <div className="share-actions">
              <button className="button primary" type="button" onClick={share}><Share2 size={18} /> Share This Experience</button>
              <button className="button ghost" type="button" onClick={copy}><Copy size={18} /> Copy Graduation Link</button>
            </div>
            <div className="social-row">
              <a aria-label="Share on Facebook" href={socialUrl('facebook', link)} target="_blank" rel="noreferrer"><Facebook /></a>
              <a aria-label="Share on WhatsApp" href={socialUrl('whatsapp', link)} target="_blank" rel="noreferrer"><WhatsAppIcon /></a>
            </div>
            {feedback && <p className="share-feedback" role="status">{feedback}</p>}
            <Link className="create-own" to="/create">Create Your Own Graduation Surprise <ArrowRight size={16} /></Link>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <RouterRoutes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CustomizePage />} />
        <Route path="/g" element={<ExperiencePage />} />
        <Route path="*" element={<HomePage />} />
      </RouterRoutes>
    </BrowserRouter>
  )
}
