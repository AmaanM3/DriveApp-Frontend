const BASE_URL = "/api";

// Token and Storage

function getStoredValue(key) {
    return sessionStorage.getItem(key) || localStorage.getItem(key);
}

export const getToken = () => getStoredValue("token");
export const getRole = () => getStoredValue("role");

export function decodeToken(token) {
    if (!token) return null;

    try {
        const parts = token.split(".");
        if (parts.length !== 3) return null;

        const base64 = parts[1].replaceAll("-", "+").replaceAll("_", "/");

        return JSON.parse(atob(base64));
    } catch {
        return null;
    }
}

export function getTokenExpiration(token = getToken()) {
    const payload = decodeToken(token);
    return Number.isFinite(payload?.exp) ? payload.exp * 1000 : null;
}

export function isTokenExpired(token = getToken()) {
    const expiration = getTokenExpiration(token);
    return expiration === null || expiration <= Date.now();
}

export function getUserId() {
    const userId = Number(decodeToken(getToken())?.sub);
    return Number.isSafeInteger(userId) && userId > 0 ? userId : null;
}

export function logout() {
    [localStorage, sessionStorage].forEach(storage => {
        storage.removeItem("token");
        storage.removeItem("role");
    });
}

export function expireSession() {
    logout();
    window.dispatchEvent(new Event("auth:expired"));
}

// Centralized API

async function apiRequest(endpoint, {
    method = "GET",
    body,
    authenticated = true,
    errorMessage = "Der opstod en serverfejl"
} = {}) {
    const headers = {};
    const token = authenticated ? getToken() : null;

    if (authenticated) {
        if (!token || isTokenExpired(token)) {
            expireSession();
            throw new Error("Din session er udløbet. Log ind igen.");
        }

        headers.Authorization = `Bearer ${token}`;
    }

    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        method,
        headers,
        ...(body !== undefined && { body: JSON.stringify(body) })
    });

    if (authenticated && response.status === 401) {
        if (getToken() === token) expireSession();
        throw new Error("Din session er udløbet eller ugyldig. Log ind igen.");
    }

    if (authenticated && response.status === 403) {
        throw new Error("Du har ikke adgang til denne handling.");
    }

    if (!response.ok) {
        throw new Error(errorMessage);
    }

    if (response.status === 204 || method === "DELETE") {
        return null;
    }

    return response.json();
}

// HTTP methods

const get = (endpoint, errorMessage, authenticated = true) =>
    apiRequest(endpoint, { errorMessage, authenticated });

const post = (endpoint, body, errorMessage, authenticated = true) =>
    apiRequest(endpoint, { method: "POST", body, errorMessage, authenticated });

const put = (endpoint, body, errorMessage) =>
    apiRequest(endpoint, { method: "PUT", body, errorMessage });

const remove = (endpoint, errorMessage) =>
    apiRequest(endpoint, { method: "DELETE", errorMessage });

// Health

export const getHealth = () =>
    get("/health", "Backend svarer ikke", false);

// Authentication

export async function login(email, password, role, rememberMe = true) {
    const endpoint = role === "student"
        ? "/students/login"
        : "/instructors/login";

    const data = await post(
        endpoint,
        { email, password },
        "Forkert login eller serverfejl",
        false
    );

    if (!data.token || isTokenExpired(data.token)) {
        throw new Error("Serveren returnerede et ugyldigt eller udløbet token.");
    }

    logout();

    const storage = rememberMe ? localStorage : sessionStorage;

    storage.setItem("token", data.token);
    storage.setItem("role", role);

    return data;
}

export const registerStudent = student =>
    post("/students", student, "Kunne ikke oprette bruger", false);

// Lessons

export const getAvailableLessons = () =>
    get("/lessons/available", "Kunne ikke hente køretimer");

export const getLessons = () =>
    get("/lessons", "Kunne ikke hente køretimer");

export const createLesson = lesson =>
    post("/lessons", lesson, "Kunne ikke oprette køretime");

export const updateLesson = (id, lesson) =>
    put(`/lessons/${id}`, lesson, "Kunne ikke opdatere køretime");

export const deleteLesson = id =>
    remove(`/lessons/${id}`, "Kunne ikke slette køretime");

// Bookings

export const createBooking = booking =>
    post("/bookings", booking, "Kunne ikke gennemføre booking");

export const getBookings = () =>
    get("/bookings", "Kunne ikke hente bookinger");

export const getMyBookings = () =>
    get("/bookings/me", "Kunne ikke hente dine bookinger");

export const deleteBooking = id =>
    remove(`/bookings/${id}`, "Kunne ikke annullere booking");

// Students

export const getStudents = () =>
    get("/students", "Kunne ikke hente elever");

export const getStudent = id =>
    get(`/students/${id}`, "Kunne ikke hente elevprofil");

export const updateStudent = (id, student) =>
    put(`/students/${id}`, student, "Kunne ikke opdatere elevprofil");

export const deleteStudent = id =>
    remove(`/students/${id}`, "Kunne ikke slette eleven");

// Instructors

export const getInstructor = id =>
    get(`/instructors/${id}`, "Kunne ikke hente kørelærerprofil");

// AI Assistant

export const askAi = question =>
    post("/ai/driving-advice", { question }, "Kunne ikke få svar fra AI-assistenten");