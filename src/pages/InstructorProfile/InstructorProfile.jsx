import pageStyles from "../Page.module.css";
import { useState, useEffect } from "react";
import { getInstructor, getUserId } from "../../api/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./InstructorProfile.module.css";

function InstructorProfile() {
    const [instructor, setInstructor] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getInstructor(getUserId())
            .then(data => setInstructor(data))
            .catch(error => setMessage(error.message))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className={`${pageStyles.page} ${styles.instructorProfile}`}>
                <h1>Kørelærerprofil</h1>
                <p>Dine kontooplysninger</p>

                {message && <p role="status">{message}</p>}

                {loading && (
                    <p role="status">Henter profiloplysninger...</p>
                )}

                {!loading && instructor && (
                    <div className={styles.instructorProfileCard}>
                        <h2>Personlige oplysninger</h2>

                        <div className={styles.instructorProfileRow}>
                            <span>Navn</span>
                            <span>
                                {instructor.name || "Ikke indlæst"}
                            </span>
                        </div>

                        <div className={styles.instructorProfileRow}>
                            <span>E-mail</span>
                            <span>
                                {instructor.email || "Ikke indlæst"}
                            </span>
                        </div>

                        <div className={styles.instructorProfileRow}>
                            <span>Rolle</span>
                            <span>Kørelærer</span>
                        </div>

                        <div className={styles.instructorProfileRow}>
                            <span>Konto-ID</span>
                            <span>
                                {instructor.id || "Ikke indlæst"}
                            </span>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default InstructorProfile;