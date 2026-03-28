import React,{useState,useEffect} from 'react'
import {useNavigate} from 'react-router'
import { handleSuccess } from '../utils';
import { ToastContainer, toast } from "react-toastify";
import axios from 'axios';

const Home = () => {
  const [logInUser,setLogInUser] = useState('');
  const [products,setProducts] = useState([])
  const navigate = useNavigate()

  const handleLogout = (e)=>{
    localStorage.removeItem('token');
    localStorage.removeItem('loggedInUser')
    handleSuccess("Log out successfully")

    setTimeout(() => {
      navigate('/login')
    }, 1000);
  }

  useEffect(()=>{
    setLogInUser(localStorage.getItem('loggedInUser'))
  },[])

  const getData = async()=>{
    try {
      const resp = await axios.get(`http://localhost:8000/products`,{
         headers: {
        Authorization: localStorage.getItem('token')
      }
      })
      setProducts(resp.data)
    } catch (error) {
      
    }
  }

  useEffect(()=>{
    getData()
  },[])

  return (
    <div>
    <h1>Welcome {logInUser}</h1>
      <button onClick={handleLogout}>Log Out</button>
      {products.map((items,index)=>{
        return(
          <div className='products' key={index}>
            <h3>products: {items.name} : price : {items.price}</h3>
            
          </div>
        )
      })}
      <ToastContainer />
    </div>
    
  )
}

export default Home