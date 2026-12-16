const BASE_URL = "/api";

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

export async function getLessons() {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/lessons`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error("Kunne ikke hente køretimer");
    }

    return response.json();
}

export async function createLesson(lesson) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/lessons`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(lesson)
    });

    if (!response.ok) {
        throw new Error("Kunne ikke oprette køretime");
    }

    return response.json();
}

export async function updateLesson(id, lesson) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/lessons/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(lesson)
    });

    if (!response.ok) {
        throw new Error("Kunne ikke opdatere køretime");
    }

    return response.json();
}

export async function deleteLesson(id) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/lessons/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error("Kunne ikke slette køretime");
    }
}

export async function getBookings() {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/bookings`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error("Kunne ikke hente bookinger");
    }

    return response.json();
}

export async function getMyBookings() {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/bookings/me`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error("Kunne ikke hente dine bookinger");
    }

    return response.json();
}

export async function deleteBooking(id) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/bookings/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error("Kunne ikke annullere booking");
    }
}

export async function getStudents() {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/students`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error("Kunne ikke hente elever");
    }

    return response.json();
}

export async function getStudent(id) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/students/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error("Kunne ikke hente elevprofil");
    }

    return response.json();
}

export async function updateStudent(id, student) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/students/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(student)
    });

    if (!response.ok) {
        throw new Error("Kunne ikke opdatere elevprofil");
    }

    return response.json();
}

export async function getInstructor(id) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/instructors/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error("Kunne ikke hente kørelærerprofil");
    }

    return response.json();
}

export async function askAi(question) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${BASE_URL}/ai/driving-advice`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ question })
    });

    if (!response.ok) {
        throw new Error("Kunne ikke få svar fra AI-assistenten");
    }

    return response.json();
}