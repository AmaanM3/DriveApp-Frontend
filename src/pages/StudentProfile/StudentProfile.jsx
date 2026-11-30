import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./StudentProfile.css";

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

            <main className="student-profile">
                {!isEditing ? (
                    <>
                        <h1>Elevprofil</h1>
                        <p>Dine kontooplysninger</p>

                        <div className="profile-container">
                            <section className="profile-card">
                                <h2>Personlige oplysninger</h2>

                                <div className="profile-row">
                                    <span>Navn</span>
                                    <strong>
                                        {student?.name || "Ikke indlæst"}
                                    </strong>
                                </div>

                                <div className="profile-row">
                                    <span>E-mail</span>
                                    <strong>
                                        {student?.email || "Ikke indlæst"}
                                    </strong>
                                </div>

                                <div className="profile-row">
                                    <span>Telefonnummer</span>
                                    <strong>
                                        {student?.phoneNumber || "Ikke indlæst"}
                                    </strong>
                                </div>

                                <div className="profile-row">
                                    <span>Rolle</span>
                                    <strong>
                                        {student ? "Elev" : "Ikke indlæst"}
                                    </strong>
                                </div>

                                <div className="profile-row">
                                    <span>Konto-ID</span>
                                    <strong>
                                        {student
                                            ? `#${student.id}`
                                            : "Ikke indlæst"}
                                    </strong>
                                </div>

                                <button
                                    className="profile-button"
                                    onClick={handleEdit}
                                >
                                    Rediger profil
                                </button>
                            </section>

                            <button
                                className="delete-account-button"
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

                        <section className="profile-edit-card">
                            <h2>Rediger konto</h2>

                            <form
                                className="profile-form"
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
                                    className="profile-button"
                                    type="submit"
                                    disabled
                                >
                                    Gem ændringer
                                </button>

                                <button
                                    className="profile-back-button"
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