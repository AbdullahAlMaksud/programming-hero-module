// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBvd7eIzAWESkEhbDGxeZ8miNGAg_lwqjg",
  authDomain: "auth-mohamilon-eb46d.firebaseapp.com",
  projectId: "auth-mohamilon-eb46d",
  storageBucket: "auth-mohamilon-eb46d.appspot.com",
  messagingSenderId: "994305098408",
  appId: "1:994305098408:web:72de2f02d1d6f5b574789d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
export default auth;