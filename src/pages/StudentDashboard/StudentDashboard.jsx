import { useState, useEffect } from "react";
import {
    getAvailableLessons,
    getMyBookings
} from "../../api/api";
import {
    getDateTime,
    formatDate,
    formatTimeRange
} from "../../utils/dateUtils";
import Sidebar from "../../components/Sidebar/Sidebar";
import StatCard from "../../components/StatCard/StatCard";
import Table from "../../components/Table/Table";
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
                    <StatCard
                        title="Kommende køretimer"
                        value={upcomingLessons.length}
                        loading={loadingBookings}
                        error={bookingError}
                    />

                    <StatCard
                        title="Mine bookinger"
                        value={bookings.length}
                        loading={loadingBookings}
                        error={bookingError}
                    />

                    <StatCard
                        title="Ledige køretimer"
                        value={futureAvailableLessons.length}
                        loading={loadingLessons}
                        error={lessonError}
                    />
                </div>

                <h2>Kommende køretimer</h2>

                <Table
                    className={styles.dashboardTable}
                    columns={["Dato", "Tid", "Type", "Kørelærer"]}
                >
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
                                {formatTimeRange(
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
                </Table>
            </main>
        </div>
    );
}

export default StudentDashboard;