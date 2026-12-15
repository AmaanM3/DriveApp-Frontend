import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./StudentProfile.module.css";

function StudentProfile() {
    const [student, setStudent] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phoneNumber: "",
        password: ""
    });

    function handleEdit() {
        setFormData({
            name: student?.name || "",
            email: student?.email || "",
            phoneNumber: student?.phoneNumber || "",
            password: ""
        });

        setIsEditing(true);
    }

    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    }

    return (
        <div className="student-layout">
            <Sidebar />

            <main className={styles.studentProfile}>
                {!isEditing ? (
                    <>
                        <h1>Elevprofil</h1>
                        <p>Dine kontooplysninger</p>

                        <div className={styles.profileContainer}>
                            <section className={styles.profileCard}>
                                <h2>Personlige oplysninger</h2>

                                <div className={styles.profileRow}>
                                    <span>Navn</span>
                                    <strong>
                                        {student?.name || "Ikke indlæst"}
                                    </strong>
                                </div>

                                <div className={styles.profileRow}>
                                    <span>E-mail</span>
                                    <strong>
                                        {student?.email || "Ikke indlæst"}
                                    </strong>
                                </div>

                                <div className={styles.profileRow}>
                                    <span>Telefonnummer</span>
                                    <strong>
                                        {student?.phoneNumber || "Ikke indlæst"}
                                    </strong>
                                </div>

                                <div className={styles.profileRow}>
                                    <span>Rolle</span>
                                    <strong>
                                        {student ? "Elev" : "Ikke indlæst"}
                                    </strong>
                                </div>

                                <div className={styles.profileRow}>
                                    <span>Konto-ID</span>
                                    <strong>
                                        {student
                                            ? `#${student.id}`
                                            : "Ikke indlæst"}
                                    </strong>
                                </div>

                                <button
                                    className={styles.profileButton}
                                    onClick={handleEdit}
                                >
                                    Rediger profil
                                </button>
                            </section>

                            <button
                                className={styles.deleteAccountButton}
                                disabled
                            >
                                Slet konto
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <h1>Rediger elevprofil</h1>
                        <p>Opdater dine personlige oplysninger</p>

                        <section className={styles.profileEditCard}>
                            <h2>Rediger konto</h2>

                            <form
                                className={styles.profileForm}
                                onSubmit={event => event.preventDefault()}
                            >
                                <label htmlFor="profile-name">
                                    Fulde navn
                                </label>

                                <input
                                    id="profile-name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />

                                <label htmlFor="profile-email">
                                    E-mail
                                </label>

                                <input
                                    id="profile-email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                                <label htmlFor="profile-phone">
                                    Telefonnummer
                                </label>

                                <input
                                    id="profile-phone"
                                    type="tel"
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                    required
                                />

                                <label htmlFor="profile-password">
                                    Ny adgangskode
                                </label>

                                <input
                                    id="profile-password"
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                />

                                <button
                                    className={styles.profileButton}
                                    type="submit"
                                    disabled
                                >
                                    Gem ændringer
                                </button>

                                <button
                                    className={styles.profileBackButton}
                                    type="button"
                                    onClick={() => setIsEditing(false)}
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