import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyBjP0Y_olLHz-GQ_z19QzI5mP5yGbl6t_M",
    authDomain: "hackathon-91e83.firebaseapp.com",
    projectId: "hackathon-91e83",
    storageBucket: "hackathon-91e83.firebasestorage.app",
    messagingSenderId: "85388281521",
    appId: "1:85388281521:web:153613e8e9a317c7e4c490",
    measurementId: "G-GEJ0LDRDG3"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;