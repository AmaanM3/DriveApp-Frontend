import { useState, useEffect } from "react";
import { getStudents } from "../../api/api";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./ManageStudents.module.css";

function ManageStudents() {
    const [students, setStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [message, setMessage] = useState("");

    useEffect(() => {
        getStudents()
            .then(data => setStudents(data))
            .catch(error => setMessage(error.message));
    }, []);

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className={styles.manageStudents}>
                {message && <p>{message}</p>}

                {!selectedStudent ? (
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
                                    {students.map(student => (
                                        <tr key={student.id}>
                                            <td>#{student.id}</td>
                                            <td>{student.name}</td>
                                            <td>{student.email}</td>

                                            <td>
                                                <button
                                                    onClick={() => setSelectedStudent(student)}
                                                >
                                                    Se
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {students.length === 0 && (
                                        <tr>
                                            <td colSpan={4}>
                                                Ingen elever indlæst
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </>
                ) : (
                    <>
                        <h1>Elevoplysninger</h1>
                        <p>Se elevens personlige oplysninger</p>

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
                                <span>{selectedStudent.phoneNumber}</span>
                            </div>

                            <div className={styles.studentDetailsRow}>
                                <span>Rolle</span>
                                <span>Elev</span>
                            </div>

                            <div className={styles.studentDetailsRow}>
                                <span>Konto-ID</span>
                                <span>#{selectedStudent.id}</span>
                            </div>

                            <button onClick={() => setSelectedStudent(null)}>
                                Tilbage
                            </button>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}

export default ManageStudents;