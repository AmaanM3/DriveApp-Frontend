import styles from "./AvailableLessons.module.css";

function LessonFilter({ selectedType, onChange }) {
    return (
        <div className={styles.lessonFilters}>
            <label htmlFor="lessonType">Filtrer efter type</label>

            <select
                id="lessonType"
                value={selectedType}
                onChange={onChange}
            >
                <option value="ALL">Alle køretimer</option>
                <option value="PRACTICAL">Praktiske køretimer</option>
                <option value="THEORY">Teoritimer</option>
            </select>
        </div>
    );
}

export default LessonFilter;