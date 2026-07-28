import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyBO9ENij1cBcvU6nvbXimMjEQpdmJDuxDU',
  authDomain: 'winning-solutions-bde37.firebaseapp.com',
  projectId: 'winning-solutions-bde37',
  storageBucket: 'winning-solutions-bde37.firebasestorage.app',
  messagingSenderId: '555506262920',
  appId: '1:555506262920:web:328da6268e7752fec9103d',
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)

export { app, auth, db }
