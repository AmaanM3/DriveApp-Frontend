import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./ManageLessons.module.css";

function ManageLessons() {
    const [lessons, setLessons] = useState([]);
    const [view, setView] = useState("list");

    const [formData, setFormData] = useState({
        lessonType: "",
        lessonTime: "",
        durationMinutes: "",
        instructorId: ""
    });

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    function createLesson() {
        setFormData({
            lessonType: "",
            lessonTime: "",
            durationMinutes: "",
            instructorId: ""
        });

        setView("create");
    }

    function editLesson(lesson) {
        setFormData(lesson);
        setView("edit");
    }

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className={styles.manageLessons}>
                {view === "list" ? (
                    <>
                        <div className={styles.lessonsHeader}>
                            <div>
                                <h1>Administrer køretimer</h1>
                                <p>Se og administrer køretimer</p>
                            </div>

                            <button onClick={createLesson}>
                                Opret køretime
                            </button>
                        </div>

                        <div className={styles.lessonsTable}>
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Dato og tid</th>
                                        <th>Type</th>
                                        <th>Varighed</th>
                                        <th>Kørelærer</th>
                                        <th>Handling</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {lessons.map(lesson => (
                                        <tr key={lesson.id}>
                                            <td>{lesson.id}</td>

                                            <td>
                                                {new Date(lesson.lessonTime)
                                                    .toLocaleString("da-DK")}
                                            </td>

                                            <td>
                                                {lesson.lessonType === "PRACTICAL"
                                                    ? "Praktisk"
                                                    : "Teori"}
                                            </td>

                                            <td>{lesson.durationMinutes} min.</td>
                                            <td>{lesson.instructorId}</td>

                                            <td>
                                                <button onClick={() => editLesson(lesson)}>
                                                    Rediger
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {lessons.length === 0 && (
                                        <tr>
                                            <td colSpan={6}>
                                                Ingen køretimer indlæst
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </>
                ) : (
                    <>
                        <h1>
                            {view === "create"
                                ? "Opret køretime"
                                : "Rediger køretime"}
                        </h1>

                        <p>Administrer dit køreforløb</p>

                        <form
                            className={styles.lessonForm}
                            onSubmit={e => e.preventDefault()}
                        >
                            <h2>
                                {view === "create"
                                    ? "Ny køretime"
                                    : "Opdater køretime"}
                            </h2>

                            <label>Lektionstype</label>
                            <select
                                name="lessonType"
                                value={formData.lessonType}
                                onChange={handleChange}
                            >
                                <option value="">Vælg type</option>
                                <option value="PRACTICAL">Praktisk</option>
                                <option value="THEORY">Teori</option>
                            </select>

                            <label>Starttidspunkt</label>
                            <input
                                type="datetime-local"
                                name="lessonTime"
                                value={formData.lessonTime}
                                onChange={handleChange}
                            />

                            <label>Varighed (minutter)</label>
                            <input
                                type="number"
                                name="durationMinutes"
                                value={formData.durationMinutes}
                                onChange={handleChange}
                                min="1"
                            />

                            <label>Kørelærer-ID</label>
                            <input
                                type="number"
                                name="instructorId"
                                value={formData.instructorId}
                                onChange={handleChange}
                                min="1"
                            />

                            <button type="submit" disabled>
                                {view === "create"
                                    ? "Opret køretime"
                                    : "Gem ændringer"}
                            </button>

                            {view === "edit" && (
                                <button type="button" disabled>
                                    Slet køretime
                                </button>
                            )}

                            <button
                                type="button"
                                onClick={() => setView("list")}
                            >
                                Tilbage
                            </button>
                        </form>
                    </>
                )}
            </main>
        </div>
    );
}

export default ManageLessons;