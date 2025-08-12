import { useState,useEffect } from "react";
import axios from "axios";
import cookies from "js-cookie";
import { toast } from "react-toastify"; 


const employeeManager = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    designation: "",
    salary: "",
    phoneNumber: "",
    address: "",
    role:"",
    department:"",
    
  });
  const [profileImage, setProfileImage] = useState(null);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
  }, []);
  const fetchEmployees = async () => {
    try{
        const token = cookies.get("token");
        const res = await axios.get("http://localhost:3000/api/employee/get", {
            headers: {
                Authorization: `Bearer ${token}`
            },
            withCredentials: true
        });
        setEmployees(res.data);
    } catch (error) {
        console.error("Error fetching employees:", error);
    }
  };
  const fetchDepartments = async () => {
    try {
      const token = cookies.get("token");
      const res = await axios.get("http://localhost:3000/api/department/get"
      );
      
      setDepartments(res.data.data);
     console.log(res);
    }catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  const handleChange = (e) => {
    const {name,value} = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
};
    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
       const data = new FormData();
       Object.entries(formData).forEach(([key, value]) => {
         data.append(key, value);
       });
       if (profileImage) {
         data.append("profileImage", profileImage);
       if(editingId) {
        await axios.patch(`http://localhost:3000/api/employee/update/${editingId}`, 
            data,
         {
          withCredentials: true,
        }
       )};
       
    toast.success("Employee updated successfully 🎉", {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
    });
  } else {
    await axios.post("http://localhost:3000/api/employee/create", data, {
      withCredentials: true,
    });
    toast.success("Employee created successfully 🎉", {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
    });
    fetchEmployees();
    setFormData({
        name: "",
        email: "",
        password: "",
        designation: "",
        salary: "",
        phoneNumber: "",
        address: "",
        role: "",
        department: "",
    });
    setProfileImage(null);
    setEditingId(null);
  } catch (error) {
    console.error("Error saving employee:", error);
  }
  const handleEdit = (employee) => {
    setFormData({
      name: employee.name || "",
      email: employee.email || "",
      password: employee.password || "",
      designation: employee.designation || "",
      salary: employee.salary || "",
      phoneNumber: employee.phoneNumber || "",
      address: employee.address || "",
      role: employee.role._id || "employees",
      department: employee.department?._id || "",
    });
};

const handleDelete = async (id) => {
    try [
        await axios.delete(`http://localhost:3000/api/employee/delete/${id}`, {
          withCredentials: true,
        });
        toast.success("Employee deleted successfully 🎉", {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
        });
        fetchEmployees();
      } catch (error) {
        console.error("Error deleting employee:", error);
        toast.error("Failed to delete employee", {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
        });
      }
    };
  return {
    <div className="p-6 bg-grey-50 min-h-screen">
    <h2 className="text-3xl font-bold mb-6 text-blue-700">Employee Manager</h2>
    <form onSubmit={handleSubmit}
    encType="multipart/form-data"
    className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400">
    </form>
    </div>
  }
};