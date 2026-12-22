import pageStyles from "../Page.module.css";
import { getDateTime, formatDate, formatTime } from "../../utils/lessonTime";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import { getAvailableLessons, createBooking, getUserId } from "../../api/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./AvailableLessons.module.css";

function AvailableLessons() {
    const [lessons, setLessons] = useState([]);
    const [selectedLesson, setSelectedLesson] = useState(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [booking, setBooking] = useState(false);
    const [now, setNow] = useState(() => new Date());

    const [searchParams, setSearchParams] = useSearchParams();
    const lessonType = searchParams.get("type");
    const selectedType = ["PRACTICAL", "THEORY"].includes(lessonType) ? lessonType : "ALL";

    useEffect(() => {
        getAvailableLessons()
            .then(data => setLessons(data))
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        const interval = setInterval(() => setNow(new Date()), 60000);
        return () => clearInterval(interval);
    }, []);

    function clearFeedback() {
        setMessage("");
        setError("");
    }

    function handleFilterChange(event) {
        const type = event.target.value;

        setSearchParams(previous => {
            const params = new URLSearchParams(previous);

            if (type === "ALL") {
                params.delete("type");
            } else {
                params.set("type", type);
            }

            return params;
        });
    }

    function handleSelectLesson(lesson) {
        setSelectedLesson(lesson);
        clearFeedback();
    }

    function handleBack() {
        setSelectedLesson(null);
        setError("");
    }

    const filteredLessons = lessons
        .filter(lesson => getDateTime(lesson.lessonTime) > now)
        .filter(lesson => selectedType === "ALL" || lesson.lessonType === selectedType)
        .sort((a, b) => getDateTime(a.lessonTime) - getDateTime(b.lessonTime));

    async function handleBooking() {
        if (booking || !selectedLesson) return;

        clearFeedback();

        if (getDateTime(selectedLesson.lessonTime) <= new Date()) {
            setError("Denne køretime er allerede startet.");
            setNow(new Date());
            return;
        }

        setBooking(true);

        try {
            await createBooking({
                bookingTime: new Date().toISOString().slice(0, 19),
                studentId: getUserId(),
                lessonId: selectedLesson.id
            });

            setLessons(previous => previous.filter(
                lesson => lesson.id !== selectedLesson.id
            ));

            setSelectedLesson(null);
            setMessage("Booking gennemført!");
        } catch (error) {
            setError(error.message);
        } finally {
            setBooking(false);
        }
    }

    const lessonStarted = selectedLesson &&
        getDateTime(selectedLesson.lessonTime) <= now;

    const lessonDetails = selectedLesson ? [
        ["Type", selectedLesson.lessonType === "PRACTICAL" ? "Praktisk" : "Teori"],
        ["Dato", formatDate(selectedLesson.lessonTime)],
        ["Tid", formatTime(selectedLesson.lessonTime)],
        ["Varighed", `${selectedLesson.durationMinutes} minutter`],
        ["Kørelærer", selectedLesson.instructorName || "Ikke tildelt"],
        ["Elev", `#${getUserId()}`]
    ] : [];

    return (
        <div className="student-layout">
            <Sidebar />

            <main className={`${pageStyles.page} ${styles.availableLessons}`}>
                {message && <p role="status">{message}</p>}
                {error && <p role="alert">{error}</p>}

                {!selectedLesson ? (
                    <>
                        <h1>Ledige køretimer</h1>
                        <p>Find og book dine kommende køretimer</p>

                        <div className={styles.lessonFilters}>
                            <label htmlFor="lessonType">Filtrer efter type</label>

                            <select
                                id="lessonType"
                                value={selectedType}
                                onChange={handleFilterChange}
                            >
                                <option value="ALL">Alle køretimer</option>
                                <option value="PRACTICAL">Praktiske køretimer</option>
                                <option value="THEORY">Teoritimer</option>
                            </select>
                        </div>

                        <div className={styles.lessonsTable}>
                            <table>
                                <thead>
                                    <tr>
                                        {["ID", "Dato", "Tid", "Type", "Kørelærer", "Handling"].map(title => (
                                            <th key={title}>{title}</th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {loading && (
                                        <tr>
                                            <td colSpan={6}>Henter køretimer...</td>
                                        </tr>
                                    )}

                                    {!loading && filteredLessons.map(lesson => (
                                        <tr key={lesson.id}>
                                            <td>#{lesson.id}</td>
                                            <td>{formatDate(lesson.lessonTime)}</td>
                                            <td>{formatTime(lesson.lessonTime)}</td>
                                            <td>{lesson.lessonType === "PRACTICAL" ? "Praktisk" : "Teori"}</td>
                                            <td>{lesson.instructorName || "Ikke tildelt"}</td>
                                            <td>
                                                <button
                                                    className={styles.bookButton}
                                                    onClick={() => handleSelectLesson(lesson)}
                                                    disabled={booking}
                                                >
                                                    Book
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {!loading && filteredLessons.length === 0 && !error && (
                                        <tr>
                                            <td colSpan={6}>
                                                {selectedType === "ALL"
                                                    ? "Ingen ledige køretimer pt."
                                                    : "Ingen køretimer matcher det valgte filter."}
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

                        <section className={styles.bookingDetails}>
                            <h2>Køretime #{selectedLesson.id}</h2>

                            {lessonDetails.map(([label, value]) => (
                                <div key={label} className={styles.bookingDetail}>
                                    <span>{label}</span>
                                    <strong>{value}</strong>
                                </div>
                            ))}

                            <div className={styles.bookingActions}>
                                <button
                                    className={styles.confirmBooking}
                                    onClick={handleBooking}
                                    disabled={booking || lessonStarted}
                                >
                                    {booking
                                        ? "Booker køretime..."
                                        : lessonStarted
                                            ? "Køretimen er startet"
                                            : "Bekræft booking"}
                                </button>

                                <button
                                    className={styles.cancelBooking}
                                    onClick={handleBack}
                                    disabled={booking}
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