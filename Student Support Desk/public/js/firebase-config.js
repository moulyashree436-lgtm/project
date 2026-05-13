import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBIElpr4uosaLTqGNH7tiVP4ADlqju4DLo",
  authDomain: "mycomplaintsystem-29428.firebaseapp.com",
  projectId: "mycomplaintsystem-29428",
  storageBucket: "mycomplaintsystem-29428.firebasestorage.app",
  messagingSenderId: "285404911545",
  appId: "1:285404911545:web:06ed2fd77b6c0612b94868",
  measurementId: "G-E2SJCWJ7YX"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };