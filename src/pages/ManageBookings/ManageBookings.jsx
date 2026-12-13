import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./ManageBookings.module.css";

function ManageBookings() {
    const [bookings, setBookings] = useState([]);
    const [selectedBooking, setSelectedBooking] = useState(null);

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className={styles.manageBookings}>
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
                                        <th>Køretime</th>
                                        <th>Bookingdato</th>
                                        <th>Handling</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {bookings.map(booking => (
                                        <tr key={booking.id}>
                                            <td>#{booking.id}</td>
                                            <td>{booking.studentId}</td>
                                            <td>{booking.lessonId}</td>

                                            <td>
                                                {new Date(booking.bookingTime)
                                                    .toLocaleDateString("da-DK")}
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
                                            <td colSpan={5}>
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
                        <p>Administrer dit køreforløb</p>

                        <div className={styles.bookingDetails}>
                            <h2>Booking #{selectedBooking.id}</h2>

                            <div className={styles.bookingRow}>
                                <span>Elev</span>
                                <span>{selectedBooking.studentId}</span>
                            </div>

                            <div className={styles.bookingRow}>
                                <span>Køretime</span>
                                <span>{selectedBooking.lessonId}</span>
                            </div>

                            <div className={styles.bookingRow}>
                                <span>Bookingdato</span>
                                <span>
                                    {new Date(selectedBooking.bookingTime)
                                        .toLocaleDateString("da-DK")}
                                </span>
                            </div>

                            <div className={styles.bookingRow}>
                                <span>Bookingtidspunkt</span>
                                <span>
                                    {new Date(selectedBooking.bookingTime)
                                        .toLocaleTimeString("da-DK")}
                                </span>
                            </div>

                            <div className={styles.bookingButtons}>
                                <button disabled>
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