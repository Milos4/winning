import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import "./ContactPage.css";

const translations = {
  sr: {
    title: "Kontakt",
    intro:
      "Tu smo da odgovorimo na pitanja i pomognemo vam da pronađete pravo poslovno rešenje.",
    infoTitle: "Kontakt podaci",
    infoText:
      "Javite nam se direktno ili pošaljite poruku kroz formu. Odgovorićemo vam u najkraćem roku.",
    fixedPhone: "Fiksni telefon",
    phone: "Telefon",
    email: "E-mail",
    address: "Adresa",
    fixedPhoneValue: "+381 21 2234359",
    phoneValue: "+381 65 826 4900",
    emailValue: "office@winningsolutions.rs",
    addressValue: "Radnička 19, 6/VII, Novi Sad",
    formEyebrow: "Pošaljite upit",
    formTitle: "Kako vam možemo pomoći?",
    formText:
      "Popunite formu, izaberite uslugu i napišite nam više detalja o svom upitu.",
    name: "Ime i prezime",
    company: "Naziv kompanije",
    formPhone: "Telefon",
    formEmail: "E-mail adresa",
    subject: "Šta vam je potrebno?",
    subjectPlaceholder: "Izaberite opciju",
    agency: "Agencija za zapošljavanje",
    engineering: "Inženjering",
    interior: "Dizajn enterijera",
    consulting: "Konsalting",
    other: "Ostalo",
    message: "Poruka",
    messagePlaceholder: "Napišite nam više detalja...",
    consent:
      "Saglasan/na sam da WINNing solutions obradi podatke iz ove forme radi odgovora na upit.",
    send: "Pošaljite poruku",
    sent: "Hvala! Vaša poruka je uspješno poslana.",
    sending: "Slanje...",
    error: "Poruka trenutno nije poslana. Pokušajte ponovo.",
  },
  en: {
    title: "Contact",
    intro:
      "We are here to answer your questions and help you find the right business solution.",
    infoTitle: "Contact details",
    infoText:
      "Contact us directly or send a message through the form. We will reply as soon as possible.",
    fixedPhone: "Fixed phone",
    phone: "Phone",
    email: "Email",
    address: "Address",
    fixedPhoneValue: "+381 21 2234359",
    phoneValue: "+381 65 826 4900",
    emailValue: "office@winningsolutions.rs",
    addressValue: "Radnička 19, 6/VII, Novi Sad",
    formEyebrow: "Send an inquiry",
    formTitle: "How can we help?",
    formText:
      "Complete the form, select a service and tell us more about your inquiry.",
    name: "Full name",
    company: "Company name",
    formPhone: "Phone",
    formEmail: "Email address",
    subject: "What do you need?",
    subjectPlaceholder: "Choose an option",
    agency: "Employment agency",
    engineering: "Engineering",
    interior: "Interior design",
    consulting: "Consulting",
    other: "Other",
    message: "Message",
    messagePlaceholder: "Tell us more details...",
    consent:
      "I agree that WINNing solutions may process the information in this form to respond to my inquiry.",
    send: "Send message",
    sent: "Thank you! Your message has been sent successfully.",
    sending: "Sending...",
    error: "Your message could not be sent right now. Please try again.",
  },
};

const icons = {
  email: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6h18v12H3z" />
      <path d="m3 7 9 7 9-7" />
    </svg>
  ),
  location: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  ),
  mobile: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 4h10v16H7z" />
      <path d="M11 17h2" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 5h12v14H6z" />
      <path d="M9 9h6M9 13h2M13 13h2" />
    </svg>
  ),
};

function ContactPage({ language }) {
  const [formStatus, setFormStatus] = useState("idle");
  const text = translations[language];
  const contactItems = [
    {
      label: text.fixedPhone,
      value: text.fixedPhoneValue,
      href: "tel:+381212234359",
      icon: icons.phone,
    },
    {
      label: text.phone,
      value: text.phoneValue,
      href: "tel:+381658264900",
      icon: icons.mobile,
    },
    {
      label: text.email,
      value: text.emailValue,
      href: "mailto:office@winningsolutions.rs",
      icon: icons.email,
    },
    {
      label: text.address,
      value: text.addressValue,
      icon: icons.location,
    },
  ];

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setFormStatus("loading");

    try {
      await addDoc(collection(db, "contactMessages"), {
        name: formData.get("name"),
        company: formData.get("company") || "",
        phone: formData.get("phone"),
        email: formData.get("email"),
        subject: formData.get("subject"),
        message: formData.get("message"),
        language,
        status: "new",
        source: "contact-page",
        createdAt: serverTimestamp(),
      });

      form.reset();
      setFormStatus("success");
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero__heading">
          <h1>{text.title}</h1>
          <span>{text.intro}</span>
        </div>

        <div className="contact-info">
          <div>
            <div className="contact-info__intro">
              <p>{text.infoTitle}</p>
              <h2>{text.infoText}</h2>
            </div>
            <div className="contact-info__grid">
              {contactItems.map((item) => (
                <article className="contact-info__item" key={item.label}>
                  <span className="contact-info__icon">{item.icon}</span>
                  <div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <strong>{item.value}</strong>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <iframe
            className="contact-map"
            title="WINNing solutions mapa"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Radni%C4%8Dka%2019%20Novi%20Sad&output=embed"
          />
        </div>
      </section>

      <section className="contact-form-section">
        <div className="contact-form-section__intro">
          <p>{text.formEyebrow}</p>
          <h2>{text.formTitle}</h2>
          <span>{text.formText}</span>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">
            <span>{text.name}</span>
            <input id="contact-name" type="text" name="name" required />
          </label>
          <label htmlFor="contact-company">
            <span>{text.company}</span>
            <input id="contact-company" type="text" name="company" />
          </label>
          <label htmlFor="contact-phone">
            <span>{text.formPhone}</span>
            <input id="contact-phone" type="tel" name="phone" required />
          </label>
          <label htmlFor="contact-email">
            <span>{text.formEmail}</span>
            <input id="contact-email" type="email" name="email" required />
          </label>
          <label className="contact-form__full" htmlFor="contact-subject">
            <span>{text.subject}</span>
            <select
              id="contact-subject"
              name="subject"
              defaultValue=""
              required
            >
              <option value="" disabled>
                {text.subjectPlaceholder}
              </option>
              <option value="agency">{text.agency}</option>
              <option value="engineering">{text.engineering}</option>
              <option value="interior">{text.interior}</option>
              <option value="consulting">{text.consulting}</option>
              <option value="other">{text.other}</option>
            </select>
          </label>
          <label className="contact-form__full" htmlFor="contact-message">
            <span>{text.message}</span>
            <textarea
              id="contact-message"
              name="message"
              rows="6"
              placeholder={text.messagePlaceholder}
              required
            />
          </label>
          <label
            className="contact-form__consent contact-form__full"
            htmlFor="contact-consent"
          >
            <input id="contact-consent" type="checkbox" required />
            <span>{text.consent}</span>
          </label>
          <div className="contact-form__actions contact-form__full">
            <button type="submit" disabled={formStatus === "loading"}>
              {formStatus === "loading" ? text.sending : text.send}
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </button>
            {formStatus === "success" && <p role="status">{text.sent}</p>}
            {formStatus === "error" && (
              <p className="is-error" role="status">
                {text.error}
              </p>
            )}
          </div>
        </form>
      </section>
    </main>
  );
}

export default ContactPage;
