import express from "express";
import authRoutes from "../src/routes/authRoutes"

const app = express();

app.use(express.json());

app.use("/auth", authRoutes);

const PORT = process.env.PORT || 3000;

app.get("/protected", (req, res) => {
  res.json({
    message: "This route is not actually protected 😂"
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
