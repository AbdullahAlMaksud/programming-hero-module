import { useLoaderData } from "react-router-dom";

const UserDetails = () => {
    const user = useLoaderData();

    const {name, phone, email, website} = user;

    return (
        <div>
            <h2>Details About User</h2>
            <p>{name}</p>
            <p>{website}</p>
        </div>
    );
};

export default UserDetails;