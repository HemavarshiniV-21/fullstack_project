import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddEmployee from "./pages/AddEmployee";
import ViewEmployees from "./pages/ViewEmployees";


function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Register />} />
<Route path="/login" element={<Login />} />
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/add" element={<AddEmployee />} />
<Route path="/view" element={<ViewEmployees />} />
</Routes>
</BrowserRouter>
);
}


export default App;