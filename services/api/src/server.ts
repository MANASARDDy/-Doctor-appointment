import "dotenv/config";
import { createApp } from "./app";

if (process.env.NODE_ENV === "production" && !process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET must be configured in production.");
}

const port = Number(process.env.PORT || 4000);
createApp().listen(port, () => {
  console.log(`Doctor booking API listening at http://localhost:${port}`);
  console.log("Using in-memory storage; all data is cleared when the server restarts.");
});
