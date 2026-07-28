import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BusinessApproach from './components/BusinessApproach'
import Footer from './components/Footer'
import ContactPage from './components/ContactPage'
import AboutPage from './components/AboutPage'
import ServicesPage from './components/ServicesPage'
import AdminLogin from './components/AdminLogin'
import SiteGate from './components/SiteGate'

const getPageFromPath = () => {
  if (window.location.pathname === '/admin') return 'admin'
  if (window.location.pathname === '/kontakt') return 'contact'
  if (window.location.pathname === '/o-nama') return 'about'
  if (window.location.pathname === '/usluge') return 'services'
  return 'home'
}

const pageMeta = {
  home: {
    title: 'WINNing solutions | Vaš partner od poverenja',
    description:
      'WINNing solutions pruža inženjering, konsalting, zapošljavanje i poslovna rešenja za stabilan razvoj kompanija.',
    path: '/pocetna',
  },
  about: {
    title: 'O nama | WINNing solutions',
    description:
      'Upoznajte multidisciplinarni tim WINNing solutions posvećen konsaltingu, inženjeringu i obezbeđivanju stručnih kadrova.',
    path: '/o-nama',
  },
  services: {
    title: 'Usluge | WINNing solutions',
    description:
      'Usluge agencije za zapošljavanje, inženjeringa, dizajna enterijera i konsaltinga za kompanije u Srbiji i regionu.',
    path: '/usluge',
  },
  contact: {
    title: 'Kontakt | WINNing solutions',
    description:
      'Kontaktirajte WINNing solutions u Novom Sadu putem telefona, emaila ili kontakt forme.',
    path: '/kontakt',
  },
  admin: {
    title: 'Admin | WINNing solutions',
    description: 'Admin pristup za WINNing solutions.',
    path: '/admin',
  },
}

const setMeta = (selector, attribute, value) => {
  const element = document.head.querySelector(selector)
  if (element) element.setAttribute(attribute, value)
}

function App() {
  const [language, setLanguage] = useState('sr')
  const [page, setPage] = useState(getPageFromPath)

  useEffect(() => {
    if (window.location.pathname === '/') {
      window.history.replaceState({ page: 'home' }, '', '/pocetna')
    }

    const handleHistoryChange = () => {
      setPage(getPageFromPath())
    }

    window.addEventListener('popstate', handleHistoryChange)
    return () => window.removeEventListener('popstate', handleHistoryChange)
  }, [])

  useEffect(() => {
    const meta = pageMeta[page]
    const canonicalUrl = `${window.location.origin}${meta.path}`

    document.documentElement.lang = language === 'sr' ? 'sr' : 'en'
    document.title = meta.title

    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta(
      'meta[property="og:locale"]',
      'content',
      language === 'sr' ? 'sr_RS' : 'en_US',
    )
    setMeta('meta[name="twitter:title"]', 'content', meta.title)
    setMeta('meta[name="twitter:description"]', 'content', meta.description)
    setMeta(
      'meta[name="robots"]',
      'content',
      page === 'admin' ? 'noindex, nofollow' : 'index, follow',
    )

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', canonicalUrl)

    let ogUrl = document.head.querySelector('meta[property="og:url"]')
    if (!ogUrl) {
      ogUrl = document.createElement('meta')
      ogUrl.setAttribute('property', 'og:url')
      document.head.appendChild(ogUrl)
    }
    ogUrl.setAttribute('content', canonicalUrl)
  }, [language, page])

  const navigateTo = (nextPage) => {
    const paths = {
      home: '/pocetna',
      about: '/o-nama',
      services: '/usluge',
      contact: '/kontakt',
    }
    const nextPath = paths[nextPage]

    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page: nextPage }, '', nextPath)
    }

    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div>
      {page === 'admin' ? (
        <AdminLogin />
      ) : (
        <SiteGate>
          <a className="skip-link" href="#main-content">
            Preskoči na sadržaj
          </a>
          <Navbar
            language={language}
            setLanguage={setLanguage}
            page={page}
            onNavigate={navigateTo}
          />
          <div id="main-content" tabIndex="-1">
            {page === 'contact' && <ContactPage language={language} />}
            {page === 'about' && <AboutPage language={language} />}
            {page === 'services' && <ServicesPage language={language} />}
            {page === 'home' && (
              <>
                <Hero language={language} onNavigate={navigateTo} />
                <BusinessApproach language={language} />
              </>
            )}
          </div>
          <Footer language={language} onNavigate={navigateTo} />
        </SiteGate>
      )}
    </div>
  )
}

export default App
