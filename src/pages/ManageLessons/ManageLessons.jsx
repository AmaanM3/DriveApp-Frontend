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
    const [error, setError] = useState("");
    const [loadedLocation, setLoadedLocation] = useState(null);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const location = useLocation();
    const loading = loadedLocation !== location.key;

    const [formData, setFormData] = useState({
        lessonType: "",
        lessonTime: "",
        durationMinutes: "",
        instructorId: ""
    });

    useEffect(() => {
        let active = true;

        getLessons()
            .then(data => {
                if (!active) {
                    return;
                }

                setLessons(data);
                setMessage("");
                setError("");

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
                        setError("Køretimen blev ikke fundet");
                    }
                } else {
                    setView("list");
                }
            })
            .catch(error => {
                if (active) {
                    setLessons([]);
                    setView("list");
                    setMessage("");
                    setError(error.message);
                }
            })
            .finally(() => {
                if (active) {
                    setLoadedLocation(location.key);
                }
            });

        return () => {
            active = false;
        };
    }, [location.key, location.state]);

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
        setError("");
        setView("create");
    }

    function editLesson(lesson) {
        setFormData({
            ...lesson,
            lessonTime: formatInputDate(lesson.lessonTime)
        });

        setMessage("");
        setError("");
        setView("edit");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (saving || deleting || loading) {
            return;
        }

        const lesson = {
            lessonType: formData.lessonType,
            lessonTime: formData.lessonTime,
            durationMinutes: Number(formData.durationMinutes),
            instructorId: Number(formData.instructorId)
        };

        setSaving(true);
        setMessage("");
        setError("");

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
            setError(error.message);
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete() {
        if (saving || deleting || loading) {
            return;
        }

        if (!window.confirm("Vil du slette denne køretime?")) {
            return;
        }

        setDeleting(true);
        setMessage("");
        setError("");

        try {
            await deleteLesson(formData.id);

            setLessons(previous => previous.filter(
                lesson => lesson.id !== formData.id
            ));

            setMessage("Køretime slettet");
            setView("list");
        } catch (error) {
            setError(error.message);
        } finally {
            setDeleting(false);
        }
    }

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className={styles.manageLessons}>
                {!loading && message && (
                    <p role="status">{message}</p>
                )}

                {!loading && error && (
                    <p role="alert">{error}</p>
                )}

                {view === "list" ? (
                    <>
                        <div className={styles.lessonsHeader}>
                            <div>
                                <h1>Administrer køretimer</h1>
                                <p>Se og administrer køretimer</p>
                            </div>

                            <button
                                onClick={handleCreate}
                                disabled={loading || saving || deleting}
                            >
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
                                    {loading && (
                                        <tr>
                                            <td colSpan={7}>
                                                Henter køretimer...
                                            </td>
                                        </tr>
                                    )}

                                    {!loading && lessons.map(lesson => (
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
                                                    disabled={saving || deleting}
                                                >
                                                    Rediger
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {!loading && lessons.length === 0 && !error && (
                                        <tr>
                                            <td colSpan={7}>
                                                Ingen køretimer fundet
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

                        {loading && (
                            <p role="status">Henter køretimer...</p>
                        )}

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
                                disabled={loading || saving || deleting}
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
                                disabled={loading || saving || deleting}
                                required
                            />

                            <label>Varighed (minutter)</label>

                            <input
                                type="number"
                                name="durationMinutes"
                                value={formData.durationMinutes}
                                onChange={handleChange}
                                disabled={loading || saving || deleting}
                                min="1"
                                required
                            />

                            <label>Kørelærer-ID</label>

                            <input
                                type="number"
                                name="instructorId"
                                value={formData.instructorId}
                                onChange={handleChange}
                                disabled={loading || saving || deleting}
                                min="1"
                                required
                            />

                            <button
                                type="submit"
                                disabled={loading || saving || deleting}
                            >
                                {saving
                                    ? view === "create"
                                        ? "Opretter køretime..."
                                        : "Gemmer ændringer..."
                                    : view === "create"
                                        ? "Opret køretime"
                                        : "Gem ændringer"}
                            </button>

                            {view === "edit" && (
                                <button
                                    type="button"
                                    onClick={handleDelete}
                                    disabled={loading || saving || deleting}
                                >
                                    {deleting
                                        ? "Sletter køretime..."
                                        : "Slet køretime"}
                                </button>
                            )}

                            <button
                                type="button"
                                onClick={() => {
                                    setView("list");
                                    setError("");
                                }}
                                disabled={loading || saving || deleting}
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