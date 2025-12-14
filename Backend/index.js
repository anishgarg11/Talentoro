// Create Server
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import companyRoute from "./routes/company.route.js";
import jobRoute from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js";
import path from 'path'
// import contactRoutes from "./routes/contact.routes.js";
dotenv.config({});

const app = express();

const __dirname = path.resolve()

// Middleware
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));
app.use(cookieParser());

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

const PORT = process.env.PORT || 3000;

//api's
app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);
// app.use("/api/contact", contactRoutes);

app.use(express.static(path.join(__dirname, "/Frontend/dist")))
app.get(/.*/, (req, res) => {
  res.sendFile(path.resolve(__dirname, "Frontend", "dist", "index.html"))
});


app.listen(PORT, async () => {
  try {
    await connectDB();
    console.log("MongoDB Connected");
  } catch (error){
    console.log("MongoDB COnnection Failed", error);
  }
  console.log(`Server is Running at PORT: ${PORT}`);
});
