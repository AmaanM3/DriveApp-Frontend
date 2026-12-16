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

    useEffect(() => {
        getAvailableLessons()
            .then(data => setLessons(data))
            .catch(error => console.log(error));
    }, []);

    async function handleBooking() {
        try {
            await createBooking({
                bookingTime: new Date().toISOString().slice(0, 19),
                studentId: getUserId(),
                lessonId: selectedLesson.id
            });

            setLessons(lessons.filter(
                lesson => lesson.id !== selectedLesson.id
            ));

            setSelectedLesson(null);

            alert("Booking gennemført!");
        } catch (error) {
            alert(error.message);
        }
    }

    return (
        <div className="student-layout">
            <Sidebar />

            <main className={styles.availableLessons}>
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
                                    {lessons.map(lesson => (
                                        <tr key={lesson.id}>
                                            <td>#{lesson.id}</td>

                                            <td>
                                                {new Date(lesson.lessonTime)
                                                    .toLocaleDateString("da-DK")}
                                            </td>

                                            <td>
                                                {new Date(lesson.lessonTime)
                                                    .toLocaleTimeString("da-DK", {
                                                        hour: "2-digit",
                                                        minute: "2-digit"
                                                    })}
                                            </td>

                                            <td>
                                                {lesson.lessonType === "PRACTICAL"
                                                    ? "Praktisk"
                                                    : "Teori"}
                                            </td>

                                            <td>{lesson.instructorId}</td>

                                            <td>
                                                <button
                                                    className={styles.bookButton}
                                                    onClick={() => setSelectedLesson(lesson)}
                                                >
                                                    Book
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {lessons.length === 0 && (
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
                                    {new Date(selectedLesson.lessonTime)
                                        .toLocaleDateString("da-DK")}
                                </strong>
                            </div>

                            <div className={styles.bookingDetail}>
                                <span>Tid</span>
                                <strong>
                                    {new Date(selectedLesson.lessonTime)
                                        .toLocaleTimeString("da-DK", {
                                            hour: "2-digit",
                                            minute: "2-digit"
                                        })}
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
                                <strong>{selectedLesson.instructorId}</strong>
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
                                    onClick={() => setSelectedLesson(null)}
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