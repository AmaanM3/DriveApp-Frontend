import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./MyBookings.module.css";

function MyBookings() {
    const [bookings, setBookings] = useState([]);

    return (
        <div className="student-layout">
            <Sidebar />

            <main className={styles.myBookings}>
                <h1>Mine bookinger</h1>
                <p>Få overblik over dine bookinger</p>

                <div className={styles.myBookingsTable}>
                    <table>
                        <thead>
                            <tr>
                                <th>Booking</th>
                                <th>Elev</th>
                                <th>Køretime</th>
                                <th>Dato</th>
                                <th>Handling</th>
                            </tr>
                        </thead>

                        <tbody>
                            {bookings.map(booking => (
                                <tr key={booking.id}>
                                    <td>#{booking.id}</td>
                                    <td>{booking.studentId}</td>
                                    <td>#{booking.lessonId}</td>

                                    <td>
                                        {new Date(booking.bookingTime)
                                            .toLocaleDateString("da-DK")}
                                    </td>

                                    <td>
                                        <button
                                            className={styles.cancelBookingButton}
                                            disabled
                                        >
                                            Annuller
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
            </main>
        </div>
    );
}

export default MyBookings;