import { useState, useEffect } from "react";
import { getAvailableLessons } from "../../api/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./StudentDashboard.module.css";

function StudentDashboard() {
    const [availableLessons, setAvailableLessons] = useState([]);
    const [message, setMessage] = useState("");

    useEffect(() => {
        getAvailableLessons()
            .then(data => setAvailableLessons(data))
            .catch(error => setMessage(error.message));
    }, []);

    return (
        <div className="student-layout">
            <Sidebar />

            <main className={styles.studentDashboard}>
                <h1>Elevoversigt</h1>
                <p>Få overblik over dit køreforløb</p>

                {message && <p>{message}</p>}

                <div className={styles.dashboardStats}>
                    <div className={styles.statCard}>
                        <h3>Kommende køretimer</h3>
                        <strong>Ikke tilgængelig</strong>
                    </div>

                    <div className={styles.statCard}>
                        <h3>Mine bookinger</h3>
                        <strong>Ikke tilgængelig</strong>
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
                            <tr>
                                <td colSpan={4}>
                                    Kommende køretimer er ikke tilgængelige endnu
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}

export default StudentDashboard;