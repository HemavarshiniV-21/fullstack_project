import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "../App.css";

function ViewEmployees() {
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    email: "",
    department: "",
    salary: ""
  });

  const token = localStorage.getItem("token");

  const load = async () => {
    const res = await axios.get("http://localhost:5001/api/employee", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setEmployees(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5001/api/employee/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    load();
  };

  const startEdit = (emp) => {
    setEditing(emp._id);
    setEditData({
      name: emp.name,
      email: emp.email,
      department: emp.department,
      salary: emp.salary
    });
  };

  const handleUpdate = async (id) => {
    await axios.put(
      `http://localhost:5001/api/employee/${id}`,
      editData,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setEditing(null);
    load();
  };

  return (
    <div>
      <Navbar />
      <div className="table-box">
        <h2>Employee List</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id}>

                {editing === emp._id ? (
                  <>
                    <td>
                      <input
                        value={editData.name}
                        onChange={(e) =>
                          setEditData({ ...editData, name: e.target.value })
                        }
                      />
                    </td>
                    <td>
                      <input
                        value={editData.email}
                        onChange={(e) =>
                          setEditData({ ...editData, email: e.target.value })
                        }
                      />
                    </td>
                    <td>
                      <input
                        value={editData.department}
                        onChange={(e) =>
                          setEditData({ ...editData, department: e.target.value })
                        }
                      />
                    </td>
                    <td>
                      <input
                        value={editData.salary}
                        onChange={(e) =>
                          setEditData({ ...editData, salary: e.target.value })
                        }
                      />
                    </td>

                    <td>
                      <button onClick={() => handleUpdate(emp._id)}>Save</button>
                      <button onClick={() => setEditing(null)}>Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.department}</td>
                    <td>{emp.salary}</td>

                    <td>
                      <button onClick={() => startEdit(emp)}>Edit</button>
                      <button onClick={() => handleDelete(emp._id)}>Delete</button>
                    </td>
                  </>
                )}

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ViewEmployees;
