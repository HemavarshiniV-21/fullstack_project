import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";


function Register() {
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const navigate = useNavigate();


const handleRegister = async (e) => {
e.preventDefault();
try {
const res = await axios.post("http://localhost:5001/api/register", {
username,
password,
});
localStorage.setItem("token", res.data.token);
navigate("/login");
} catch (err) {
alert("Register failed");
}
};


return (
<div className="container">
<h2>Register</h2>
<form onSubmit={handleRegister}>
<input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
<input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
<button>Register</button>
</form>
<p>Already registered? <a href="/login">Login</a></p>
</div>
);
}


export default Register;