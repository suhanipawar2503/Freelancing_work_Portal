import {useContext} from "react";
import {ApplicationContext} from "../context/ApplicationContext";

function Navbar() {

    //access shared application data

    const {appliedJobs} = useContext(ApplicationContext);

    // This component represents the navigation bar
    return (
        <nav>
            <h2>FreelanceHub</h2>
            <p>
                Find Work | Post Work | Login

                
            </p>
            <p>My Applications:{appliedJobs.length}</p>
        </nav>
    )
}

export default Navbar;