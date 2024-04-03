import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useRef, useState } from 'react';
import auth from '../../Firebase/firebase.confit';
import { Link } from 'react-router-dom';

const Login = () => {
    const [registerError, setRegisterError] = useState([]);
    const [success, setSuccess] = useState('')
    const emailRef =  useRef(null)

    const handleLogin = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(email, password)

        setRegisterError('')
        setSuccess('')

        //add validation
        signInWithEmailAndPassword(auth, email, password)
        .then(result=>{
            console.log(result.user)
            if(result.user.emailVerified){
                setSuccess('Logged In Successfully');

            }
            else{
                alert('Please Varify your email address!')
            }
        })
        .catch(error=>{
            console.log(error)
            setRegisterError(error.message)
        })
    }

    const handleForgetPassword = () =>{
        const email = emailRef.current.value;

        if (!email){
            console.log("Please Provide an email", emailRef.current.value);
            return;
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
            console.log('Please write a valid email')
        }

        sendPasswordResetEmail(auth, email)
        .then(()=>{
            alert('Check Your Email')
        })
        .catch(error=>{
            console.log(error)
        })
    }
    return (
        <div>
            <div className='w-2/3 mx-auto flex flex-col gap-3'>
                <h2 className="text-3xl font-bold text-center">Please Login</h2>
                <form onSubmit={handleLogin} action="" className='py-1 flex flex-col gap-3 lg:w-1/2 mx-auto'>
                    <label className="input input-bordered flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4 opacity-70"><path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" /><path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" /></svg>
                        <input type="text" className="grow" ref={emailRef} name='email' placeholder="Email" />
                    </label>
                    

                    <label className="input input-bordered flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4 opacity-70"><path fillRule="evenodd" d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z" clipRule="evenodd" /></svg>
                        <input type="password" name='password' className="grow" placeholder="Password" />

                    </label>
                        <a onClick={handleForgetPassword} className='text-blue-800 font-semibold' href="#">Forget Password?</a>
                    <label className='label'><a href="#" ></a></label>
                        <input className='btn btn-primary' type="submit" value="Log In" />
                
                
                    <p>New to this website? Please <Link to={'../register'}>Register!</Link></p>
                </form>
                {
                    registerError && <p className="text-red-700">{registerError}</p>
                }{
                    success && <p className="text-green-700">{success}</p>
                }
            </div>
        </div>
    );
};

export default Login;