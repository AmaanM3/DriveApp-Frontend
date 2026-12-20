const BASE_URL = "/api";

// ====================
// Token and Storage
// ====================

export function getToken() {
    return sessionStorage.getItem("token") || localStorage.getItem("token");
}

export function getRole() {
    return sessionStorage.getItem("role") || localStorage.getItem("role");
}

export function decodeToken(token) {
    if (!token) return null;

    try {
        const parts = token.split(".");

        if (parts.length !== 3) return null;

        const base64 = parts[1]
            .replace(/-/g, "+")
            .replace(/_/g, "/");

        const padded = base64.padEnd(
            Math.ceil(base64.length / 4) * 4,
            "="
        );

        const bytes = Uint8Array.from(
            atob(padded),
            character => character.charCodeAt(0)
        );

        return JSON.parse(new TextDecoder().decode(bytes));
    } catch {
        return null;
    }
}

export function getTokenExpiration(token = getToken()) {
    const payload = decodeToken(token);

    if (!payload || !Number.isFinite(payload.exp)) return null;

    return payload.exp * 1000;
}

export function isTokenExpired(token = getToken()) {
    const expiration = getTokenExpiration(token);

    return expiration === null || expiration <= Date.now();
}

export function getUserId() {
    const payload = decodeToken(getToken());

    if (!payload) return null;

    const userId = Number(payload.sub);

    return Number.isSafeInteger(userId) && userId > 0
        ? userId
        : null;
}

export function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("role");
}

export function expireSession() {
    logout();
    window.dispatchEvent(new Event("auth:expired"));
}

// ====================
// Centralized API
// ====================

async function apiRequest(
    endpoint,
    {
        method = "GET",
        body,
        authenticated = true,
        errorMessage = "Der opstod en serverfejl"
    } = {}
) {
    const headers = {};
    let token = null;

    if (authenticated) {
        token = getToken();

        if (!token || isTokenExpired(token)) {
            expireSession();

            throw new Error(
                "Din session er udløbet. Log ind igen."
            );
        }

        headers.Authorization = `Bearer ${token}`;
    }

    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        method,
        headers,
        ...(body !== undefined && {
            body: JSON.stringify(body)
        })
    });

    if (authenticated && response.status === 401) {
        if (getToken() === token) {
            expireSession();
        }

        throw new Error(
            "Din session er udløbet eller ugyldig. Log ind igen."
        );
    }

    if (authenticated && response.status === 403) {
        throw new Error(
            "Du har ikke adgang til denne handling."
        );
    }

    if (!response.ok) {
        throw new Error(errorMessage);
    }

    if (response.status === 204 || method === "DELETE") {
        return null;
    }

    return response.json();
}

// ====================
// Health
// ====================

export async function getHealth() {
    return apiRequest("/health", {
        authenticated: false,
        errorMessage: "Backend svarer ikke"
    });
}

// ====================
// Authentication
// ====================

export async function login(
    email,
    password,
    role,
    rememberMe = true
) {
    const endpoint = role === "student"
        ? "/students/login"
        : "/instructors/login";

    const data = await apiRequest(endpoint, {
        method: "POST",
        body: { email, password },
        authenticated: false,
        errorMessage: "Forkert login eller serverfejl"
    });

    if (!data.token || isTokenExpired(data.token)) {
        throw new Error(
            "Serveren returnerede et ugyldigt eller udløbet token."
        );
    }

    logout();

    const storage = rememberMe
        ? localStorage
        : sessionStorage;

    storage.setItem("token", data.token);
    storage.setItem("role", role);

    return data;
}

export async function registerStudent(student) {
    return apiRequest("/students", {
        method: "POST",
        body: student,
        authenticated: false,
        errorMessage: "Kunne ikke oprette bruger"
    });
}

// ====================
// Lessons
// ====================

export async function getAvailableLessons() {
    return apiRequest("/lessons/available", {
        errorMessage: "Kunne ikke hente køretimer"
    });
}

export async function getLessons() {
    return apiRequest("/lessons", {
        errorMessage: "Kunne ikke hente køretimer"
    });
}

export async function createLesson(lesson) {
    return apiRequest("/lessons", {
        method: "POST",
        body: lesson,
        errorMessage: "Kunne ikke oprette køretime"
    });
}

export async function updateLesson(id, lesson) {
    return apiRequest(`/lessons/${id}`, {
        method: "PUT",
        body: lesson,
        errorMessage: "Kunne ikke opdatere køretime"
    });
}

export async function deleteLesson(id) {
    return apiRequest(`/lessons/${id}`, {
        method: "DELETE",
        errorMessage: "Kunne ikke slette køretime"
    });
}

// ====================
// Bookings
// ====================

export async function createBooking(booking) {
    return apiRequest("/bookings", {
        method: "POST",
        body: booking,
        errorMessage: "Kunne ikke gennemføre booking"
    });
}

export async function getBookings() {
    return apiRequest("/bookings", {
        errorMessage: "Kunne ikke hente bookinger"
    });
}

export async function getMyBookings() {
    return apiRequest("/bookings/me", {
        errorMessage: "Kunne ikke hente dine bookinger"
    });
}

export async function deleteBooking(id) {
    return apiRequest(`/bookings/${id}`, {
        method: "DELETE",
        errorMessage: "Kunne ikke annullere booking"
    });
}

// ====================
// Students
// ====================

export async function getStudents() {
    return apiRequest("/students", {
        errorMessage: "Kunne ikke hente elever"
    });
}

export async function getStudent(id) {
    return apiRequest(`/students/${id}`, {
        errorMessage: "Kunne ikke hente elevprofil"
    });
}

export async function updateStudent(id, student) {
    return apiRequest(`/students/${id}`, {
        method: "PUT",
        body: student,
        errorMessage: "Kunne ikke opdatere elevprofil"
    });
}

export async function deleteStudent(id) {
    return apiRequest(`/students/${id}`, {
        method: "DELETE",
        errorMessage: "Kunne ikke slette eleven"
    });
}

// ====================
// Instructors
// ====================

export async function getInstructor(id) {
    return apiRequest(`/instructors/${id}`, {
        errorMessage: "Kunne ikke hente kørelærerprofil"
    });
}

export async function updateInstructor(id, instructor) {
    return apiRequest(`/instructors/${id}`, {
        method: "PUT",
        body: instructor,
        errorMessage: "Kunne ikke opdatere kørelærerprofil"
    });
}

// ====================
// AI Assistant
// ====================

export async function askAi(question) {
    return apiRequest("/ai/driving-advice", {
        method: "POST",
        body: { question },
        errorMessage: "Kunne ikke få svar fra AI-assistenten"
    });
}