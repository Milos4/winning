import { useEffect, useState } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
} from 'firebase/firestore'
import logo from '../assets/winnING SOLUTIONA.png'
import { auth, db } from '../firebase'
import './AdminLogin.css'

const subjectLabels = {
  agency: 'Agencija za zapošljavanje',
  engineering: 'Inženjering',
  interior: 'Dizajn enterijera',
  consulting: 'Konsalting',
  worker: 'Tražim radnika',
  job: 'Tražim posao',
  cooperation: 'Poslovna saradnja',
  other: 'Ostalo',
}

const serviceSubjectOptions = [
  'agency',
  'engineering',
  'interior',
  'consulting',
  'other',
]

function AdminLogin() {
  const [user, setUser] = useState(null)
  const [authStatus, setAuthStatus] = useState('checking')
  const [messages, setMessages] = useState([])
  const [openMessageMenu, setOpenMessageMenu] = useState(null)
  const [nameFilter, setNameFilter] = useState('')
  const [companyFilter, setCompanyFilter] = useState('')
  const [subjectFilter, setSubjectFilter] = useState('')
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setMessage('')

      if (!currentUser) {
        setAuthStatus('signed-out')
        setMessages([])
        return
      }

      setAuthStatus('admin')
    })

    return () => unsubscribeAuth()
  }, [])

  useEffect(() => {
    if (authStatus !== 'admin') return undefined

    const messagesQuery = query(
      collection(db, 'contactMessages'),
      orderBy('createdAt', 'desc'),
    )

    const unsubscribeMessages = onSnapshot(
      messagesQuery,
      (snapshot) => {
        setMessages(
          snapshot.docs.map((messageDoc) => ({
            id: messageDoc.id,
            ...messageDoc.data(),
          })),
        )
        setMessage('')
      },
      () => {
        setMessage(
          'Admin panel je otvoren, ali kontakt poruke nije moguće učitati. Provjerite Firestore pravila za contactMessages.',
        )
      },
    )

    return () => unsubscribeMessages()
  }, [authStatus])

  const handleSubmit = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')
    const password = formData.get('password')

    setStatus('loading')
    setMessage('')

    try {
      await signInWithEmailAndPassword(auth, email, password)
      setStatus('success')
      setMessage('')
    } catch (error) {
      setStatus('error')

      if (error.code === 'auth/invalid-credential') {
        setMessage('Email ili lozinka nisu ispravni.')
      } else if (error.code === 'auth/too-many-requests') {
        setMessage('Previše pokušaja. Sačekajte malo pa pokušajte ponovo.')
      } else {
        setMessage('Prijava trenutno nije uspjela. Provjerite podatke i Firebase Auth podešavanja.')
      }
    }
  }

  const handleSignOut = async () => {
    await signOut(auth)
    setStatus('idle')
  }

  const handleDeleteMessage = async (messageId) => {
    const shouldDelete = window.confirm(
      'Da li sigurno želiš obrisati ovu poruku?',
    )

    if (!shouldDelete) return

    await deleteDoc(doc(db, 'contactMessages', messageId))
    setOpenMessageMenu(null)
  }

  const formatDate = (timestamp) => {
    if (!timestamp?.toDate) return 'Bez datuma'

    return new Intl.DateTimeFormat('sr-Latn-BA', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(timestamp.toDate())
  }

  const subjectOptions = serviceSubjectOptions

  const getSubjectLabel = (subject) => subjectLabels[subject] || subject || 'Bez tipa'

  const filteredMessages = messages.filter((contactMessage) => {
    const matchesName = contactMessage.name
      ?.toLowerCase()
      .includes(nameFilter.trim().toLowerCase())
    const matchesCompany = (contactMessage.company || '')
      .toLowerCase()
      .includes(companyFilter.trim().toLowerCase())
    const matchesSubject = subjectFilter
      ? contactMessage.subject === subjectFilter
      : true

    return matchesName && matchesCompany && matchesSubject
  })

  if (authStatus === 'checking') {
    return (
      <main className="admin-login">
        <section className="admin-login__card">
          <p className="admin-login__checking">Provjera admin pristupa...</p>
        </section>
      </main>
    )
  }

  if (authStatus === 'admin') {
    return (
      <main className="admin-dashboard">
        <aside className="admin-sidebar">
          <div className="admin-sidebar__brand">
            <img
              src={logo}
              alt="WINNing solutions"
              width="558"
              height="251"
              decoding="async"
            />
          </div>
          <nav aria-label="Admin navigacija">
            <button className="is-active" type="button">
              Kontakt
            </button>
          </nav>
          <div className="admin-sidebar__user">
            <span>Prijavljen korisnik</span>
            <strong>{user.email}</strong>
            <button type="button" onClick={handleSignOut}>
              Odjava
            </button>
          </div>
        </aside>

        <section className="admin-content">
          <header className="admin-content__header">
            <div>
              <p>Admin panel</p>
              <h1>Kontakt poruke</h1>
            </div>
            <span>{filteredMessages.length} poruka</span>
          </header>

          <div className="admin-search">
            <label htmlFor="admin-filter-name">
              <span>Ime</span>
              <input
                id="admin-filter-name"
                type="search"
                placeholder="Pretraži po imenu..."
                value={nameFilter}
                onChange={(event) => setNameFilter(event.target.value)}
              />
            </label>
            <label htmlFor="admin-filter-company">
              <span>Kompanija</span>
              <input
                id="admin-filter-company"
                type="search"
                placeholder="Pretraži po kompaniji..."
                value={companyFilter}
                onChange={(event) => setCompanyFilter(event.target.value)}
              />
            </label>
            <label htmlFor="admin-filter-subject">
              <span>Tip upita</span>
              <select
                id="admin-filter-subject"
                value={subjectFilter}
                onChange={(event) => setSubjectFilter(event.target.value)}
              >
                <option value="">Svi tipovi</option>
                {subjectOptions.map((subject) => (
                  <option key={subject} value={subject}>
                    {getSubjectLabel(subject)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="admin-messages">
            {message && (
              <p className="admin-login__message is-error" role="alert">
                {message}
              </p>
            )}
            {messages.length === 0 ? (
              <p className="admin-messages__empty">Još nema poslanih poruka.</p>
            ) : filteredMessages.length === 0 ? (
              <p className="admin-messages__empty">
                Nema poruka za ovu pretragu.
              </p>
            ) : (
              filteredMessages.map((contactMessage) => (
                <article className="admin-message" key={contactMessage.id}>
                  <div className="admin-message__top">
                    <div>
                      <span>Ime</span>
                      <h2>{contactMessage.name}</h2>
                      <span>Kompanija</span>
                      <p>{contactMessage.company || 'Bez kompanije'}</p>
                    </div>
                    <div className="admin-message__tools">
                      <time>{formatDate(contactMessage.createdAt)}</time>
                      <span
                        className="admin-message__language"
                        title="Jezik poruke"
                      >
                        {contactMessage.language?.toLowerCase() || 'sr'}
                      </span>
                      <div className="admin-message__menu">
                        <button
                          className="admin-message__menu-button"
                          type="button"
                          aria-label="Opcije poruke"
                          aria-expanded={openMessageMenu === contactMessage.id}
                          onClick={() =>
                            setOpenMessageMenu((current) =>
                              current === contactMessage.id
                                ? null
                                : contactMessage.id,
                            )
                          }
                        >
                          <span />
                          <span />
                          <span />
                        </button>
                        {openMessageMenu === contactMessage.id && (
                          <div className="admin-message__dropdown">
                            <button
                              type="button"
                              onClick={() => handleDeleteMessage(contactMessage.id)}
                            >
                              Izbriši poruku
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="admin-message__details">
                    <div>
                      <span>Email</span>
                      <strong>{contactMessage.email}</strong>
                    </div>
                    <div>
                      <span>Telefon</span>
                      <strong>{contactMessage.phone}</strong>
                    </div>
                    <div>
                      <span>Tip upita</span>
                      <strong>{getSubjectLabel(contactMessage.subject)}</strong>
                    </div>
                  </div>

                  <div className="admin-message__body">
                    <span>Poruka</span>
                    <p>{contactMessage.message}</p>
                  </div>

                  <div className="admin-message__actions">
                    <a
                      href={`mailto:${contactMessage.email}?subject=Odgovor na vaš upit - WINNing solutions`}
                    >
                      Odgovori
                    </a>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="admin-login">
      <section className="admin-login__card">
        <div className="admin-login__brand">
          <img
            src={logo}
            alt="WINNing solutions"
            width="558"
            height="251"
            decoding="async"
          />
        </div>

        <div className="admin-login__heading">
          <p>Admin panel</p>
          <h1>Prijava</h1>
          <span>Unesite pristupne podatke za upravljanje sadržajem sajta.</span>
        </div>

        <form className="admin-login__form" onSubmit={handleSubmit}>
          <label htmlFor="admin-email">
            <span>Email</span>
            <input id="admin-email" type="email" name="email" autoComplete="email" required />
          </label>

          <label htmlFor="admin-password">
            <span>Lozinka</span>
            <input
              id="admin-password"
              type="password"
              name="password"
              autoComplete="current-password"
              required
            />
          </label>

          <div className="admin-login__options">
            <label htmlFor="admin-remember">
              <input id="admin-remember" type="checkbox" />
              <span>Zapamti me</span>
            </label>
            <button type="button">Zaboravljena lozinka?</button>
          </div>

          <button
            className="admin-login__submit"
            type="submit"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Prijava...' : 'Prijavi se'}
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </button>
        </form>

        {message && (
          <p className={`admin-login__message is-${status}`} role="status">
            {message}
          </p>
        )}

        {authStatus === 'not-admin' && (
          <div className="admin-login__message is-error" role="status">
            Ovaj korisnik nema admin pristup.
            <button type="button" onClick={handleSignOut}>
              Odjavi se
            </button>
          </div>
        )}
      </section>
    </main>
  )
}

export default AdminLogin
