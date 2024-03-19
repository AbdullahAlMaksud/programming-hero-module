import { useEffect, useState } from "react"
import Post from "./Post";


export default function Posts(){
    const [posts, setPosts] = useState([]);

    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then(res=>res.json())
        .then(data => setPosts(data))
    },[])

    // console.log(posts)
    return (
        <div className="">
            <h3>Posts: {posts.length}</h3>
            {
                posts.map(postInfo => <Post post={postInfo}></Post>)
            }
        </div>
    )
}

/** Data Load
 * 1. Create a State to store a data
 * 2. Create useEffect
 */