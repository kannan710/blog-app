import React from "react";
import Logo from "../images/bird_2.jpg"

const Footer = () => {
    return (
        <footer>
            <img src={Logo} alt=""/>
            <span>
                Made with 🤍 and <b>React.js</b>
            </span>
        </footer>
    )
}

export default Footer