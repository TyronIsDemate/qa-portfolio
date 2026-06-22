import { profile } from '../data/content.js'

export default function Contact() {
  return (
    <section id="contact" className="section section--contact">
      <p className="section__num section__num--center">05. What's Next</p>
      <h2 className="contact__title">Let's Talk Quality.</h2>
      <p className="section__lead section__lead--center">
        I'm open to QA opportunities. Whether you have a role in mind or just want to
        connect, my inbox is always open.
      </p>
      <a className="btn btn--primary btn--lg" href={`mailto:${profile.email}`}>Say Hello</a>
      <div className="contact">
        <a className="contact__link" href={`mailto:${profile.email}`}>{profile.email}</a>
        <a className="contact__link" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
        <a className="contact__link" href={profile.github} target="_blank" rel="noopener">GitHub</a>
      </div>
    </section>
  )
}
