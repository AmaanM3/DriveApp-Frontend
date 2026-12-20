import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => ({
    plugins: [react()],
    server: {
        proxy: {
            "/api": {
                target: mode === "local"
                    ? "http://localhost:7070"
                    : "https://driveapp.website",
                changeOrigin: true,
            },
        },
    },
}));