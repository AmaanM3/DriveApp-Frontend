import { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import styles from "./Sidebar.module.css";

function Sidebar({ role = "student" }) {
    const navigate = useNavigate();

    const { handleLogout } = useContext(AuthContext);

    function onLogout() {
        handleLogout();
        navigate("/login");
    }

    return (
        <aside className={styles.sidebar}>
            <h3>
                {role === "instructor" ? "KØRELÆRER" : "ELEV"}
            </h3>

            <nav className={styles.sidebarNav}>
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

            <NavLink
                className={styles.sidebarLogout}
                to="/login"
                onClick={onLogout}
            >
                Log ud
            </NavLink>
        </aside>
    );
}

export default Sidebar;