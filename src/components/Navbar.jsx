import {useContext} from "react";
import {Link, NavLink} from 'react-router-dom';

import {ApplicationContext} from "../context/ApplicationContext";



function Navbar() {

    //access shared application data

    const {appliedJobs} = useContext(ApplicationContext);

    // This component represents the navigation bar
    return (
        <nav>
            <h2>
                <Link to="/">Freelancing Portal</Link>
            </h2>
            <div>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/jobs">Browse Jobs</NavLink>
                <NavLink to="/applications">My Applications ({appliedJobs.length})</NavLink>

                <NavLink to="/about">About</NavLink>
            </div>
        </nav>
    );
}

export default Navbar;