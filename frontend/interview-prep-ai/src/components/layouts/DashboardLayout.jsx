// import React, { useContext } from 'react'
// import { UserContext } from '../../context/userContext'
// import Navbar from './Navbar';
// const DashboardLayout = ({children}) => {
//   const {user}=useContext(UserContext)
//   return (
//    <div>
//     <Navbar/>
//     {user && <div>{children}</div>}
//    </div>
//   );
// };

// export default DashboardLayout
import React, { useContext } from 'react'
import { UserContext } from '../../context/userContext'
import Navbar from './Navbar';

const DashboardLayout = ({ children }) => {
  const { user, loading } = useContext(UserContext);

  if (loading) {
    return (
      <div>
        <Navbar />
        <div style={{ padding: "20px" }}>Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div>{children}</div>
    </div>
  );
};

export default DashboardLayout;
