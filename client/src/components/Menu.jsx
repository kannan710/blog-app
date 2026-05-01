import React, { useEffect, useState } from "react";
import img from "../images/bird_2.jpg";
import axios from "axios";
import { axiosInstance } from "../../utility/axiosInstance";

const Menu = ({cat}) => {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    const  fetchData = async() => {
      try {
        const res = await axiosInstance.get(`/api/posts/?cat=${cat}`)
        setPosts(res.data);
      }
      catch(err) {
        console.log(err);
      }
    };
    fetchData();
  }, [cat]);
    return <>
        <div className="menu">
            <h1>
                Other posts you may like
            </h1>
            {posts.map(post => (
                <div className="post" key={post.id}>
                    <img src={"../upload/"+post.img} alt="img" />
                    <h2>{post.title}</h2>
                    <button>Read More</button>
                </div>
            ))}
        </div>
    </>
}

export default Menu;