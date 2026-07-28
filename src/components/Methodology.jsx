import { useEffect, useRef, useState } from 'react'
import './Methodology.css'

const translations = {
  sr: {
    eyebrow: 'Naša metodologija',
    title: 'Četiri faze do pravog radnika',
    description:
      'Od prvog razgovora o potrebama kompanije do uspešne integracije radnika u radno okruženje sve faze procesa prolazimo zajedno sa klijentom.',
    note:
      'Svaki korak sprovodi se po najvišim standardima razvijanim kroz dugogodišnje iskustvo u radu sa kompanijama različitih delatnosti i veličina, pravilima struke i međunarodnim standardima rada.',
    phase: 'Faza',
    step: 'Korak',
    detailsLabel: 'Prikaži korake',
    stats: [
      { value: 1500, label: 'plasiranih radnika' },
      { value: 8, label: 'tržišta' },
      { value: 9, label: 'godina iskustva sa stranim radnicima' },
    ],
    phases: [
      {
        title: 'Organizacija',
        steps: [
          ['Definisanje potreba klijenta i zahteva pozicija'],
          ['Odabir tržišta i modela regrutacije'],
          ['Oglašavanje pozicija i uslova zapošljavanja'],
        ],
      },
      {
        title: 'Regrutacija i selekcija',
        steps: [
          [
            'Procena znanja i veština kandidata',
            'Testiranje psiholoških potencijala',
          ],
          ['Procena motivacije', 'Procena bezbednosnih rizika'],
          ['Finalni odabir kandidata od strane klijenta'],
        ],
      },
      {
        title: 'Dokumentacija i zapošljavanje',
        steps: [
          ['Priprema dokumentacije', 'Ishodovanje radne vize'],
          [
            'Procena psiho-fizičkog statusa radnika',
            'Procena bezbednosnih rizika',
          ],
          ['Organizacija dolaska radnika'],
        ],
      },
      {
        title: 'Uvođenje u posao',
        steps: [
          ['Priprema klijenta za uvođenje radnika'],
          [
            'Podrška u adaptaciji radnika',
            'Praćenje integracije',
            'Savetovanje klijenta',
          ],
        ],
      },
    ],
  },
  en: {
    eyebrow: 'Our methodology',
    title: 'Four phases to the right employee',
    description:
      'From the first conversation about company needs to successful worker integration, we go through every phase of the process together with the client.',
    note:
      'Every step is carried out according to high standards developed through years of experience with companies of different industries and sizes, professional rules and international labor standards.',
    phase: 'Phase',
    step: 'Step',
    detailsLabel: 'Show steps',
    stats: [
      { value: 1500, label: 'placed workers' },
      { value: 8, label: 'markets' },
      { value: 9, label: 'years of experience with foreign workers' },
    ],
    phases: [
      {
        title: 'Organization',
        steps: [
          ['Defining client needs and position requirements'],
          ['Selecting the recruitment market and model'],
          ['Advertising positions and employment conditions'],
        ],
      },
      {
        title: 'Recruitment and selection',
        steps: [
          [
            'Assessment of candidate knowledge and skills',
            'Testing psychological potential',
          ],
          ['Assessment of motivation', 'Assessment of security risks'],
          ['Final candidate selection by the client'],
        ],
      },
      {
        title: 'Documentation and employment',
        steps: [
          ['Preparing documentation', 'Obtaining a work visa'],
          [
            'Assessment of worker psycho-physical status',
            'Assessment of security risks',
          ],
          ['Organizing worker arrival'],
        ],
      },
      {
        title: 'Workplace onboarding',
        steps: [
          ['Preparing the client for worker onboarding'],
          [
            'Support with worker adaptation',
            'Monitoring integration',
            'Client consultation',
          ],
        ],
      },
    ],
  },
}

function Methodology({ language }) {
  const [openPhase, setOpenPhase] = useState(null)
  const [hasCounted, setHasCounted] = useState(false)
  const [counts, setCounts] = useState([0, 0, 0])
  const statsRef = useRef(null)
  const text = translations[language]

  const togglePhase = (index) => {
    setOpenPhase((current) => (current === index ? null : index))
  }

  useEffect(() => {
    const statsElement = statsRef.current
    if (!statsElement || hasCounted) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return

        setHasCounted(true)
        observer.disconnect()

        const duration = 1400
        const startTime = performance.now()

        const animate = (currentTime) => {
          const progress = Math.min((currentTime - startTime) / duration, 1)
          const eased = 1 - (1 - progress) ** 3

          setCounts(text.stats.map((stat) => Math.round(stat.value * eased)))

          if (progress < 1) {
            requestAnimationFrame(animate)
          }
        }

        requestAnimationFrame(animate)
      },
      { threshold: 0.35 },
    )

    observer.observe(statsElement)

    return () => observer.disconnect()
  }, [hasCounted, text.stats])

  return (
    <section className="methodology">
      <div className="methodology__inner">
        <header className="methodology__heading">
          <p>{text.eyebrow}</p>
          <h2>{text.title}</h2>
          <span>{text.description}</span>
          <span>{text.note}</span>
        </header>

        <div className="phases">
          {text.phases.map((phase, index) => {
            const isOpen = openPhase === index
            const phaseNumber = String(index + 1).padStart(2, '0')

            return (
              <article
                className={`phase-card ${isOpen ? 'is-open' : ''}`}
                key={phase.title}
              >
                <button
                  className="phase-card__trigger"
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={`${text.detailsLabel}: ${phase.title}`}
                  onClick={() => togglePhase(index)}
                >
                  <span className="phase-card__phase">
                    {text.phase} {phaseNumber}
                  </span>
                  <strong>{phase.title}</strong>
                  <span className="phase-card__icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="m5 8 5 5 5-5" />
                    </svg>
                  </span>
                </button>

                <div className="phase-card__details">
                  <ol>
                    {phase.steps.map((stepItems, stepIndex) => (
                      <li key={`${phase.title}-${stepIndex}`}>
                        <span>
                          {text.step} {stepIndex + 1}
                        </span>
                        <ul>
                          {stepItems.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            )
          })}
        </div>

        <div className="methodology__stats" ref={statsRef}>
          {text.stats.map((stat, index) => (
            <article className="methodology-stat" key={stat.label}>
              <strong>+{counts[index]}</strong>
              <p>{stat.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Methodology
