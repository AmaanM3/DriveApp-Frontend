import pageStyles from "../Page.module.css";
import { formatDate, formatTime, formatTimeRange } from "../../utils/lessonTime";
import { useState, useEffect } from "react";
import { getBookings, deleteBooking } from "../../api/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./ManageBookings.module.css";

function ManageBookings() {
    const [bookings, setBookings] = useState([]);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [cancelling, setCancelling] = useState(false);

    useEffect(() => {
        getBookings()
            .then(data => setBookings(data))
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    function clearFeedback() {
        setMessage("");
        setError("");
    }

    function handleSelectBooking(booking) {
        clearFeedback();
        setSelectedBooking(booking);
    }

    function handleBack() {
        setSelectedBooking(null);
        setError("");
    }

    async function handleCancel() {
        if (cancelling || !selectedBooking) return;
        if (!window.confirm("Vil du annullere denne booking?")) return;

        setCancelling(true);
        clearFeedback();

        try {
            await deleteBooking(selectedBooking.id);

            setBookings(previous => previous.filter(
                booking => booking.id !== selectedBooking.id
            ));

            setSelectedBooking(null);
            setMessage("Booking annulleret");
        } catch (error) {
            setError(error.message);
        } finally {
            setCancelling(false);
        }
    }

    const bookingDetails = selectedBooking ? [
        ["Elev", selectedBooking.studentName || selectedBooking.studentId],
        ["Elev-ID", selectedBooking.studentId],
        ["Køretime-ID", selectedBooking.lessonId],
        ["Kørelærer", selectedBooking.instructorName || "Ikke tildelt"],
        ["Dato", formatDate(selectedBooking.lessonTime)],
        ["Tidspunkt", formatTimeRange(selectedBooking.lessonTime, selectedBooking.durationMinutes)],
        ["Type", selectedBooking.lessonType === "PRACTICAL" ? "Praktisk" : "Teori"],
        ["Varighed", `${selectedBooking.durationMinutes} min.`],
        ["Bookingdato", formatDate(selectedBooking.bookingTime)],
        ["Bookingtidspunkt", formatTime(selectedBooking.bookingTime)]
    ] : [];

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className={`${pageStyles.page} ${pageStyles.actionButtons} ${styles.manageBookings}`}>
                {message && <p role="status">{message}</p>}
                {error && <p role="alert">{error}</p>}

                {!selectedBooking ? (
                    <>
                        <h1>Administrer bookinger</h1>
                        <p>Se og administrer bookinger</p>

                        <div className={`${pageStyles.table} ${styles.bookingsTable}`}>
                            <table>
                                <thead>
                                    <tr>
                                        {["Booking", "Elev", "Dato", "Tidspunkt",
                                            "Type", "Kørelærer", "Bookingdato", "Handling"].map(title => (
                                            <th key={title}>{title}</th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {loading && (
                                        <tr>
                                            <td colSpan={8}>Henter bookinger...</td>
                                        </tr>
                                    )}

                                    {!loading && bookings.map(booking => (
                                        <tr key={booking.id}>
                                            <td>#{booking.id}</td>
                                            <td>{booking.studentName || booking.studentId}</td>
                                            <td>{formatDate(booking.lessonTime)}</td>
                                            <td>{formatTimeRange(booking.lessonTime, booking.durationMinutes)}</td>
                                            <td>{booking.lessonType === "PRACTICAL" ? "Praktisk" : "Teori"}</td>
                                            <td>{booking.instructorName || "Ikke tildelt"}</td>
                                            <td>{formatDate(booking.bookingTime)}</td>
                                            <td>
                                                <button onClick={() => handleSelectBooking(booking)}>
                                                    Se
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {!loading && bookings.length === 0 && !error && (
                                        <tr>
                                            <td colSpan={8}>Ingen bookinger fundet</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </>
                ) : (
                    <>
                        <h1>Bookingdetaljer</h1>
                        <p>Se oplysninger om den bookede køretime</p>

                        <div className={styles.bookingDetails}>
                            <h2>Booking #{selectedBooking.id}</h2>

                            {bookingDetails.map(([label, value]) => (
                                <div key={label} className={styles.bookingRow}>
                                    <span>{label}</span>
                                    <span>{value}</span>
                                </div>
                            ))}

                            <div className={styles.bookingButtons}>
                                <button onClick={handleCancel} disabled={cancelling}>
                                    {cancelling ? "Annullerer booking..." : "Annuller booking"}
                                </button>

                                <button onClick={handleBack} disabled={cancelling}>
                                    Tilbage
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}

export default ManageBookings;