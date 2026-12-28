import { initializeApp } from 'firebase/app';
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';

// Os valores vêm do arquivo .env (veja .env.example)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
};

const isConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

if (!isConfigured) {
  console.error('Firebase não configurado: copie .env.example para .env e preencha as chaves.');
}

// Sem as chaves, getFirestore() lançaria um erro no import e derrubaria o site inteiro.
// Com db nulo, só as páginas que consultam o Firestore mostram a mensagem de erro.
export const db = isConfigured ? getFirestore(initializeApp(firebaseConfig)) : null;

// Firebase simulado, usado só nos testes
if (db && import.meta.env.VITE_EMULADOR) connectFirestoreEmulator(db, '127.0.0.1', 8080);
