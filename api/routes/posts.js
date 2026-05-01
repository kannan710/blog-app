import express from "express";
import { addPost, deletePost, getPost, getPosts, updatePost } from "../controllers/post.js";
import jwt from "jsonwebtoken"

const JWT_SECRET = "jwt-secret";

const router = express.Router(); //create routes outside the main js

const protect = (req, res, next) => {
    let token = req.cookies.access_token;

    if(!token)
        return res.status(401).json({message: "Not authorized, no token"});

    try {
        jwt.verify(token, JWT_SECRET);
        next();
    }
    catch(err) {
        res.status(401).json({message: "Not authorized, failed token"})
    }
}

router.get("/", protect,  getPosts);
router.get("/:id", protect,  getPost);
router.post("/", protect, addPost);
router.delete("/:id/:filename", protect, deletePost);
router.put("/:id",protect,  updatePost);

export default router;