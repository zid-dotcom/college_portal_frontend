



import React from "react";
import { Link } from "react-router-dom";

function Home() {
    return (
        <>
            {/* MAIN SECTION */}
            <section className="container py-5">
                <div
                    className="row align-items-center"
                    style={{ minHeight: "70vh" }}
                >
                    <div className="col-12 col-md-6 order-2 order-md-1 d-flex flex-column justify-content-center">
                        <h1 className="fw-bold display-6 mb-3">Student Portal</h1>

                        <p className="lead mb-4" style={{ textAlign: "justify" }}>
                            Welcome! Access your courses, submit assignments, check your progress, and stay connected with your teachers—all in one place.
                        </p>

                        <ul className="mb-4" style={{ paddingLeft: "1rem" }}>
                            <li>Add and manage student profiles</li>
                            <li>Add and manage teacher profiles</li>
                            <li>Upload course materials and lecture notes</li>
                            <li>Submit assignments and view grades</li>
                            <li>Track progress and upcoming deadlines</li>
                            <li>Receive messages and announcements from staff</li>
                        </ul>

                        <div className="d-flex gap-2 mb-4">
                            <Link to="/students" className="btn btn-danger btn-lg">
                                Get started
                            </Link>
                        </div>
                    </div>

                    <div className="col-12 col-md-6 order-1 order-md-2 d-flex justify-content-center mb-4 mb-md-0">
                        <img
                            className="img-fluid rounded shadow-sm"
                            src="https://img.freepik.com/premium-photo/business-meeting-whiteboard-woman-speaker-with-presentation-office-planning-schedule-project-management-leadership-coaching-manager-hand-pointing-objectives-note-priority_590464-372214.jpg?w=740&auto=compress&cs=tinysrgb"
                            alt="Students discussing a project"
                            style={{ maxHeight: "420px", objectFit: "cover", width: "100%" }}
                            loading="lazy"
                        />
                    </div>
                </div>
            </section>

            {/* 🔥 NEW BANNER SECTION */}
            <section className="w-100 py-5" >
                <div className="container text-center">
                    <h2 className="fw-bold mb-3">Everything You Need in One Place</h2>
                    <p className="text-muted mb-5">
                        A simple and powerful platform designed to make school management easier.
                    </p>

                    <div className="row g-4">

                        {/* Card 1 */}
                        <div className="col-12 col-md-4">
                            <div className="p-4 shadow-sm bg-white rounded-4 h-100">
                                <div className="mb-3">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="40"
                                        height="40"
                                        fill="#dc3545"
                                        className="bi bi-people"
                                        viewBox="0 0 16 16"
                                    >
                                        <path d="M13 7a3 3 0 1 0-6 0 3 3 0 0 0 6 0z"/>
                                        <path d="M9.216 14A2.238 2.238 0 0 1 7 12c0-1.306 1.567-2.417 3.784-2.92C10.232 8.847 9.13 8 8 8c-1.932 0-3.5 1.567-3.5 3.5S6.068 15 8 15c.761 0 1.469-.22 2.07-.6a5.48 5.48 0 0 0-.854-.4Z"/>
                                    </svg>
                                </div>
                                <h5 className="fw-bold mb-2">Student Management</h5>
                                <p className="text-muted small">
                                    Maintain complete student records with easy add, edit, and remove access.
                                </p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="col-12 col-md-4">
                            <div className="p-4 shadow-sm bg-white rounded-4 h-100">
                                <div className="mb-3">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="40"
                                        height="40"
                                        fill="#dc3545"
                                        className="bi bi-person-video2"
                                        viewBox="0 0 16 16"
                                    >
                                        <path d="M10 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"/>
                                        <path d="M0 3a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7v1.293l2.146 2.147-.708.707L6.5 13.207V11H2a2 2 0 0 1-2-2V3z"/>
                                    </svg>
                                </div>
                                <h5 className="fw-bold mb-2">Teacher Management</h5>
                                <p className="text-muted small">
                                    Add, update, and manage teacher information effortlessly.
                                </p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="col-12 col-md-4">
                            <div className="p-4 shadow-sm bg-white rounded-4 h-100">
                                <div className="mb-3">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="40"
                                        height="40"
                                        fill="#dc3545"
                                        className="bi bi-journal-check"
                                        viewBox="0 0 16 16"
                                    >
                                        <path d="M15 1H4a2 2 0 0 0-2 2v1h12v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h11z"/>
                                        <path d="M10.854 6.146a.5.5 0 0 0-.708-.708L7.5 8.086 6.354 6.94a.5.5 0 1 0-.708.708L7.5 9.5l3.354-3.354z"/>
                                    </svg>
                                </div>
                                <h5 className="fw-bold mb-2">Assignments & Progress</h5>
                                <p className="text-muted small">
                                    Submit assignments and track student performance easily.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}

export default Home;

