import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiUrl } from "../auth";

function SignUp() {
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(apiUrl("/api/users"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Sign up failed"); return; }
      navigate("/signin");            // account created: go and sign in
    } catch {
      setError("Could not reach the server");
    }
  };

  return (
    <section>
      <form className="card-form" onSubmit={handleSubmit}>
        <h2>Sign Up</h2>
        {error && <p className="error">{error}</p>}
        <label>Name <input name="name" value={values.name} onChange={handleChange} required /></label>
        <label>Email <input name="email" type="email" value={values.email} onChange={handleChange} required /></label>
        <label>Password <input name="password" type="password" minLength="6" value={values.password} onChange={handleChange} required /></label>
        <button type="submit">Sign Up</button>
        <p className="hint">Already have an account? <Link to="/signin">Sign in</Link></p>
      </form>
    </section>
  );
}

export default SignUp;
