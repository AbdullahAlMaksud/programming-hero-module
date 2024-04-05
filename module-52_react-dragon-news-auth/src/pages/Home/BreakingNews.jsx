import Marquee from "react-fast-marquee";
import { Link } from "react-router-dom";


const BreakingNews = () => {
    return (
        <div className="flex">
            <button className='btn btn-secondary uppercase'>Breaking News</button>
            <Marquee pauseOnHover={true} speed={100}>
                <Link className="mr-12" to={'/'}>Consectetur, adipisicing elit. Quia dolorem possimus quas saepe animi doloremque...</Link>
                <Link className="mr-12" to={'/'}>Consectetur, adipisicing elit. Quia dolorem possimus quas saepe animi doloremque...</Link>
                <Link className="mr-12" to={'/'}>Consectetur, adipisicing elit. Quia dolorem possimus quas saepe animi doloremque...</Link>
                <Link className="mr-12" to={'/'}>Consectetur, adipisicing elit. Quia dolorem possimus quas saepe animi doloremque...</Link>
            </Marquee>
        </div>
    );
};

export default BreakingNews;