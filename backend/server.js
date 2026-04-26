import express from "express";
import dotenv, { config } from "dotenv";
import path from "path";
import  connectDB  from "./config/db.js";
import productRoutes from "./routes/products.routes.js";

import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();

const app = express();

app.use(express.json());
const PORT = process.env.PORT || 5002;

const __dirname = path.resolve();

app.use("/api/products", productRoutes);

if(process.env.NODE_ENV === "production"){
  app.use(express.static(path.join(__dirname, "frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}

app.listen(PORT, () => {
  connectDB();
  console.log("Server started at http://localhost:" +PORT);
}); // created a port
// connectDB().then(() => {
//   app.listen(5002, () => {
//     console.log("Server started at http://localhost:5002");
//   });
// });
