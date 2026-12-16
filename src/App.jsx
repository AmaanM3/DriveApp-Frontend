import { useEffect } from "react";
import { Routes, Route } from "react-router";
import { getHealth } from "./api/api";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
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
    useEffect(() => {
        getHealth()
            .then(data => console.log("Backend:", data))
            .catch(error => console.log(error));
    }, []);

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
                <ProtectedRoute role="student">
                    <Header />
                    <StudentDashboard />
                </ProtectedRoute>
            } />

            <Route path="/student/lessons" element={
                <ProtectedRoute role="student">
                    <Header />
                    <AvailableLessons />
                </ProtectedRoute>
            } />

            <Route path="/student/bookings" element={
                <ProtectedRoute role="student">
                    <Header />
                    <MyBookings />
                </ProtectedRoute>
            } />

            <Route path="/student/ai" element={
                <ProtectedRoute role="student">
                    <Header />
                    <AiAssistant />
                </ProtectedRoute>
            } />

            <Route path="/student/profile" element={
                <ProtectedRoute role="student">
                    <Header />
                    <StudentProfile />
                </ProtectedRoute>
            } />

            <Route path="/instructor/dashboard" element={
                <ProtectedRoute role="instructor">
                    <Header />
                    <InstructorDashboard />
                </ProtectedRoute>
            } />

            <Route path="/instructor/lessons" element={
                <ProtectedRoute role="instructor">
                    <Header />
                    <ManageLessons />
                </ProtectedRoute>
            } />

            <Route path="/instructor/bookings" element={
                <ProtectedRoute role="instructor">
                    <Header />
                    <ManageBookings />
                </ProtectedRoute>
            } />

            <Route path="/instructor/students" element={
                <ProtectedRoute role="instructor">
                    <Header />
                    <ManageStudents />
                </ProtectedRoute>
            } />

            <Route path="/instructor/profile" element={
                <ProtectedRoute role="instructor">
                    <Header />
                    <InstructorProfile />
                </ProtectedRoute>
            } />
        </Routes>
    );
}

export default App;