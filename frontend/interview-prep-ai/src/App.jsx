import React from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import {Toaster} from "react-hot-toast";
import Login from './pages/Auth/Login';
import SignUp from './pages/Auth/SignUp';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Home/Dashboard';
import InterviewPrep from './pages/InterviewPrep/InterviewPrep';
import Modal from './components/Modal';
import UserProvider from './context/userContext';
import CreateSessionForm from './pages/Home/CreateSessionForm';
const App = () => {
  return (
    <UserProvider>
      <div>
        <Router>
          {/*Default Routes*/}
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/create-session" element={<CreateSessionForm />} />
              <Route path="/interview-prep/:sessionId" element={<InterviewPrep />} />
            </Routes>
        </Router>
        <Toaster
        toastOptions={{
          className: "",
          style:{
            fontSize : "13px",
          },
        }}
        />
      </div>
      </UserProvider>
  )
}

export default App