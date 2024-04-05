import logo from '../../../assets/logo.png'
import moment from 'moment';

const Header = () => {
    return (
        <div className='flex flex-col justify-center items-center'>
        <img src={logo} alt="" />    
        <p className='font-poppins text-lg text-[#706F6F]'>Journalism Without Fear or Favour</p>
        <p className="text-xl">{moment().format("dddd, MMMM D, YYYY")}</p>
        </div>
    );
};

export default Header;