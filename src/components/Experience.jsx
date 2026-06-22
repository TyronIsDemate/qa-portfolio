import { experience } from '../data/content.js'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="section__title"><span className="section__num">03.</span> Experience</h2>
      <div className="timeline">
        {experience.map((job) => (
          <article className="timeline__item" key={job.title + job.company}>
            <div className="timeline__meta">
              <span className="timeline__date">{job.date}</span>
            </div>
            <div className="timeline__body">
              <h3>{job.title} <span className="timeline__company">{job.company}</span></h3>
              <p className="timeline__loc">{job.location}</p>
              <ul>
                {job.points.map((point, i) => <li key={i}>{point}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
