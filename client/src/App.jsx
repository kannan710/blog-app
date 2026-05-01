import React from "react";
import { Route, Routes, Outlet, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Single from "./pages/Single";
import Write from "./pages/Write";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./style.scss";

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  return (
    <div className="app">
      <div className="container">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route path="/" element={<IsAuthenticated><Home /></IsAuthenticated>} />
            <Route path="/post/:id" element={<IsAuthenticated><Single /></IsAuthenticated>} />
            <Route path="/write" element={<IsAuthenticated><Write /></IsAuthenticated>} />
          </Route>
          <Route path="/Login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

const IsAuthenticated = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return user ? children : <Navigate to="/login" replace/>;
};
