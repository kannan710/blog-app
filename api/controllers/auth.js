import db from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = "jwt-secret";

export const register = (req, res) => {
    //CHECK THE EXISTANCE OF USER IN DB

    const { email, username, password } = req.body;
    const q = "SELECT * FROM users WHERE email = $1 OR username = $2";

    db.query(q, [email, username], (err, result) => {
        if (err) return res.json(err)
        if (result.rows.length) return res.status(409).json("User already exists!");

        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync(password, salt);

        const q = "INSERT INTO users (username, email, password) VALUES ($1, $2, $3)";
        const values = [username, email, hash];

        db.query(q, values, (err, result) => {
            if (err) return res.json(err)
            return res.status(200).json("User has been created");
        })
    })
}
export const login = (req, res) => {
    //CHECK USER
    const { username } = req.body;
    const q = "SELECT * FROM users WHERE username = $1";

    db.query(q, [username], (err, result) => {
        if (err) return res.json(err);
        if (result.rows.length === 0) return res.status(404).json("User not found");
        const userPassword = req.body.password;
        //CHECK PASSWORD
        const isPasswordCorrect = bcrypt.compareSync(userPassword, result.rows[0].password);

        if (!isPasswordCorrect) return res.status(400).json("Wrong username or password");

        //generate the web token for post authentication
        const token = jwt.sign({ id: result.rows[0].id }, JWT_SECRET, {expiresIn: "1h"});
        const { password, ...others } = result.rows[0];
        //cookiename | cookiedata | options
        res.cookie("access_token", token, { httpOnly: true, sameSite: "none", secure: true }).status(200).json(others);
    })
}

export const logout = (req, res) => {
    res.clearCookie("access_token", {
        sameSite: "none",
        secure: true,
        httpOnly: true,
        path: "/",
    }).status(200).json("user has been logged out");
}