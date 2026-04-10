import Post from "@/componets/Post";
import { Suspense } from "react";


const PostPage = () => {
    const postPromise = fetch ('https://jsonplaceholder.typicode.com/posts')
    .then (res => res.json());
    return (
        <div>
            <Suspense fallback={<h2>Loadding....</h2>}>
                 <Post postPromise={postPromise}></Post>
            </Suspense>
           
        </div>
    );
};

export default PostPage;