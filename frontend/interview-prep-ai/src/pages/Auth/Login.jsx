import React, { useState,useContext } from 'react';
import { useNavigate } from "react-router-dom";
import Input from '../../components/Inputs/Input';
import { validateEmail } from '../../utils/helper';
import axiosInstance from '../../utils/axiosInstance';
import {API_PATHS} from "../../utils/apiPaths";
import { UserContext } from '../../context/userContext';
const Login = ({ setCurrentPage}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { updateUser } = useContext(UserContext); 
   
  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    if(!validateEmail(email)){
      setError("NO,You have to enter a avalid registered email address");
      return;
    }
    if(!password){
      setError("Enter your password");
      return ;
    }
    setError("");
    // login api yaha se call hoga
    try{
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN,{
        email,
        password,
      });
      // const { token } = response.data;
      const token = response.data.token || response.data.accessToken;

      console.log("TOKEN:", token);
      if(token){
        localStorage.setItem("token",token);
        updateUser(response.data)
        navigate("/dashboard");
      }
    }catch (error){
      if(error.response && error.response.data.message){
        setError(error.response.data.message);
      }
      else{
        setError("WARNING! Something went wrong, try again later")
      }
    }
  };

  return ( 
    <div className='w-[90vw] md:w-[33vw] p-7 flex flex-col justify-center'>
      <h3 className='text-lg font-semibold text-black'>Welcome Back</h3>
      <p className='text-xs text-slate-700 mt-1.25 mb-6'>
        Enter your credentials to Login
      </p>
      <form onSubmit={handleLogin}>
        <Input
          value={email} 
          onChange={(e) => setEmail(e.target.value)}
          label='Email Address'
          placeholder='ayan@example.com'
          type='email' 
          className ='mb-6'
          autoComplete = 'off'
        />
        
        <Input 
          value={password} 
          onChange={(e) => setPassword(e.target.value)}
          label='Password'
          placeholder='Min 8 Characters'
          type='password'
          autoComplete= 'new-password'
          className = 'mb-8'
        />
        
        {error && <p className='text-red-500 text-xs pb-2.5'>{error}</p>}
        
        <button type="submit" className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors w-full">
          LOGIN
        </button>
        <p className="text-[13px] text-slate-800 mt-3">
          Don't have an account? {""}
          <button
            className="font-medium text-orange-400 underline cursor-pointer"
            type = 'button'
            onClick={() => {
              setCurrentPage("signup");
            }}
          >
            SignUp
          </button>
        </p>
      </form>
    </div>
  );
};

export default Login;