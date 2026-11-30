import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./AvailableLessons.css";

function AvailableLessons() {
    const [lessons, setLessons] = useState([]);
    const [selectedLesson, setSelectedLesson] = useState(null);

    return (
        <div className="student-layout">
            <Sidebar />

            <main className="available-lessons">
                {!selectedLesson ? (
                    <>
                        <h1>Ledige køretimer</h1>
                        <p>Se og administrer køretimer</p>

                        <div className="lessons-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Dato</th>
                                        <th>Tid</th>
                                        <th>Type</th>
                                        <th>Kørelærer</th>
                                        <th>Handling</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {lessons.map(lesson => (
                                        <tr key={lesson.id}>
                                            <td>#{lesson.id}</td>

                                            <td>
                                                {new Date(lesson.lessonTime)
                                                    .toLocaleDateString("da-DK")}
                                            </td>

                                            <td>
                                                {new Date(lesson.lessonTime)
                                                    .toLocaleTimeString("da-DK", {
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
                                                    className="book-button"
                                                    onClick={() => setSelectedLesson(lesson)}
                                                >
                                                    Book
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {lessons.length === 0 && (
                                        <tr>
                                            <td colSpan={6}>
                                                Ingen køretimer pt.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </>
                ) : (
                    <>
                        <h1>Book køretime</h1>
                        <p>Se oplysninger og bekræft din booking</p>

                        <section className="booking-details">
                            <h2>Køretime #{selectedLesson.id}</h2>

                            <div className="booking-detail">
                                <span>Type</span>
                                <strong>
                                    {selectedLesson.lessonType === "PRACTICAL"
                                        ? "Praktisk"
                                        : "Teori"}
                                </strong>
                            </div>

                            <div className="booking-detail">
                                <span>Dato</span>
                                <strong>
                                    {new Date(selectedLesson.lessonTime)
                                        .toLocaleDateString("da-DK")}
                                </strong>
                            </div>

                            <div className="booking-detail">
                                <span>Tid</span>
                                <strong>
                                    {new Date(selectedLesson.lessonTime)
                                        .toLocaleTimeString("da-DK", {
                                            hour: "2-digit",
                                            minute: "2-digit"
                                        })}
                                </strong>
                            </div>

                            <div className="booking-detail">
                                <span>Varighed</span>
                                <strong>
                                    {selectedLesson.durationMinutes} minutter
                                </strong>
                            </div>

                            <div className="booking-detail">
                                <span>Kørelærer</span>
                                <strong>{selectedLesson.instructorId}</strong>
                            </div>

                            <div className="booking-detail">
                                <span>Elev</span>
                                <strong>Ikke indlæst</strong>
                            </div>

                            <div className="booking-actions">
                                <button
                                    className="confirm-booking"
                                    disabled
                                >
                                    Bekræft booking
                                </button>

                                <button
                                    className="cancel-booking"
                                    onClick={() => setSelectedLesson(null)}
                                >
                                    Tilbage
                                </button>
                            </div>
                        </section>
                    </>
                )}
            </main>
        </div>
    );
}

export default AvailableLessons;