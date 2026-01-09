import { useState, useContext, useEffect, useRef } from "react";
import api from "../api/api";
import { AuthContext } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Login.css";

// images
import decImage from "../assets/dec_image.png";
import decLogo from "../assets/dec_logo.png";

const FIXED_TOKEN =
  "bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIzMTIzYTU5MC0xMDQyLTRjMzctODY2Mi00ODBjMGNlYTMwM2IiLCJ2YWxpZCI6IjEiLCJGb2N1cyBDZElkIjoiOTk4OTEzMzUyNSIsIkNvbXBhbnkgTmFtZSI6IkRFQyBJbmZyYSIsIkV4cGlyeSI6IjIzLTAzLTIwMjYiLCJleHAiOjE3NzQyMzYzNjAsImlzcyI6Imh0dHBzOi8vcmVqb3ljZWdyb3VwLmNvbSIsImF1ZCI6IlJlam95Y2UgVGVjaG5vbG9naWVzIn0.mkblrNhpBYkXRxh1ualbM-q09HexxRNbTHAaS7r1dsg";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [companyId, setCompanyId] = useState("");
  const [companies, setCompanies] = useState([]);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const fetched = useRef(false);

  useEffect(() => {
    if (fetched.current) return;
    fetched.current = true;

    localStorage.setItem("token", FIXED_TOKEN);

    const fetchCompanies = async () => {
      try {
        const cached = localStorage.getItem("companies");
        if (cached) {
          setCompanies(JSON.parse(cached));
          return;
        }

        const res = await api.get("/Company/GetList");
        if (res.data?.data) {
          setCompanies(res.data.data);
          localStorage.setItem(
            "companies",
            JSON.stringify(res.data.data)
          );
        }
      } catch (err) {
        console.error("Company fetch failed", err);
      }
    };

    fetchCompanies();
  }, []);

  const handleLogin = () => {
    if (!username || !password || !companyId) {
      alert("Please fill all fields");
      return;
    }

    if (username !== "su" || password !== "su") {
      alert("Invalid credentials");
      return;
    }

    login({ username, CompanyId: companyId });
    navigate("/dashboard");
  };

  return (
    <div className="login-page-mobile">
      {/* Banner */}
      <div className="banner">
        <img src={decImage} alt="Banner" className="banner-image" />
        <img src={decLogo} alt="Logo" className="logo-image" />
      </div>

      {/* Form */}
      <div className="login-form-mobile">
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Password with toggle */}
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        <select
          value={companyId}
          onChange={(e) => setCompanyId(e.target.value)}
        >
          <option value="">Select Company</option>
          {companies.map((c) => (
            <option key={c.CompanyId} value={c.CompanyId}>
              {c.CompanyName}
            </option>
          ))}
        </select>

        <button onClick={handleLogin}>Login</button>

        <div className="login-footer-mobile">
          DEC Labour Management
        </div>
      </div>
    </div>
  );
}
