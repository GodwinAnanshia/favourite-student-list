import React, { useContext } from "react";
import { StudentContext } from "./StudentContext";

function FavouriteStudents() {

    const { favourites, removeFavourite } = useContext(StudentContext);

    return (
        <div className="container">

            <h1>My Favourite Students ♥</h1>

            {favourites.length === 0 ? (

                <p>No favourite students added yet.</p>

            ) : (

                <div className="student-list">

                    {favourites.map((student) => (

                        <div className="card" key={student.id}>

                            <h2>{student.name}</h2>
                            <p>Roll No: {student.id}</p>
                            <p>Department: {student.department}</p>

                            <button onClick={() => removeFavourite(student.id)}>
                                Remove
                            </button>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default FavouriteStudents;