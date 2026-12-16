
import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import {
    getLessons,
    createLesson,
    updateLesson,
    deleteLesson,
    getUserId
} from "../../api/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./ManageLessons.module.css";

function ManageLessons() {
    const [lessons, setLessons] = useState([]);
    const [view, setView] = useState("list");
    const [message, setMessage] = useState("");

    const location = useLocation();

    const [formData, setFormData] = useState({
        lessonType: "",
        lessonTime: "",
        durationMinutes: "",
        instructorId: ""
    });

    useEffect(() => {
        getLessons()
            .then(data => {
                setLessons(data);

                const lessonId = location.state?.lessonId;

                if (lessonId != null) {
                    const selectedLesson = data.find(
                        lesson => lesson.id === lessonId
                    );

                    if (selectedLesson) {
                        setFormData({
                            ...selectedLesson,
                            lessonTime: formatInputDate(
                                selectedLesson.lessonTime
                            )
                        });

                        setView("edit");
                    } else {
                        setView("list");
                        setMessage("Køretimen blev ikke fundet");
                    }
                } else {
                    setView("list");
                }
            })
            .catch(error => setMessage(error.message));
    }, [location.state]);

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

    function formatInputDate(date) {
        const [year, month, day, hour, minute] = date;

        return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
    }

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    function handleCreate() {
        setFormData({
            lessonType: "",
            lessonTime: "",
            durationMinutes: "",
            instructorId: getUserId()
        });

        setMessage("");
        setView("create");
    }

    function editLesson(lesson) {
        setFormData({
            ...lesson,
            lessonTime: formatInputDate(lesson.lessonTime)
        });

        setMessage("");
        setView("edit");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const lesson = {
            lessonType: formData.lessonType,
            lessonTime: formData.lessonTime,
            durationMinutes: Number(formData.durationMinutes),
            instructorId: Number(formData.instructorId)
        };

        try {
            if (view === "create") {
                const newLesson = await createLesson(lesson);

                setLessons(previous => [...previous, newLesson]);

                setMessage("Køretime oprettet");
            } else {
                const updatedLesson = await updateLesson(
                    formData.id,
                    lesson
                );

                setLessons(previous => previous.map(item =>
                    item.id === updatedLesson.id
                        ? updatedLesson
                        : item
                ));

                setMessage("Køretime opdateret");
            }

            setView("list");
        } catch (error) {
            setMessage(error.message);
        }
    }

    async function handleDelete() {
        if (!window.confirm("Vil du slette denne køretime?")) {
            return;
        }

        try {
            await deleteLesson(formData.id);

            setLessons(previous => previous.filter(
                lesson => lesson.id !== formData.id
            ));

            setMessage("Køretime slettet");
            setView("list");
        } catch (error) {
            setMessage(error.message);
        }
    }

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className={styles.manageLessons}>
                {message && <p>{message}</p>}

                {view === "list" ? (
                    <>
                        <div className={styles.lessonsHeader}>
                            <div>
                                <h1>Administrer køretimer</h1>
                                <p>Se og administrer køretimer</p>
                            </div>

                            <button onClick={handleCreate}>
                                Opret køretime
                            </button>
                        </div>

                        <div className={styles.lessonsTable}>
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Dato</th>
                                        <th>Tidspunkt</th>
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
                                                {formatDate(lesson.lessonTime)}
                                            </td>

                                            <td>
                                                {formatTime(
                                                    lesson.lessonTime,
                                                    lesson.durationMinutes
                                                )}
                                            </td>

                                            <td>
                                                {lesson.lessonType === "PRACTICAL"
                                                    ? "Praktisk"
                                                    : "Teori"}
                                            </td>

                                            <td>
                                                {lesson.durationMinutes} min.
                                            </td>

                                            <td>
                                                {lesson.instructorName || lesson.instructorId}
                                            </td>

                                            <td>
                                                <button
                                                    onClick={() => editLesson(lesson)}
                                                >
                                                    Rediger
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {lessons.length === 0 && (
                                        <tr>
                                            <td colSpan={7}>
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
                            onSubmit={handleSubmit}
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
                                required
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
                                required
                            />

                            <label>Varighed (minutter)</label>

                            <input
                                type="number"
                                name="durationMinutes"
                                value={formData.durationMinutes}
                                onChange={handleChange}
                                min="1"
                                required
                            />

                            <label>Kørelærer-ID</label>

                            <input
                                type="number"
                                name="instructorId"
                                value={formData.instructorId}
                                onChange={handleChange}
                                min="1"
                                required
                            />

                            <button type="submit">
                                {view === "create"
                                    ? "Opret køretime"
                                    : "Gem ændringer"}
                            </button>

                            {view === "edit" && (
                                <button
                                    type="button"
                                    onClick={handleDelete}
                                >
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
