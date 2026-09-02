import { useEffect, useRef } from 'react'
import './CompanyIntro.css'
import home1 from '../assets/home/1.png'
import home2 from '../assets/home/2.png'
import home3 from '../assets/home/3.png'
import home4 from '../assets/home/4.png'
import home5 from '../assets/home/5.png'
import home6 from '../assets/home/6.png'
import home7 from '../assets/home/7.png'
import home8 from '../assets/home/8.png'
import home9 from '../assets/home/9.png'

const homeImages = [home1, home2, home3, home4, home5, home6, home7, home8, home9]

const translations = {
  sr: {
    company: 'WINNing solutions',
    companyText:
      'Pruža sveobuhvatnu podršku kompanijama iz različitih industrija i u različitim fazama životnog ciklusa organizacije. Kroz usluge inženjeringa, konsaltinga i razvoja ljudskih resursa pomažemo klijentima da obezbede stručne kadrove, implementiraju tehnička rešenja, unaprede poslovne procese i definišu poslovne strategije koje doprinose rastu, konkurentnosti i profitu. Naš cilj je da budemo pouzdan partner koji razume potrebe klijenata i pruža praktična rešenja prilagođena njihovim izazovima i ciljevima.',
    missionText:
      'Naš cilj je da kompanijama pružimo stručnu podršku kroz kvalitetne ljudske resurse, tehnička rešenja i poslovne strategije koje omogućavaju održiv razvoj i unapređenje poslovanja. Verujemo da se najbolji rezultati ostvaruju kada se stručni ljudi, efikasni sistemi i jasno definisani ciljevi povežu u celinu koja stvara dugoročnu vrednost.',
    visionText:
      'Težimo tome da postanemo prepoznatljiv i pouzdan partner kompanijama iz različitih delatnosti, bez obzira na njihovu veličinu ili fazu razvoja. Težimo tome da nas klijenti prepoznaju kao kompaniju na koju mogu da se oslone za stručne kadrove, tehnička rešenja i poslovne strategije koje podržavaju njihov rast, razvoj i dugoročan uspeh.',
  },
  en: {
    company: 'WINNing solutions',
    companyText:
      'Provides comprehensive support to companies from different industries and at different stages of their organizational lifecycle. Through engineering, consulting and human resources development services, we help clients secure qualified professionals, implement technical solutions, improve business processes and define business strategies that contribute to growth, competitiveness and profit. Our goal is to be a reliable partner that understands client needs and provides practical solutions tailored to their challenges and objectives.',
    missionText:
      'Our goal is to provide companies with expert support through quality human resources, technical solutions and business strategies that enable sustainable development and business improvement. We believe that the best results are achieved when qualified people, efficient systems and clearly defined goals are connected into a whole that creates long-term value.',
    visionText:
      'We strive to become a recognized and reliable partner to companies from different industries, regardless of their size or stage of development. We strive to be recognized by our clients as a company they can rely on for qualified professionals, technical solutions and business strategies that support their growth, development and long-term success.',
  },
}

function CompanyIntro({ language }) {
  const sectionRef = useRef(null)
  const text = translations[language]
  const paragraphs = [text.companyText, text.missionText, text.visionText]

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
        <h2 className="company-intro__title" data-reveal="up">
          {text.company}
        </h2>

        <div className="company-intro__stories">
          {paragraphs.map((paragraph, index) => (
            <article className="company-story" key={index}>
              <div
                className="company-story__image"
                data-reveal={index % 2 === 0 ? 'left' : 'right'}
              >
                <img
                  src={homeImages[index]}
                  alt={`${text.company} ${index + 1}`}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </div>
              <p data-reveal={index % 2 === 0 ? 'right' : 'left'}>
                {paragraph}
              </p>
            </article>
          ))}
        </div>

        <div className="company-intro__gallery">
          {homeImages.slice(3).map((image, index) => (
            <figure
              className="company-gallery__item"
              data-reveal={index % 2 === 0 ? 'left' : 'right'}
              style={{ '--reveal-delay': `${(index % 3) * 90}ms` }}
              key={image}
            >
              <img
                src={image}
                alt={`${text.company} ${index + 4}`}
                loading="lazy"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CompanyIntro
