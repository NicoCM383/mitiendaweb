import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBt-bbTUv_LeX4qIxLJfCpG3RVn2QIpkMI",
  authDomain: "mitiendaweb-31d2b.firebaseapp.com",
  projectId: "mitiendaweb-31d2b",
  storageBucket: "mitiendaweb-31d2b.firebasestorage.app",
  messagingSenderId: "1045780455208",
  appId: "1:1045780455208:web:c828e38140074688257a1d"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app)