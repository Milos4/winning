import heroImage from '../assets/hero-optimized.jpg'
import './Hero.css'

const translations = {
  sr: {
    slogan: 'VAŠ PARTNER OD POVERENJA',
    button: 'Usluge',
    servicesLine: 'Inženjering. Konsalting. Znanje. Ljudi. Rešenja.',
    imageAlt: 'WINNing solutions tim',
  },
  en: {
    slogan: 'YOUR TRUSTED PARTNER',
    button: 'Services',
    servicesLine: 'Engineering. Consulting. Knowledge. People. Solutions.',
    imageAlt: 'WINNing solutions team',
  },
}

function Hero({ language, onNavigate }) {
  const text = translations[language]

  return (
    <main className="hero">
      <img
        className="hero__image"
        src={heroImage}
        alt={text.imageAlt}
        width="1600"
        height="905"
        decoding="async"
        fetchPriority="high"
      />
      <div className="hero__overlay" />

      <div className="hero__content">
        <img
          className="hero__logo"
          src="/winning-solutions.svg?v=3"
          alt="WINNing solutions logo"
          width="312"
          height="92"
          decoding="async"
        />
        <h1 className="hero__slogan">{text.slogan}</h1>

        <a
          className="hero__button"
          href="/usluge"
          onClick={(event) => {
            event.preventDefault()
            onNavigate('services')
          }}
        >
          {text.button}
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 10h12M11 5l5 5-5 5" />
          </svg>
        </a>

        <p className="hero__services-line">{text.servicesLine}</p>
      </div>
    </main>
  )
}

export default Hero
