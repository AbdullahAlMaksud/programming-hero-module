import { useLoaderData, useNavigate, useParams } from "react-router-dom";

const PostDetails = () => {
    const post = useLoaderData();
    const navigate = useNavigate();
    const {postId} = useParams();
    const {id, title, body} = post;

    console.log(postId)

    const handleGoBack = () =>{
        navigate(-1);
    }
    return (
        <div>
            <h3>Post Details About: {id}</h3>
            <p>Post Details About: {title}</p>
            <p>Post Details About: {body}</p>
            <button onClick={handleGoBack}>Go back</button>
        </div>
    );
};

export default PostDetails;