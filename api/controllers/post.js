import db from "../db.js";
import jwt from "jsonwebtoken";
import fs from "node:fs/promises"

import path from "path"
import { fileURLToPath } from "url"

const JWT_SECRET = "jwt-secret";

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const __uploadfol = path.join(__dirname, "..", "..", "\\client\\upload")


export const getPosts = (req, res) => {
    const q = req.query.cat ? "SELECT * FROM posts WHERE cat = $1" : "SELECT * FROM posts";
    db.query(q,req.query.cat ? [req.query.cat] : [], (err, result) => {
        if(err) return res.status(500).send(err);
    
        return res.status(200).json(result.rows);
    })
}
export const getPost = (req, res) => {
    const q = "SELECT posts.id, username, title, post_desc, posts.img , users.img AS userImg , cat, date FROM users JOIN posts ON users.id = posts.uid WHERE posts.id = $1";

    db.query(q, [req.params.id], (err, result) => {
        if(err) return res.status(500).json(err);

        return res.status(200).json(result.rows[0]);
    })

}
export const addPost = (req, res) => {
    const token = req.cookies.access_token;
    if(!token) return res.status(401).json("Not authenticated");

    jwt.verify(token, JWT_SECRET, (err, userInfo) => {
        if(err) return res.status(403).json("Token is not valid!");

        const {title, desc, img, cat, date} = req.body;

        const q = "INSERT INTO posts (title, post_desc, img, cat, uid, date) VALUES ($1, $2, $3, $4, $5, $6)";
        const values = [
            title, desc, img, cat, userInfo.id, date
        ];
        db.query(q, values, (err, result) => {
            if(err) return res.status(500).json(err);
            return res.json("post has been created");
        })
    })
}
export const deletePost = (req, res) => {
    const token = req.cookies.access_token;
    if(!token) return res.status(401).json("Not authenticated");

    jwt.verify(token, JWT_SECRET, (err, userInfo) => {
        if(err) return res.status(403).json("Token is not valid!");

        const postId = req.params.id;
        const filename = req.params.filename;

        const q = "DELETE FROM posts WHERE id = $1 AND uid = $2";
        //if uid is not in our webtoken then we are not allowed to delete this post
        db.query(q, [postId, userInfo.id], (err, result) => {
            if(err) return res.status(403).json("You can delete only your post");
            
            if(filename)
                fs.unlink(`${__uploadfol}\\${filename}`, (err) => console.log(err))

            return res.status(200).json("Post has been deleted");
        })
    })
}
export const updatePost = (req, res) => {
    const token = req.cookies.access_token;
    if(!token) return res.status(401).json("Not authenticated");
    console.log("it works");
    const postId = req.params.id;

    jwt.verify(token, JWT_SECRET, (err, userInfo) => {
        if(err) return res.status(403).json("Token is not valid!");
        
        const {title, desc, img, cat} = req.body;
        
        const q = 
            "UPDATE posts SET title = $1, post_desc = $2, img = $3, cat = $4 WHERE id = $5 AND uid = $6";

        
        const values = [
            title, desc, img, cat, postId, userInfo.id
        ];
        db.query(q, values, (err, result) => {
            if(err) return res.json(500).json(err);
            return res.json("post has been updated");
        })
    })
}