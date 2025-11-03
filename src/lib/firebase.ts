import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getDatabase } from 'firebase/database'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyBZPlS-ORKoPfY6gKn2Yafw1HwVRDYMXdQ",
  authDomain: "endorplayer.firebaseapp.com",
  projectId: "endorplayer",
  storageBucket: "endorplayer.firebasestorage.app",
  messagingSenderId: "736686664279",
  databaseURL: "https://endorplayer-default-rtdb.firebaseio.com"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getDatabase(app)
export const storage = getStorage(app)
export default app
