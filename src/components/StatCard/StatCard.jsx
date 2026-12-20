import styles from "./StatCard.module.css";

function StatCard({
    title,
    value,
    loading,
    error,
    variant = "student"
}) {
    const displayValue = loading ? "..." : error ? "-" : value;

    return (
        <div className={`${styles.card} ${styles[variant]}`}>
            {variant === "instructor" ? (
                <>
                    <p>{title}</p>
                    <h2>{displayValue}</h2>
                </>
            ) : (
                <>
                    <h3>{title}</h3>
                    <strong>{displayValue}</strong>
                </>
            )}
        </div>
    );
}

export default StatCard;