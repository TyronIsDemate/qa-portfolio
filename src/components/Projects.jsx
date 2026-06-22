import { projects } from '../data/content.js'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section__title"><span className="section__num">04.</span> Featured Work &amp; Samples</h2>
      <p className="section__lead">
        Sanitized samples that demonstrate how I think about quality.{' '}
        <strong>Never include confidential employer data</strong> — recreate examples with dummy products.
      </p>
      <div className="cards">
        {projects.map((p) => (
          <article className="card" key={p.title}>
            <span className="card__tag">{p.tag}</span>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <a className="card__link" href={p.href}>{p.cta} →</a>
          </article>
        ))}
      </div>
    </section>
  )
}
