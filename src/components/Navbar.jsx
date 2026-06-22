import { profile, navItems } from '../data/content.js'

export default function Navbar() {
  return (
    <header className="nav">
      <a href="#top" className="nav__brand">
        <span className="nav__bracket">&lt;</span>{profile.initials}<span className="nav__bracket"> /&gt;</span>
      </a>
      <nav className="nav__links">
        {navItems.map(({ id, label, num }) => (
          <a key={id} href={`#${id}`}>
            <span>{num}.</span> {label}
          </a>
        ))}
      </nav>
      <a className="nav__resume" href={`${import.meta.env.BASE_URL}resume.pdf`} download>
        Résumé
      </a>
    </header>
  )
}
