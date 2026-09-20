import { useRef, useState } from "react";
import Methodology from "./Methodology";
import ServiceGallery from "./ServiceGallery";
import "./ServicesPage.css";
import egyptFlag from "../assets/about/Flag_of_Egypt-64x43.png";
import ghanaFlag from "../assets/about/Flag_of_Ghana-64x43.png";
import indiaFlag from "../assets/about/Flag_of_India-64x43.png";
import nepalFlag from "../assets/about/Flag_of_Nepal-64x78.png";
import philippinesFlag from "../assets/about/Flag_of_Philippines-64x32.png";
import sriLankaFlag from "../assets/about/Flag_of_Sri_Lanka-64x32.png";
import uzbekistanFlag from "../assets/about/Flag_of_Uzbekistan-64x32.png";
import vietnamFlag from "../assets/about/Flag_of_Vietnam-64x43.png";
import agencyImage from "../assets/service/1.jpeg";
import engineeringImage from "../assets/service/inzinjering-optimized.jpg";
import interiorImage from "../assets/service/dizajn-optimized.jpg";
import consultingImage from "../assets/service/konsalting-optimized.jpg";

const countryFlags = {
  egypt: egyptFlag,
  ghana: ghanaFlag,
  india: indiaFlag,
  nepal: nepalFlag,
  philippines: philippinesFlag,
  sriLanka: sriLankaFlag,
  uzbekistan: uzbekistanFlag,
  vietnam: vietnamFlag,
};

const serviceImages = {
  agency: agencyImage,
  engineering: engineeringImage,
  interior: interiorImage,
  consulting: consultingImage,
};

