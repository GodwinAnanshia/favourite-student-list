import React, { useContext } from "react";
import { StudentContext } from "./StudentContext";

function StudentList() {

    const { favourites, addFavourite } = useContext(StudentContext);

    const students = [
        { id: 101, name: "Ananya", department: "CSE" },
        { id: 102, name: "Rahul", department: "IT" },
        { id: 103, name: "Priya", department: "ECE" },
        { id: 104, name: "Arjun", department: "CSE" },
        { id: 105, name: "Sneha", department: "IT" },
        { id: 106, name: "Kavin", department: "ECE" }
    ];

    return (
        <div className="container">

            <h1>Student List</h1>
            <p>Select your favourite students!</p>

            <div className="student-list">

                {students.map((student) => (

                    <div className="card" key={student.id}>

                        <h2>{student.name}</h2>
                        <p>Roll No: {student.id}</p>
                        <p>Department: {student.department}</p>

                        <button
                            onClick={() => addFavourite(student)}
                            disabled={favourites.some((item) => item.id === student.id)}
                        >
                            {favourites.some((item) => item.id === student.id)
                                ? "Added ♥"
                                : "Add to Favourite"}
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default StudentList;