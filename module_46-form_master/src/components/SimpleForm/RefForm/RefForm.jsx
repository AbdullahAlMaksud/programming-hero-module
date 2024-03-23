import { useEffect, useRef } from "react";


const RefForm = () => {

    const namedRef = useRef(null);
    const emailRef = useRef(null);
    const passwordRef = useRef(null);

    useEffect(()=>{
        namedRef.current.focus();

    },[])

    const handleSubmit = e =>{
        e.preventDefault()
        console.log(namedRef.current.value)
        console.log(emailRef.current.value)
        console.log(passwordRef.current.value)
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input ref={namedRef} type="text" name="name" />
                <br />
                <input ref={emailRef} defaultValue={'@gmail.com'} type="email" name="email" id="" />
                <br />
                <input ref={passwordRef} type="password" name="password" />
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default RefForm;