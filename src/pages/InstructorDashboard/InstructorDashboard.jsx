import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
    getStudents,
    getLessons,
    getBookings
} from "../../api/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./InstructorDashboard.module.css";

function InstructorDashboard() {
    const [students, setStudents] = useState([]);
    const [lessons, setLessons] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        getStudents()
            .then(data => setStudents(data))
            .catch(error => setMessage(error.message));

        getLessons()
            .then(data => setLessons(data))
            .catch(error => setMessage(error.message));

        getBookings()
            .then(data => setBookings(data))
            .catch(error => setMessage(error.message));
    }, []);

    const upcomingLessons = lessons.filter(
        lesson => new Date(lesson.lessonTime) > new Date()
    );

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className={styles.instructorDashboard}>
                <h1>Kørelæreroversigt</h1>
                <p>Få overblik over dit køreforløb</p>

                {message && <p>{message}</p>}

                <div className={styles.instructorStats}>
                    <div className={styles.instructorStatCard}>
                        <p>Elever</p>
                        <h2>{students.length}</h2>
                    </div>

                    <div className={styles.instructorStatCard}>
                        <p>Køretimer</p>
                        <h2>{lessons.length}</h2>
                    </div>

                    <div className={styles.instructorStatCard}>
                        <p>Bookinger</p>
                        <h2>{bookings.length}</h2>
                    </div>
                </div>

                <h2 className={styles.instructorSectionTitle}>
                    Kommende køretimer
                </h2>

                <div className={styles.instructorTableContainer}>
                    <table className={styles.instructorTable}>
                        <thead>
                            <tr>
                                <th>Dato</th>
                                <th>Tid</th>
                                <th>Type</th>
                                <th>Kørelærer</th>
                                <th>Handling</th>
                            </tr>
                        </thead>

                        <tbody>
                            {upcomingLessons.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className={styles.instructorEmpty}
                                    >
                                        Ingen kommende køretimer
                                    </td>
                                </tr>
                            ) : (
                                upcomingLessons.map(lesson => (
                                    <tr key={lesson.id}>
                                        <td>
                                            {new Date(
                                                lesson.lessonTime
                                            ).toLocaleDateString("da-DK")}
                                        </td>

                                        <td>
                                            {new Date(
                                                lesson.lessonTime
                                            ).toLocaleTimeString("da-DK", {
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
                                                className={styles.instructorButton}
                                                onClick={() =>
                                                    navigate("/instructor/lessons")
                                                }
                                            >
                                                Se
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}

export default InstructorDashboard;