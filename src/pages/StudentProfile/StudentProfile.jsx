import pageStyles from "../Page.module.css";
import StudentFields from "../../components/StudentFields/StudentFields";
import { useState, useEffect } from "react";
import { getStudent, updateStudent, getUserId } from "../../api/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./StudentProfile.module.css";

function StudentProfile() {
    const [student, setStudent] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({ name: "", email: "", phoneNumber: "" });

    useEffect(() => {
        getStudent(getUserId())
            .then(data => setStudent(data))
            .catch(error => setMessage(error.message))
            .finally(() => setLoading(false));
    }, []);

    function handleEdit() {
        setFormData({
            name: student?.name || "",
            email: student?.email || "",
            phoneNumber: student?.phoneNumber || ""
        });

        setMessage("");
        setIsEditing(true);
    }

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData(previous => ({ ...previous, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (saving) return;

        setSaving(true);
        setMessage("");

        try {
            const updatedStudent = await updateStudent(getUserId(), formData);

            setStudent(updatedStudent);
            setIsEditing(false);
            setMessage("Profil opdateret");
        } catch (error) {
            setMessage(error.message);
        } finally {
            setSaving(false);
        }
    }

    const profileDetails = [
        ["Navn", student?.name || "Ikke indlæst"],
        ["E-mail", student?.email || "Ikke indlæst"],
        ["Telefonnummer", student?.phoneNumber || "Ikke indlæst"],
        ["Rolle", student ? "Elev" : "Ikke indlæst"],
        ["Konto-ID", student ? `#${student.id}` : "Ikke indlæst"]
    ];

    return (
        <div className="student-layout">
            <Sidebar />

            <main className={`${pageStyles.page} ${styles.studentProfile}`}>
                {message && <p role="status">{message}</p>}

                {loading ? (
                    <>
                        <h1>Elevprofil</h1>
                        <p role="status">Henter profiloplysninger...</p>
                    </>
                ) : !isEditing ? (
                    <>
                        <h1>Elevprofil</h1>
                        <p>Dine kontooplysninger</p>

                        <div className={styles.profileContainer}>
                            <section className={styles.profileCard}>
                                <h2>Personlige oplysninger</h2>

                                {profileDetails.map(([label, value]) => (
                                    <div key={label} className={styles.profileRow}>
                                        <span>{label}</span>
                                        <strong>{value}</strong>
                                    </div>
                                ))}

                                <button
                                    className={styles.profileButton}
                                    onClick={handleEdit}
                                    disabled={!student}
                                >
                                    Rediger profil
                                </button>
                            </section>
                        </div>
                    </>
                ) : (
                    <>
                        <h1>Rediger elevprofil</h1>
                        <p>Opdater dine personlige oplysninger</p>

                        <section className={styles.profileEditCard}>
                            <h2>Rediger konto</h2>

                            <form className={styles.profileForm} onSubmit={handleSubmit}>
                                <StudentFields
                                    formData={formData}
                                    onChange={handleChange}
                                    disabled={saving}
                                    profile
                                />

                                <button
                                    className={styles.profileButton}
                                    type="submit"
                                    disabled={saving}
                                >
                                    {saving ? "Gemmer ændringer..." : "Gem ændringer"}
                                </button>

                                <button
                                    className={styles.profileBackButton}
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    disabled={saving}
                                >
                                    Tilbage
                                </button>
                            </form>
                        </section>
                    </>
                )}
            </main>
        </div>
    );
}

export default StudentProfile;