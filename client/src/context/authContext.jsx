import axios from "axios";
import { createContext, useEffect, useState } from "react";
import {useNavigate} from "react-router-dom"

import {axiosInstance} from "../../utility/axiosInstance"

export const AuthContext = createContext();

export const AuthContextProvider = ({children}) => {
    const [currentUser, setCurrentUser] = useState(JSON.parse(localStorage.getItem("user")) || null);
    const navigate = useNavigate();

    const login = async(inputs) => {
        const res = await axiosInstance.post("/api/auth/login", inputs);
        setCurrentUser(res.data);
    }
    const logout = async() => {
        await axiosInstance.post("/api/auth/logout")
        navigate("/login");
        setCurrentUser(null);
    }
    useEffect(() => {
        localStorage.setItem("user", JSON.stringify(currentUser));
    }, [currentUser]);

    return (
        <AuthContext.Provider value={{currentUser, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}