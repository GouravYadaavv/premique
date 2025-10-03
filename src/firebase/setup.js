
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// import {getAuth} from "firebase/auth";


// const firebaseConfig = {
//   apiKey: "AIzaSyA25BOXG4PxPTR0RRymDMXQuTEDd_EMwks",
//   authDomain: "e-commerce-eb1e5.firebaseapp.com",
//   projectId: "e-commerce-eb1e5",
//   storageBucket: "e-commerce-eb1e5.firebasestorage.app",
//   messagingSenderId: "975769427865",
//   appId: "1:975769427865:web:a726d3be25f69f6804bd08",
//   measurementId: "G-0D600P2S5Y",
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// export const auth = getAuth(app);


// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// ⚡ Tumhara Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyA25BOXG4PxPTR0RRymDMXQuTEDd_EMwks",
  authDomain: "e-commerce-eb1e5.firebaseapp.com",
  projectId: "e-commerce-eb1e5",
  storageBucket: "e-commerce-eb1e5.firebasestorage.app",
  messagingSenderId: "975769427865",
  appId: "1:975769427865:web:a726d3be25f69f6804bd08",
  measurementId: "G-0D600P2S5Y",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Auth instance export
export const auth = getAuth(app);
