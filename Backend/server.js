import express from "express";
import cors from "cors";
import "dotenv/config";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js"

const app = express();
const port = 8080;

app.use(express.json());
app.use(cors());app.use(cors({
  origin: "https://claritygpt-ai-chatbot-app-production-fdc3.up.railway.app",
  credentials: true
}));

app.use("/api",chatRoutes)

app.listen(port, () => {
  console.log(`Server is starting at ${port}`);
  connectDb();
});

const connectDb = async()=>{
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected With Database")
  } catch (error) {
    console.log("Failed to Connect Database", error)
  }
}

app.post("/test", async (req, res) => {
  
});
