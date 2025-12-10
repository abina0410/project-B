const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
console.log("JWT SECRET:",
  process.env.JWT_SECRET);
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/uploads',
express.static('uploads'));

app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

app.use("/auth", require("./routes/authRoutes"));
app.use("/books", require("./routes/bookRoutes"));
app.use("/rentals", require("./routes/rentalRoutes"));
app.use("/profile",require("./routes/profileRoutes"));
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});