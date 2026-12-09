  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";


  const firebaseConfig = {
    apiKey: "AIzaSyDMsNpGjjza7J3uRe91mwBd2nPHCpxY8iw",
    authDomain: "careerbloom-ai-364f4.firebaseapp.com",
    projectId: "careerbloom-ai-364f4",
    storageBucket: "careerbloom-ai-364f4.firebasestorage.app",
    messagingSenderId: "683926643772",
    appId: "1:683926643772:web:ba090d1216cf0c511d0f39"
  };

  const app = initializeApp(firebaseConfig);

  const auth = getAuth(app);
  const db = getFirestore(app);

  export { auth, db };