import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Post = ({post}) => {
    const {id, title, body} = post;
    const navigate = useNavigate();
    const handleShowDetail = ()=>{
        navigate(`/post/${id}`)

    };
    const postSyle = {
        border: '2px solid orange',
        padding: '10px',
        borderRadius: '20px',
    }
    return (
        <div style={postSyle}>
            <h4>Post of id: {id}</h4>
            <h5>Post of id: {title}</h5>
            <Link to={`/post/${id}`}>Post Details</Link>
            <button onClick={handleShowDetail}>Click to See</button>
        </div>
    );
};

export default Post;