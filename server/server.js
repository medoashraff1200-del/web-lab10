const mongoose = require("mongoose");
const app = require("./app");

// Both values come from environment variables, never hard-coded.
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

async function connectDB() {
  if (!MONGO_URI) {
    console.warn("MONGO_URI is not set: /api/todos will return 503");
    return;
  }
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error(`MongoDB connection failed: ${err.message}. Retrying in 5s`);
    setTimeout(connectDB, 5000);
  }
}

// 0.0.0.0 makes the app reachable from outside the container.
app.listen(PORT, "0.0.0.0", () => console.log(`Listening on ${PORT}`));
connectDB();
