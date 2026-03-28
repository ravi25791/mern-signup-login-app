import React, { useState } from "react";
import "./signin.css";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { handleError, handleSuccess } from "../utils.js";

const Login = () => {
  const users = {
    email: "",
    password: "",
  };

  const [user, setUser] = useState(users);
  const navigation = useNavigate();

  const handleInput = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
    console.log(user);
  };

  const handleInputForm = async (e) => {
    e.preventDefault();
    const { email, password } = user;
    if (!email || !password) {
      return handleError("All field are Required");
    }

    try {
      const response = await axios.post(
        "http://localhost:8000/auth/login",
        user,
      );
      const { success, message, error, name, jwtToken } = response.data;
      console.log(response);

      if (success) {
        handleSuccess(message);
        localStorage.setItem("token", jwtToken);
        localStorage.setItem("loggedInUser", name);
        
        setTimeout(() => {
          navigation("/home");
        }, 1000);
      } else if (error) {
        const details = error?.details?.[0]?.message || "Something went wrong";
        handleError(details);
      } else if (!success) {
        handleError(message);
      }
    } catch (error) {
      handleError(error.response?.data?.message || error.message);
    }
  };

  
  return (
    <div className="signin_container">
      <div className="signin_box">
        <h3>Login</h3>
        <form onSubmit={handleInputForm} >
          <div className="form_group">
            <label htmlFor="email">Email</label>
            <input
              onChange={handleInput}
              type="email"
              placeholder="Enter Email"
              id="email"
              name="email"
              autoComplete="off"
              value={user.email}
            ></input>
          </div>

          <div className="form_group">
            <label htmlFor="password">Password</label>
            <input
              onChange={handleInput}
              type="password"
              placeholder="Enter Password"
              id="password"
              name="password"
              autoComplete="off"
              value={user.password}
            ></input>
          </div>

          <div className="form_group">
            <button type="submit">Log In</button>
          </div>
        </form>
        <span>
          If you have not an account ? <Link to="/signin">Sign Up</Link>{" "}
        </span>
        <ToastContainer />
      </div>
    </div>
  );
};

export default Login;
