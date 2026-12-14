import { useParams } from "react-router-dom";



const PostDetails = () =>{
    const {id} = useParams();

    return(
        <div>
            <h1>Post Details</h1>
            <h3> POST ID : {id}</h3>
        </div>
    )
}

export default PostDetails