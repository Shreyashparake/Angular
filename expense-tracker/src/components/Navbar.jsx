import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">ExpenseTracker</Link>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav me-auto">
          {user && (
            <>
              <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/expenses">Expenses</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/income">Income</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/categories">Categories</Link></li>
              {user.role === "ADMIN" && (
                <li className="nav-item"><Link className="nav-link" to="/admin">Admin</Link></li>
              )}
            </>
          )}
        </ul>
        <ul className="navbar-nav ms-auto">
          {!user ? (
            <>
              <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/register">Register</Link></li>
            </>
          ) : (
            <li className="nav-item">
              <button className="btn btn-outline-light" onClick={logout}>Logout</button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}