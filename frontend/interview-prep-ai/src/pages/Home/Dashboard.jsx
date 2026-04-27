import React,{useEffect,useState,useContext} from 'react';
import { LuPlus } from 'react-icons/lu';
import {CARD_BG} from "../../utils/data";
import toast from 'react-hot-toast';
import {useNavigate} from "react-router-dom";
import DashboardLayout from '../../components/layouts/DashboardLayout';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import SummaryCard from '../../components/Cards/SummaryCard';
import moment from 'moment';
import CreateSessionForm from './CreateSessionForm';
import DeleteAlertContent from '../../components/DeleteAlertContent';
import Modal from '../../components/Modal';
const Dashboard = () => {
  const navigate = useNavigate ();
  // const [openCreateModal,setOpenCreateModal]=useState(false);
  const [sessions,setSessions]=useState([]);
  const [openDeleteAlert,setOpenDeleteAlert] = useState({
    open: false,
    data: null,
  });
  const [form, setForm] = useState({
  role: "",
  topicsToFocus: "",
  experience: "",
  description: "",
});
  const fetchAllSessions = async()=>{
   try{
    const response = await axiosInstance.get(API_PATHS.SESSION.GET_ALL);
    console.log("SESSIONS API:", response.data);
    setSessions(response.data.sessions);
   } catch(error){
    console.log("Error fetching session data",error);
   }
  };
  const handleCreateSession = async () => {
  try {
    const response = await axiosInstance.post(
      API_PATHS.SESSION.CREATE,
      {
        ...form,
        questions: []
      }
    );
    console.log("CREATED:", response.data);
    setOpenCreateModal(false);
    fetchAllSessions(); // refresh

  } catch (error) {
    console.log("Create error:", error);
  }
};
  const deleteSession = async (sessionData)=>{
    try{
      await axiosInstance.delete(API_PATHS.SESSION.DELETE(sessionData?._id));
      toast.success("Session Deleted Successfully");
      setOpenDeleteAlert({
        open:false,
        data: null,
      });
      fetchAllSessions();
    } catch(error){
      console.error("Error deleting session data:",error)
    }
    };
  
  useEffect(()=>{
    fetchAllSessions();
  },[]);
  return(
    <DashboardLayout>
      <div className ="container mx-auto pt-4 pb-4" >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-7 pt-1 pb-6 px-4 md:px-6"> 
     {sessions?.map((data,index)=>(
     <SummaryCard
     key={data?._id}
     colors = {CARD_BG[index % CARD_BG.length]}
     role={data?.role||""}
     topicsToFocus ={data?.topicsToFocus||""}
     experience={data?.experience||"-"}
     questions = {data?.questions?.length||0}
     description = {data?.description||""}
     lastUpdated = {
      data?.updatedAt? moment(data.updatedAt).format("Do MMM YYYY"):""
     }
    onSelect ={()=>navigate(`/interview-prep/${data?._id}`)}
    onDelete={()=> setOpenDeleteAlert({open: true,data})}/>
    ))}
  </div>
        <button className = "h-12 md:h-12 flex items-center justify-center gap-3 bg-linear-to-r from-[#ff8000fa] to-[#f79c42] text-sm font-semibold text-white px-7 py-2.5 rounded-full hover:bg-black hover:text-white transition-colors cursor-pointer hover:shadow-2xl hover:shadow-orange-300 fixed bottom-10 md:bottom-20 right-10 md:right-20"
        onClick ={()=> navigate("/create-session")}>
          <LuPlus className = "text-2xl text-white border-amber-600"/>
          Add New 
        </button>
      </div>
      <Modal isOpen={openDeleteAlert?.open}
      onClose={()=>{
        setOpenDeleteAlert({open: false,data: null});
      }}
      title = "Delete Alert">
        <div className='w-[30vw]'>
          <DeleteAlertContent content=" Are you sure that you want to delete this session details?"
          onDelete={()=> deleteSession(openDeleteAlert.data)}/>
        </div>
      </Modal>
    </DashboardLayout>
  );
};

export default Dashboard
