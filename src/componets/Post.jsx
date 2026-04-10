"use client"
import React, { use } from 'react';

const Post = ({postPromise}) => {
    const post = use(postPromise);
    console.log(post);
    return (
        <div>
            <h3 className="text-4xl">Post: {post.length}</h3>
        </div>
    );
};

export default Post;