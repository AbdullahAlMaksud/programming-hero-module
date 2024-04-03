// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA9fEYlQGkekQgXKje60xD2RtCoFiyTYfs",
  authDomain: "user-email-password-auth-bd6bc.firebaseapp.com",
  projectId: "user-email-password-auth-bd6bc",
  storageBucket: "user-email-password-auth-bd6bc.appspot.com",
  messagingSenderId: "709646880382",
  appId: "1:709646880382:web:ec5784b9e7e4080a21122f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

export default auth;