import { Routes, Route, Link } from "react-router";
import Header from "./components/Header/Header";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import StudentDashboard from "./pages/StudentDashboard/StudentDashboard";
import AvailableLessons from "./pages/AvailableLessons/AvailableLessons";
import MyBookings from "./pages/MyBookings/MyBookings";
import AiAssistant from "./pages/AiAssistant/AiAssistant";
import StudentProfile from "./pages/StudentProfile/StudentProfile";
import InstructorDashboard from "./pages/InstructorDashboard/InstructorDashboard";
import ManageLessons from "./pages/ManageLessons/ManageLessons";
import ManageBookings from "./pages/ManageBookings/ManageBookings";
import ManageStudents from "./pages/ManageStudents/ManageStudents";
import InstructorProfile from "./pages/InstructorProfile/InstructorProfile";

function AuthHeader() {
    return (
        <header className="header">
            <Link className="header-logo" to="/">
                <h1>DriveApp</h1>
                <p>Køreskole</p>
            </Link>

            <div className="header-content">
                <div className="header-top">
                    <span>Lær at køre sikkert</span>
                    <span>Book online</span>
                    <span>Hjælp til kørsel</span>
                </div>

                <nav className="header-nav">
                    <div className="nav-left">
                        <Link to="/">Forside</Link>
                    </div>
                </nav>
            </div>
        </header>
    );
}

function App() {
    return (
        <Routes>

            <Route path="/" element={
                <>
                    <Header />
                    <Home />
                </>
            } />

            <Route path="/login" element={
                <>
                    <AuthHeader />
                    <Login />
                </>
            } />

            <Route path="/register" element={
                <>
                    <AuthHeader />
                    <Register />
                </>
            } />

            <Route path="/student/dashboard" element={
                <>
                    <Header />
                    <StudentDashboard />
                </>
            } />

            <Route path="/student/lessons" element={
                <>
                    <Header />
                    <AvailableLessons />
                </>
            } />

            <Route path="/student/bookings" element={
                <>
                    <Header />
                    <MyBookings />
                </>
            } />

            <Route path="/student/ai" element={
                <>
                    <Header />
                    <AiAssistant />
                </>
            } />

            <Route path="/student/profile" element={
                <>
                    <Header />
                    <StudentProfile />
                </>
            } />

            <Route path="/instructor/dashboard" element={
                <>
                    <Header />
                    <InstructorDashboard />
                </>
            } />

            <Route path="/instructor/lessons" element={
                <>
                    <Header />
                    <ManageLessons />
                </>
            } />

            <Route path="/instructor/bookings" element={
                <>
                    <Header />
                    <ManageBookings />
                </>
            } />

            <Route path="/instructor/students" element={
                <>
                    <Header />
                    <ManageStudents />
                </>
            } />

            <Route path="/instructor/profile" element={
                <>
                    <Header />
                    <InstructorProfile />
                </>
            } />    

        </Routes>
    );
}

export default App;