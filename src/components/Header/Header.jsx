import { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import styles from "./Header.module.css";

function Header({ simple = false }) {
    const navigate = useNavigate();

    const { token, role, handleLogout } = useContext(AuthContext);

    const dashboard = role === "instructor"
        ? "/instructor/dashboard"
        : "/student/dashboard";

    const lessons = role === "instructor"
        ? "/instructor/lessons"
        : "/student/lessons";

    function onLogout() {
        handleLogout();
        navigate("/login");
    }

    return (
        <header className={styles.header}>
            <NavLink to="/" className={styles.headerLogo}>
                <h1>DriveApp</h1>
                <p>Køreskole</p>
            </NavLink>

            <div className={styles.headerContent}>
                <div className={styles.headerTop}>
                    <span>Lær at køre sikkert</span>
                    <span>Book online</span>
                    <span>Hjælp til kørsel</span>
                </div>

                <nav className={styles.headerNav}>
                    <div className={styles.navLeft}>
                        <NavLink to="/">Forside</NavLink>

                        {!simple && (
                            <NavLink to={token ? lessons : "/login"}>
                                Køretimer
                            </NavLink>
                        )}
                    </div>

                    {!simple && (
                        <div className={styles.navRight}>
                            {token ? (
                                <>
                                    <NavLink to={dashboard}>
                                        Dashboard
                                    </NavLink>

                                    <NavLink
                                        to="/login"
                                        onClick={onLogout}
                                        className={styles.registerButton}
                                    >
                                        Log ud
                                    </NavLink>
                                </>
                            ) : (
                                <>
                                    <NavLink to="/login">
                                        Log ind
                                    </NavLink>

                                    <NavLink
                                        to="/register"
                                        className={styles.registerButton}
                                    >
                                        Opret bruger
                                    </NavLink>
                                </>
                            )}
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
}

export default Header;