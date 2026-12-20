import { useContext } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import styles from "./FeatureCard.module.css";

function FeatureCard({ title, description, path, instructorPath }) {
    const navigate = useNavigate();
    const { token, role } = useContext(AuthContext);

    function handleClick() {
        if (!token) {
            navigate("/login");
        } else if (role === "instructor") {
            navigate(instructorPath);
        } else {
            navigate(path);
        }
    }

    return (
        <article className={styles.featureCard}>
            <h3>{title}</h3>
            <p>{description}</p>

            <button onClick={handleClick}>
                Se mere
            </button>
        </article>
    );
}

export default FeatureCard;