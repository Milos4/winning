import "./AboutPage.css";

const translations = {
  sr: {
    eyebrow: "O nama",
    title: "Multidisciplinarni tim za stabilan razvoj poslovanja",
    intro:
      "WINN-ing solutions čini multidisciplinarni tim stručnjaka posvećen razvoju vašeg poslovanja kroz konsalting, inženjering i obezbeđivanje stručnih kadrova.",
    paragraphs: [
      "Kroz stručnost, iskustvo i fleksibilan pristup, pomažemo kompanijama da izgrade stabilne organizacije, unaprede poslovne procese i obezbede kadrove koji će podržati njihov dugoročni razvoj.",
      "Godine iskustva u ovim oblastima naučile su nas da prava rešenja nastaju samo kada se podjednako razumeju potrebe poslodavca i potrebe radnika.",
    ],
    goalLabel: "Naš cilj",
    goal: "Naš cilj je da budemo prvi izbor u kreiranju rešenja koja donose dugoročan uspeh poslodavcima i radnicima.",
    teamLabel: "Naš tim",
    teamTitle: "Ljudi iza WINN-ing solutions",
    teamIntro:
      "Tim okuplja iskustvo iz tehničkih, organizacionih i operativnih oblasti, kako bi svako rešenje bilo praktično, primenjivo i dugoročno održivo.",
    team: [
      {
        name: "Radislav Beatović, dipl. inž. maš., IWE",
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
      "WINN-ing solutions is a multidisciplinary team of experts dedicated to developing your business through consulting, engineering and the provision of qualified personnel.",
    paragraphs: [
      "Through expertise, experience and a flexible approach, we help companies build stable organizations, improve business processes and secure personnel who support long-term development.",
      "Years of experience in these areas have taught us that the right solutions are created only when the needs of employers and workers are understood equally.",
    ],
    goalLabel: "Our goal",
    goal: "Our goal is to be the first choice in creating solutions that bring long-term success to employers and workers.",
    teamLabel: "Our team",
    teamTitle: "The people behind WINN-ing solutions",
    teamIntro:
      "Our team brings together technical, organizational and operational experience so every solution is practical, applicable and sustainable.",
    team: [
      {
        name: "Radislav Beatović, BSc Mech. Eng., IWE",
        role: "Director",
      },
      {
        name: "Dr Tatjana Knežević",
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

      <section className="about-goal">
        <p>{text.goal}</p>
      </section>

      <section className="about-team">
        <header className="about-team__heading">
          <p>{text.teamLabel}</p>
          <h2>{text.teamTitle}</h2>
          <span>{text.teamIntro}</span>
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
