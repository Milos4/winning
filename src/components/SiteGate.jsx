import { useEffect, useState } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth'
import logo from '../assets/winnING SOLUTIONA.png'
import { auth } from '../firebase'
import './SiteGate.css'

function SiteGate({ children }) {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setChecking(false)
    })

    return () => unsubscribe()
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    setSubmitting(true)
    setMessage('')

    try {
      await signInWithEmailAndPassword(
        auth,
        formData.get('email'),
        formData.get('password'),
      )
    } catch (error) {
      setMessage(
        error.code === 'auth/too-many-requests'
          ? 'Previše pokušaja. Sačekajte malo pa pokušajte ponovo.'
          : 'Email ili lozinka nisu ispravni.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (checking) {
    return (
      <main className="site-gate">
        <p className="site-gate__checking">Provjera pristupa...</p>
      </main>
    )
  }

  if (user) return children

  return (
    <main className="site-gate">
      <section className="site-gate__card" aria-labelledby="site-gate-title">
        <img
          className="site-gate__logo"
          src={logo}
          alt="WINNing solutions"
          width="558"
          height="251"
        />

        <div className="site-gate__heading">
          <p>Uskoro dostupno</p>
          <h1 id="site-gate-title">Sajt je u pripremi</h1>
          <span>
            Trenutno radimo na završnim detaljima. Za pregled unesite pristupne
            podatke.
          </span>
        </div>

        <form className="site-gate__form" onSubmit={handleSubmit}>
          <label htmlFor="site-gate-email">
            <span>Email</span>
            <input
              id="site-gate-email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </label>

          <label htmlFor="site-gate-password">
            <span>Lozinka</span>
            <input
              id="site-gate-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>

          <button type="submit" disabled={submitting}>
            {submitting ? 'Prijava...' : 'Prijavi se'}
          </button>
        </form>

        {message && (
          <p className="site-gate__message" role="alert">
            {message}
          </p>
        )}
      </section>
    </main>
  )
}

export default SiteGate
