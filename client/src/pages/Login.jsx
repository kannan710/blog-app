import React, {useContext, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import { AuthContext } from "../context/authContext";

const Login = () => {
    const [inputs, setInputs] = useState({
        username: "",
        password: ""
    });
    const [error, setError] = useState(null);
    const handleChange = (e) => {
        setInputs(prev => ({...prev, [e.target.name]:e.target.value}));
    }
    const navigate = useNavigate();
    const {login} = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            await login(inputs);
            navigate("/");
        }
        catch(err) {
            console.log(err)
            setError(err.response.data);
        }
    }
    return (
        <div className="auth">
            <h1>Login</h1>
            <form action="">
                <input type="text" placeholder="username" name="username" onChange={handleChange} required/>
                <input type="password" placeholder="password" name="password" onChange={handleChange} required/>
                <button onClick={handleSubmit}>Login</button>
                {error && <p>{error}!</p>}
                <span>Don't you have an accout? <Link to="/register">Register</Link></span>
            </form>
        </div>
    )
}

export default Login