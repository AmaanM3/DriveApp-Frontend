import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./InstructorDashboard.css";

function InstructorDashboard() {
    const [students, setStudents] = useState([]);
    const [lessons, setLessons] = useState([]);
    const [bookings, setBookings] = useState([]);

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className="instructor-dashboard">
                <h1>Kørelæreroversigt</h1>
                <p>Få overblik over dit køreforløb</p>

                <div className="instructor-stats">
                    <div className="instructor-stat-card">
                        <p>Elever</p>
                        <h2>{students.length}</h2>
                    </div>

                    <div className="instructor-stat-card">
                        <p>Køretimer</p>
                        <h2>{lessons.length}</h2>
                    </div>

                    <div className="instructor-stat-card">
                        <p>Bookinger</p>
                        <h2>{bookings.length}</h2>
                    </div>
                </div>

                <h2 className="instructor-section-title">
                    Kommende køretimer
                </h2>

                <div className="instructor-table-container">
                    <table className="instructor-table">
                        <thead>
                            <tr>
                                <th>Dato</th>
                                <th>Tid</th>
                                <th>Type</th>
                                <th>Kørelærer</th>
                                <th>Handling</th>
                            </tr>
                        </thead>

                        <tbody>
                            {lessons.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="instructor-empty"
                                    >
                                        Ingen køretimer indlæst
                                    </td>
                                </tr>
                            ) : (
                                lessons.map(lesson => (
                                    <tr key={lesson.id}>
                                        <td>
                                            {new Date(
                                                lesson.lessonTime
                                            ).toLocaleDateString("da-DK")}
                                        </td>

                                        <td>
                                            {new Date(
                                                lesson.lessonTime
                                            ).toLocaleTimeString("da-DK", {
                                                hour: "2-digit",
                                                minute: "2-digit"
                                            })}
                                        </td>

                                        <td>
                                            {lesson.lessonType === "PRACTICAL"
                                                ? "Praktisk"
                                                : "Teori"}
                                        </td>

                                        <td>{lesson.instructorId}</td>

                                        <td>
                                            <button
                                                className="instructor-button"
                                                disabled
                                            >
                                                Se
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}

export default InstructorDashboard;