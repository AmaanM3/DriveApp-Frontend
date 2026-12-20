import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import {
    getToken,
    getRole,
    logout,
    isTokenExpired,
    getTokenExpiration,
    expireSession
} from "../api/api";

export function AuthProvider({ children }) {
    const [token, setToken] = useState(() => {
        const storedToken = getToken();

        return isTokenExpired(storedToken)
            ? null
            : storedToken;
    });

    const [role, setRole] = useState(() => {
        return isTokenExpired(getToken())
            ? null
            : getRole();
    });

    function handleLogin() {
        setToken(getToken());
        setRole(getRole());
    }

    function handleLogout() {
        logout();
        setToken(null);
        setRole(null);
    }

    useEffect(() => {
        function handleExpiredSession() {
            setToken(null);
            setRole(null);
        }

        window.addEventListener(
            "auth:expired",
            handleExpiredSession
        );

        return () => {
            window.removeEventListener(
                "auth:expired",
                handleExpiredSession
            );
        };
    }, []);

    useEffect(() => {
        if (!token) {
            if (getToken() && isTokenExpired(getToken())) {
                logout();
            }

            return;
        }

        let timeout;

        function checkExpiration() {
            clearTimeout(timeout);

            if (getToken() !== token) {
                return;
            }

            const expiration = getTokenExpiration(token);

            if (expiration === null || expiration <= Date.now()) {
                expireSession();
                return;
            }

            const remainingTime = expiration - Date.now();

            timeout = setTimeout(
                checkExpiration,
                Math.min(remainingTime, 2147483647)
            );
        }

        checkExpiration();

        window.addEventListener("focus", checkExpiration);

        return () => {
            clearTimeout(timeout);

            window.removeEventListener(
                "focus",
                checkExpiration
            );
        };
    }, [token]);

    return (
        <AuthContext.Provider
            value={{
                token,
                role,
                handleLogin,
                handleLogout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}