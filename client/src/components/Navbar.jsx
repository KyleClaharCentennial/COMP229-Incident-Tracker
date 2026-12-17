import { NavLink } from "react-router-dom";
import { apiUrl, getAuth, clearAuth } from "../auth";

// NavLink adds the "active" class to the link for the current page,
// so the user can always see where they are in the app.
function Navbar() {
  const auth = getAuth();   // null when nobody is signed in

  const handleSignOut = async () => {
    await fetch(apiUrl("/auth/signout"));   // backend clears its cookie
    clearAuth();                            // browser forgets the token
    window.location.assign("/");
  };

  return (
    <nav>
      <NavLink to="/" className="brand">
        <img src="/logo_icon.png" alt="Incident Response Dev logo" height="36" />
        <span>Incident Tracker</span>
      </NavLink>
      <NavLink to="/" end>Incidents</NavLink>
      {auth ? (
        <>
          <NavLink to="/incidents/new">Report Incident</NavLink>
          <NavLink to="/profile">My Profile</NavLink>
          <span className="greeting">Hello, {auth.user.name}</span>
          <button className="link-button" onClick={handleSignOut}>Sign Out</button>
        </>
      ) : (
        <>
          <NavLink to="/signin">Sign In</NavLink>
          <NavLink to="/signup">Sign Up</NavLink>
        </>
      )}
    </nav>
  );
}

export default Navbar;
