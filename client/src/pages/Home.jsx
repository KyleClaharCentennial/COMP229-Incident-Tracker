import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { apiUrl, getAuth, authHeaders } from "../auth";

// Landing page: site name, logo and the list of incidents (public).
// Signed-in users also get Edit and Delete buttons.
function Home() {
  const [incidents, setIncidents] = useState([]);
  const [error, setError] = useState("");
  const auth = getAuth();

  const loadIncidents = () => {
    fetch(apiUrl("/api/incidents"))
      .then((res) => {
        if (!res.ok) throw new Error("Could not load incidents");
        return res.json();
      })
      .then((data) => { setIncidents(data); setError(""); })
      .catch((err) => setError(err.message));
  };

  const deleteIncident = async (id) => {
    if (!window.confirm("Delete this incident?")) return;
    const res = await fetch(apiUrl(`/api/incidents/${id}`), { method: "DELETE", headers: authHeaders() });
    if (!res.ok) { setError("Could not delete the incident"); return; }
    loadIncidents();
  };

  useEffect(() => { loadIncidents(); }, []);

  return (
    <section>
      <div className="hero">
        <img src="/logo_icon.png" alt="Incident Response Dev logo" height="72" />
        <div>
          <h1>Incident Tracker</h1>
          <p>Report problems and follow them from Open to Closed.</p>
          <p className="hint">Now live in the cloud: updates deploy automatically from GitHub.</p>
        </div>
      </div>

      <div className="list-header">
        <h2>Incidents</h2>
        {auth ? <Link className="button" to="/incidents/new">+ Report Incident</Link>
              : <p className="hint"><Link to="/signin">Sign in</Link> to report or update incidents.</p>}
      </div>

      {error && <p className="error">{error}</p>}
      {incidents.length === 0 && !error && <p>No incidents yet.</p>}

      {incidents.length > 0 && (
        <table>
          <thead>
            <tr><th>Title</th><th>Description</th><th>Priority</th><th>Status</th><th>Reported</th>{auth && <th>Actions</th>}</tr>
          </thead>
          <tbody>
            {incidents.map((i) => (
              <tr key={i._id}>
                <td>{i.title}</td>
                <td>{i.description}</td>
                <td><span className={`badge ${i.priority.toLowerCase()}`}>{i.priority}</span></td>
                <td>{i.status}</td>
                <td>{new Date(i.created).toLocaleDateString()}</td>
                {auth && (
                  <td className="actions">
                    <Link to={`/incidents/${i._id}/edit`}>Edit</Link>
                    <button className="danger" onClick={() => deleteIncident(i._id)}>Delete</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default Home;
