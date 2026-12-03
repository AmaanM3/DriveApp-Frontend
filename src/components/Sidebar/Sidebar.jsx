import { NavLink } from "react-router";
import "./Sidebar.css";

function Sidebar({ role = "student" }) {
    return (
        <aside className="sidebar">
            <h3>
                {role === "instructor" ? "KØRELÆRER" : "ELEV"}
            </h3>

            <nav className="sidebar-nav">
                {role === "instructor" ? (
                    <>
                        <NavLink to="/instructor/dashboard">
                            Oversigt
                        </NavLink>

                        <NavLink to="/instructor/lessons">
                            Administrer køretimer
                        </NavLink>

                        <NavLink to="/instructor/bookings">
                            Administrer bookinger
                        </NavLink>

                        <NavLink to="/instructor/students">
                            Administrer elever
                        </NavLink>

                        <NavLink to="/instructor/profile">
                            Min profil
                        </NavLink>
                    </>
                ) : (
                    <>
                        <NavLink to="/student/dashboard">
                            Oversigt
                        </NavLink>

                        <NavLink to="/student/lessons">
                            Ledige køretimer
                        </NavLink>

                        <NavLink to="/student/bookings">
                            Mine bookinger
                        </NavLink>

                        <NavLink to="/student/ai">
                            AI-assistent
                        </NavLink>

                        <NavLink to="/student/profile">
                            Min profil
                        </NavLink>
                    </>
                )}
            </nav>

            <NavLink className="sidebar-logout" to="/login">
                Log ud
            </NavLink>
        </aside>
    );
}

export default Sidebar;