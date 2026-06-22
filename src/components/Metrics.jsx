import { metrics } from '../data/content.js'

export default function Metrics() {
  return (
    <div className="metrics">
      {metrics.map(({ value, label }) => (
        <div className="metric" key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}
