import { app } from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 3000;

try {
  await connectDB();
  app.listen(PORT, (error) => {
    if (error) throw error;
    console.log(`Server chal raha hai: http://localhost:${PORT}`);
  });
} catch (error) {
  console.error("Start nahi hua:", error.message);
  process.exit(1);
}
