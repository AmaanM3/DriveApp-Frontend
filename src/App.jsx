import { Routes, Route } from "react-router";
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
                    <Header simple />
                    <Login />
                </>
            } />

            <Route path="/register" element={
                <>
                    <Header simple />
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