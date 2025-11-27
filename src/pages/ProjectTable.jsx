import React, { useEffect, useState } from "react";
import axios from "axios";

const ProjectTable = () => {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({
    contractor_name: "",
    contractor_number: "",
    contractor_email: "",
    contractor_image: "",
    building_image: "",
    spent_amount: "",
    location: "",
  });

  const [editingId, setEditingId] = useState(null);
  const token = localStorage.getItem("token");

  // FETCH ALL PROJECTS
  const fetchProjects = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/project");
      setProjects(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // HANDLE INPUTS
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // CREATE PROJECT
  const handleCreate = async () => {
    try {
      await axios.post("http://localhost:8000/api/project", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setFormData({
        contractor_name: "",
        contractor_number: "",
        contractor_email: "",
        contractor_image: "",
        building_image: "",
        spent_amount: "",
        location: "",
      });

      fetchProjects();
      alert("Project created!");
    } catch (error) {
      alert("Unauthorized! Login again.");
    }
  };

  // START EDIT
  const startEdit = (project) => {
    setEditingId(project.id);
    setFormData(project);
  };

  // UPDATE PROJECT
  const handleUpdate = async () => {
    try {
      await axios.put(
        `http://localhost:8000/api/project/${editingId}`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setEditingId(null);
      fetchProjects();
      alert("Updated Successfully!");
    } catch (error) {
      alert("Unauthorized!");
    }
  };

  // DELETE PROJECT
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await axios.delete(`http://localhost:8000/api/project/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchProjects();
      alert("Project deleted!");
    } catch (error) {
      alert("Unauthorized!");
    }
  };

  return (
    <div className="p-6 mt-6">
      <h2 className="text-3xl font-bold text-center text-pink-700 mb-6">
        Project Management Panel
      </h2>

      {/* FORM CARD */}
      <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-pink-100">
        <h3 className="text-xl font-semibold text-pink-600 mb-4">
          {editingId ? "Update Project" : "Add New Project"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.keys(formData).map((key) => (
            <div key={key} className="flex flex-col">
              <label className="text-sm text-gray-600 font-semibold mb-1">
                {key.replace("_", " ").toUpperCase()}
              </label>
              <input
                name={key}
                value={formData[key]}
                placeholder={key.replace("_", " ")}
                className="border p-2 rounded-lg shadow-sm focus:ring-2 focus:ring-pink-400"
                onChange={handleChange}
              />
            </div>
          ))}
        </div>

        <button
          className={`w-full mt-5 py-3 rounded-lg text-white text-lg font-semibold transition ${
            editingId
              ? "bg-blue-600 hover:bg-blue-700"
              : "bg-green-600 hover:bg-green-700"
          }`}
          onClick={editingId ? handleUpdate : handleCreate}
        >
          {editingId ? "Update Project" : "Add Project"}
        </button>
      </div>

      {/* TABLE */}
      <div className="mt-10 overflow-x-auto">
        <table className="w-full bg-white rounded-2xl shadow-xl overflow-hidden">
          <thead className="bg-pink-600 text-white text-sm">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Contractor</th>
              <th className="p-3">Number</th>
              <th className="p-3">Email</th>
              <th className="p-3">Spent</th>
              <th className="p-3">Location</th>
              <th className="p-3">Building Image</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {projects.map((project) => (
              <tr
                key={project.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-3 text-center">{project.id}</td>
                <td className="p-3">{project.contractor_name}</td>
                <td className="p-3">{project.contractor_number}</td>
                <td className="p-3">{project.contractor_email}</td>
                <td className="p-3">{project.spent_amount}</td>
                <td className="p-3">{project.location}</td>

                <td className="p-3">
                  <img
                    src={project.building_image}
                    alt="building"
                    className="w-16 h-16 rounded-lg shadow object-cover"
                  />
                </td>

                <td className="p-3 flex gap-2">
                  <button
                    onClick={() => startEdit(project)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-lg shadow"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded-lg shadow"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProjectTable;
