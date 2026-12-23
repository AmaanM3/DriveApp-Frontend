import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getLessons, createLesson, updateLesson, deleteLesson, getUserId } from "../../api/api";
import { formatDate, formatTimeRange } from "../../utils/lessonTime";
import Sidebar from "../../components/Sidebar/Sidebar";
import pageStyles from "../Page.module.css";
import styles from "./ManageLessons.module.css";

function formatInputDate(date) {
    const [year, month, day, hour, minute] = date;
    const pad = number => String(number).padStart(2, "0");

    return `${year}-${pad(month)}-${pad(day)}T${pad(hour)}:${pad(minute)}`;
}

function ManageLessons() {
    const [lessons, setLessons] = useState([]);
    const [view, setView] = useState("list");
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(true);
    const [action, setAction] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const { lessonId } = useParams();
    const navigate = useNavigate();

    const busy = loading || action !== "";
    const creating = view === "create";

    function clearFeedback() {
        setMessage("");
        setError("");
    }

    function editLesson(lesson) {
        clearFeedback();
        setFormData({
            ...lesson,
            lessonTime: formatInputDate(lesson.lessonTime)
        });
        setView("edit");
    }

    useEffect(() => {
        let active = true;

        async function loadLessons() {
            setLoading(true);

            try {
                const data = await getLessons();
                if (!active) return;

                setLessons(data);
                setView("list");

                if (lessonId) {
                    const lesson = data.find(
                        item => String(item.id) === lessonId
                    );

                    if (lesson) {
                        editLesson(lesson);
                    } else {
                        setError("Køretimen blev ikke fundet");
                    }
                }
            } catch (error) {
                if (!active) return;
                setLessons([]);
                setView("list");
                setError(error.message);
            } finally {
                if (active) setLoading(false);
            }
        }

        loadLessons();

        return () => {
            active = false;
        };
    }, [lessonId]);

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData(previous => ({ ...previous, [name]: value }));
    }

    function handleCreate() {
        clearFeedback();
        setFormData({
            lessonType: "",
            lessonTime: "",
            durationMinutes: "",
            instructorId: getUserId()
        });
        setView("create");
    }

    function showList() {
        setView("list");

        if (lessonId) {
            navigate("/instructor/lessons", { replace: true });
        }
    }

    async function handleSubmit(event) {
        event.preventDefault();
        if (busy) return;

        clearFeedback();
        setAction("save");

        const lesson = {
            lessonType: formData.lessonType,
            lessonTime: formData.lessonTime,
            durationMinutes: Number(formData.durationMinutes),
            instructorId: Number(formData.instructorId)
        };

        try {
            if (creating) {
                const created = await createLesson(lesson);
                setLessons(previous => [...previous, created]);
                setMessage("Køretime oprettet");
            } else {
                const updated = await updateLesson(formData.id, lesson);

                setLessons(previous => previous.map(item =>
                    item.id === updated.id ? updated : item
                ));

                setMessage("Køretime opdateret");
            }

            showList();
        } catch (error) {
            setError(error.message);
        } finally {
            setAction("");
        }
    }

    async function handleDelete() {
        if (busy || !window.confirm("Vil du slette denne køretime?")) {
            return;
        }

        clearFeedback();
        setAction("delete");

        try {
            await deleteLesson(formData.id);

            setLessons(previous => previous.filter(
                lesson => lesson.id !== formData.id
            ));

            setMessage("Køretime slettet");
            showList();
        } catch (error) {
            setError(error.message);
        } finally {
            setAction("");
        }
    }

    function handleBack() {
        setError("");
        showList();
    }

    function getSubmitText() {
        if (creating) {
            return action === "save"
                ? "Opretter køretime..."
                : "Opret køretime";
        }

        return action === "save"
            ? "Gemmer ændringer..."
            : "Gem ændringer";
    }

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className={`${pageStyles.page} ${pageStyles.actionButtons} ${styles.manageLessons}`}>
                {!loading && message && <p role="status">{message}</p>}
                {!loading && error && <p role="alert">{error}</p>}

                {view === "list" ? (
                    <>
                        <div className={styles.lessonsHeader}>
                            <div>
                                <h1>Administrer køretimer</h1>
                                <p>Se og administrer køretimer</p>
                            </div>

                            <button onClick={handleCreate} disabled={busy}>
                                Opret køretime
                            </button>
                        </div>

                        <div className={pageStyles.table}>
                            <table>
                                <thead>
                                    <tr>
                                        {["ID", "Dato", "Tidspunkt", "Type",
                                            "Varighed", "Kørelærer", "Handling"].map(title => (
                                            <th key={title}>{title}</th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {loading && (
                                        <tr>
                                            <td colSpan={7}>Henter køretimer...</td>
                                        </tr>
                                    )}

                                    {!loading && lessons.map(lesson => (
                                        <tr key={lesson.id}>
                                            <td>{lesson.id}</td>
                                            <td>{formatDate(lesson.lessonTime)}</td>

                                            <td>{formatTimeRange(
                                                lesson.lessonTime,
                                                lesson.durationMinutes
                                            )}</td>

                                            <td>
                                                {lesson.lessonType === "PRACTICAL"
                                                    ? "Praktisk" : "Teori"}
                                            </td>

                                            <td>{lesson.durationMinutes} min.</td>
                                            <td>{lesson.instructorName || lesson.instructorId}</td>

                                            <td>
                                                <button
                                                    onClick={() => editLesson(lesson)}
                                                    disabled={busy}
                                                >
                                                    Rediger
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {!loading && !error && lessons.length === 0 && (
                                        <tr>
                                            <td colSpan={7}>Ingen køretimer fundet</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </>
                ) : (
                    <>
                        <h1>{creating ? "Opret køretime" : "Rediger køretime"}</h1>
                        <p>Administrer dit køreforløb</p>

                        {loading && <p role="status">Henter køretimer...</p>}

                        <form
                            className={`${pageStyles.formCard} ${styles.lessonForm}`}
                            onSubmit={handleSubmit}
                        >
                            <h2>{creating ? "Ny køretime" : "Opdater køretime"}</h2>

                            <label htmlFor="lessonType">Lektionstype</label>
                            <select
                                id="lessonType"
                                name="lessonType"
                                value={formData.lessonType}
                                onChange={handleChange}
                                disabled={busy}
                                required
                            >
                                <option value="">Vælg type</option>
                                <option value="PRACTICAL">Praktisk</option>
                                <option value="THEORY">Teori</option>
                            </select>

                            <label htmlFor="lessonTime">Starttidspunkt</label>
                            <input
                                id="lessonTime"
                                name="lessonTime"
                                type="datetime-local"
                                value={formData.lessonTime}
                                onChange={handleChange}
                                disabled={busy}
                                required
                            />

                            <label htmlFor="durationMinutes">Varighed (minutter)</label>
                            <input
                                id="durationMinutes"
                                name="durationMinutes"
                                type="number"
                                min={1}
                                value={formData.durationMinutes}
                                onChange={handleChange}
                                disabled={busy}
                                required
                            />

                            <label htmlFor="instructorId">Kørelærer-ID</label>
                            <input
                                id="instructorId"
                                name="instructorId"
                                type="number"
                                min={1}
                                value={formData.instructorId}
                                onChange={handleChange}
                                disabled={busy}
                                required
                            />

                            <button type="submit" disabled={busy}>
                                {getSubmitText()}
                            </button>

                            {!creating && (
                                <button
                                    type="button"
                                    onClick={handleDelete}
                                    disabled={busy}
                                >
                                    {action === "delete"
                                        ? "Sletter køretime..."
                                        : "Slet køretime"}
                                </button>
                            )}

                            <button
                                type="button"
                                onClick={handleBack}
                                disabled={busy}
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