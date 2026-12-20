import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { registerStudent } from "../../api/api";
import styles from "./Register.module.css";

function Register() {
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();

        if (loading) {
            return;
        }

        const formData = new FormData(event.currentTarget);
        const password = formData.get("password");
        const confirmPassword = formData.get("confirmPassword");

        if (password !== confirmPassword) {
            setMessage("Adgangskoderne er ikke ens. Prøv igen.");
            return;
        }

        const student = {
            name: formData.get("fullName"),
            email: formData.get("email"),
            phoneNumber: formData.get("phone"),
            password: password
        };

        setLoading(true);
        setMessage("");

        try {
            await registerStudent(student);
            navigate("/login");
        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className={styles.registerPage}>
            <section className={styles.registerCard}>
                <div className={styles.registerHeading}>
                    <div className={styles.registerLogo}>
                        <strong>DriveApp</strong>
                        <span>Køreskole</span>
                    </div>

                    <div>
                        <h2>Opret bruger</h2>
                        <p>Opret din elevkonto og kom godt i gang med kørekortet.</p>
                    </div>
                </div>

                <form
                    className={styles.registerForm}
                    onSubmit={handleSubmit}
                    onChange={() => setMessage("")}
                >
                    <label htmlFor="fullName">Fulde navn</label>
                    <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        placeholder="Indtast dit fulde navn"
                        autoComplete="name"
                        disabled={loading}
                        required
                    />

                    <label htmlFor="email">E-mail</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Indtast din e-mail"
                        autoComplete="email"
                        disabled={loading}
                        required
                    />

                    <label htmlFor="phone">Telefonnummer</label>
                    <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Indtast dit telefonnummer"
                        autoComplete="tel"
                        disabled={loading}
                        required
                    />

                    <label htmlFor="password">Adgangskode</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Vælg en adgangskode"
                        autoComplete="new-password"
                        disabled={loading}
                        required
                    />

                    <label htmlFor="confirmPassword">
                        Bekræft adgangskode
                    </label>
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        placeholder="Gentag din adgangskode"
                        autoComplete="new-password"
                        disabled={loading}
                        required
                    />

                    <button
                        className={styles.registerSubmit}
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Opretter konto..." : "Opret en konto"}
                    </button>

                    {message && (
                        <p
                            className={styles.registerMessage}
                            role="status"
                        >
                            {message}
                        </p>
                    )}
                </form>

                <div className={styles.registerFooter}>
                    <span>Har du allerede en konto?</span>
                    <Link to="/login">Log ind her</Link>
                </div>
            </section>
        </main>
    );
}

export default Register;