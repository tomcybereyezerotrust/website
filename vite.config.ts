import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "/" is correct for a custom domain (www.cybereyeaw.com).
// To test at https://USERNAME.github.io/REPO/ instead, set BASE_PATH=/REPO/
export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  plugins: [react()],
});
