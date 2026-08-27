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
  },
}

function BusinessApproach({ language }) {
  const text = translations[language]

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

      </div>
    </section>
  )
}

export default BusinessApproach
