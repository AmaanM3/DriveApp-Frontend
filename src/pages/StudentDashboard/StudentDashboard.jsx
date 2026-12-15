import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./StudentDashboard.module.css";

function StudentDashboard() {
    const [upcomingLessons, setUpcomingLessons] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [availableLessons, setAvailableLessons] = useState([]);

    return (
        <div className="student-layout">
            <Sidebar />

            <main className={styles.studentDashboard}>
                <h1>Elevoversigt</h1>
                <p>Få overblik over dit køreforløb</p>

                <div className={styles.dashboardStats}>
                    <div className={styles.statCard}>
                        <h3>Kommende køretimer</h3>
                        <strong>{upcomingLessons.length}</strong>
                    </div>

                    <div className={styles.statCard}>
                        <h3>Mine bookinger</h3>
                        <strong>{bookings.length}</strong>
                    </div>

                    <div className={styles.statCard}>
                        <h3>Ledige køretimer</h3>
                        <strong>{availableLessons.length}</strong>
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
                            {upcomingLessons.map(lesson => (
                                <tr key={lesson.id}>
                                    <td>{lesson.date}</td>
                                    <td>{lesson.time}</td>
                                    <td>{lesson.type}</td>
                                    <td>{lesson.instructor}</td>
                                </tr>
                            ))}

                            {upcomingLessons.length === 0 && (
                                <tr>
                                    <td colSpan={4}>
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

export default StudentDashboard;