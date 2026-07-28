import { useState } from 'react'
import './BusinessApproach.css'

const translations = {
  sr: {
    title: 'Naš pristup poslovanju',
    lead:
      'WINNing Solutions primenjuje standardizovan, transparentan i zakonit postupak selekcije i zapošljavanja stranih radnika — uz jednaku brigu o potrebama klijenata i dobrobiti radnika.',
    paragraphs: [
      'Kao licencirana agencija Ministarstva rada RS, poslujemo po jasno definisanim procedurama koje garantuju pravnu sigurnost za klijenta i dostojanstven tretman za svakog radnika kojeg zastupamo.',
      'Svaki korak, od prve analize potreba klijentove kompanije do integracije radnika u radno okruženje, vodi se po utvrđenom standardu razvijanom kroz iskustvo rada sa kompanijama različitih delatnosti i veličina.',
    ],
    statement:
      'Verujemo da uspešno zapošljavanje nije jednokratna transakcija, već početak dugoročnog odnosa između klijenta, radnika i agencije koja stoji iza tog procesa.',
    valuesTitle: 'Naše vrijednosti',
    openLabel: 'Prikaži detalje',
    values: [
      {
        number: '01',
        title: 'Standardizovan postupak',
        description:
          'Svaki klijent prolazi kroz jasno definisan proces, od analize potreba do izbora i uključivanja kandidata.',
      },
      {
        number: '02',
        title: 'Visoki kriterijumi',
        description:
          'Kandidate procjenjujemo prema iskustvu, znanju, motivaciji i stvarnim zahtjevima radnog mjesta.',
      },
      {
        number: '03',
        title: 'Transparentnost i zakonitost',
        description:
          'Klijentima i kandidatima pružamo jasne informacije, realna očekivanja i zakonit proces u svakoj fazi.',
      },
      {
        number: '04',
        title: 'Briga o svim stranama',
        description:
          'Gradimo odnos u kojem su jednako važne potrebe kompanije, sigurnost kandidata i kvalitet saradnje.',
      },
    ],
  },
  en: {
    title: 'Our approach to business',
    lead:
      'WINNing solutions applies a standardized, transparent and lawful recruitment process, with equal attention to client needs and employee well-being.',
    paragraphs: [
      'We follow clearly defined procedures that give clients confidence and provide candidates with a professional, responsible journey from the first conversation to employment.',
      'Every step, from assessing company needs to integrating employees into a new environment, is guided by open communication and an understanding of different industries and markets.',
    ],
    statement:
      'We believe successful recruitment is not a one-time transaction, but the beginning of a long-term relationship between the client, employee and agency.',
    valuesTitle: 'Our values',
    openLabel: 'Show details',
    values: [
      {
        number: '01',
        title: 'Standardized process',
        description:
          'Every client follows a clearly defined process, from assessing needs to selecting and onboarding candidates.',
      },
      {
        number: '02',
        title: 'High standards',
        description:
          'We assess candidates based on experience, knowledge, motivation and the real requirements of each role.',
      },
      {
        number: '03',
        title: 'Transparency and compliance',
        description:
          'We provide clients and candidates with clear information, realistic expectations and a lawful process at every stage.',
      },
      {
        number: '04',
        title: 'Care for every party',
        description:
          'We build relationships where company needs, candidate security and the quality of cooperation matter equally.',
      },
    ],
  },
}

function BusinessApproach({ language }) {
  const [openValue, setOpenValue] = useState(null)
  const text = translations[language]

  const toggleValue = (index) => {
    setOpenValue((current) => (current === index ? null : index))
  }

  return (
    <section className="approach">
      <div className="approach__inner">
        <header className="approach__heading">
          <h2>{text.title}</h2>
        </header>

        <div className="approach__intro">
          <p className="approach__lead">{text.lead}</p>
          <div className="approach__copy">
            {text.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <blockquote className="approach__statement">
          <span aria-hidden="true">“</span>
          {text.statement}
        </blockquote>

        <div className="values">
          <div className="values__heading">
            <p>{text.valuesTitle}</p>
            <span />
          </div>

          <div className="values__grid">
            {text.values.map((value, index) => {
              const isOpen = openValue === index

              return (
                <article
                  className={`value-card ${isOpen ? 'is-open' : ''}`}
                  key={value.number}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`${text.openLabel}: ${value.title}`}
                    onClick={() => toggleValue(index)}
                  >
                    <span className="value-card__number">{value.number}</span>
                    <span className="value-card__title">{value.title}</span>
                    <span className="value-card__arrow" aria-hidden="true">
                      <svg viewBox="0 0 20 20">
                        <path d="m5 8 5 5 5-5" />
                      </svg>
                    </span>
                  </button>
                  <div className="value-card__details">
                    <p>{value.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BusinessApproach
