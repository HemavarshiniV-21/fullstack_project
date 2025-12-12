import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "../App.css";


function AddEmployee() {
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [department, setDepartment] = useState("");
const [salary, setSalary] = useState("");


const handleAdd = async (e) => {
e.preventDefault();
const token = localStorage.getItem("token");
await axios.post(
"http://localhost:5001/api/employee",
{ name, email, department, salary },
{ headers: { Authorization: `Bearer ${token}` } }
);
alert("Added Successfully");
setName("");
setEmail("");
setDepartment("");
setSalary("");
};


return (
<div>
<Navbar />
<div className="container">
<h2>Add Employee</h2>
<form onSubmit={handleAdd}>
<input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
<input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
<input placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} />
<input placeholder="Salary" value={salary} onChange={(e) => setSalary(e.target.value)} />
<button>Add</button>
</form>
</div>
</div>
);
}


export default AddEmployee;