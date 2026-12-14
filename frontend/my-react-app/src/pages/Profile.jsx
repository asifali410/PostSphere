import { Outlet, Link } from "react-router-dom";

const Profile = () =>{
    return(
        <div>
            <h1>Profile Page </h1>
            <nav>
                <Link to= "myposts">My Post</Link>
                <Link to="settings">Settings</Link>
            </nav>

           <Outlet /> 
        </div>
    )
}

export default Profile;