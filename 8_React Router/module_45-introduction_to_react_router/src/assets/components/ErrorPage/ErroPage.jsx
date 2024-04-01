import React from 'react';
import { Link, useRouteError } from 'react-router-dom';

const ErroPage = () => {
    const error = useRouteError()
    console.log(error)
    return (
        <div>
            <h2>Oops!!!</h2>
            <p>{error.statusText || error.message}</p>
            {
                error.status === 404 && <div>
                    <h3>Page not found</h3>
                    <p>Go back to homepage</p>
                    <Link to={'/'}><button>Homepage</button>
                    </Link>
                </div>
            }
        </div>
    );
};

export default ErroPage;