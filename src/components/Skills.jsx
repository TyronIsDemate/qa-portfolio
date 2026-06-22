import { skillGroups } from '../data/content.js'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section__title"><span className="section__num">02.</span> Skills &amp; Tools</h2>
      <div className="skills">
        {skillGroups.map(({ icon, title, items }) => (
          <div className="skills__group" key={title}>
            <h3><span className="skills__icon">{icon}</span> {title}</h3>
            <ul className="tags">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
