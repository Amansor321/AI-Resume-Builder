
import Home from "./pages/Home";
import React, { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import ResumeBuilder from "./pages/ResumeBuilder";
import DashBoard from "./pages/DashBoard";
import Login from "./pages/Login";
import Preview from "./pages/Preview";
import Layout from './pages/Layout'
import { useDispatch } from "react-redux";
import api from "./config/api";
import { login, setLoading } from "./app/features/authSlice";
import {Toaster} from 'react-hot-toast'

const App = () => {
  const dispatch= useDispatch()

  const getUserData= async ()=>{
    const token= localStorage.getItem('token')
    try{
      if(token){
        const {data}= await api.get('/api/users/data',{headers:{
          Authorization:token
        }})

        if(data.user){
          dispatch(login({token,user:data.user}))
        }

        dispatch(setLoading(false))
      } else{
      dispatch(setLoading(false))
      }
    } catch (error){
      dispatch(setLoading(false))
      console.log(error.message)

    }
  }

  useEffect(()=>{
getUserData()
  },[])
  return (
    <>
    <Toaster/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="app" element={<Layout />}>
          <Route index element={<DashBoard />}></Route>
          <Route path="builder/:resumeId"  element={<ResumeBuilder />} ></Route>
        </Route>

        <Route path="view/:resumeId" element={<Preview/>}  />
      
      </Routes>
    </>
  );
};

export default App;
