import { useNavigate } from "react-router";
import styles from "./Hero.module.css";

function Hero() {
    const navigate = useNavigate();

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
                <button>Book køretime</button>

                <button onClick={() => navigate("/register")}>
                    Opret bruger
                </button>
            </div>
        </section>
    );
}

export default Hero;