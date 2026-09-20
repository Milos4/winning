import logo from '../assets/winnING SOLUTIONA.png'
import './Footer.css'

const translations = {
  sr: {
    navigation: 'Navigacija',
    followUs: 'Pratite nas',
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
    navigation: 'Navigation',
    followUs: 'Follow us',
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
          </div>

          <div className="footer__column footer__navigation">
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

          <div className="footer__column footer__follow">
            <h2>{text.followUs}</h2>
            <div className="footer__social-links">
              <a
                href="https://rs.linkedin.com/company/winn-ing-solutions-novi-sad"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.4 8.2H3.3V18h3.1V8.2ZM4.8 3.3A1.8 1.8 0 1 0 4.8 7a1.8 1.8 0 0 0 0-3.7ZM18 11.7c0-2.9-1.5-4.2-3.6-4.2-1.7 0-2.4.9-2.8 1.5v-.8H8.5V18h3.1v-4.9c0-1.3.2-2.6 1.9-2.6 1.6 0 1.7 1.5 1.7 2.7V18h3.1l-.3-6.3Z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/winn.ing.solutions/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <circle cx="17.4" cy="6.7" r="1.1" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61593160931294"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.6 21v-8h2.8l.4-3.1h-3.2V8c0-.9.3-1.6 1.6-1.6H17V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.5V13h2.8v8h3.3Z" />
                </svg>
              </a>
            </div>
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
                <p>{text.addressValue}</p>
              </div>
            </div>
          </div>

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
