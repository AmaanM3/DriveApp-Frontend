
import { useState, useEffect } from "react";
import { getBookings, deleteBooking } from "../../api/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./ManageBookings.module.css";

function ManageBookings() {
    const [bookings, setBookings] = useState([]);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [message, setMessage] = useState("");

    useEffect(() => {
        getBookings()
            .then(data => setBookings(data))
            .catch(error => setMessage(error.message));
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

    function formatBookingTime(date) {
        return getDateTime(date).toLocaleTimeString("da-DK", {
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    async function handleCancel() {
        if (!window.confirm("Vil du annullere denne booking?")) {
            return;
        }

        try {
            await deleteBooking(selectedBooking.id);

            setBookings(previous => previous.filter(
                booking => booking.id !== selectedBooking.id
            ));

            setSelectedBooking(null);
            setMessage("Booking annulleret");
        } catch (error) {
            setMessage(error.message);
        }
    }

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className={styles.manageBookings}>
                {message && <p>{message}</p>}

                {!selectedBooking ? (
                    <>
                        <h1>Administrer bookinger</h1>
                        <p>Se og administrer bookinger</p>

                        <div className={styles.bookingsTable}>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Booking</th>
                                        <th>Elev</th>
                                        <th>Dato</th>
                                        <th>Tidspunkt</th>
                                        <th>Type</th>
                                        <th>Kørelærer</th>
                                        <th>Bookingdato</th>
                                        <th>Handling</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {bookings.map(booking => (
                                        <tr key={booking.id}>
                                            <td>#{booking.id}</td>

                                            <td>
                                                {booking.studentName || booking.studentId}
                                            </td>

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

                                            <td>
                                                {formatDate(booking.bookingTime)}
                                            </td>

                                            <td>
                                                <button
                                                    onClick={() => setSelectedBooking(booking)}
                                                >
                                                    Se
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {bookings.length === 0 && (
                                        <tr>
                                            <td colSpan={8}>
                                                Ingen bookinger indlæst
                                            </td>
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

                            <div className={styles.bookingRow}>
                                <span>Elev</span>
                                <span>
                                    {selectedBooking.studentName || selectedBooking.studentId}
                                </span>
                            </div>

                            <div className={styles.bookingRow}>
                                <span>Elev-ID</span>
                                <span>{selectedBooking.studentId}</span>
                            </div>

                            <div className={styles.bookingRow}>
                                <span>Køretime-ID</span>
                                <span>{selectedBooking.lessonId}</span>
                            </div>

                            <div className={styles.bookingRow}>
                                <span>Kørelærer</span>
                                <span>
                                    {selectedBooking.instructorName || "Ikke tildelt"}
                                </span>
                            </div>

                            <div className={styles.bookingRow}>
                                <span>Dato</span>
                                <span>
                                    {formatDate(selectedBooking.lessonTime)}
                                </span>
                            </div>

                            <div className={styles.bookingRow}>
                                <span>Tidspunkt</span>
                                <span>
                                    {formatTime(
                                        selectedBooking.lessonTime,
                                        selectedBooking.durationMinutes
                                    )}
                                </span>
                            </div>

                            <div className={styles.bookingRow}>
                                <span>Type</span>
                                <span>
                                    {selectedBooking.lessonType === "PRACTICAL"
                                        ? "Praktisk"
                                        : "Teori"}
                                </span>
                            </div>

                            <div className={styles.bookingRow}>
                                <span>Varighed</span>
                                <span>
                                    {selectedBooking.durationMinutes} min.
                                </span>
                            </div>

                            <div className={styles.bookingRow}>
                                <span>Bookingdato</span>
                                <span>
                                    {formatDate(selectedBooking.bookingTime)}
                                </span>
                            </div>

                            <div className={styles.bookingRow}>
                                <span>Bookingtidspunkt</span>
                                <span>
                                    {formatBookingTime(selectedBooking.bookingTime)}
                                </span>
                            </div>

                            <div className={styles.bookingButtons}>
                                <button onClick={handleCancel}>
                                    Annuller booking
                                </button>

                                <button onClick={() => setSelectedBooking(null)}>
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
