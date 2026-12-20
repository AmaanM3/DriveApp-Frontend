import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import {
    getAvailableLessons,
    createBooking,
    getUserId
} from "../../api/api";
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

    const selectedType =
        lessonType === "PRACTICAL" || lessonType === "THEORY"
            ? lessonType
            : "ALL";

    useEffect(() => {
        getAvailableLessons()
            .then(data => setLessons(data))
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setNow(new Date());
        }, 60000);

        return () => clearInterval(interval);
    }, []);

    function getDateTime(date) {
        const [year, month, day, hour, minute] = date;

        return new Date(year, month - 1, day, hour, minute);
    }

    function formatDate(date) {
        return getDateTime(date).toLocaleDateString("da-DK");
    }

    function formatTime(date) {
        return getDateTime(date).toLocaleTimeString("da-DK", {
            hour: "2-digit",
            minute: "2-digit"
        });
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

    const upcomingLessons = lessons
        .filter(lesson => getDateTime(lesson.lessonTime) > now)
        .sort((a, b) =>
            getDateTime(a.lessonTime) - getDateTime(b.lessonTime)
        );

    const filteredLessons = upcomingLessons.filter(
        lesson =>
            selectedType === "ALL" ||
            lesson.lessonType === selectedType
    );

    async function handleBooking() {
        if (booking || !selectedLesson) {
            return;
        }

        setMessage("");
        setError("");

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

    return (
        <div className="student-layout">
            <Sidebar />

            <main className={styles.availableLessons}>
                {message && <p role="status">{message}</p>}
                {error && <p role="alert">{error}</p>}

                {!selectedLesson ? (
                    <>
                        <h1>Ledige køretimer</h1>
                        <p>Find og book dine kommende køretimer</p>

                        <div className={styles.lessonFilters}>
                            <label htmlFor="lessonType">
                                Filtrer efter type
                            </label>

                            <select
                                id="lessonType"
                                value={selectedType}
                                onChange={handleFilterChange}
                            >
                                <option value="ALL">
                                    Alle køretimer
                                </option>

                                <option value="PRACTICAL">
                                    Praktiske køretimer
                                </option>

                                <option value="THEORY">
                                    Teoritimer
                                </option>
                            </select>
                        </div>

                        <div className={styles.lessonsTable}>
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
                                    {loading && (
                                        <tr>
                                            <td colSpan={6}>
                                                Henter køretimer...
                                            </td>
                                        </tr>
                                    )}

                                    {!loading && filteredLessons.map(lesson => (
                                        <tr key={lesson.id}>
                                            <td>#{lesson.id}</td>

                                            <td>
                                                {formatDate(lesson.lessonTime)}
                                            </td>

                                            <td>
                                                {formatTime(lesson.lessonTime)}
                                            </td>

                                            <td>
                                                {lesson.lessonType === "PRACTICAL"
                                                    ? "Praktisk"
                                                    : "Teori"}
                                            </td>

                                            <td>
                                                {lesson.instructorName || "Ikke tildelt"}
                                            </td>

                                            <td>
                                                <button
                                                    className={styles.bookButton}
                                                    onClick={() => {
                                                        setSelectedLesson(lesson);
                                                        setMessage("");
                                                        setError("");
                                                    }}
                                                    disabled={booking}
                                                >
                                                    Book
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {!loading &&
                                        filteredLessons.length === 0 &&
                                        !error && (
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

                            <div className={styles.bookingDetail}>
                                <span>Type</span>

                                <strong>
                                    {selectedLesson.lessonType === "PRACTICAL"
                                        ? "Praktisk"
                                        : "Teori"}
                                </strong>
                            </div>

                            <div className={styles.bookingDetail}>
                                <span>Dato</span>

                                <strong>
                                    {formatDate(selectedLesson.lessonTime)}
                                </strong>
                            </div>

                            <div className={styles.bookingDetail}>
                                <span>Tid</span>

                                <strong>
                                    {formatTime(selectedLesson.lessonTime)}
                                </strong>
                            </div>

                            <div className={styles.bookingDetail}>
                                <span>Varighed</span>

                                <strong>
                                    {selectedLesson.durationMinutes} minutter
                                </strong>
                            </div>

                            <div className={styles.bookingDetail}>
                                <span>Kørelærer</span>

                                <strong>
                                    {selectedLesson.instructorName || "Ikke tildelt"}
                                </strong>
                            </div>

                            <div className={styles.bookingDetail}>
                                <span>Elev</span>
                                <strong>#{getUserId()}</strong>
                            </div>

                            <div className={styles.bookingActions}>
                                <button
                                    className={styles.confirmBooking}
                                    onClick={handleBooking}
                                    disabled={
                                        booking ||
                                        getDateTime(selectedLesson.lessonTime) <= now
                                    }
                                >
                                    {booking
                                        ? "Booker køretime..."
                                        : getDateTime(selectedLesson.lessonTime) <= now
                                            ? "Køretimen er startet"
                                            : "Bekræft booking"}
                                </button>

                                <button
                                    className={styles.cancelBooking}
                                    onClick={() => {
                                        setSelectedLesson(null);
                                        setError("");
                                    }}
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