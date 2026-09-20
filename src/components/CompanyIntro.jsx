import { Fragment, useEffect, useLayoutEffect, useRef } from 'react'
import './CompanyIntro.css'
import home1 from '../assets/home/home-intro-engineering.png'
import secondStoryImage from '../assets/2pasus.jpeg'

const translations = {
  sr: {
    company: 'WINN-ing solutions',
    companyText:
      'Pružamo stručnu podršku kompanijama iz različitih industrija kroz inženjering, konsalting i razvoj ljudskih resursa. Pomažemo klijentima da obezbede kvalitetne kadrove, implementiraju tehnička rešenja, unaprede poslovne procese i definišu strategije koje podržavaju rast i konkurentnost.',
    missionText:
      'Naš cilj je da povezivanjem kompetentnih ljudi, efikasnih sistema i jasno definisanih poslovnih ciljeva stvaramo dugoročnu vrednost za naše klijente.',
    visionText:
      'Težimo da budemo pouzdan partner kompanijama svih veličina i faza razvoja, pružajući rešenja koja doprinose održivom razvoju i poslovnom uspehu.',
  },
  en: {
    company: 'WINN-ing solutions',
    companyText:
      'We provide expert support to companies across various industries through engineering, consulting and human resources development. We help clients secure qualified professionals, implement technical solutions, improve business processes and define strategies that support growth and competitiveness.',
    missionText:
      'Our goal is to create long-term value for our clients by connecting competent people, efficient systems and clearly defined business objectives.',
    visionText:
      'We strive to be a reliable partner to companies of all sizes and at every stage of development, providing solutions that contribute to sustainable growth and business success.',
  },
}

function CompanyIntro({ language }) {
  const sectionRef = useRef(null)
  const text = translations[language]
  const stories = [
    { image: home1, paragraphs: [text.companyText] },
    { image: secondStoryImage, paragraphs: [text.missionText, text.visionText] },
  ]

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    let animationFrame
    const setLineDelays = () => {
      cancelAnimationFrame(animationFrame)
      animationFrame = requestAnimationFrame(() => {
        section.querySelectorAll('.company-story__content').forEach((content) => {
          let previousTop = null
          let lineIndex = -1

          content.querySelectorAll('.company-story__text-word').forEach((word) => {
            if (previousTop === null || Math.abs(word.offsetTop - previousTop) > 2) {
              lineIndex += 1
              previousTop = word.offsetTop
            }

            word.style.setProperty(
              '--line-delay',
              `${240 + lineIndex * 110}ms`,
            )
          })
        })
      })
    }

    const resizeObserver = new ResizeObserver(setLineDelays)
    resizeObserver.observe(section)
    setLineDelays()

    return () => {
      cancelAnimationFrame(animationFrame)
      resizeObserver.disconnect()
    }
  }, [language])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const revealItems = section.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.16, rootMargin: '0px 0px -6% 0px' },
    )

    revealItems.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section className="company-intro" ref={sectionRef}>
      <div className="company-intro__inner">
        <div className="company-intro__stories">
          {stories.map((story, index) => (
            <article className="company-story" key={index}>
              <div
                className="company-story__image"
                data-reveal="right"
              >
                <img
                  src={story.image}
                  alt={`${text.company} ${index + 1}`}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </div>
              <div
                className="company-story__content"
                data-reveal="left"
              >
                {index === 0 && (
                  <div className="company-story__brand">
                    <h2>
                      <span>WINN-ing</span> solutions
                    </h2>
                    <span className="company-story__brand-line" aria-hidden="true" />
                  </div>
                )}
                {story.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={`${index}-${paragraphIndex}`}>
                    {paragraph.split(/\s+/).map((word, wordIndex, words) => (
                      <Fragment key={`${index}-${paragraphIndex}-${wordIndex}`}>
                        <span
                          className="company-story__text-word"
                          style={{ '--line-delay': '240ms' }}
                        >
                          {word}
                        </span>
                        {wordIndex < words.length - 1 ? ' ' : null}
                      </Fragment>
                    ))}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CompanyIntro
