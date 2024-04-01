/**
 *          -------------------------------------
 *                      INITIAL SETUP
 *          -------------------------------------
 * 1. visit: console.firebase.google.com
 * 2. create project (skip google analytics)
 * 3. Register app (create config)
 * 4. npm install firebase
 * 5. add config file to your project
 * 6. DENGER: Do not publish or make firebase congfig to public by pushing those to github.
 *          ------------------------------------
 *                      INTIGRATION
 *          ------------------------------------
 * 7. Go to docs > Build > AUthentication > Get Started
 * 8. export app from the firebase.config.js file: export default app
 * 9. Login.jsx: import getAuth from firebase/auth
 * 10. Create const auth = getAuth(app)
 *          ------------------------------------
 *                      PROVIDER SETUP
 *          ------------------------------------
 * 11. import googleAuthProvider and create a new provider
 * 12. use signInWithPopUp and pas auth and provider
 * 13. Activate sign-in method (google, facebook, etc)
 * 14. [vite]: change 127.0.0.1 to localhost
 * 
 *          ------------------------------------
 *                  MORE AUTH PROVIDER
 *          ------------------------------------
 * 1. Activate the auth provifrt (create app, provide redirect url, client id, client secret)
 * 2. 
 */