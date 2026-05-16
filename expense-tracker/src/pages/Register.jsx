import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Toast from "../components/Toast";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await register({ name: form.name, email: form.email, password: form.password });
      navigate("/login");
    } catch (err) {
      setError("Registration failed");
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{
        backgroundImage: "url('/public/9846829.jpg')", // 👉 place your background image in public/images
        backgroundSize: "cover",
        backgroundPosition: "fit",
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          maxWidth: "500px",
          width: "100%",
          background: "linear-gradient(135deg, #ff6a00 0%, #ee0979 100%)", // gradient style
          color: "#fff",
          borderRadius: "15px",
        }}
      >
        <h2 className="text-center mb-4 fw-bold">Create Your Account</h2>
        {error && <Toast message={error} type="danger" />}
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label className="fw-bold">Name</label>
            <input
              className="form-control"
              placeholder="Enter your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label className="fw-bold">Email</label>
            <input
              className="form-control"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label className="fw-bold">Password</label>
            <input
              className="form-control"
              type="password"
              placeholder="Enter password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <div className="form-group mb-4">
            <label className="fw-bold">Confirm Password</label>
            <input
              className="form-control"
              type="password"
              placeholder="Re-enter password"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              required
            />
          </div>

          <button className="btn btn-light w-100 fw-bold">Register</button>
        </form>

        <p className="text-center mt-3">
          Already have an account?{" "}
          <span
            className="fw-bold"
            style={{ cursor: "pointer", textDecoration: "underline" }}
            onClick={() => navigate("/login")}
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
}