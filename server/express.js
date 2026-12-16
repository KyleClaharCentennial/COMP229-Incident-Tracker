import express from "express";
import compress from "compression";
import cors from "cors";
import helmet from "helmet";
import incidentRoutes from "./routes/incident.routes.js";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(express.json());                              // 1. parse JSON bodies
app.use(express.urlencoded({ extended: true }));      // 2. parse form bodies
app.use(cookieParser());                              // read the sign-in cookie
app.use(compress());                                  // 3. compress responses
app.use(cors());                                      // 4. allow requests from the React app (CORS)
app.use(helmet());                                    // 5. add security headers
app.use("/", incidentRoutes);                         // 6. routes AFTER middleware
app.use("/", userRoutes);
app.use("/", authRoutes);



app.use((err, req, res, next) => {
  if (err.name === "UnauthorizedError") {
    res.status(401).json({ error: err.name + ": " + err.message });
  } else if (err) {
    res.status(400).json({ error: err.name + ": " + err.message });
    console.log(err);
  }
});

export default app;