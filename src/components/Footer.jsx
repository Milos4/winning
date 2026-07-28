import logo from '../assets/winnING SOLUTIONA.png'
import './Footer.css'

const translations = {
  sr: {
    description:
      'Pouzdano povezujemo kompanije sa pravim ljudima kroz jasan, zakonit i odgovoran proces zapošljavanja.',
    navigation: 'Navigacija',
    contactTitle: 'Kontakt informacije',
    home: 'Početna',
    about: 'O nama',
    services: 'Usluge',
    contact: 'Kontakt',
    fixedPhone: 'Fiksni telefon',
    phone: 'Telefon',
    email: 'E-mail',
    address: 'Adresa',
    addressValue: 'Radnička 19, 6/VII, Novi Sad',
    legal: 'Sva prava zadržana.',
    backToTop: 'Nazad na vrh',
  },
  en: {
    description:
      'We reliably connect companies with the right people through a clear, lawful and responsible recruitment process.',
    navigation: 'Navigation',
    contactTitle: 'Contact information',
    home: 'Home',
    about: 'About us',
    services: 'Services',
    contact: 'Contact',
    fixedPhone: 'Fixed phone',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    addressValue: 'Radnička 19, 6/VII, Novi Sad',
    legal: 'All rights reserved.',
    backToTop: 'Back to top',
  },
}

function Footer({ language, onNavigate }) {
  const text = translations[language]
  const currentYear = new Date().getFullYear()

  const handleNavigation = (event, page) => {
    event.preventDefault()
    onNavigate(page)
  }

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__main">
          <div className="footer__brand">
            <a
              href="/pocetna"
              aria-label={text.backToTop}
              onClick={(event) => handleNavigation(event, 'home')}
            >
              <img
                src={logo}
                alt="WINNing solutions logo"
                width="558"
                height="251"
                loading="lazy"
                decoding="async"
              />
            </a>
            <p>{text.description}</p>
          </div>

          <div className="footer__column">
            <h2>{text.navigation}</h2>
            <a
              href="/pocetna"
              onClick={(event) => handleNavigation(event, 'home')}
            >
              {text.home}
            </a>
            <a
              href="/o-nama"
              onClick={(event) => handleNavigation(event, 'about')}
            >
              {text.about}
            </a>
            <a
              href="/usluge"
              onClick={(event) => handleNavigation(event, 'services')}
            >
              {text.services}
            </a>
            <a
              href="/kontakt"
              onClick={(event) => handleNavigation(event, 'contact')}
            >
              {text.contact}
            </a>
          </div>

          <div className="footer__column footer__contact">
            <h2>{text.contactTitle}</h2>
            <div className="footer__contact-item">
              <span className="footer__contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M6 5h12v14H6z" />
                  <path d="M9 9h6M9 13h2M13 13h2" />
                </svg>
              </span>
              <div>
                <span>{text.fixedPhone}</span>
                <a href="tel:+381212234359">+381 21 2234359</a>
              </div>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M7 4h10v16H7z" />
                  <path d="M11 17h2" />
                </svg>
              </span>
              <div>
                <span>{text.phone}</span>
                <a href="tel:+381658264900">+381 65 826 4900</a>
              </div>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M3 6h18v12H3z" />
                  <path d="m3 7 9 7 9-7" />
                </svg>
              </span>
              <div>
                <span>{text.email}</span>
                <a href="mailto:office@winningsolutions.rs">
                  office@winningsolutions.rs
                </a>
              </div>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12Z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </span>
              <div>
                <span>{text.address}</span>
                <p>{text.addressValue}</p>
              </div>
            </div>
          </div>

          <iframe
            className="footer__map"
            title="WINNing solutions mapa"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Radni%C4%8Dka%2019%20Novi%20Sad&output=embed"
          />
        </div>

        <div className="footer__bottom">
          <p>
            © {currentYear} WINNing solutions. {text.legal}
          </p>
          <div>
            <a
              className="footer__top"
              href="/pocetna"
              aria-label={text.backToTop}
              onClick={(event) => handleNavigation(event, 'home')}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m5 12 5-5 5 5" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
