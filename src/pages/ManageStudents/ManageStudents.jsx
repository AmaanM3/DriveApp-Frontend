import pageStyles from "../Page.module.css";
import StudentFields from "../../components/StudentFields/StudentFields";
import { useState, useEffect } from "react";
import { getStudents, updateStudent, deleteStudent } from "../../api/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./ManageStudents.module.css";

function ManageStudents() {
    const [students, setStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [action, setAction] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phoneNumber: ""
    });

    const busy = action !== "";

    useEffect(() => {
        getStudents()
            .then(data => setStudents(data))
            .catch(error => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    function clearFeedback() {
        setMessage("");
        setError("");
    }

    function handleSelectStudent(student) {
        setSelectedStudent(student);
        setIsEditing(false);
        clearFeedback();
    }

    function handleEdit() {
        setFormData({
            name: selectedStudent.name || "",
            email: selectedStudent.email || "",
            phoneNumber: selectedStudent.phoneNumber || ""
        });
        clearFeedback();
        setIsEditing(true);
    }

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData(previous => ({ ...previous, [name]: value }));
    }

    function handleCancelEdit() {
        setIsEditing(false);
        clearFeedback();
    }

    function handleBack() {
        setSelectedStudent(null);
        handleCancelEdit();
    }

    async function handleSubmit(event) {
        event.preventDefault();
        if (busy || !selectedStudent) return;

        setAction("save");
        clearFeedback();

        try {
            const updatedStudent = await updateStudent(
                selectedStudent.id,
                formData
            );

            setStudents(previous => previous.map(student =>
                student.id === updatedStudent.id ? updatedStudent : student
            ));

            setSelectedStudent(updatedStudent);
            setIsEditing(false);
            setMessage("Elevens oplysninger er opdateret.");
        } catch (error) {
            setError(error.message);
        } finally {
            setAction("");
        }
    }

    async function handleDelete() {
        if (busy || !selectedStudent) return;

        const confirmed = window.confirm(
            `Er du sikker på, at du vil slette ${selectedStudent.name}? Denne handling kan ikke fortrydes.`
        );

        if (!confirmed) return;

        setAction("delete");
        clearFeedback();

        try {
            await deleteStudent(selectedStudent.id);

            setStudents(previous => previous.filter(
                student => student.id !== selectedStudent.id
            ));

            setSelectedStudent(null);
            setIsEditing(false);
            setMessage("Eleven er blevet slettet.");
        } catch (error) {
            setError(error.message);
        } finally {
            setAction("");
        }
    }

    const studentDetails = selectedStudent ? [
        ["Navn", selectedStudent.name],
        ["E-mail", selectedStudent.email],
        ["Telefonnummer", selectedStudent.phoneNumber || "Ikke angivet"],
        ["Rolle", "Elev"],
        ["Konto-ID", `#${selectedStudent.id}`]
    ] : [];

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className={`${pageStyles.page} ${pageStyles.actionButtons} ${styles.manageStudents}`}>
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

                        <div className={`${pageStyles.table} ${styles.studentsTable}`}>
                            <table>
                                <thead>
                                    <tr>
                                        {["ID", "Navn", "E-mail", "Handling"].map(title => (
                                            <th key={title}>{title}</th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {loading && (
                                        <tr>
                                            <td colSpan={4}>Henter elever...</td>
                                        </tr>
                                    )}

                                    {!loading && students.map(student => (
                                        <tr key={student.id}>
                                            <td>#{student.id}</td>
                                            <td>{student.name}</td>
                                            <td>{student.email}</td>
                                            <td>
                                                <button onClick={() => handleSelectStudent(student)}>
                                                    Se
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {!loading && students.length === 0 && !error && (
                                        <tr>
                                            <td colSpan={4}>Ingen registrerede elever</td>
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

                            {studentDetails.map(([label, value]) => (
                                <div key={label} className={styles.studentDetailsRow}>
                                    <span>{label}</span>
                                    <span>{value}</span>
                                </div>
                            ))}

                            <div className={styles.studentActions}>
                                <button onClick={handleEdit} disabled={busy}>
                                    Rediger elev
                                </button>

                                <button
                                    className={styles.deleteButton}
                                    onClick={handleDelete}
                                    disabled={busy}
                                >
                                    {action === "delete" ? "Sletter elev..." : "Slet elev"}
                                </button>

                                <button
                                    className={styles.backButton}
                                    onClick={handleBack}
                                    disabled={busy}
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

                        <div className={`${pageStyles.formCard} ${styles.studentEditCard}`}>
                            <h2>Rediger oplysninger</h2>

                            <form onSubmit={handleSubmit}>
                                <StudentFields
                                    formData={formData}
                                    onChange={handleChange}
                                    disabled={busy}
                                />

                                <button type="submit" disabled={busy}>
                                    {action === "save" ? "Gemmer ændringer..." : "Gem ændringer"}
                                </button>

                                <button
                                    type="button"
                                    className={styles.backButton}
                                    onClick={handleCancelEdit}
                                    disabled={busy}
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