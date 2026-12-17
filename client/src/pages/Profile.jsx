import { useState, useEffect } from "react";
import { apiUrl, getAuth, saveAuth, clearAuth, authHeaders } from "../auth";

// My Profile: read, update and delete the signed-in user's own account (protected API routes)
function Profile() {
  const auth = getAuth();
  const userUrl = apiUrl(`/api/users/${auth.user._id}`);
  const [form, setForm] = useState({ name: "", email: "" });
  const [joined, setJoined] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(userUrl, { headers: authHeaders() })
      .then((res) => res.json())
      .then((u) => { setForm({ name: u.name, email: u.email }); setJoined(u.created); })
      .catch(() => setError("Could not load your profile"));
  }, [userUrl]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage(""); setError("");
    const res = await fetch(userUrl, { method: "PUT", headers: authHeaders(), body: JSON.stringify(form) });
    const data = await res.json();
    if (!res.ok) { setError(data.error || "Could not update your profile"); return; }
    saveAuth({ ...auth, user: { ...auth.user, name: data.name, email: data.email } });  // keep the navbar name current
    setMessage("Profile updated.");
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete your account? This cannot be undone.")) return;
    const res = await fetch(userUrl, { method: "DELETE", headers: authHeaders() });
    if (!res.ok) { setError("Could not delete your account"); return; }
    clearAuth();
    window.location.assign("/");
  };

  return (
    <section>
      <form className="card-form" onSubmit={handleSave}>
        <h2>My Profile</h2>
        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}
        <label>Name <input name="name" value={form.name} onChange={handleChange} required /></label>
        <label>Email <input name="email" type="email" value={form.email} onChange={handleChange} required /></label>
        {joined && <p className="hint">Member since {new Date(joined).toLocaleDateString()}</p>}
        <div className="form-buttons">
          <button type="submit">Save Changes</button>
          <button type="button" className="danger" onClick={handleDelete}>Delete Account</button>
        </div>
      </form>
    </section>
  );
}

export default Profile;
