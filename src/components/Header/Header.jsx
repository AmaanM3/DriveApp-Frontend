import { NavLink } from "react-router";
import "./Header.css";

function Header() {
    return (
        <header className="header">
            <NavLink to="/" className="header-logo">
                <h1>DriveApp</h1>
                <p>Køreskole</p>
            </NavLink>

            <div className="header-content">
                <div className="header-top">
                    <span>Lær at køre sikkert</span>
                    <span>Book online</span>
                    <span>Hjælp til kørsel</span>
                </div>

                <nav className="header-nav">
                    <div className="nav-left">
                        <NavLink to="/">Forside</NavLink>
                        <NavLink to="/login">Køretimer</NavLink>
                    </div>

                    <div className="nav-right">
                        <NavLink to="/login">Log ind</NavLink>

                        <NavLink
                            to="/register"
                            className="register-button"
                        >
                            Opret bruger
                        </NavLink>
                    </div>
                </nav>
            </div>
        </header>
    );
}

export default Header;