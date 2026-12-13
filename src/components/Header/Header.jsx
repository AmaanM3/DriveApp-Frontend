import { NavLink } from "react-router";
import styles from "./Header.module.css";

function Header({ simple = false }) {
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
                            <NavLink to="/login">
                                Køretimer
                            </NavLink>
                        )}
                    </div>

                    {!simple && (
                        <div className={styles.navRight}>
                            <NavLink to="/login">
                                Log ind
                            </NavLink>

                            <NavLink
                                to="/register"
                                className={styles.registerButton}
                            >
                                Opret bruger
                            </NavLink>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
}

export default Header;