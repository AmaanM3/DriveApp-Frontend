import { formatDate, formatTime } from "../../utils/lessonTime";
import styles from "./AvailableLessons.module.css";

function LessonList({ lessons, loading, error, booking, selectedType, onSelect }) {
    return (
        <div className={styles.lessonsTable}>
            <table>
                <thead>
                    <tr>
                        {["ID", "Dato", "Tid", "Type", "Kørelærer", "Handling"].map(title => (
                            <th key={title}>{title}</th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {loading && (
                        <tr>
                            <td colSpan={6}>Henter køretimer...</td>
                        </tr>
                    )}

                    {!loading && lessons.map(lesson => (
                        <tr key={lesson.id}>
                            <td>#{lesson.id}</td>
                            <td>{formatDate(lesson.lessonTime)}</td>
                            <td>{formatTime(lesson.lessonTime)}</td>
                            <td>{lesson.lessonType === "PRACTICAL" ? "Praktisk" : "Teori"}</td>
                            <td>{lesson.instructorName || "Ikke tildelt"}</td>
                            <td>
                                <button
                                    className={styles.bookButton}
                                    onClick={() => onSelect(lesson)}
                                    disabled={booking}
                                >
                                    Book
                                </button>
                            </td>
                        </tr>
                    ))}

                    {!loading && lessons.length === 0 && !error && (
                        <tr>
                            <td colSpan={6}>
                                {selectedType === "ALL"
                                    ? "Ingen ledige køretimer pt."
                                    : "Ingen køretimer matcher det valgte filter."}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default LessonList;