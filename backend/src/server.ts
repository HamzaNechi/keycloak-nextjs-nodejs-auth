
import express from "express";
import cors from "cors";
import { authenticate } from "./middlewares/auth.middleware.js";



const app = express();

app.use(cors());
app.use(express.json());




app.get("/api/profile", authenticate, (req, res) => {
  res.json({
    message: "Authenticated successfully",
    user: res.locals.user
  });
});



app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Backend is running"
  });
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
