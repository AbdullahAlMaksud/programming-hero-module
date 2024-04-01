import { useLoaderData } from 'react-router-dom';
import User from '../User/User';
import "./Users.css"

const Users = () => {
    // state --> data contain
    // state --> loader of data fetching
    // useEfect
    // fetch on useeffect -->set state

    const users = useLoaderData();
    return (
        <div>
            <h2>Our Users: {users.length}</h2>
            <div className='users'>
                {
                    users.map((user) => <User key={user.id} user={user}></User>)
                }
            </div>
        </div>
    );
};

export default Users;