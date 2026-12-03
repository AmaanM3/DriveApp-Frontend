import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./ManageStudents.css";

function ManageStudents() {
    const [students, setStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className="manage-students">
                {!selectedStudent ? (
                    <>
                        <h1>Administrer elever</h1>
                        <p>Administrer registrerede elever</p>

                        <div className="students-table">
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
                                                <button onClick={() => setSelectedStudent(student)}>
                                                    Se
                                                </button>
                                            </td>
                                        </tr>
                                    ))}

                                    {students.length === 0 && (
                                        <tr>
                                            <td colSpan="4">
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

                        <div className="student-details">
                            <h2>Personlige oplysninger</h2>

                            <div className="student-details-row">
                                <span>Navn</span>
                                <span>{selectedStudent.name}</span>
                            </div>

                            <div className="student-details-row">
                                <span>E-mail</span>
                                <span>{selectedStudent.email}</span>
                            </div>

                            <div className="student-details-row">
                                <span>Telefonnummer</span>
                                <span>{selectedStudent.phoneNumber}</span>
                            </div>

                            <div className="student-details-row">
                                <span>Rolle</span>
                                <span>Elev</span>
                            </div>

                            <div className="student-details-row">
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