import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import auth from "../../Firebase/firebase.confit";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";

const Register = () => {
    const [registerError, setRegisterError] = useState([]);

    const [success, setSuccess] = useState('')
    const [showPassword, setShowPassword] = useState(false)


    const handleRegister = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        const accepted = e.target.terms.checked;
        console.log(name, email, password, accepted)


        //reset error
        setRegisterError('')
        setSuccess('')

        
        console.log(typeof password)
        if (password.length < 6) {
            setRegisterError('PassWord Should be at least 6 character or longer');
            return;
        }

        else if (!/[A-Z]/.test(password)) {
            setRegisterError('Add at least One UPPER CASE latter');
            return;
        }
        else if (!accepted) {
            setRegisterError('Please accepts our Terms And Condition!')
            return;
        }


        //Create User
        createUserWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log(result.user)
                setSuccess('User Created Successfully.')

                //update profile
                updateProfile(result.user, {
                    displayName: name,
                }) .then(()=>{
                    console.log("Profile Updated")
                }).catch((error)=>{
                    console.log(error);
                })


                //send verification
                sendEmailVerification(result.user)
                .then(()=>{
                    alert("Please Check Your Email for Varification")
                })
            })
            .catch(error => {
                console.log(error)
                setRegisterError(error.message)
            })
    }

    return (
        <div className="w-11/12 mx-auto container flex flex-col justify-center items-center">
            <div className="w-2/5">
                <h2 className="text-3xl mb-8 text-center font-bold">Registration</h2>
                <form onSubmit={handleRegister} className="w-full">
                    <input className="mb-4 py-2 px-4 w-full rounded-lg border border-black bg-base-200" type="text" name="name" placeholder="Your Name" required />
                    <br />
                    <input className="mb-4 py-2 px-4 w-full rounded-lg border border-black bg-base-200" placeholder="Email" type="email" name="email" required />
                    <br />
                    <div className="relative">
                        <input
                            className="mb-4 w-full py-2 px-4 rounded-lg border border-black bg-base-200" placeholder="Password"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            required />
                        <span className="absolute top-3 right-4 hover:cursor-pointer" onClick={() => setShowPassword(!showPassword)}>{
                            showPassword ? <FaEye /> : <FaEyeSlash />
                        }</span>
                    </div>
                    <div>
                        <input type="checkbox" name="terms" id="terms" />
                        <label className="ml-2" htmlFor="terms">Accept our <a className="text-blue-700 underline" href="">Terms and Condition</a></label>
                    </div>


                    <input className="btn btn-primary w-full mt-4" type="submit" value="Registration" />
                {
                    <p>Already Have an Account? Please <Link to={'../login'}>Log In!</Link></p>
                }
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

export default Register;