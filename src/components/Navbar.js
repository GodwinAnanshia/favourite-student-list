import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { StudentContext } from "./StudentContext";

function Navbar() {

    const { favourites } = useContext(StudentContext);

    return (
        <nav className="navbar">

            <h2>Favourite Student List</h2>

            <div>
                <Link to="/">Students</Link>
                <Link to="/favourites">Favourites ({favourites.length})</Link>
            </div>

        </nav>
    );
}

export default Navbar;