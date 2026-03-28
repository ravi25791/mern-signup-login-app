import React, { useState } from "react";
import "./signin.css";
import { Link, useNavigate } from "react-router";
import axios from "axios"
import { ToastContainer, toast } from "react-toastify";
import { handleError, handleSuccess } from "../utils.js";

const SignIn = () => {

  const users = {
    name:"",
    email:"",
    password:""
  }

  const [user,setUser] = useState(users)
  const navigation = useNavigate()

  const handleInput = (e)=>{
    const {name,value} = e.target;
    setUser({ ...user, [name]:value})
    console.log(user)
  }

  const handleInputForm =async (e)=>{
    e.preventDefault()
    const {name, email, password} = user;
    if(!name || !email || !password){
      return handleError('All field are Required')
    }

    try {
      const response = await axios.post("http://localhost:8000/auth/signup",user)
      const {success,message,error}  = response.data;
     console.log(response)
  
     if(success){
      handleSuccess(message)
      setTimeout(() => {
         navigation('/login')
      }, 2000);

     } else if(error){
      const details = error?.details?.[0]?.message || "Something went wrong";
      handleError(details);

     } else if(!success){
      handleError(message)
     }

      
    } catch (error) {
      handleError(error.response?.data?.message || error.message)
    }

  }

  return (
    <div className="signin_container">
      <div className="signin_box">
        <h3>SignIn</h3>
        <Link to="/signin" className="link_btn">Back</Link>
        <form onSubmit={handleInputForm}>
          <div className="form_group">
            <label htmlFor="name">Name</label>
            <input
            onChange={handleInput}
              type="text"
              placeholder="Enter Name"
              id="name"
              name="name"
              autoComplete="off"
            ></input>
          </div>

          <div className="form_group">
            <label htmlFor="email">Email</label>
            <input
            onChange={handleInput}
              type="email"
              placeholder="Enter Email"
              id="email"
              name="email"
              autoComplete="off"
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
            ></input>
          </div>

          
          <div className="form_group">
            <button type="submit">Sign Up</button>
          </div>
        </form>
        <span>Already have an account ? <Link to="/login">Log In</Link> </span>
        <ToastContainer />
      </div>
    </div>
  );
};

export default SignIn;
