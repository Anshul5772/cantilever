// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";   // 👈 for authentication
import { getFirestore } from "firebase/firestore"; // 👈 if you want database
import { getStorage } from "firebase/storage"; // 👈 if you want storage
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyA6zbWlDxGzjvxAteOOEtA2KuFl0I902hU",
    authDomain: "news-platform-ff8b6.firebaseapp.com",
    projectId: "news-platform-ff8b6",
    storageBucket: "news-platform-ff8b6.appspot.com", // ⚠️ fixed: should be `.appspot.com`
    messagingSenderId: "695686186432",
    appId: "1:695686186432:web:85f9a98c20361ee8187425",
    measurementId: "G-MFQY52FRQ0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Init services
export const auth = getAuth(app);       // 👈 export this for login/signup
export const db = getFirestore(app);   // 👈 export if you want Firestore
export const storage = getStorage(app); // 👈 export if you want file uploads
export const analytics = getAnalytics(app);

export default app;
