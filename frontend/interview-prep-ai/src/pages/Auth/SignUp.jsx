import React ,{useState,useContext} from 'react'
import {useNavigate} from 'react-router-dom';
import Input from '../../components/Inputs/Input';
import axiosInstance from '../../utils/axiosInstance';
import {API_PATHS} from "../../utils/apiPaths";
import {validateEmail} from '../../utils/helper'
import ProfilePhotoSelector from '../../components/Inputs/ProfilePhotoSelector';
import {UserContext} from '../../context/userContext';
import uploadImage from '../../utils/uploadimage';
const SignUp = ({setCurrentPage}) => {
  const [profilePic,setProfilePic] = useState(null);
  const [fullName,setFullName] = useState("");
  const [email,setEmail]=useState('');
  const [password,setPassword]= useState('');
  const [error,setError]=useState(null);
  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();
  const handleSignUp = async (e)=>{
    e.preventDefault();
    let profileImageUrl = "";
    if(!fullName){
      setError("Enter your full name");
      return;
    }
    if(!validateEmail(email)){
      setError("Enter your email address");
      return;
    }
    if(!password){
      setError("Enter your password");
      return;
    }
    setError("");
    // signup api call yaha se hoga 
    try{
      if(profilePic){
        const imgUploadRes = await uploadImage(profilePic);
        profileImageUrl = imgUploadRes.imageUrl || "";
      }
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER,{
        name: fullName,
        email,
        password,
        profileImageUrl,
      });
      const {token}=response.data;
      if(token){
        localStorage.setItem("token",token);
        updateUser(response.data);
        navigate("/dashboard");
      }
    }catch(error){
      if(error.response && error.response.data.message){
        setError(error.response.data.message);
      }else{
        setError("Something went wrong.try again Later")
      }
    }
  };
  return <div className = 'w-[90vw] md:w-[33vw] p-7 flex flex-col justify-center'>
    <h3 className = 'text-lg font-semibold text-black'>Create an Account</h3>
    <p className = 'text-xs text-state-700 mt-1.25 mb-6'>
      Join me today by entering your details below
    </p>
    <form onSubmit={handleSignUp}>
      <ProfilePhotoSelector image={profilePic} setImage = {setProfilePic}/>
      <div className = 'grid grid-cols-1 md:grid-cols-1 gap-2'>
        <Input value= {fullName}
        onChange = {({target}) =>setFullName(target.value)}
        label ='Full Name'
        placeholder = "Ayan"
        type = 'text'></Input>
        <Input value ={email}
        onChange ={({target})=>setEmail(target.value)}
        label = "Email Address"
        placeholder = 'ayan@exam.com'
        type = 'text'/>
        <Input value ={password} 
        onChange ={({target})=>setPassword(target.value)}
        label = 'Password'
        placeholder = "Min 8 Characters"
        type = 'password'/>

      </div>
      {error && <p className ='text-red-500 text-xs pb-2.5'>{error}</p>}
      <button type="submit" className = 'bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors w-full'>
        SIGN UP
      </button>
      <p className = 'text-[13px] text-slate-800 mt-3'>
        Already an account?
        <button type = 'button'className ="font-medium text-primary underline cursor-pointer"
        onClick ={()=>{setCurrentPage("login"); }}>
        Login</button>
      </p>
    </form>
  </div>
};

export default SignUp
