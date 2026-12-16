import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  appType: "mpa",
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        tools: fileURLToPath(new URL("./tools.html", import.meta.url)),
        "examples": fileURLToPath(new URL("./examples.html", import.meta.url)),
        "services": fileURLToPath(new URL("./services.html", import.meta.url)),
        "projects": fileURLToPath(new URL("./projects.html", import.meta.url)),
        "blog": fileURLToPath(new URL("./blog.html", import.meta.url)),
        "contact": fileURLToPath(new URL("./contact.html", import.meta.url)),
        "demo-travel": fileURLToPath(new URL("./demo-travel.html", import.meta.url)),
        "demo-home": fileURLToPath(new URL("./demo-home.html", import.meta.url)),
        "demo-wellness": fileURLToPath(new URL("./demo-wellness.html", import.meta.url)),
      },
    },
  },
});
