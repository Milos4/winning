import "./AboutPage.css";

const translations = {
  sr: {
    eyebrow: "O nama",
    title: "Multidisciplinarni tim za stabilan razvoj poslovanja",
    intro:
      "WINN-ing Solutions čini multidisciplinarni tim stručnjaka koji kroz konsalting, inženjering, dizajn i profesionalne usluge posredovanja u zapošljavanju pruža integrisana rešenja prilagođena potrebama savremenog poslovanja.",
    paragraphs: [
      "Kombinujući stručnost, dugogodišnje profesionalno iskustvo i fleksibilan pristup svakom klijentu, pomažemo kompanijama da unaprede svoje poslovne i organizacione procese, razviju i implementiraju tehnička i inženjerska rešenja, oblikuju funkcionalna i kvalitetna dizajnerska rešenja, kao i da obezbede kompetentne kadrove koji će doprineti njihovom rastu i dugoročnom razvoju.",
      "Godine iskustva u poslovanju naučile su nas da najbolji rezultati nastaju kada se problem sagleda iz više perspektiva i kada se jednako dobro razumeju potrebe kompanija, zaposlenih i samog poslovnog procesa. Upravo na tom principu gradimo saradnju sa našim klijentima i stvaramo pobednička rešenja.",
    ],
    teamLabel: "Naš tim",
    team: [
      {
        name: "Radislav Beatović, mast. inž. maš., IWE",
        role: "Direktor",
      },
      {
        name: "dr Tatjana Beatović",
        role: "CEO",
      },
      {
        name: "Sonja Kačar, dipl. inž. arh.",
        role: "Arhitekta",
      },
      {
        name: "Isidora Knežević",
        role: "Poslovni asistent",
      },
      {
        name: "Mihailo Beatović",
        role: "Menadžer radne snage",
      },
    ],
  },
  en: {
    eyebrow: "About us",
    title: "A multidisciplinary team for stable business development",
    intro:
      "WINN-ing Solutions consists of a multidisciplinary team of experts that provides integrated solutions tailored to the needs of modern business through consulting, engineering, design and professional employment mediation services.",
    paragraphs: [
      "By combining expertise, extensive professional experience and a flexible approach to every client, we help companies improve their business and organizational processes, develop and implement technical and engineering solutions, create functional and high-quality design solutions, and secure competent personnel who contribute to their growth and long-term development.",
      "Years of business experience have taught us that the best results emerge when a problem is considered from multiple perspectives and when the needs of companies, employees and the business process itself are equally well understood. This is the principle on which we build relationships with our clients and create winning solutions.",
    ],
    teamLabel: "Our team",
    team: [
      {
        name: "Radislav Beatović, MSc Mech. Eng., IWE",
        role: "Director",
      },
      {
        name: "Tatjana Knežević, PhD",
        role: "CEO",
      },
      {
        name: "Sonja Kačar, BSc Arch.",
        role: "Architect",
      },
      {
        name: "Isidora Knežević",
        role: "Business Assistant",
      },
      {
        name: "Mihailo Beatović",
        role: "Workforce Manager",
      },
    ],
  },
};

function AboutPage({ language }) {
  const text = translations[language];

  return (
    <main className="about-page">
      <section className="about-hero">
        <header className="about-hero__heading">
          <p>{text.eyebrow}</p>
          <h1>{text.title}</h1>
        </header>

        <div className="about-hero__copy">
          <strong>{text.intro}</strong>
        </div>

        <div className="about-hero__text">
          {text.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="about-team">
        <header className="about-team__heading">
          <p>{text.teamLabel}</p>
        </header>

        <div className="team-grid">
          {text.team.map((member) => (
            <article className="team-card" key={member.name}>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
