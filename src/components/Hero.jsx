import { profile } from '../data/content.js'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__text">
        <p className="hero__eyebrow">// {profile.role}</p>
        <h1 className="hero__title">{profile.name}</h1>
        <p className="hero__role">
          I ensure software ships <span>reliable</span>, <span>tested</span>, and <span>production-ready</span>.
        </p>
        <p className="hero__sub">
          QA Engineer with 5+ years across the full software testing life cycle —
          designing test strategies, building automated regression suites, and
          driving defects to resolution on web and mobile products.
        </p>
        <div className="hero__cta">
          <a className="btn btn--primary" href="#projects">View My Work</a>
          <a className="btn btn--ghost" href="#contact">Get In Touch</a>
        </div>
      </div>

      <Terminal />
    </section>
  )
}

function Terminal() {
  return (
    <div className="terminal" aria-hidden="true">
      <div className="terminal__bar">
        <span className="dot dot--red" />
        <span className="dot dot--amber" />
        <span className="dot dot--green" />
        <span className="terminal__title">qa-profile — bash</span>
      </div>
      <pre className="terminal__body">
<span className="c-prompt">tyron@qa</span>:<span className="c-path">~</span>$ whoami{'\n'}
<span className="c-out">Software QA Engineer · 5+ years</span>{'\n'}
<span className="c-prompt">tyron@qa</span>:<span className="c-path">~</span>$ cat focus.json{'\n'}
<span className="c-key">{'{'}</span>{'\n'}
{'  '}<span className="c-key">"manual"</span>:    <span className="c-str">"functional · regression · UAT"</span>,{'\n'}
{'  '}<span className="c-key">"automation"</span>: <span className="c-str">"Selenium · Cypress · Appium"</span>,{'\n'}
{'  '}<span className="c-key">"mobile"</span>:    <span className="c-str">"iOS · Android · cross-browser"</span>,{'\n'}
{'  '}<span className="c-key">"process"</span>:   <span className="c-str">"Agile · STLC · risk-based"</span>{'\n'}
<span className="c-key">{'}'}</span>{'\n'}
<span className="c-prompt">tyron@qa</span>:<span className="c-path">~</span>$ run tests <span className="cursor">▌</span>
      </pre>
    </div>
  )
}
