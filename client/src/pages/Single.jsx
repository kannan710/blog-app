import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import moment from "moment";
import Menu from "../components/Menu";
import img from "../images/bird_2.jpg";
import Edit from "../images/EDIT.png";
import Delete from "../images/DELETE.png";
import { AuthContext } from "../context/authContext";
import axios from "axios";
import { axiosInstance } from "../../utility/axiosInstance";

const Single = () => {
  const [post, setPost] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();
  const postId = location.pathname.split("/")[2];
  const { currentUser } = useContext(AuthContext);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axiosInstance.get(`/api/posts/${postId}`)
        setPost(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, [postId]);
  const handleDelete = async () => {
    try {
      await axiosInstance.delete(`/api/posts/${postId}/${post?.img}`)
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  }
  const getText = (html) => {
    const doc = new DOMParser().parseFromString(html, 'text/html')
    return doc.body.textContent
  }
  return (
    <div className="single">
      <div className="content">
        <img src={"../upload/"+post?.img} alt="image" />
        <div className="user">
          {post.img && <img src={post.userImg} alt="user-img" />}
          <div className="info">
            <span>{post.username}</span>
            <p>Posted {moment(post.date).fromNow()}</p>
          </div>
          {currentUser.username === post.username && (
            <div className="edit">
              <Link to={`/write?edit=${postId}`} state={post}>
                <img src={Edit} alt="edit-img" />
              </Link>
              <img src={Delete} onClick={handleDelete} alt="delete-img" />
            </div>
          )}
        </div>
        <h1>{post.title}</h1>
        <p>{getText(post.post_desc)}</p>
      </div>
      <Menu cat={post.cat}></Menu>
    </div>
  );
};
export default Single;
