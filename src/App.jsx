import { useState, useEffect } from "react";
import { Routes, Route, Outlet, Navigate } from "react-router";
import { getHealth } from "./api/api";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import Header from "./components/Header/Header";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import StudentDashboard from "./pages/StudentDashboard/StudentDashboard";
import AvailableLessons from "./pages/AvailableLessons/AvailableLessons";
import MyBookings from "./pages/MyBookings/MyBookings";
import StudentProfile from "./pages/StudentProfile/StudentProfile";
import InstructorDashboard from "./pages/InstructorDashboard/InstructorDashboard";
import ManageLessons from "./pages/ManageLessons/ManageLessons";
import ManageBookings from "./pages/ManageBookings/ManageBookings";
import ManageStudents from "./pages/ManageStudents/ManageStudents";
import InstructorProfile from "./pages/InstructorProfile/InstructorProfile";
import NotFound from "./pages/NotFound/NotFound";

function App() {
    const [theme, setTheme] = useState(() =>
        localStorage.getItem("theme") === "light" ? "light" : "dark"
    );

    function toggleTheme() {
        setTheme(previous => previous === "dark" ? "light" : "dark");
    }

    useEffect(() => {
        document.body.classList.toggle("light-mode", theme === "light");
        localStorage.setItem("theme", theme);
    }, [theme]);

    useEffect(() => {
        getHealth()
            .then(data => console.log("Backend:", data))
            .catch(error => console.log(error));
    }, []);

    return (
        <Routes>
            {/* Public Routes */}

            <Route path="/" element={
                <>
                    <Header theme={theme} toggleTheme={toggleTheme} />
                    <Home />
                </>
            } />

            <Route element={
                <>
                    <Header simple theme={theme} toggleTheme={toggleTheme} />
                    <Outlet />
                </>
            }>
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
            </Route>

            {/* Student Routes */}

            <Route path="/student" element={
                <ProtectedRoute role="student">
                    <Header theme={theme} toggleTheme={toggleTheme} />
                    <Outlet />
                </ProtectedRoute>
            }>
                <Route index element={<Navigate to="dashboard" replace />} />

                <Route path="dashboard" element={<StudentDashboard />} />
                <Route path="lessons" element={<AvailableLessons />} />
                <Route path="bookings" element={<MyBookings />} />
                <Route path="profile" element={<StudentProfile />} />
            </Route>

            {/* Instructor Routes */}

            <Route path="/instructor" element={
                <ProtectedRoute role="instructor">
                    <Header theme={theme} toggleTheme={toggleTheme} />
                    <Outlet />
                </ProtectedRoute>
            }>
                <Route index element={<Navigate to="dashboard" replace />} />

                <Route path="dashboard" element={<InstructorDashboard />} />
                <Route path="lessons" element={<ManageLessons />} />
                <Route path="lessons/:lessonId" element={<ManageLessons />} />
                <Route path="bookings" element={<ManageBookings />} />
                <Route path="students" element={<ManageStudents />} />
                <Route path="profile" element={<InstructorProfile />} />
            </Route>

            {/* 404 Not Found */}

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default App;