// src/components/Dashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import ProjectTable from "./ProjectTable";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token"); // Get stored token

      if (!token) {
        navigate("/login"); // Redirect if not logged in
        return;
      }

      try {
        const response = await axios.get(
          "http://localhost:8000/api/user-profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setUser(response.data); // Set logged-in user
      } catch (err) {
        setError("Failed to fetch user. Please login again.");
        localStorage.removeItem("token");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <>
      <div className="bg-white px-8 py-4 rounded-lg shadow-lg w-full text-center flex justify-between items-center">
        <div className="flex justify-center items-center font-thin text-2xl gap-3">
          <Link to="/details">Details</Link>
          <span className="text-2xl font-bold text-pink-600">|</span>
          <Link to="/">Home</Link>
        </div>
        <div className="flex justify-center items-center gap-3">
          <h1 className="text-2xl font-bold mb-4 text-pink-700">
            ADMIN: {user.email}!
          </h1>
          <button
            className="bg-pink-600 text-white py-2 px-4 rounded hover:bg-pink-700"
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <ProjectTable />
    </>
  );
};

export default Dashboard;
