import {GithubAuthProvider, GoogleAuthProvider, getAuth, signInWithPopup, signOut} from "firebase/auth"
import app from "../firebase/firebase.init";
import { useState } from "react";


const Login = () => {
    const [user, setUser] = useState(null)

    const auth = getAuth(app)
    const googleProvider = new GoogleAuthProvider()
    const gitHubProvider = new GithubAuthProvider()
    
    const handleGoogleSignIn = () =>{
        signInWithPopup(auth, googleProvider)
        .then (result =>{
            const logedInUser = result.user
            console.log(logedInUser)
            setUser(logedInUser)
        }).catch(error =>{
            console.log(error.message)
        })

    }

    const handleSignOut = () =>{
        signOut(auth)
        .then(result => {
            console.log(result)
            setUser(null)
        })
        .catch(error=>{
            console.log(error)
        })
    }

    const handleGithubSignIn = () =>{
        signInWithPopup(auth, gitHubProvider)
        .then(result =>{
            const loggedUser = result.user;
            console.log(loggedUser);
            setUser(loggedUser);
        })
        .catch(error=>{
            console.log(error);
        })
    }
    return (
        <div>
            {
                /** user ? logout : signin */
            }
            {
                user?
                <button onClick={handleSignOut}>Sign Out</button>
               : <>
                <button onClick={handleGoogleSignIn}>Google Login</button> 
               <button onClick={handleGithubSignIn}>Github Login</button>
               </>

            }
            
            {
                user && <div>
                <h3>User: {user.displayName}</h3>
                <h3>User: {user.email}</h3>
                <img src={user.photoURL} alt="" />
            </div>
            }
        </div>
    );
};

export default Login;