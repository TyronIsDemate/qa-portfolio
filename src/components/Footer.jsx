import { profile } from '../data/content.js'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <p>Designed &amp; built by {profile.name} · © {year} · Tested thoroughly ✓</p>
    </footer>
  )
}
