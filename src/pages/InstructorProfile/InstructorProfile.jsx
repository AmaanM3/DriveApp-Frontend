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

    const profileDetails = [
        ["Navn", instructor?.name || "Ikke indlæst"],
        ["E-mail", instructor?.email || "Ikke indlæst"],
        ["Rolle", "Kørelærer"],
        ["Konto-ID", instructor?.id || "Ikke indlæst"]
    ];

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className={`${pageStyles.page} ${styles.instructorProfile}`}>
                <h1>Kørelærerprofil</h1>
                <p>Dine kontooplysninger</p>

                {message && <p role="status">{message}</p>}
                {loading && <p role="status">Henter profiloplysninger...</p>}

                {!loading && instructor && (
                    <div className={styles.instructorProfileCard}>
                        <h2>Personlige oplysninger</h2>

                        {profileDetails.map(([label, value]) => (
                            <div key={label} className={styles.instructorProfileRow}>
                                <span>{label}</span>
                                <span>{value}</span>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default InstructorProfile;