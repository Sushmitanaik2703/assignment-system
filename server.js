const express = require("express");
const connectDB = require("./config/db");
const logger = require("./middleware/logger");

const app = express();

connectDB();

app.use(express.json());
app.use(logger);

app.use("/api/assignments", require("./routes/assignmentRoutes"));
app.use("/api/submissions", require("./routes/submissionRoutes"));

app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});