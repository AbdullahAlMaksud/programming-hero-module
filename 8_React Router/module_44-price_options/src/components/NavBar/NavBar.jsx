import { useState } from 'react';
import Link from '../Link/Link';
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";


const NavBar = () => {
    const [open, setOpen] = useState(false)
    const routes = [
        { id: 1, path: "/", name: "Home" },
        { id: 2, path: "/about", name: "About" },
        { id: 3, path: "/services", name: "Services" },
        { id: 4, path: "/products", name: "Products" },
        { id: 5, path: "/contact", name: "Contact" }
      ];
      
    return (
        <nav>
            <div onClick={()=>setOpen(!open)} className='p-4 md:hidden text-2xl bg-base-200'>
                {
                    open===true ? <AiOutlineClose> </AiOutlineClose> : <AiOutlineMenu></AiOutlineMenu >
                }
            
            </div>
            <ul className={`md:flex duration-1000
            gap-5 absolute md:static bg-base-100 
            ${open ? 'top-14' : '-top-60'}
            py-4 pl-8 pr-20 rounded-lg shadow-md`}>
            {
                routes.map(route => <Link key={route.id} route={route}></Link>)
            }
            </ul>
        </nav>
    );
};

export default NavBar;