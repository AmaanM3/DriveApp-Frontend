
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

    const [studentError, setStudentError] = useState("");
    const [lessonError, setLessonError] = useState("");
    const [bookingError, setBookingError] = useState("");

    const [loadingStudents, setLoadingStudents] = useState(true);
    const [loadingLessons, setLoadingLessons] = useState(true);
    const [loadingBookings, setLoadingBookings] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        getStudents()
            .then(data => setStudents(data))
            .catch(error => setStudentError(error.message))
            .finally(() => setLoadingStudents(false));

        getLessons()
            .then(data => setLessons(data))
            .catch(error => setLessonError(error.message))
            .finally(() => setLoadingLessons(false));

        getBookings()
            .then(data => setBookings(data))
            .catch(error => setBookingError(error.message))
            .finally(() => setLoadingBookings(false));
    }, []);

    function getDateTime(date) {
        const [year, month, day, hour, minute] = date;

        return new Date(year, month - 1, day, hour, minute);
    }

    function formatDate(date) {
        return getDateTime(date).toLocaleDateString("da-DK");
    }

    function formatTime(date, durationMinutes) {
        const startTime = getDateTime(date);
        const endTime = getDateTime(date);

        endTime.setMinutes(endTime.getMinutes() + durationMinutes);

        const options = {
            hour: "2-digit",
            minute: "2-digit"
        };

        return startTime.toLocaleTimeString("da-DK", options)
            + " - "
            + endTime.toLocaleTimeString("da-DK", options);
    }

    function getStudentName(lessonId) {
        if (loadingBookings) {
            return "Henter...";
        }

        if (bookingError) {
            return "Kunne ikke hentes";
        }

        const lessonBookings = bookings.filter(
            booking => booking.lessonId === lessonId
        );

        if (lessonBookings.length === 0) {
            return "Ikke booket";
        }

        return lessonBookings
            .map(booking =>
                booking.studentName || `Elev #${booking.studentId}`
            )
            .join(", ");
    }

    const now = new Date();

    const upcomingLessons = lessons
        .filter(lesson => getDateTime(lesson.lessonTime) > now)
        .sort((a, b) =>
            getDateTime(a.lessonTime) - getDateTime(b.lessonTime)
        );

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className={styles.instructorDashboard}>
                <h1>Kørelæreroversigt</h1>
                <p>Få overblik over elever, køretimer og bookinger</p>

                {studentError && <p>{studentError}</p>}
                {lessonError && <p>{lessonError}</p>}
                {bookingError && <p>{bookingError}</p>}

                <div className={styles.instructorStats}>
                    <div className={styles.instructorStatCard}>
                        <p>Elever</p>
                        <h2>
                            {loadingStudents
                                ? "..."
                                : studentError
                                    ? "-"
                                    : students.length}
                        </h2>
                    </div>

                    <div className={styles.instructorStatCard}>
                        <p>Køretimer</p>
                        <h2>
                            {loadingLessons
                                ? "..."
                                : lessonError
                                    ? "-"
                                    : lessons.length}
                        </h2>
                    </div>

                    <div className={styles.instructorStatCard}>
                        <p>Bookinger</p>
                        <h2>
                            {loadingBookings
                                ? "..."
                                : bookingError
                                    ? "-"
                                    : bookings.length}
                        </h2>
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
                                <th>Elev</th>
                                <th>Kørelærer</th>
                                <th>Handling</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loadingLessons && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className={styles.instructorEmpty}
                                    >
                                        Henter køretimer...
                                    </td>
                                </tr>
                            )}

                            {upcomingLessons.map(lesson => (
                                <tr key={lesson.id}>
                                    <td>
                                        {formatDate(lesson.lessonTime)}
                                    </td>

                                    <td>
                                        {formatTime(
                                            lesson.lessonTime,
                                            lesson.durationMinutes
                                        )}
                                    </td>

                                    <td>
                                        {lesson.lessonType === "PRACTICAL"
                                            ? "Praktisk"
                                            : "Teori"}
                                    </td>

                                    <td>
                                        {getStudentName(lesson.id)}
                                    </td>

                                    <td>
                                        {lesson.instructorName || lesson.instructorId}
                                    </td>

                                    <td>
                                        <button
                                            className={styles.instructorButton}
                                            onClick={() =>
                                                navigate("/instructor/lessons", {
                                                    state: {
                                                        lessonId: lesson.id
                                                    }
                                                })
                                            }
                                        >
                                            Se
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {!loadingLessons &&
                                !lessonError &&
                                upcomingLessons.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className={styles.instructorEmpty}
                                        >
                                            Ingen kommende køretimer
                                        </td>
                                    </tr>
                                )}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}

export default InstructorDashboard;
