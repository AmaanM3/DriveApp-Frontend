import { useState, useEffect } from "react";
import {
    getStudents,
    updateStudent,
    deleteStudent
} from "../../api/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./ManageStudents.module.css";

function ManageStudents() {
    const [students, setStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phoneNumber: ""
    });

    useEffect(() => {
        getStudents()
            .then(data => setStudents(data))
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    function handleSelectStudent(student) {
        setSelectedStudent(student);
        setMessage("");
        setError("");
        setIsEditing(false);
    }

    function handleEdit() {
        setFormData({
            name: selectedStudent.name || "",
            email: selectedStudent.email || "",
            phoneNumber: selectedStudent.phoneNumber || ""
        });

        setMessage("");
        setError("");
        setIsEditing(true);
    }

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));
    }

    function handleCancelEdit() {
        setIsEditing(false);
        setMessage("");
        setError("");
    }

    function handleBack() {
        setSelectedStudent(null);
        setIsEditing(false);
        setMessage("");
        setError("");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (saving || !selectedStudent) return;

        setSaving(true);
        setMessage("");
        setError("");

        try {
            const updatedStudent = await updateStudent(
                selectedStudent.id,
                formData
            );

            setStudents(previous =>
                previous.map(student =>
                    student.id === updatedStudent.id
                        ? updatedStudent
                        : student
                )
            );

            setSelectedStudent(updatedStudent);
            setIsEditing(false);
            setMessage("Elevens oplysninger er opdateret.");
        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete() {
        if (deleting || saving || !selectedStudent) return;

        const confirmed = window.confirm(
            `Er du sikker på, at du vil slette ${selectedStudent.name}? Denne handling kan ikke fortrydes.`
        );

        if (!confirmed) return;

        setDeleting(true);
        setMessage("");
        setError("");

        try {
            await deleteStudent(selectedStudent.id);

            setStudents(previous =>
                previous.filter(
                    student => student.id !== selectedStudent.id
                )
            );

            setSelectedStudent(null);
            setIsEditing(false);
            setMessage("Eleven er blevet slettet.");
        } catch (error) {
            setError(error.message);
        } finally {
            setDeleting(false);
        }
    }

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className={styles.manageStudents}>

                {message && (
                    <p className={styles.successMessage} role="status">
                        {message}
                    </p>
                )}

                {error && (
                    <p className={styles.errorMessage} role="alert">
                        {error}
                    </p>
                )}

                {!selectedStudent && (
                    <>
                        <h1>Administrer elever</h1>
                        <p>Administrer registrerede elever</p>

                        <div className={styles.studentsTable}>
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Navn</th>
                                        <th>E-mail</th>
                                        <th>Handling</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {loading && (
                                        <tr>
                                            <td colSpan={4}>
                                                Henter elever...
                                            </td>
                                        </tr>
                                    )}

                                    {!loading && students.map(student => (
                                        <tr key={student.id}>
                                            <td>#{student.id}</td>
                                            <td>{student.name}</td>
                                            <td>{student.email}</td>

                                            <td>
                                                <button
                                                    onClick={() =>
                                                        handleSelectStudent(student)
                                                    }
                                                >
                                                    Se
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {!loading &&
                                        students.length === 0 &&
                                        !error && (
                                            <tr>
                                                <td colSpan={4}>
                                                    Ingen registrerede elever
                                                </td>
                                            </tr>
                                        )}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {selectedStudent && !isEditing && (
                    <>
                        <h1>Elevoplysninger</h1>
                        <p>Se og administrer elevens oplysninger</p>

                        <div className={styles.studentDetails}>
                            <h2>Personlige oplysninger</h2>

                            <div className={styles.studentDetailsRow}>
                                <span>Navn</span>
                                <span>{selectedStudent.name}</span>
                            </div>

                            <div className={styles.studentDetailsRow}>
                                <span>E-mail</span>
                                <span>{selectedStudent.email}</span>
                            </div>

                            <div className={styles.studentDetailsRow}>
                                <span>Telefonnummer</span>
                                <span>
                                    {selectedStudent.phoneNumber || "Ikke angivet"}
                                </span>
                            </div>

                            <div className={styles.studentDetailsRow}>
                                <span>Rolle</span>
                                <span>Elev</span>
                            </div>

                            <div className={styles.studentDetailsRow}>
                                <span>Konto-ID</span>
                                <span>#{selectedStudent.id}</span>
                            </div>

                            <div className={styles.studentActions}>
                                <button
                                    onClick={handleEdit}
                                    disabled={deleting}
                                >
                                    Rediger elev
                                </button>

                                <button
                                    className={styles.deleteButton}
                                    onClick={handleDelete}
                                    disabled={deleting}
                                >
                                    {deleting ? "Sletter elev..." : "Slet elev"}
                                </button>

                                <button
                                    className={styles.backButton}
                                    onClick={handleBack}
                                    disabled={deleting}
                                >
                                    Tilbage
                                </button>
                            </div>
                        </div>
                    </>
                )}

                {selectedStudent && isEditing && (
                    <>
                        <h1>Rediger elev</h1>
                        <p>Opdater elevens personlige oplysninger</p>

                        <div className={styles.studentEditCard}>
                            <h2>Rediger oplysninger</h2>

                            <form onSubmit={handleSubmit}>
                                <label htmlFor="name">Navn</label>

                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    disabled={saving}
                                    required
                                />

                                <label htmlFor="email">E-mail</label>

                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={saving}
                                    required
                                />

                                <label htmlFor="phoneNumber">
                                    Telefonnummer
                                </label>

                                <input
                                    id="phoneNumber"
                                    type="tel"
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                    disabled={saving}
                                    required
                                />

                                <button
                                    type="submit"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Gemmer ændringer..."
                                        : "Gem ændringer"}
                                </button>

                                <button
                                    type="button"
                                    className={styles.backButton}
                                    onClick={handleCancelEdit}
                                    disabled={saving}
                                >
                                    Tilbage
                                </button>
                            </form>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}

export default ManageStudents;