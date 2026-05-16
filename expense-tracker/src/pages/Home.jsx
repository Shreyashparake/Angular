import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <section
        className="text-white text-center py-5"
        style={{
          background: "linear-gradient(135deg, #ff6a00 0%, #ee0979 50%, #2575fc 100%)",
        }}
      >
        <div className="container">
          <h1 className="display-3 fw-bold">Expense Tracker</h1>
          <p className="lead mt-3">
            Manage your expenses, income, and categories with smart analytics and PDF reports.
          </p>
          {!user ? (
            <div className="mt-4">
              <Link to="/login" className="btn btn-light btn-lg mx-2 shadow fw-bold">
                Login
              </Link>
              <Link to="/register" className="btn btn-outline-light btn-lg mx-2 shadow fw-bold">
                Register
              </Link>
            </div>
          ) : (
            <div className="mt-4">
              <Link to="/dashboard" className="btn btn-success btn-lg shadow fw-bold">
                Go to Dashboard
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-5">
        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <div className="card shadow h-100 border-0 hover-card" style={{ borderTop: "5px solid #2575fc" }}>
              <div className="card-body">
                <i className="bi bi-bar-chart-fill display-4 text-primary"></i>
                <h5 className="card-title mt-3">Smart Analytics</h5>
                <p className="card-text">
                  Visualize your financial health with interactive charts powered by Chart.js.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card shadow h-100 border-0 hover-card" style={{ borderTop: "5px solid #28a745" }}>
              <div className="card-body">
                <i className="bi bi-shield-lock-fill display-4 text-success"></i>
                <h5 className="card-title mt-3">Secure Access</h5>
                <p className="card-text">
                  JWT authentication, BCrypt passwords, and role-based access keep your data safe.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card shadow h-100 border-0 hover-card" style={{ borderTop: "5px solid #ff6a00" }}>
              <div className="card-body">
                <i className="bi bi-file-earmark-pdf-fill display-4 text-danger"></i>
                <h5 className="card-title mt-3">PDF Reports</h5>
                <p className="card-text">
                  Export your expenses and income into professional PDF reports with one click.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section
        className="py-5 text-center text-white"
        style={{
          background: "linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)",
        }}
      >
        <div className="container">
          <h2 className="fw-bold">Ready to take control of your finances?</h2>
          {!user ? (
            <Link to="/register" className="btn btn-warning btn-lg mt-3 fw-bold shadow">
              Get Started
            </Link>
          ) : (
            <Link to="/dashboard" className="btn btn-light btn-lg mt-3 fw-bold shadow">
              Go to Dashboard
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}