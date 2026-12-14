


import { useState } from "react";

const Post = ({id,username,content,like}) =>{

    const [likeCount, setLikeCount] = useState(like)
    const [isLike, setIsLike] = useState(false);



    // const handleLikeCount = ()=>{
    //     setLikeCount((pre)=> pre + 1)
    // } 

    const handleLike = () =>{
        if (isLike){
            setLikeCount((pre) => pre - 1);
            setIsLike(false)
        }else {
            setLikeCount((pre) => pre + 1);
            setIsLike(true);
        }
    }

    return(
        <div>
            <h3>{id}</h3>
            <h3>{username}</h3>
            <h3>{content}</h3>
            <h3>likes : {likeCount}</h3>
            <button onClick={handleLike}>
                {isLike ? "Unlike ❤️" : "Like 🤍"}
            </button>
            
        </div>
    )
}

export default Post;