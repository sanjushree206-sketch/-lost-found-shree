// ===== STEP 2: PASTE YOUR FIREBASE SETTINGS HERE =====
// Firebase console > Project settings (gear icon) > Your apps > Web app > SDK setup and configuration > Config
// Replace the six "PASTE_HERE" values with your own. Keep the word "export".
// (These settings are not secret. Your security rules protect the data.)

export const firebaseConfig = {
  apiKey: "AIzaSyAB-pt7vCwHbxgcA9QmBDPHBCaCCtZ8YWY",
  authDomain: "lost-found-shree.firebaseapp.com",
  projectId: "lost-found-shree",
  storageBucket: "lost-found-shree.firebasestorage.app",
  messagingSenderId: "1045329204816",
  appId: "1:1045329204816:web:b564ad13060fad180b2355",
  measurementId: "G-9HCQL5X9EX"
};

// ===== STEP 6 (EXTRA): SWITCH ON AI PHOTO MATCHING =====
// Change false to true AFTER you add GEMINI_API_KEY in Vercel and redeploy.
export const AI_MATCHING = false;
