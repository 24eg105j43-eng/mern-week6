import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);


import "dotenv/config";
import exp from "express";
import { connect } from "mongoose";
import cors from "cors";
import { empRoute } from "./APIs/empApp.js";
const app = exp();
//add cors middleware
app.use(
  cors({
    origin: [
      "https://mern-week6.vercel.app",
      "https://mern-week6-j83j62yhe-24eg105j43-engs-projects.vercel.app",
      "https://mern-week6-bpf5om0fl-24eg105j43-engs-projects.vercel.app",
      "http://localhost:5173"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  })
);
//body parser middleware
app.use(exp.json());
//emp api middleware
app.use("/emp-api", empRoute);

//DB connection
const connectDB = async () => {
  try {
    await connect(process.env.DB_URL);
    console.log("DB connected");
    app.listen(4000, () => console.log("server listening on port 4000.."));
  } catch (err) {
    console.log("err in DB connection", err.message);
  }
};

connectDB();

//error handling middleware
app.use((err, req, res, next) => {
  console.log("err in middleware:", err.message);

  res.status(err.status || 500).json({
    message: "error",
    reason: err.message,
  });
});