import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiUrl, authHeaders } from "../auth";

const emptyForm = { title: "", description: "", priority: "Medium", status: "Open" };

// One form for both create (/incidents/new) and edit (/incidents/:id/edit)
function IncidentForm() {
  const { id } = useParams();            // undefined when creating
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  // When editing, load the existing incident into the form
  useEffect(() => {
    if (!isEditing) return;
    fetch(apiUrl(`/api/incidents/${id}`))
      .then((res) => res.json())
      .then((data) => setForm({ title: data.title, description: data.description, priority: data.priority, status: data.status }))
      .catch(() => setError("Could not load the incident"));
  }, [id, isEditing]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(apiUrl(isEditing ? `/api/incidents/${id}` : "/api/incidents"), {
      method: isEditing ? "PUT" : "POST",
      headers: authHeaders(),
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) { setError(data.error || "Could not save the incident"); return; }
    navigate("/");
  };

  return (
    <section>
      <form className="card-form" onSubmit={handleSubmit}>
        <h2>{isEditing ? "Edit Incident" : "Report an Incident"}</h2>
        {error && <p className="error">{error}</p>}
        <label>Title <input name="title" value={form.title} onChange={handleChange} required /></label>
        <label>Description <textarea name="description" rows="4" value={form.description} onChange={handleChange} required /></label>
        <label>Priority
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
        </label>
        <label>Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option>Open</option><option>In Progress</option><option>Closed</option>
          </select>
        </label>
        <div className="form-buttons">
          <button type="submit">{isEditing ? "Save Changes" : "Create Incident"}</button>
          <button type="button" className="secondary" onClick={() => navigate("/")}>Cancel</button>
        </div>
      </form>
    </section>
  );
}

export default IncidentForm;
