import axios from "axios";

const BASE_URL = "http://localhost:3000";

export const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
    },
    withCredentials: true
})

axiosInstance.interceptors.request.use(config => {
    return config
}, err => (Promise.reject(err)))

axiosInstance.interceptors.response.use(response => (response), 
    err => {
        if(err.response) {
            if(err.response.status === 401)
                window.location.href = "/login"
            else if(err.response.status === 500) {
                console.error("Server error. Please try again later.")
            }
        }
        else if(err.code === "ECONNABORTED") {
            console.error("Request timeout. Please try again.")
        }

        return Promise.reject(err)
    }
)