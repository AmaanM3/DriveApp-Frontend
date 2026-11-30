import { NavLink } from "react-router";
import "./Sidebar.css";

function Sidebar() {
    return (
        <aside className="sidebar">
            <h3>ELEV</h3>

            <nav className="sidebar-nav">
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
            </nav>

            <NavLink to="/login" className="sidebar-logout">
                Log ud
            </NavLink>
        </aside>
    );
}

export default Sidebar;