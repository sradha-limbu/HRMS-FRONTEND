
import './App.css';
import {Route, Routes} from "react-router-dom";
import Login from "./pages/login.jsx"; // Assuming you have a Login component in pages folder
import NavBar from "./component/Admin/NavBar.jsx"; // Assuming you have a Login component in pages folder
import AdminDashboard from './pages/AdminDashboard.jsx';
function App() {

  return (
   <>
   <NavBar/>
   <Routes>
    <Route path="/" element ={<Login />}/>
    <Route path="/admin-dashboard" element ={<AdminDashboard />}/>
    {/* <Route path="/login" element ={<Login />}/> */}
    </Routes>
   </>
  );
}

export default App;
