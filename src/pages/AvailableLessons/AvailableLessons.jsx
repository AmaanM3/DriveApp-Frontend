import { useState, useEffect } from "react";
import {
    getAvailableLessons,
    createBooking,
    getUserId
} from "../../api/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./AvailableLessons.module.css";

function AvailableLessons() {
    const [lessons, setLessons] = useState([]);
    const [selectedLesson, setSelectedLesson] = useState(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getAvailableLessons()
            .then(data => setLessons(data))
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    function formatDate(date) {
        const [year, month, day] = date;

        return new Date(year, month - 1, day)
            .toLocaleDateString("da-DK");
    }

    function formatTime(date) {
        const [year, month, day, hour, minute] = date;

        return new Date(year, month - 1, day, hour, minute)
            .toLocaleTimeString("da-DK", {
                hour: "2-digit",
                minute: "2-digit"
            });
    }

    async function handleBooking() {
        setMessage("");
        setError("");

        try {
            await createBooking({
                bookingTime: new Date().toISOString().slice(0, 19),
                studentId: getUserId(),
                lessonId: selectedLesson.id
            });

            setLessons(previous => previous.filter(
                lesson => lesson.id !== selectedLesson.id
            ));

            setSelectedLesson(null);
            setMessage("Booking gennemført!");
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div className="student-layout">
            <Sidebar />

            <main className={styles.availableLessons}>
                {message && <p>{message}</p>}
                {error && <p>{error}</p>}

                {!selectedLesson ? (
                    <>
                        <h1>Ledige køretimer</h1>
                        <p>Se og administrer køretimer</p>

                        <div className={styles.lessonsTable}>
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Dato</th>
                                        <th>Tid</th>
                                        <th>Type</th>
                                        <th>Kørelærer</th>
                                        <th>Handling</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {loading && (
                                        <tr>
                                            <td colSpan={6}>
                                                Henter køretimer...
                                            </td>
                                        </tr>
                                    )}

                                    {lessons.map(lesson => (
                                        <tr key={lesson.id}>
                                            <td>#{lesson.id}</td>

                                            <td>
                                                {formatDate(lesson.lessonTime)}
                                            </td>

                                            <td>
                                                {formatTime(lesson.lessonTime)}
                                            </td>

                                            <td>
                                                {lesson.lessonType === "PRACTICAL"
                                                    ? "Praktisk"
                                                    : "Teori"}
                                            </td>

                                            <td>
                                                {lesson.instructorName || "Ikke tildelt"}
                                            </td>

                                            <td>
                                                <button
                                                    className={styles.bookButton}
                                                    onClick={() => {
                                                        setSelectedLesson(lesson);
                                                        setMessage("");
                                                        setError("");
                                                    }}
                                                >
                                                    Book
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {!loading && lessons.length === 0 && !error && (
                                        <tr>
                                            <td colSpan={6}>
                                                Ingen køretimer pt.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </>
                ) : (
                    <>
                        <h1>Book køretime</h1>
                        <p>Se oplysninger og bekræft din booking</p>

                        <section className={styles.bookingDetails}>
                            <h2>Køretime #{selectedLesson.id}</h2>

                            <div className={styles.bookingDetail}>
                                <span>Type</span>
                                <strong>
                                    {selectedLesson.lessonType === "PRACTICAL"
                                        ? "Praktisk"
                                        : "Teori"}
                                </strong>
                            </div>

                            <div className={styles.bookingDetail}>
                                <span>Dato</span>
                                <strong>
                                    {formatDate(selectedLesson.lessonTime)}
                                </strong>
                            </div>

                            <div className={styles.bookingDetail}>
                                <span>Tid</span>
                                <strong>
                                    {formatTime(selectedLesson.lessonTime)}
                                </strong>
                            </div>

                            <div className={styles.bookingDetail}>
                                <span>Varighed</span>
                                <strong>
                                    {selectedLesson.durationMinutes} minutter
                                </strong>
                            </div>

                            <div className={styles.bookingDetail}>
                                <span>Kørelærer</span>
                                <strong>
                                    {selectedLesson.instructorName || "Ikke tildelt"}
                                </strong>
                            </div>

                            <div className={styles.bookingDetail}>
                                <span>Elev</span>
                                <strong>#{getUserId()}</strong>
                            </div>

                            <div className={styles.bookingActions}>
                                <button
                                    className={styles.confirmBooking}
                                    onClick={handleBooking}
                                >
                                    Bekræft booking
                                </button>

                                <button
                                    className={styles.cancelBooking}
                                    onClick={() => {
                                        setSelectedLesson(null);
                                        setError("");
                                    }}
                                >
                                    Tilbage
                                </button>
                            </div>
                        </section>
                    </>
                )}
            </main>
        </div>
    );
}

export default AvailableLessons;