const translations = {
  sr: {
    eyebrow: "Usluge",
    title: "Stručna podrška za razvoj poslovanja",
    intro:
      "WINN-ing solutions pruža usluge inženjeringa, konsaltinga, dizajna enterijera i zapošljavanja kroz jasno vođene procese, stručnu podršku i rešenja prilagođena potrebama klijenta.",
    cta: "Kontaktirajte nas",
    categories: [
      {
        id: "agency",
        label: "Agencija za zapošljavanje",
        short: "Licencirana podrška u zapošljavanju stranih radnika.",
        title: "Agencija za zapošljavanje",
        description:
          "WINN-ing solutions je agencija za zapošljavanje licencirana od strane Ministarstva za rad, zapošljavanje, boračka i socijalna pitanja Republike Srbije.",
        paragraphs: [
          {
            text: "Primenjujemo standardizovan, transparentan i zakonit postupak selekcije i zapošljavanja stranih radnika.",
            strong: true,
          },
          "Poslujemo u skladu sa jasno definisanim procedurama koje garantuju pravnu sigurnost za klijenta i dostojanstven tretman za svakog radnika kojeg zaposlimo.",
        ],
        industries:
          "Industrije: građevinarstvo, metalna industrija, proizvodnja, ugostiteljstvo, trgovina, poljoprivreda, saobraćaj i logistika.",
        motto:
          "Uspešno zapošljavanje nije jednokratna transakcija, već početak dugoročnog odnosa između klijenta, radnika i agencije koja stoji iza tog procesa.",
        closingText:
          "Poslodavce povezujemo sa pažljivo odabranim, stručnim i motivisanim kandidatima iz Azije i Afrike, koje direktno selektujemo u matičnim zemljama.",
        countries: [
          { code: "IN", name: "Indija", region: "Južna Azija", flag: "india" },
          { code: "NP", name: "Nepal", region: "Južna Azija", flag: "nepal" },
          {
            code: "LK",
            name: "Sri Lanka",
            region: "Južna Azija",
            flag: "sriLanka",
          },
          {
            code: "PH",
            name: "Filipini",
            region: "JI Azija",
            flag: "philippines",
          },
          {
            code: "UZ",
            name: "Uzbekistan",
            region: "Centralna Azija",
            flag: "uzbekistan",
          },
          { code: "EG", name: "Egipat", region: "Sev. Afrika", flag: "egypt" },
          { code: "GH", name: "Gana", region: "Zap. Afrika", flag: "ghana" },
          { code: "VN", name: "Vijetnam", region: "JI Azija", flag: "vietnam" },
        ],
        items: [
          {
            title: "Industrije",
            description:
              "Građevinarstvo, metalna industrija, proizvodnja, ugostiteljstvo, trgovina, usluge i poljoprivreda.",
          },
          {
            title: "Tržišta kandidata",
            description:
              "Kandidate pronalazimo kroz proverene partnerske mreže u zemljama Azije i Afrike.",
          },
          {
            title: "Pravna sigurnost",
            description:
              "Proces zapošljavanja vodimo kroz jasne procedure, zakonitost i punu transparentnost za sve učesnike.",
          },
          {
            title: "Dugoročna podrška",
            description:
              "Podrška obuhvata selekciju, dokumentaciju, dolazak, adaptaciju i integraciju radnika.",
          },
        ],
      },
      {
        id: "engineering",
        label: "Inženjering",
        short: "Tehnička podrška, dokumentacija i stručna koordinacija.",
        title: "Inženjering",
        description:
          "Usluge koje pružamo zasnivaju se na stručnosti, iskustvu i primeni važećih tehničkih propisa i standarda, čime klijentima obezbeđujemo pouzdanu podršku tokom svih faza realizacije projekta, od idejnog rešenja i izrade tehničke dokumentacije do primene rešenja u praksi.",
        paragraphs: [
          "Naše usluge obuhvataju projektovanje i proračun konstrukcija, izradu radioničke dokumentacije, izradu tehnologije zavarivanja, stručno savetovanje i tehničku podršku u oblasti zavarivanja, kao i koordinaciju aktivnosti koje zahtevaju angažovanje ovlašćenih stručnih lica ili organizacija.",
          "Za poslove za koje su propisane posebne licence, ovlašćenja ili akreditacije sarađujemo sa proverenim partnerima koji ispunjavaju sve zakonom propisane uslove. Na taj način klijentima obezbeđujemo kompletnu realizaciju projekta uz jedinstvenu koordinaciju, stručnu podršku i punu usklađenost sa važećim propisima.",
          "Naš cilj nije samo da ponudimo pojedinačnu uslugu, već da budemo pouzdan partner koji klijentima obezbeđuje kompletno inženjersko rešenje prilagođeno njihovim potrebama, kao i stručne kadrove koji će ta rešenja kvalitetno primeniti i realizovati u skladu sa važećim propisima i profesionalnim standardima.",
        ],
        slogan:
          "Licence nisu formalnost — one su garancija stručnosti, odgovornosti i kvaliteta.",
        items: [
          {
            title: "Proračun konstrukcija",
            description:
              "Statički i dinamički proračuni metalnih i čeličnih konstrukcija.",
          },
          {
            title: "Radionička dokumentacija",
            description:
              "Izrada tehničke i radioničke dokumentacije po važećim standardima.",
          },
          {
            title: "Tehnologija zavarivanja",
            description:
              "WPS, WPQR, kontrola kvaliteta i tehnologija zavarenih spojeva.",
          },
          {
            title: "Stručna koordinacija",
            description:
              "Koordinacija aktivnosti koje zahtevaju angažovanje ovlašćenih stručnih lica ili organizacija.",
          },
          {
            title: "Usklađenost",
            description:
              "Realizacija projekta uz jedinstvenu koordinaciju i punu usklađenost sa važećim propisima.",
          },
          {
            title: "Licence i kvalitet",
            description:
              "Licence nisu formalnost — one su garancija stručnosti, odgovornosti i kvaliteta.",
          },
        ],
      },
      {
        id: "interior",
        label: "Dizajn enterijera",
        short: "Funkcionalni i estetski oblikovani enterijeri.",
        title: "Dizajn enterijera",
        description:
          "Kreiramo funkcionalne, estetski oblikovane i kvalitetno izvedene enterijere koji odgovaraju potrebama, načinu života i poslovanja naših klijenata.",
        paragraphs: [
          "Svakom projektu pristupamo individualno, vodeći računa o funkcionalnosti prostora, kvalitetu materijala i preciznosti izvođenja.",
          "Naše usluge obuhvataju izradu idejnih i izvedbenih rešenja, 3D vizuelizaciju prostora, izbor materijala, nameštaja, rasvete i opreme, izradu nameštaja po meri, koordinaciju svih učesnika u projektu.",
          "Projektujemo i realizujemo enterijere za poslovne, ugostiteljske, stambene objekte, prilagođavajući svako rešenje zahtevima investitora, funkciji prostora i raspoloživom budžetu.",
          "Naš cilj nije samo da uredimo prostor, već da kreiramo enterijere koji spajaju funkcionalnost, estetiku i kvalitet, stvarajući ambijent oblikovan prema Vašem načinu života.",
        ],
        phases:
          "Faze: Upoznavanje - Funkcionalno planiranje - Izrada 3D - Izrada tehničke dokumentacije - Prikupljanje ponuda",
        items: [
          {
            title: "Upoznavanje",
            description:
              "Razumevanje potreba, stila, funkcije prostora i budžeta klijenta.",
          },
          {
            title: "Funkcionalno planiranje",
            description:
              "Planiranje rasporeda i logike prostora prema realnoj upotrebi.",
          },
          {
            title: "3D vizuelizacija",
            description:
              "Izrada 3D prikaza prostora prije donošenja završnih odluka.",
          },
          {
            title: "Tehnička dokumentacija",
            description:
              "Izrada dokumentacije potrebne za izvođenje i koordinaciju radova.",
          },
          {
            title: "Materijali i oprema",
            description:
              "Izbor materijala, nameštaja, rasvete, opreme i elemenata po meri.",
          },
          {
            title: "Prikupljanje ponuda",
            description:
              "Koordinacija učesnika i prikupljanje ponuda za realizaciju projekta.",
          },
        ],
      },
      {
        id: "consulting",
        label: "Konsalting",
        short: "Razvoj organizacije, procesa i ljudskih resursa.",
        title: "Konsalting",
        description:
          "Naše konsultantske usluge zasnivaju se na dugogodišnjem iskustvu u radu sa kompanijama različitih delatnosti, veličina i organizacionih struktura.",
        paragraphs: [
          "To iskustvo pokazalo nam je da, bez obzira na delatnost, uspešno poslovanje počiva na jasno definisanim procesima, efikasnoj organizaciji i ljudima koji svojim znanjem i kompetencijama mogu ostvariti puni potencijal samo kada se nalaze na odgovarajućem mestu u organizacionoj strukturi.",
          "Naš cilj je izgradnja dugoročnih partnerstava i pružanje održivih, pouzdanih i isplativih rešenja.",
          "Proces obuhvata analizu postojećeg stanja, identifikaciju mogućnosti za unapređenje poslovanja, definisanje i implementaciju odgovarajućih rešenja, kao i praćenje njihovih efekata, uz podršku tokom čitavog procesa implementacije.",
          "Posebnu pažnju posvećujemo razvoju organizacione strukture, unapređenju poslovnih procesa i upravljanju ljudskim resursima.",
        ],
        focusTitle: "Poslovno savetovanje",
        focusItems: [
          "Restrukturiranje i razvoj kompanija",
          "Razvoj organizacione strukture, poslovnih procesa i ljudskih resursa",
          "Planiranje i razvoj radne snage",
          "Karijerno savetovanje i razvoj zaposlenih",
          "Modeli održivog rasta i razvoja kompanija",
        ],
        items: [
          {
            title: "Restrukturiranje",
            description:
              "Restrukturiranje i razvoj kompanija kroz praktična i održiva rešenja.",
          },
          {
            title: "Razvoj organizacije",
            description:
              "Razvoj organizacione strukture, poslovnih procesa i ljudskih resursa.",
          },
          {
            title: "Planiranje radne snage",
            description:
              "Podrška u planiranju kadrova i razvoju stabilne radne snage.",
          },
          {
            title: "Karijerno savetovanje",
            description:
              "Karijerno savetovanje i razvoj zaposlenih u skladu sa potrebama organizacije.",
          },
          {
            title: "Održivi rast",
            description:
              "Modeli održivog rasta i razvoja kompanija sa fokusom na dugoročnu konkurentnost.",
          },
          {
            title: "HR rešenja",
            description:
              "Unapređenje zapošljavanja, razvoja zaposlenih, produktivnosti i organizacione kulture.",
          },
        ],
      },
    ],
  },
  en: {
    eyebrow: "Services",
    title: "Professional support for business development",
    intro:
      "WINN-ing solutions provides engineering, consulting, interior design and recruitment services through clearly managed processes, professional support and solutions tailored to client needs.",
    cta: "Contact us",
    categories: [
      {
        id: "agency",
        label: "Employment agency",
        short: "Licensed support for foreign worker employment.",
        title: "Employment agency",
        description:
          "WINN-ing solutions is an employment agency licensed by the Ministry of Labour, Employment, Veteran and Social Affairs of the Republic of Serbia.",
        paragraphs: [
          {
            text: "We apply a standardized, transparent and lawful selection and employment process for foreign workers.",
            strong: true,
          },
          "We operate in accordance with clearly defined procedures that guarantee legal certainty for the client and dignified treatment for every worker we employ.",
        ],
        industries:
          "Industries: construction, metal industry, production, hospitality, trade, agriculture, transport and logistics.",
        motto:
          "Successful recruitment is not a one-time transaction, but the beginning of a long-term relationship between the client, the worker and the agency standing behind the process.",
        closingText:
          "We connect employers with carefully selected, qualified and motivated candidates from Asia and Africa, whom we recruit directly in their home countries.",
        countries: [
          { code: "IN", name: "India", region: "South Asia", flag: "india" },
          { code: "NP", name: "Nepal", region: "South Asia", flag: "nepal" },
          {
            code: "LK",
            name: "Sri Lanka",
            region: "South Asia",
            flag: "sriLanka",
          },
          {
            code: "PH",
            name: "Philippines",
            region: "SE Asia",
            flag: "philippines",
          },
          {
            code: "UZ",
            name: "Uzbekistan",
            region: "Central Asia",
            flag: "uzbekistan",
          },
          { code: "EG", name: "Egypt", region: "North Africa", flag: "egypt" },
          { code: "GH", name: "Ghana", region: "West Africa", flag: "ghana" },
          { code: "VN", name: "Vietnam", region: "SE Asia", flag: "vietnam" },
        ],
        items: [
          {
            title: "Industries",
            description:
              "Construction, metal industry, production, hospitality, trade, services and agriculture.",
          },
          {
            title: "Candidate markets",
            description:
              "We source candidates through verified partner networks in Asia and Africa.",
          },
          {
            title: "Legal security",
            description:
              "The employment process is guided by clear procedures, legality and transparency.",
          },
          {
            title: "Long-term support",
            description:
              "Support includes selection, documentation, arrival, adaptation and worker integration.",
          },
        ],
      },
      {
        id: "engineering",
        label: "Engineering",
        short: "Technical support, documentation and expert coordination.",
        title: "Engineering",
        description:
          "The services we provide are based on expertise, experience and the application of applicable technical regulations and standards, ensuring reliable support throughout every phase of project delivery, from concept design and technical documentation to practical implementation.",
        paragraphs: [
          "Our services include structural design and calculations, preparation of workshop documentation, development of welding procedures, professional consulting and technical support in welding, as well as the coordination of activities requiring the engagement of authorized experts or organizations.",
          "For work requiring special licenses, authorizations or accreditations, we cooperate with trusted partners who meet all legally prescribed requirements. This enables us to provide clients with complete project delivery through unified coordination, professional support and full compliance with applicable regulations.",
          "Our goal is not merely to offer an individual service, but to be a reliable partner that provides clients with a complete engineering solution tailored to their needs, as well as qualified personnel who can implement and deliver those solutions to a high standard and in accordance with applicable regulations and professional standards.",
        ],
        slogan:
          "Licenses are not a formality — they are a guarantee of expertise, responsibility and quality.",
        items: [
          {
            title: "Structural calculations",
            description:
              "Static and dynamic calculations for metal and steel structures.",
          },
          {
            title: "Workshop documentation",
            description:
              "Preparation of technical and workshop documentation according to applicable standards.",
          },
          {
            title: "Welding technology",
            description:
              "WPS, WPQR, quality control and welded joint technology.",
          },
          {
            title: "Expert coordination",
            description:
              "Coordination of activities requiring authorized experts or organizations.",
          },
          {
            title: "Compliance",
            description:
              "Project execution with unified coordination and full compliance with applicable regulations.",
          },
          {
            title: "Licenses and quality",
            description:
              "Licenses are not a formality — they are a guarantee of expertise, responsibility and quality.",
          },
        ],
      },
      {
        id: "interior",
        label: "Interior design",
        short: "Functional and aesthetically designed interiors.",
        title: "Interior design",
        description:
          "We create functional, aesthetically shaped and well-executed interiors that match our clients’ needs, lifestyle and business.",
        paragraphs: [
          "Every project is approached individually, with attention to spatial functionality, material quality and execution precision.",
          "Our services include concept and execution solutions, 3D visualization, selection of materials, furniture, lighting and equipment, custom furniture and coordination of all project participants.",
          "We design and implement interiors for business, hospitality and residential spaces, adapting each solution to the investor’s requirements, space function and available budget.",
          "Our goal is not only to decorate a space, but to create interiors that combine functionality, aesthetics and quality.",
        ],
        items: [
          {
            title: "Briefing",
            description:
              "Understanding client needs, style, space function and available budget.",
          },
          {
            title: "Functional planning",
            description:
              "Planning the layout and logic of the space according to real use.",
          },
          {
            title: "3D visualization",
            description:
              "Creating 3D previews before final decisions are made.",
          },
          {
            title: "Technical documentation",
            description:
              "Preparing documentation needed for execution and coordination.",
          },
          {
            title: "Materials and equipment",
            description:
              "Selecting materials, furniture, lighting, equipment and custom elements.",
          },
          {
            title: "Offer collection",
            description:
              "Coordination of participants and collection of offers for project delivery.",
          },
        ],
      },
      {
        id: "consulting",
        label: "Consulting",
        short: "Organization, process and human resources development.",
        title: "Consulting",
        description:
          "Our consulting services are based on many years of experience working with companies across different industries, sizes and organizational structures.",
        paragraphs: [
          "That experience has shown us that, regardless of industry, successful business is built on clearly defined processes, efficient organization and people whose knowledge and competencies can reach their full potential only when they are placed in the right position within the organizational structure.",
          "Our goal is to build long-term partnerships and provide sustainable, reliable and cost-effective solutions.",
          "The process includes an analysis of the current situation, identification of opportunities for business improvement, definition and implementation of appropriate solutions, as well as monitoring their effects, with support throughout the entire implementation process.",
          "We pay special attention to the development of organizational structures, improvement of business processes and human resources management.",
        ],
        focusTitle: "Business consulting",
        focusItems: [
          "Company restructuring and development",
          "Development of organizational structures, business processes and human resources",
          "Workforce planning and development",
          "Career counseling and employee development",
          "Sustainable company growth and development models",
        ],
        items: [
          {
            title: "Restructuring",
            description:
              "Company restructuring and development through practical and sustainable solutions.",
          },
          {
            title: "Organization development",
            description:
              "Development of organizational structure, business processes and human resources.",
          },
          {
            title: "Workforce planning",
            description:
              "Support in workforce planning and building a stable team structure.",
          },
          {
            title: "Career counseling",
            description:
              "Career counseling and employee development aligned with organizational needs.",
          },
          {
            title: "Sustainable growth",
            description:
              "Sustainable growth and company development models focused on long-term competitiveness.",
          },
          {
            title: "HR solutions",
            description:
              "Improving recruitment, employee development, productivity and organizational culture.",
          },
        ],
      },
    ],
  },
};

