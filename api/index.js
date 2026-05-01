import express, { urlencoded } from  "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import postRoutes from "./routes/posts.js";
import authRoutes from "./routes/auth.js";
// import usersRoutes from "./routes/users.js";
import multer from "multer";

const app = express();
const port = 3000;


app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, '../client/upload/');
    },
    filename: function(req, file, cb) {
        cb(null, Date.now()+file.originalname)
    }
})
    
const upload = multer({storage});
app.post("/upload", upload.single('file'), function(req, res) {
    const file = req.file;
    res.status(200).json(file.filename);
})
app.use("/api/posts", postRoutes);
app.use("/api/auth", authRoutes);
// app.use("/api/users", usersRoutes);

app.listen(port, () => {
    console.log(`server running on ${port}`);
})