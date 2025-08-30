import React from 'react';

const SinglePost = async({params}) => {
    const p = await params;
    console.log(p.id);
    return (
        <div>
            singlePost {p.id}
        </div>
    );
};

export default SinglePost;