function ServicesPage({ language }) {
  const text = translations[language];
  const categoryOrder = ["engineering", "consulting", "interior", "agency"];
  const orderedCategories = categoryOrder.map((categoryId) =>
    text.categories.find((category) => category.id === categoryId),
  );
  const [activeCategory, setActiveCategory] = useState("engineering");
  const contentRef = useRef(null);
  const active = text.categories.find(
    (category) => category.id === activeCategory,
  );

  const selectCategory = (categoryId) => {
    setActiveCategory(categoryId);

    requestAnimationFrame(() => {
      contentRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="services-hero__copy">
          <p>{text.eyebrow}</p>
          <h1>{text.title}</h1>
          <span>{text.intro}</span>
        </div>

        <div className="service-switcher" aria-label={text.eyebrow}>
          {orderedCategories.map((category) => (
            <button
              className={activeCategory === category.id ? "is-active" : ""}
              key={category.id}
              type="button"
              aria-pressed={activeCategory === category.id}
              onClick={() => selectCategory(category.id)}
            >
              <strong>{category.label}</strong>
              <span>{category.short}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="services-content" ref={contentRef}>
        <div className="services-content__overview">
          <div className="services-content__copy">
            <header className="services-content__heading">
              <h2>{active.title}</h2>
              <span className={active.id === "engineering" ? "is-strong" : undefined}>
                {active.description}
              </span>
            </header>

            <div className="services-content__body">
              {active.paragraphs.map((paragraph) => (
                <p
                  className={paragraph.strong ? "is-strong" : undefined}
                  key={paragraph.text || paragraph}
                >
                  {paragraph.text || paragraph}
                </p>
              ))}
            </div>

            {active.id === "agency" && active.motto && (
              <p className="services-agency-motto">{active.motto}</p>
            )}

            {active.industries && (
              <p className="services-industries">{active.industries}</p>
            )}

            {active.closingText && (
              <p className="services-closing-text">{active.closingText}</p>
            )}

            {active.slogan && (
              <p className="services-slogan">{active.slogan}</p>
            )}

            {active.phases && (
              <p className="services-phases">{active.phases}</p>
            )}
          </div>

          <figure className="services-content__visual">
            <img
              src={serviceImages[active.id]}
              alt={active.title}
              loading="eager"
              decoding="async"
            />
          </figure>
        </div>

        {active.focusItems && (
          <section className="services-focus">
            <h3>{active.focusTitle}</h3>
            <div className="services-focus__grid">
              {active.focusItems.map((item) => (
                <article key={item}>{item}</article>
              ))}
            </div>
          </section>
        )}

        {active.countries && (
          <section className="service-countries">
            <div className="service-country-grid">
              {active.countries.map((country) => (
                <article className="service-country" key={country.code}>
                  {country.flag ? (
                    <img
                      src={countryFlags[country.flag]}
                      alt={`${country.name} flag`}
                      width="64"
                      height="43"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span>{country.code}</span>
                  )}
                  <strong>{country.name}</strong>
                </article>
              ))}
            </div>
          </section>
        )}

        {active.id === "agency" && <ServiceGallery language={language} />}

        {!["agency", "engineering", "interior", "consulting"].includes(
          active.id,
        ) && (
          <div className="service-grid">
            {active.items.map((item, index) => (
              <article className="service-card" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      {active.id === "agency" && <Methodology language={language} />}
    </main>
  );
}

export default ServicesPage;
