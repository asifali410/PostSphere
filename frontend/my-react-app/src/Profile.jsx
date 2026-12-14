import userContext from "./UserContext";
import { useContext } from "react";

const Profile = () =>{
    let user = useContext(userContext)
    return(
        <h1> Welcome, {user}</h1>
    )
}

export default Profile;

