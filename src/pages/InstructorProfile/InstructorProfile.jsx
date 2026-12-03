import { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./InstructorProfile.css";

function InstructorProfile() {
    const [instructor, setInstructor] = useState(null);

    return (
        <div className="student-layout">
            <Sidebar role="instructor" />

            <main className="instructor-profile">
                <h1>Kørelærerprofil</h1>
                <p>Dine kontooplysninger</p>

                <div className="instructor-profile-card">
                    <h2>Personlige oplysninger</h2>

                    <div className="instructor-profile-row">
                        <span>Navn</span>
                        <span>{instructor?.name || "Ikke indlæst"}</span>
                    </div>

                    <div className="instructor-profile-row">
                        <span>E-mail</span>
                        <span>{instructor?.email || "Ikke indlæst"}</span>
                    </div>

                    <div className="instructor-profile-row">
                        <span>Rolle</span>
                        <span>Kørelærer</span>
                    </div>

                    <div className="instructor-profile-row">
                        <span>Konto-ID</span>
                        <span>{instructor?.id || "Ikke indlæst"}</span>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default InstructorProfile;
