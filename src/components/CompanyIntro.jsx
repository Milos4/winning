import './CompanyIntro.css'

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
  const text = translations[language]

  return (
    <section className="company-intro">
      <div className="company-intro__inner">
        <h2>{text.company}</h2>
        <p>{text.companyText}</p>

        <p>{text.missionText}</p>

        <p>{text.visionText}</p>
      </div>
    </section>
  )
}

export default CompanyIntro
