import { useEffect, useState } from 'react'
import heroImage from '../assets/hero-optimized.jpg'
import heroImage2 from '../assets/pocetna2.jpeg'
import heroImage3 from '../assets/pocenta3.png'
import './Hero.css'

const heroImages = [heroImage, heroImage2, heroImage3]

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
  const [activeSlide, setActiveSlide] = useState(0)
  const text = translations[language]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const timeout = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % heroImages.length)
    }, 3000)

    return () => window.clearTimeout(timeout)
  }, [activeSlide])

  return (
    <main className="hero">
      <div className="hero__slides">
        {heroImages.map((image, index) => (
          <img
            className={`hero__image ${activeSlide === index ? 'is-active' : ''}`}
            src={image}
            alt={activeSlide === index ? text.imageAlt : ''}
            width="1600"
            height="905"
            decoding="async"
            fetchPriority={index === 0 ? 'high' : 'auto'}
            aria-hidden={activeSlide === index ? undefined : 'true'}
            key={image}
          />
        ))}
      </div>
      <div className="hero__overlay" />

      <div
        className="hero__dots"
        role="group"
        aria-label={language === 'sr' ? 'Izbor naslovne slike' : 'Choose hero image'}
      >
        {heroImages.map((image, index) => (
          <button
            className={activeSlide === index ? 'is-active' : ''}
            type="button"
            aria-label={`${language === 'sr' ? 'Prikaži sliku' : 'Show image'} ${
              index + 1
            }`}
            aria-current={activeSlide === index ? 'true' : undefined}
            onClick={() => setActiveSlide(index)}
            key={image}
          />
        ))}
      </div>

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
