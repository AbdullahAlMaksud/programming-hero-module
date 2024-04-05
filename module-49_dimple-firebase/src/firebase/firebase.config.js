// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDToTiSLlDd6fZHLU4GV9Jtwi_Qus2tRC4",
  authDomain: "dimple-firebase-e314d.firebaseapp.com",
  projectId: "dimple-firebase-e314d",
  storageBucket: "dimple-firebase-e314d.appspot.com",
  messagingSenderId: "483706385035",
  appId: "1:483706385035:web:af739e0e87c91ffa09da8e",
  measurementId: "G-0EXCS5H1S1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;