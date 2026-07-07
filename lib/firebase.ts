import { initializeApp, getApp, getApps } from "firebase/app";

// Public web-app config — safe to ship to the client; access is governed
// by Firestore security rules, not by hiding these values.
const firebaseConfig = {
  apiKey: "AIzaSyAjcc_6FVCQ-xRPMmeyZz6Y4qSRDs5xmSU",
  authDomain: "ca-vishal.firebaseapp.com",
  projectId: "ca-vishal",
  storageBucket: "ca-vishal.firebasestorage.app",
  messagingSenderId: "634838603490",
  appId: "1:634838603490:web:80f326191961d37b6df0bb",
  measurementId: "G-6TVL7243PH",
};

export function getFirebaseApp() {
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}
