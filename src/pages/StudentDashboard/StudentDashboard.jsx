import { useState, useEffect } from "react";
import {
    getAvailableLessons,
    getMyBookings
} from "../../api/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./StudentDashboard.module.css";

function StudentDashboard() {
    const [availableLessons, setAvailableLessons] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [bookingError, setBookingError] = useState("");
    const [lessonError, setLessonError] = useState("");
    const [loadingBookings, setLoadingBookings] = useState(true);
    const [loadingLessons, setLoadingLessons] = useState(true);
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        getAvailableLessons()
            .then(data => setAvailableLessons(data))
            .catch(error => setLessonError(error.message))
            .finally(() => setLoadingLessons(false));

        getMyBookings()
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

    const upcomingLessons = bookings
        .filter(booking => getDateTime(booking.lessonTime) > now)
        .sort((a, b) =>
            getDateTime(a.lessonTime) - getDateTime(b.lessonTime)
        );

    const futureAvailableLessons = availableLessons.filter(
        lesson => getDateTime(lesson.lessonTime) > now
    );

    return (
        <div className="student-layout">
            <Sidebar />

            <main className={styles.studentDashboard}>
                <h1>Elevoversigt</h1>
                <p>Få overblik over dit køreforløb</p>

                {bookingError && <p>{bookingError}</p>}
                {lessonError && <p>{lessonError}</p>}

                <div className={styles.dashboardStats}>
                    <div className={styles.statCard}>
                        <h3>Kommende køretimer</h3>
                        <strong>
                            {loadingBookings
                                ? "..."
                                : bookingError
                                    ? "-"
                                    : upcomingLessons.length}
                        </strong>
                    </div>

                    <div className={styles.statCard}>
                        <h3>Mine bookinger</h3>
                        <strong>
                            {loadingBookings
                                ? "..."
                                : bookingError
                                    ? "-"
                                    : bookings.length}
                        </strong>
                    </div>

                    <div className={styles.statCard}>
                        <h3>Ledige køretimer</h3>
                        <strong>
                            {loadingLessons
                                ? "..."
                                : lessonError
                                    ? "-"
                                    : futureAvailableLessons.length}
                        </strong>
                    </div>
                </div>

                <h2>Kommende køretimer</h2>

                <div className={styles.dashboardTable}>
                    <table>
                        <thead>
                            <tr>
                                <th>Dato</th>
                                <th>Tid</th>
                                <th>Type</th>
                                <th>Kørelærer</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loadingBookings && (
                                <tr>
                                    <td colSpan={4}>
                                        Henter køretimer...
                                    </td>
                                </tr>
                            )}

                            {upcomingLessons.map(booking => (
                                <tr key={booking.id}>
                                    <td>
                                        {formatDate(booking.lessonTime)}
                                    </td>

                                    <td>
                                        {formatTime(
                                            booking.lessonTime,
                                            booking.durationMinutes
                                        )}
                                    </td>

                                    <td>
                                        {booking.lessonType === "PRACTICAL"
                                            ? "Praktisk"
                                            : "Teori"}
                                    </td>

                                    <td>
                                        {booking.instructorName || "Ikke tildelt"}
                                    </td>
                                </tr>
                            ))}

                            {!loadingBookings &&
                                !bookingError &&
                                upcomingLessons.length === 0 && (
                                    <tr>
                                        <td colSpan={4}>
                                            Du har ingen kommende køretimer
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

export default StudentDashboard;