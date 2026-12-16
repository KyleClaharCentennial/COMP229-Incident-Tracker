import { useState, useEffect } from "react";
import StudentTable from "./components/StudentTable.jsx";
import StudentForm from "./components/StudentForm.jsx";

const API = "http://localhost:3000/api/students";

function App() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);

  const loadStudents = () => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error("Could not load students");
        return res.json();
      })
      .then((data) => { setStudents(data); setError(""); })
      .catch((err) => setError(err.message));
  };

  const deleteStudent = async (id) => {
    try {
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Could not delete the student");
      setError("");
      loadStudents();
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <div>
      <h1>Student Management System</h1>
      <StudentForm
        onSaved={() => { setEditingStudent(null); loadStudents(); }}   
        editingStudent={editingStudent}                                
        onCancel={() => setEditingStudent(null)}                       
      />
      {error && <p>{error}</p>}
      <StudentTable
        students={students}
        onDelete={deleteStudent}
        onEdit={setEditingStudent}                                     
      />
    </div>
  );
}

export default App;