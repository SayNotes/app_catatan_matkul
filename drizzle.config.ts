import { defineConfig } from "drizzle-kit";

// `npm run db:generate` setelah mengubah lib/db/schema.ts.
// Migrasi dijalankan otomatis saat aplikasi pertama kali membuka database.
export default defineConfig({
  dialect: "postgresql",
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
});
