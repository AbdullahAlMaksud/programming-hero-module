import { Link } from "react-router-dom";

const User = ({user}) => {
    const {id, name, email, phone} = user;

    const userStyle = {
        border: '2px solid orange',
        padding: '10px',
        borderRadius: '20px',
    }
    return (
        <div style={userStyle}>
            <h2>{name}</h2>            
            <h4>{phone}</h4>            
            <h4>{email}</h4>   
            <Link to={`/user/${id}`}><button>Show Detailsf</button></Link>         
        </div>
    );
};

export default User;