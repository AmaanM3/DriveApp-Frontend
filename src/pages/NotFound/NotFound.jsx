import { Link } from "react-router";
import styles from "./NotFound.module.css";

function NotFound() {
    return (
        <main className={styles.notFound}>
            <div className={styles.content}>
                <span className={styles.errorCode}>404</span>

                <h1>Siden blev ikke fundet</h1>

                <p>
                    Den side, du forsøger at besøge, findes ikke
                    eller er blevet flyttet.
                </p>

                <Link to="/" className={styles.homeButton}>
                    Tilbage til forsiden
                </Link>
            </div>
        </main>
    );
}

export default NotFound;