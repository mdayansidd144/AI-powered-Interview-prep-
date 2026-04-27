import React from 'react'
import ProfileInfoCard from '../Cards/ProfileInfoCard';
import { Link } from 'react-router-dom';
import Dashboard from '../../pages/Home/Dashboard';
import DashboardLayout from './DashboardLayout';
const Navbar = () => {
  return (
   <div className="h-17 bg-white border-b border-gray-200/50 backdrop-blur-[2px] py-2.5 px-4 md:px-0 sticky top-0 z-30">
    <div className =" md:px-9 mx-auto flex items-center justify-between px-0">
      <Link to ="/dashboard">
      <h2 className ="text-lg md:text-xl font-medium text-black leading-7">
       Welcome to the Interview Prep AI
      </h2>
      </Link>
      <ProfileInfoCard/>
    </div>
   </div>
  )
}

export default Navbar
