import { useContext } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import styles from "./Hero.module.css";

function Hero() {
    const navigate = useNavigate();
    const { token, role } = useContext(AuthContext);

    function handleBooking() {
        if (!token) {
            navigate("/login");
        } else if (role === "instructor") {
            navigate("/instructor/lessons");
        } else {
            navigate("/student/lessons");
        }
    }

    return (
        <section className={styles.hero}>
            <h2>
                Dit kørekort.
                <br />
                Din vej frem.
            </h2>

            <p>
                Book køretimer, få overblik over dit forløb
                og bliv tryg bag rattet.
            </p>

            <div>
                <button onClick={handleBooking}>
                    Book køretime
                </button>

                {!token && (
                    <button onClick={() => navigate("/register")}>
                        Opret bruger
                    </button>
                )}
            </div>
        </section>
    );
}

export default Hero;