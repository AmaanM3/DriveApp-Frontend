import { useState } from "react";
import { Link } from "react-router";
import styles from "./Login.module.css";

function Login() {
    const [role, setRole] = useState("student");
    const [message, setMessage] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        setMessage("Demoversion – login er ikke tilsluttet endnu.");
    }

    return (
        <main className={styles.loginPage}>
            <section className={styles.loginCard}>
                <div className={styles.loginHeading}>
                    <div className={styles.loginLogo}>
                        <strong>DriveApp</strong>
                        <span>Køreskole</span>
                    </div>

                    <h2>Velkommen tilbage</h2>
                    <p>Log ind med din e-mail</p>
                </div>

                <form
                    className={styles.loginForm}
                    onSubmit={handleSubmit}
                    onChange={() => setMessage("")}
                >
                    <fieldset className={styles.loginRole}>
                        <legend>Jeg er</legend>

                        <div className={styles.loginRoleOptions}>
                            <label className={role === "student" ? styles.active : ""}>
                                <input
                                    type="radio"
                                    name="role"
                                    value="student"
                                    checked={role === "student"}
                                    onChange={() => setRole("student")}
                                />
                                Elev
                            </label>

                            <label className={role === "instructor" ? styles.active : ""}>
                                <input
                                    type="radio"
                                    name="role"
                                    value="instructor"
                                    checked={role === "instructor"}
                                    onChange={() => setRole("instructor")}
                                />
                                Kørelærer
                            </label>
                        </div>
                    </fieldset>

                    <label htmlFor="login-email">E-mail</label>
                    <input
                        id="login-email"
                        name="email"
                        type="email"
                        placeholder="Indtast din e-mail"
                        autoComplete="username"
                        required
                    />

                    <label htmlFor="login-password">Adgangskode</label>
                    <input
                        id="login-password"
                        name="password"
                        type="password"
                        placeholder="Indtast din adgangskode"
                        autoComplete="current-password"
                        required
                    />

                    <button className={styles.loginSubmit} type="submit">
                        Log ind
                    </button>

                    {message && (
                        <p className={styles.loginMessage} role="status">
                            {message}
                        </p>
                    )}
                </form>

                <div className={styles.loginFooter}>
                    <span>Har du ikke en konto?</span>
                    <Link to="/register">Opret en bruger</Link>
                </div>
            </section>
        </main>
    );
}

export default Login;