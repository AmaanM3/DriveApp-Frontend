const BASE_URL = "https://driveapp.website/api";

export async function getHealth() {
    const response = await fetch(`${BASE_URL}/health`);

    if (!response.ok) {
        throw new Error("Backend svarer ikke");
    }

    return response.json();
}

export async function login(email, password, role) {
    const endpoint = role === "student"
        ? "/students/login"
        : "/instructors/login";

    const response = await fetch(BASE_URL + endpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
        throw new Error("Forkert login eller serverfejl");
    }

    const data = await response.json();

    localStorage.setItem("token", data.token);
    localStorage.setItem("role", role);

    return data;
}

export function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
}

export async function registerStudent(student) {
    const response = await fetch(`${BASE_URL}/students`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    if (!response.ok) {
        throw new Error("Kunne ikke oprette bruger");
    }

    return response.json();
}

export async function getAvailableLessons() {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/lessons/available`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error("Kunne ikke hente køretimer");
    }

    return response.json();
}

export async function createBooking(booking) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/bookings`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(booking)
    });

    if (!response.ok) {
        throw new Error("Kunne ikke gennemføre booking");
    }

    return response.json();
}

export function getUserId() {
    const token = localStorage.getItem("token");

    if (!token) {
        return null;
    }

    const payload = JSON.parse(
        atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))
    );

    return Number(payload.sub);
}