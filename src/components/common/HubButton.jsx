import { Link, useLocation } from 'react-router-dom'

// Red de neuronas del botón: dos entradas, un núcleo que coordina y dos salidas.
const conexiones = ['M4 5 L16 12', 'M4 19 L16 12', 'M16 12 L28 5', 'M16 12 L28 19']
const neuronas = [[4, 5], [4, 19], [28, 5], [28, 19]]

const HubButton = ({ className = '', onClick }) => {
  const isActive = useLocation().pathname === '/soluciones/hub'

  return (
    <Link
      to="/soluciones/hub"
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={`hub-btn focus-ring ${isActive ? 'hub-btn--active' : ''} ${className}`}
    >
      <svg viewBox="0 0 32 24" className="h-5 w-7 shrink-0" fill="none" aria-hidden="true">
        {conexiones.map((d) => (
          <path key={d} d={d} stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" />
        ))}
        {conexiones.map((d, i) => (
          <path
            key={d}
            d={d}
            pathLength="100"
            className="hub-btn__pulso"
            style={{ animationDelay: i < 2 ? '0s' : '0.9s' }}
          />
        ))}
        {neuronas.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.4" fill="currentColor" />
        ))}
        <circle cx="16" cy="12" r="4.6" fill="#ff00ea" className="hub-btn__nucleo" />
        <circle cx="16" cy="12" r="1.8" fill="#fff" />
      </svg>
      <span>ALENIA HUB</span>
    </Link>
  )
}

export default HubButton
