import { app } from "./app.js";
import { connectDB } from "./config/db.js";
import { startDailySummary } from "./services/notify.js";

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "127.0.0.1";

try {
  await connectDB();
  app.listen(PORT, HOST, (error) => {
    if (error) throw error;
    console.log(`Server chal raha hai: http://localhost:${PORT}`);
    startDailySummary();
  });
} catch (error) {
  console.error("Start nahi hua:", error.message);
  process.exit(1);
}
