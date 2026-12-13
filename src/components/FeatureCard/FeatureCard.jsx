import styles from "./FeatureCard.module.css";

function FeatureCard({ title, description }) {
    return (
        <article className={styles.featureCard}>
            <h3>{title}</h3>
            <p>{description}</p>
            <button>Se mere</button>
        </article>
    );
}

export default FeatureCard;