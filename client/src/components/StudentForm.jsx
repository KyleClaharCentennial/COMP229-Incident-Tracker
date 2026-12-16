import { useState, useEffect } from "react";   

const emptyForm = { name: "", email: "", program: "", year: "" };

function StudentForm({ onSaved, editingStudent, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");


  useEffect(() => {
    if (editingStudent) {
      setForm({
        name: editingStudent.name,
        email: editingStudent.email,       
        program: editingStudent.program,     
        year: String(editingStudent.year),
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const isEditing = Boolean(editingStudent);
      const url = isEditing
        ? `http://localhost:3000/api/students/${editingStudent._id}`
        : "http://localhost:3000/api/students";

      const res = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, year: Number(form.year) }),
      });
      if (!res.ok) throw new Error("Could not save the student");
      setForm(emptyForm);
      setError("");
      onSaved();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input name="program" placeholder="Program" value={form.program} onChange={handleChange} required />
      <input name="year" type="number" placeholder="Year" value={form.year} onChange={handleChange} required />
      <button type="submit">{editingStudent ? "Save changes" : "Add student"}</button>
      {editingStudent && <button type="button" onClick={onCancel}>Cancel</button>}
      {error && <p>{error}</p>}
    </form>
  );
}

export default StudentForm;