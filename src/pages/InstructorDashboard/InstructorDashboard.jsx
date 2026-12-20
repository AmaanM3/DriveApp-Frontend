import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
    getStudents,
    getLessons,
    getBookings
} from "../../api/api";
import {
    getDateTime,
    formatDate,
    formatTimeRange
} from "../../utils/dateUtils";
import Sidebar from "../../components/Sidebar/Sidebar";
import StatCard from "../../components/StatCard/StatCard";
import Table from "../../components/Table/Table";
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

    const [now, setNow] = useState(() => new Date());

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

    useEffect(() => {
        const interval = setInterval(() => {
            setNow(new Date());
        }, 60000);

        return () => clearInterval(interval);
    }, []);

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
                    <StatCard
                        title="Elever"
                        value={students.length}
                        loading={loadingStudents}
                        error={studentError}
                        variant="instructor"
                    />

                    <StatCard
                        title="Køretimer"
                        value={lessons.length}
                        loading={loadingLessons}
                        error={lessonError}
                        variant="instructor"
                    />

                    <StatCard
                        title="Bookinger"
                        value={bookings.length}
                        loading={loadingBookings}
                        error={bookingError}
                        variant="instructor"
                    />
                </div>

                <h2 className={styles.instructorSectionTitle}>
                    Kommende køretimer
                </h2>

                <Table
                    className={styles.instructorTableContainer}
                    tableClassName={styles.instructorTable}
                    columns={[
                        "Dato",
                        "Tid",
                        "Type",
                        "Elev",
                        "Kørelærer",
                        "Handling"
                    ]}
                >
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
                                {formatTimeRange(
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
                                        navigate(`/instructor/lessons/${lesson.id}`)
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
                </Table>
            </main>
        </div>
    );
}

export default InstructorDashboard;