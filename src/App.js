import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import StudentProvider from "./components/StudentContext";
import Navbar from "./components/Navbar";
import StudentList from "./components/StudentList";
import FavouriteStudents from "./components/FavouriteStudents";

import "./App.css";

function App() {

    return (
        <StudentProvider>
            <BrowserRouter>

                <Navbar />

                <Routes>
                    <Route path="/" element={<StudentList />} />
                    <Route path="/favourites" element={<FavouriteStudents />} />
                </Routes>

            </BrowserRouter>
        </StudentProvider>
    );
}

export default App;