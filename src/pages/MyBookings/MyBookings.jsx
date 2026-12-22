import pageStyles from "../Page.module.css";
import { useState, useEffect } from "react";
import { getMyBookings, deleteBooking } from "../../api/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./MyBookings.module.css";

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [cancellingId, setCancellingId] = useState(null);

    useEffect(() => {
        getMyBookings()
            .then(data => setBookings(data))
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    function formatDate(date) {
        const [year, month, day] = date;

        return new Date(year, month - 1, day)
            .toLocaleDateString("da-DK");
    }

    function formatTime(date, durationMinutes) {
        const [year, month, day, hour, minute] = date;

        const startTime = new Date(
            year, month - 1, day, hour, minute
        );

        const endTime = new Date(
            year, month - 1, day, hour, minute + durationMinutes
        );

        const options = {
            hour: "2-digit",
            minute: "2-digit"
        };

        return startTime.toLocaleTimeString("da-DK", options)
            + " - "
            + endTime.toLocaleTimeString("da-DK", options);
    }

    async function handleCancel(id) {
        if (cancellingId !== null) return;

        if (!window.confirm("Vil du annullere denne booking?")) {
            return;
        }

        setCancellingId(id);
        setMessage("");
        setError("");

        try {
            await deleteBooking(id);

            setBookings(previous => previous.filter(
                booking => booking.id !== id
            ));

            setMessage("Booking annulleret");
        } catch (error) {
            setError(error.message);
        } finally {
            setCancellingId(null);
        }
    }

    return (
        <div className="student-layout">
            <Sidebar />

            <main className={`${pageStyles.page} ${styles.myBookings}`}>
                <h1>Mine bookinger</h1>
                <p>Få overblik over dine bookede køretimer</p>

                {message && (
                    <p className={styles.successMessage} role="status">
                        {message}
                    </p>
                )}

                {error && (
                    <p className={styles.errorMessage} role="alert">
                        {error}
                    </p>
                )}

                <div className={styles.myBookingsTable}>
                    <table>
                        <thead>
                            <tr>
                                <th>Dato</th>
                                <th>Tidspunkt</th>
                                <th>Type</th>
                                <th>Varighed</th>
                                <th>Kørelærer</th>
                                <th>Handling</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading && (
                                <tr>
                                    <td colSpan={6}>
                                        Henter bookinger...
                                    </td>
                                </tr>
                            )}

                            {!loading && bookings.map(booking => (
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
                                        {booking.durationMinutes} min.
                                    </td>

                                    <td>
                                        {booking.instructorName || "Ikke tildelt"}
                                    </td>

                                    <td>
                                        <button
                                            className={styles.cancelBookingButton}
                                            onClick={() => handleCancel(booking.id)}
                                            disabled={cancellingId !== null}
                                        >
                                            {cancellingId === booking.id
                                                ? "Annullerer..."
                                                : "Annuller"}
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {!loading && bookings.length === 0 && !error && (
                                <tr>
                                    <td colSpan={6}>
                                        Du har ingen bookinger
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

export default MyBookings;